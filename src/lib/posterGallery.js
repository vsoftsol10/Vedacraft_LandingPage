const STORAGE_KEY = 'vedacraft-event-posters'

const defaultPosters = [
  {
    id: 'default-1',
    image:
      'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'default-2',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'default-3',
    image:
      'https://images.unsplash.com/photo-1517048676732-d65bc937f337?auto=format&fit=crop&w=1200&q=80',
  },
]

export const getStoredPosters = () => {
  if (typeof window === 'undefined') return defaultPosters

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY)
    if (!storedValue) return defaultPosters

    const parsed = JSON.parse(storedValue)
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultPosters
  } catch {
    return defaultPosters
  }
}

export const saveStoredPosters = (posters) => {
  if (typeof window === 'undefined') return
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posters))
}

export const createPosterEntry = (image) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  image,
})
