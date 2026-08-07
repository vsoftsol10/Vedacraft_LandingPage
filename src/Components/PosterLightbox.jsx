import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

const PosterLightbox = ({ posters, initialIndex, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex ?? 0)

  useEffect(() => {
    setCurrentIndex(initialIndex ?? 0)
  }, [initialIndex])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') setCurrentIndex((prev) => (prev + 1) % posters.length)
      if (event.key === 'ArrowLeft') setCurrentIndex((prev) => (prev - 1 + posters.length) % posters.length)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose, posters.length])

  if (!posters.length) return null

  const currentPoster = posters[currentIndex]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 px-4 py-6">
      <div className="relative flex h-full w-full max-w-5xl flex-col items-center justify-center">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-2 top-2 z-10 rounded-full bg-white/90 p-2 text-gray-800 shadow-md transition hover:bg-white"
          aria-label="Close gallery"
        >
          <X size={20} />
        </button>

        <div className="relative flex w-full items-center justify-center">
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev - 1 + posters.length) % posters.length)}
            className="mr-2 rounded-full bg-white/90 p-2 text-gray-800 shadow-md transition hover:bg-white sm:mr-4"
            aria-label="Previous poster"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="flex max-h-[80vh] w-full items-center justify-center">
            <img
              src={currentPoster.image}
              alt="Event poster"
              className="max-h-[80vh] w-full max-w-full object-contain"
            />
          </div>

          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % posters.length)}
            className="ml-2 rounded-full bg-white/90 p-2 text-gray-800 shadow-md transition hover:bg-white sm:ml-4"
            aria-label="Next poster"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="mt-4 text-center text-sm text-white">
          <p className="font-semibold">{currentIndex + 1} / {posters.length}</p>
        </div>
      </div>
    </div>
  )
}

export default PosterLightbox
