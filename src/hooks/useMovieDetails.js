import { useEffect, useState } from 'react'
import { getMovieDetails, isTmdbConfigured } from '../services/tmdb.js'

// TMDB film detayını bir kez çeker; aynı sayfadaki fragman, oyuncular ve
// benzer filmler bölümleri bu tek sonucu paylaşır.
export default function useMovieDetails(tmdbId) {
  const enabled = isTmdbConfigured && Boolean(tmdbId)
  const [state, setState] = useState({ status: 'loading', movie: null, message: '', tmdbId })

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    getMovieDetails(tmdbId, { signal: controller.signal })
      .then((movie) => setState({ status: 'done', movie, message: '', tmdbId }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', movie: null, message: err.message, code: err.status, tmdbId })
      })
    return () => controller.abort()
  }, [tmdbId, enabled])

  if (!enabled) return { status: 'disabled', movie: null, message: '' }
  // Başka bir filme geçildiyse eski sonucu gösterme
  if (state.tmdbId !== tmdbId) return { status: 'loading', movie: null, message: '' }
  return state
}
