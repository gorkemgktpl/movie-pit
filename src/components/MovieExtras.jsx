import { imageUrl } from '../services/tmdb.js'
import Poster from './Poster.jsx'

// TMDB'den oyuncular ve benzer filmler (fragman yan alanda, TrailerCard'da)
export default function MovieExtras({ details }) {
  if (details.status === 'disabled') return null
  if (details.status === 'loading') {
    return <div className="h-40 animate-pulse rounded-xl bg-zinc-200 dark:bg-zinc-900" />
  }
  if (details.status === 'error') {
    return <p className="text-sm text-zinc-500">Film bilgileri yüklenemedi: {details.message}</p>
  }

  const { movie } = details
  return (
    <div className="flex flex-col gap-10">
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
