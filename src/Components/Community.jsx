import React, { useState, useEffect } from 'react'
import { MapPin, ArrowRight } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useLanguage } from '../Context/LanguageContext'
import { useAuth } from '../Context/AuthContext'
import RegistrationForm from './RegistrationForm'
import Login from './Login'
import SignUp from './SignUp'

const tagColors = {
  WORKSHOP: 'bg-green-600',
  EXHIBITION: 'bg-green-700',
  'COFFEE MEET': 'bg-amber-500',
  ADVOCACY: 'bg-green-800',
}

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('')

// Round avatar: photo if there is one and it loads, otherwise initials.
const MemberAvatar = ({ name, imageUrl }) => {
  const [failed, setFailed] = useState(false)

  return (
    <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-green-100 flex items-center justify-center">
      {imageUrl && !failed ? (
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className="text-lg font-bold text-green-700">{getInitials(name)}</span>
      )}
    </div>
  )
}

const MemberCard = ({ m }) => (
  <div className="flex w-[260px] shrink-0 items-center gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
    <MemberAvatar name={m.name} imageUrl={m.image_url} />
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-gray-800">{m.name}</p>
      <p className="truncate text-xs text-gray-500">{m.craft}</p>
      {m.location && (
        <span className="mt-0.5 flex items-center gap-1 text-xs text-gray-400">
          <MapPin size={11} className="shrink-0" />
          <span className="truncate">{m.location}</span>
        </span>
      )}
    </div>
  </div>
)

const MEMBER_MARQUEE_MIN = 5 // below this, a moving strip looks sparse

// Animation styles live here so this file is self-contained (no index.css change needed).
const marqueeCss = `
@keyframes marquee-right {
  from { transform: translateX(-50%); }
  to   { transform: translateX(0); }
}
.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-right var(--marquee-duration, 30s) linear infinite;
}
.marquee:hover .marquee-track {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .marquee-track { animation: none; }
}
`

const MemberMarquee = ({ members }) => {
  // Few members: keep the static, centered layout
  if (members.length < MEMBER_MARQUEE_MIN) {
    return (
      <div className="flex flex-wrap justify-center gap-4 px-6 md:px-14">
        {members.map((m) => (
          <MemberCard key={m.id} m={m} />
        ))}
      </div>
    )
  }

  const fade = 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)'

  return (
    <div
      className="marquee w-full overflow-hidden"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      <style>{marqueeCss}</style>
      <div className="marquee-track" style={{ '--marquee-duration': `${members.length * 4}s` }}>
        {/* Two identical groups; the track shifts by exactly one group for a seamless loop */}
        <div className="flex gap-4 pr-4">
          {members.map((m) => (
            <MemberCard key={m.id} m={m} />
          ))}
        </div>
        <div className="flex gap-4 pr-4" aria-hidden="true">
          {members.map((m) => (
            <MemberCard key={`${m.id}-dup`} m={m} />
          ))}
        </div>
      </div>
    </div>
  )
}

const EventTag = ({ tag, className = '' }) => (
  <span
    className={`text-white text-[10px] font-bold px-2 py-0.5 rounded ${
      tagColors[tag] ?? 'bg-green-600'
    } ${className}`}
  >
    {tag}
  </span>
)

// Shows the image only if there is one and it loads; otherwise a text-only card.
const EventCard = ({ event, onRegister, registerLabel }) => {
  const [imgFailed, setImgFailed] = useState(false)
  const showImage = event.image_url && !imgFailed

  return (
    <div className="flex flex-col w-[220px] shrink-0 rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      {showImage && (
        <div className="relative aspect-[4/3] bg-teal-50">
          <img
            src={event.image_url}
            alt={event.title}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover"
          />
          <EventTag tag={event.tag} className="absolute top-2 left-2" />
        </div>
      )}

      <div className="p-3 flex flex-col gap-2">
        {!showImage && <EventTag tag={event.tag} className="self-start" />}
        <p className="font-bold text-gray-800 text-sm">{event.title}</p>
        <div className="text-xs text-gray-500 flex flex-col gap-0.5">
          <span>{event.date}</span>
          <span className="flex items-center gap-1">
            <MapPin size={11} /> {event.location}
          </span>
        </div>
        <button
          onClick={() => onRegister(event)}
          className="mt-1 flex items-center justify-center gap-1 bg-yellow-400 hover:bg-yellow-500 text-gray-900 text-xs font-semibold py-2 rounded-lg transition-colors"
        >
          {registerLabel} <ArrowRight size={13} />
        </button>
      </div>
    </div>
  )
}

