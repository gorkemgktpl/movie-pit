import { useEffect, useState } from 'react'
import { getMovieDetails, imageUrl, isTmdbConfigured } from '../services/tmdb.js'
import Poster from './Poster.jsx'

// TMDB'den oyuncular, fragman ve benzer filmler
export default function MovieExtras({ tmdbId }) {
  const [state, setState] = useState({ status: 'loading', movie: null })

  useEffect(() => {
    if (!isTmdbConfigured || !tmdbId) return
    const controller = new AbortController()
    getMovieDetails(tmdbId, { signal: controller.signal })
      .then((movie) => setState({ status: 'done', movie }))
      .catch((err) => {
        if (err.name !== 'AbortError') setState({ status: 'error', movie: null, message: err.message })
      })
    return () => controller.abort()
  }, [tmdbId])

  if (!isTmdbConfigured || !tmdbId) return null
  if (state.status === 'loading') {
    return <div className="h-40 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-900" />
  }
  if (state.status === 'error') {
    return <p className="text-sm text-zinc-500">Film bilgileri yüklenemedi: {state.message}</p>
  }

  const { movie } = state
  return (
    <div className="flex flex-col gap-10">
      {movie.trailerKey && (
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-3xl tracking-wide">Fragman</h2>
          <div className="aspect-video overflow-hidden rounded-xl">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${movie.trailerKey}`}
              title={`${movie.title} fragmanı`}
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {movie.cast.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-3xl tracking-wide">Oyuncular</h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {movie.cast.map((c) => (
              <li key={c.id} className="flex items-center gap-3">
                {c.profilePath ? (
                  <img
                    src={imageUrl(c.profilePath, 'w185')}
                    alt={c.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-12 w-12 rounded-full bg-zinc-300 dark:bg-zinc-800" />
                )}
                <div className="text-sm leading-tight">
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-zinc-500">{c.character}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {movie.similar.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="font-display text-3xl tracking-wide">Benzer filmler</h2>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {movie.similar.map((m) => (
              <li key={m.tmdbId} className="flex flex-col gap-1">
                <Poster path={m.posterPath} title={m.title} size="w185" />
                <span className="line-clamp-1 text-xs">{m.title}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
