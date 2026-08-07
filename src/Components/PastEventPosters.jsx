import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listPosterUrls } from '../lib/posterStorage'
import PosterLightbox from './PosterLightbox'

const PastEventPosters = ({ limit = 3, showViewAll = true }) => {
  const [posters, setPosters] = useState([])
  const [activePosterIndex, setActivePosterIndex] = useState(null)

  useEffect(() => {
    const loadPosters = async () => {
      const { data } = await listPosterUrls()
      setPosters(data || [])
    }
    loadPosters()
  }, [])

  const visiblePosters = posters.slice(0, limit)

  return (
    <section id="past-events" className="w-full bg-[#fffaf0] px-4 py-16 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">Past Events</p>
            <h2 className="mt-2 text-3xl font-bold text-gray-900 md:text-4xl">Event posters gallery</h2>
          </div>

          {showViewAll && (
            <Link
              to="/past-events"
              className="inline-flex items-center justify-center rounded-full border border-amber-500 px-5 py-2.5 text-sm font-semibold text-amber-700 transition hover:bg-amber-500 hover:text-white"
            >
              View all posters
            </Link>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visiblePosters.map((poster, index) => (
            <button
              key={poster.id}
              type="button"
              onClick={() => setActivePosterIndex(index)}
              className="overflow-hidden rounded-[28px] border border-amber-100 bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img src={poster.image} alt="Past event poster" className="h-72 w-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {activePosterIndex !== null && (
        <PosterLightbox
          posters={visiblePosters}
          initialIndex={activePosterIndex}
          onClose={() => setActivePosterIndex(null)}
        />
      )}
    </section>
  )
}

export default PastEventPosters
