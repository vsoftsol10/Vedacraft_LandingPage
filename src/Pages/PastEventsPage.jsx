import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PosterLightbox from '../Components/PosterLightbox'
import { listPosterUrls } from '../lib/posterStorage'

const PastEventsPage = () => {
  const [posters, setPosters] = useState([])
  const [activePosterIndex, setActivePosterIndex] = useState(null)

  useEffect(() => {
    const loadPosters = async () => {
      const { data } = await listPosterUrls()
      setPosters(data || [])
    }
    loadPosters()
  }, [])

  return (
    <div className="min-h-screen bg-[#fffaf0] text-gray-900">
      <Navbar />

      <main className="mx-auto flex max-w-7xl flex-col px-4 py-12 md:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">Past Events</p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">Poster gallery</h1>
            <p className="mt-3 max-w-2xl text-lg text-gray-600">
              Add or remove poster images here. The gallery on the home page will update automatically.
            </p>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-900 hover:text-white"
          >
            Back to home
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {posters.map((poster, index) => (
            <button
              key={poster.id}
              type="button"
              onClick={() => setActivePosterIndex(index)}
              className="overflow-hidden rounded-[28px] border border-amber-100 bg-white text-left shadow-sm"
            >
              <img src={poster.image} alt="Event poster" className="h-72 w-full object-cover" />
            </button>
          ))}
        </div>
      </main>

      {activePosterIndex !== null && (
        <PosterLightbox
          posters={posters}
          initialIndex={activePosterIndex}
          onClose={() => setActivePosterIndex(null)}
        />
      )}

      <Footer />
    </div>
  )
}

export default PastEventsPage
