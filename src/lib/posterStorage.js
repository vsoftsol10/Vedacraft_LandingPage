import { supabase } from './supabaseClient'

const BUCKET = import.meta.env.VITE_SUPABASE_POSTER_BUCKET || 'posters'

const toPublicUrl = (path) => {
  const { data, error } = supabase.storage.from(BUCKET).getPublicUrl(path)
  if (error || !data?.publicUrl) return null
  return data.publicUrl
}

const normalizeFileName = (fileName) => {
  return `${Date.now()}-${fileName.replace(/[^a-zA-Z0-9_.-]/g, '_')}`
}

export const listPosterUrls = async () => {
  const { data, error } = await supabase.storage.from(BUCKET).list('', {
    limit: 100,
    offset: 0,
    sortBy: { column: 'name', order: 'desc' },
  })

  if (error) return { data: [], error }

  const posters = (data || [])
    .map((file) => ({
      id: file.name,
      image: toPublicUrl(file.name),
    }))
    .filter((poster) => poster.image)

  return { data: posters, error: null }
}

export const uploadPosterFile = async (file) => {
  const filePath = normalizeFileName(file.name)
  const { data, error } = await supabase.storage.from(BUCKET).upload(filePath, file, {
    cacheControl: '3600',
    upsert: false,
  })

  if (error) return { data: null, error }

  return {
    data: {
      id: filePath,
      image: toPublicUrl(filePath),
    },
    error: null,
  }
}

export const deletePosterFile = async (path) => {
  const { error } = await supabase.storage.from(BUCKET).remove([path])
  return { error }
}
