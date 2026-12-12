import { Link, useParams } from 'react-router-dom'
import useMovieDetails from '../hooks/useMovieDetails.js'
import { getReviewByTmdbId } from '../data/reviews.js'
import { imageUrl } from '../services/tmdb.js'
import Poster from '../components/Poster.jsx'
import StarRating from '../components/StarRating.jsx'
import GenreBadge from '../components/GenreBadge.jsx'
import TrailerCard from '../components/TrailerCard.jsx'
import MovieExtras from '../components/MovieExtras.jsx'
import { formatRuntime } from '../utils/format.js'

function Message({ title, children }) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <h1 className="font-display text-5xl tracking-wide">{title}</h1>
      {children}
      <Link to="/" className="text-pit-500 hover:underline">
        Ana sayfaya dön
      </Link>
    </div>
  )
}

// Blogda bu filmin incelemesi varsa gösterilen kart
function BlogReviewCard({ review }) {
  return (
    <Link
      to={`/inceleme/${review.id}`}
      className="group flex flex-col gap-3 rounded-xl border border-pit-500/40 bg-pit-500/5 p-5 transition hover:border-pit-500"
    >
      <span className="text-xs font-semibold uppercase tracking-widest text-pit-500">Movie Pit incelemesi</span>
      <h3 className="font-display text-3xl leading-none tracking-wide">{review.title}</h3>
      <StarRating value={review.rating} size="text-xl" />
      <p className="text-sm text-night-600 dark:text-night-400">{review.summary}</p>
      <span className="text-sm font-medium text-pit-500 group-hover:underline">İncelemeyi oku →</span>
    </Link>
  )
}

export default function MovieDetail() {
  const { id } = useParams()
  const tmdbId = /^\d+$/.test(id) ? Number(id) : null
  const details = useMovieDetails(tmdbId)
  const review = tmdbId ? getReviewByTmdbId(tmdbId) : null

  if (!tmdbId || details.code === 404) {
    return <Message title="Film bulunamadı" />
  }
  if (details.status === 'disabled') {
    return (
      <Message title="Film bilgileri kullanılamıyor">
        <p className="text-night-500">TMDB anahtarı tanımlı olmadığı için film bilgileri yüklenemiyor.</p>
      </Message>
    )
  }
  if (details.status === 'error') {
    return (
      <Message title="Bir sorun oluştu">
        <p className="text-night-500">{details.message}</p>
      </Message>
    )
  }
  if (details.status === 'loading') {
    return (
      <div className="grid animate-pulse gap-6 sm:grid-cols-[220px_1fr]" aria-label="Yükleniyor">
        <div className="aspect-[2/3] rounded-lg bg-night-200 dark:bg-night-900" />
        <div className="flex flex-col justify-end gap-3">
          <div className="h-12 w-2/3 rounded bg-night-200 dark:bg-night-900" />
          <div className="h-4 w-1/2 rounded bg-night-200 dark:bg-night-900" />
        </div>
      </div>
    )
  }

  const { movie } = details
  const backdrop = imageUrl(movie.backdropPath, 'w1280')
  const showOriginal = movie.originalTitle && movie.originalTitle !== movie.title

  return (
    <article className="flex flex-col gap-10">
      <header className="relative -mx-4 -mt-8 overflow-hidden px-4 pt-8 pb-8 sm:rounded-b-2xl">
        {backdrop && (
          <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-night-50 to-transparent dark:from-night-950" />
        <div className="relative grid gap-6 sm:grid-cols-[220px_1fr]">
          <Poster path={movie.posterPath} title={movie.title} className="mx-auto max-w-[220px] shadow-xl" />
          <div className="flex flex-col justify-end gap-3">
            <div className="flex flex-wrap gap-1">
              {movie.genres.map((g) => <GenreBadge key={g} genre={g} />)}
            </div>
            <h1 className="font-display text-5xl leading-none tracking-wide sm:text-6xl">
              {movie.title}{' '}
              {movie.year && (
                <span className="align-middle font-sans text-xl font-normal tracking-normal text-night-500 sm:text-2xl">
                  ({movie.year})
                </span>
              )}
            </h1>
            {showOriginal && <p className="text-sm text-night-500">{movie.originalTitle}</p>}
            {movie.tagline && <p className="italic text-night-600 dark:text-night-400">“{movie.tagline}”</p>}
            <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-night-600 dark:text-night-400">
              {movie.director && (
                <div>
                  <dt className="inline">Yönetmen: </dt>
                  <dd className="inline font-medium text-night-900 dark:text-night-100">{movie.director}</dd>
                </div>
              )}
              {movie.runtime > 0 && <div>{formatRuntime(movie.runtime)}</div>}
              {movie.countries.length > 0 && <div>{movie.countries.slice(0, 2).join(', ')}</div>}
            </dl>
            {movie.voteCount > 0 && (
              <p className="text-sm">
                <span className="font-semibold text-amber-400">★ {movie.voteAverage.toFixed(1)}</span>
                <span className="text-night-500"> / 10 · TMDB, {movie.voteCount.toLocaleString('tr-TR')} oy</span>
              </p>
            )}
          </div>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_300px]">
        <div className="flex flex-col gap-8">
          <section className="flex flex-col gap-3">
            <h2 className="font-display text-3xl tracking-wide">Özet</h2>
            <p className="leading-relaxed text-night-700 dark:text-night-300">
              {movie.overview || 'Bu film için özet bulunmuyor.'}
            </p>
          </section>
          {review ? (
            <BlogReviewCard review={review} />
          ) : (
            <p className="rounded-xl border border-dashed border-night-300 p-5 text-sm text-night-500 dark:border-night-700">
              Bu film henüz Movie Pit’te incelenmedi.
            </p>
          )}
        </div>
        <aside className="self-start lg:sticky lg:top-20">
          <TrailerCard details={details} />
        </aside>
      </div>

      <MovieExtras details={details} />
    </article>
  )
}