const Community = () => {
  const { t } = useLanguage()
  const { user } = useAuth()

  const [members, setMembers] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [authView, setAuthView] = useState(null) // null | 'login' | 'signup'

  const handleJoinCommunityClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      setError(null)

      const [membersRes, eventsRes] = await Promise.all([
        supabase.from('community_members').select('*').order('created_at', { ascending: false }),
        supabase.from('events').select('*').order('created_at', { ascending: false }),
      ])

      if (membersRes.error) setError(membersRes.error.message)
      else setMembers(membersRes.data)

      if (eventsRes.error) setError(eventsRes.error.message)
      else setEvents(eventsRes.data)

      setLoading(false)
    }

    fetchData()
  }, [])

  const handleRegisterClick = (event) => {
    setSelectedEvent(event)
    if (!user) {
      setAuthView('login') // gate: not logged in -> show login first
    } else {
      setIsFormOpen(true) // already logged in -> go straight to form
    }
  }

  // After a successful login/signup, if they were mid-registration, continue to the form
  const handleAuthSuccess = () => {
    setAuthView(null)
    if (selectedEvent) {
      setIsFormOpen(true)
    }
  }

  if (loading) {
    return (
      <section className="w-full bg-white py-14 px-6 md:px-14 text-center text-gray-400 text-sm">
        Loading community...
      </section>
    )
  }

  if (error) {
    return (
      <section className="w-full bg-white py-14 px-6 md:px-14 text-center text-red-500 text-sm">
        Couldn't load community data: {error}
      </section>
    )
  }

  return (
    <section id="community" className="w-full bg-white py-14">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 px-6 md:px-14">
          <p className="text-xs font-semibold tracking-widest text-green-600 uppercase mb-2">
            {t.community.ourCommunityLabel}
          </p>
        </div>

        <div className="mb-20 flex justify-center">
          {members.length > 0 ? (
            <MemberMarquee members={members} />
          ) : (
            <div className="mx-6 md:mx-14 rounded-2xl border border-dashed border-green-200 bg-green-50 p-8 text-center max-w-2xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">The community is opening soon</h3>
              <p className="text-sm text-gray-600 mb-4">
                We are building this space with care. Join the community today and be the first to know when new members and conversations begin.
              </p>
              <button
                onClick={handleJoinCommunityClick}
                className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Join Community
              </button>
            </div>
          )}
        </div>

        <div className="text-center mb-8 px-6 md:px-14">
          <p className="text-xs font-semibold tracking-widest text-green-600 uppercase mb-2">
            {t.community.eventsLabel}
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            {t.community.eventsHeadingPart1}{' '}
            <span className="italic text-green-500 font-serif">{t.community.eventsHeadingPart2}</span>
          </h2>
        </div>

        <div className="pl-6 md:pl-14 flex justify-center">
          {events.length > 0 ? (
            <div className="flex gap-5 overflow-x-auto pb-4 pr-6 md:pr-14">
              {events.map((e) => (
                <EventCard
                  key={e.id}
                  event={e}
                  onRegister={handleRegisterClick}
                  registerLabel={t.community.registerButton}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-yellow-200 bg-yellow-50 p-8 text-center max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Events are coming soon</h3>
              <p className="text-sm text-gray-600">We’ll let you know soon about upcoming workshops, meetups, and community gatherings.</p>
            </div>
          )}
        </div>
      </div>

      <RegistrationForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        event={selectedEvent}
      />

      <Login
        isOpen={authView === 'login'}
        onClose={() => setAuthView(null)}
        onSwitchToSignUp={() => setAuthView('signup')}
        onSuccess={handleAuthSuccess}
      />
      <SignUp
        isOpen={authView === 'signup'}
        onClose={() => setAuthView(null)}
        onSwitchToLogin={() => setAuthView('login')}
        onSuccess={handleAuthSuccess}
      />
    </section>
  )
}

export default Community