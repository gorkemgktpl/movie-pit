import { Link, useNavigate, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import { useReviews } from '../context/ReviewsContext.jsx'
import Poster from '../components/Poster.jsx'
import StarRating from '../components/StarRating.jsx'
import GenreBadge from '../components/GenreBadge.jsx'
import SpoilerGuard from '../components/SpoilerGuard.jsx'
import CommentSection from '../components/CommentSection.jsx'
import MovieExtras from '../components/MovieExtras.jsx'
import { imageUrl } from '../services/tmdb.js'
import { formatDate, formatRuntime, readingTime } from '../utils/format.js'

export default function ReviewDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { reviews, deleteReview } = useReviews()
  const review = reviews.find((r) => r.id === id)

  if (!review) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-5xl">İnceleme bulunamadı</h1>
        <Link to="/" className="text-pit-500 hover:underline">
          Ana sayfaya dön
        </Link>
      </div>
    )
  }

  function handleDelete() {
    if (window.confirm(`"${review.title}" incelemesi ve yorumları silinsin mi? Bu işlem geri alınamaz.`)) {
      deleteReview(review.id)
      navigate('/')
    }
  }

  const backdrop = imageUrl(review.backdropPath, 'w1280')

  return (
    <article className="flex flex-col gap-10">
      {/* Başlık alanı */}
      <header className="relative -mx-4 -mt-8 overflow-hidden px-4 pt-8 pb-8 sm:rounded-b-2xl">
        {backdrop && (
          <img src={backdrop} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-50 to-transparent dark:from-zinc-950" />
        <div className="relative grid gap-6 sm:grid-cols-[220px_1fr]">
          <Poster path={review.posterPath} title={review.movieTitle} className="mx-auto max-w-[220px] shadow-xl" />
          <div className="flex flex-col justify-end gap-3">
            <div className="flex flex-wrap gap-1">
              {review.genres?.map((g) => <GenreBadge key={g} genre={g} />)}
            </div>
            <h1 className="font-display text-5xl leading-none tracking-wide sm:text-6xl">{review.title}</h1>
            <p className="text-lg">
              <span className="font-semibold">{review.movieTitle}</span>{' '}
              <span className="text-zinc-500">({review.year})</span>
            </p>
            <dl className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              {review.director && (
                <div>
                  <dt className="inline">Yönetmen: </dt>
                  <dd className="inline font-medium text-zinc-900 dark:text-zinc-100">{review.director}</dd>
                </div>
              )}
              {review.runtime > 0 && <div>{formatRuntime(review.runtime)}</div>}
              <div>{formatDate(review.createdAt)}</div>
              <div>{readingTime(review.content)} dk okuma</div>
            </dl>
            <StarRating value={review.rating} size="text-2xl" />
            <div className="flex gap-2">
              <Link
                to={`/inceleme/${review.id}/duzenle`}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:border-pit-500 dark:border-zinc-700"
              >
                Düzenle
              </Link>
              <button
                type="button"
                onClick={handleDelete}
                className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:border-pit-500 hover:text-pit-500 dark:border-zinc-700"
              >
                Sil
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-10 lg:grid-cols-[1fr_260px]">
        <SpoilerGuard active={review.hasSpoiler}>
          <div className="prose prose-zinc max-w-none dark:prose-invert prose-headings:font-display prose-headings:tracking-wide prose-h2:text-3xl">
            <p className="lead">{review.summary}</p>
            <Markdown>{review.content}</Markdown>
          </div>
        </SpoilerGuard>

        <aside className="flex flex-col gap-6 text-sm">
          {review.pros?.length > 0 && (
            <div>
              <h3 className="mb-2 font-semibold text-emerald-600 dark:text-emerald-400">👍 Artılar</h3>
              <ul className="flex flex-col gap-1">
                {review.pros.map((p) => <li key={p}>+ {p}</li>)}
              </ul>
            </div>
          )}
          {review.cons?.length > 0 && (
            <div>
              <h3 className="mb-2 font-semibold text-rose-600 dark:text-rose-400">👎 Eksiler</h3>
              <ul className="flex flex-col gap-1">
                {review.cons.map((c) => <li key={c}>− {c}</li>)}
              </ul>
            </div>
          )}
          {review.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {review.tags.map((t) => (
                <Link
                  key={t}
                  to={`/kesfet?q=${encodeURIComponent(t)}`}
                  className="rounded bg-zinc-200 px-2 py-0.5 text-xs hover:text-pit-500 dark:bg-zinc-800"
                >
                  #{t}
                </Link>
              ))}
            </div>
          )}
        </aside>
      </div>

      <MovieExtras tmdbId={review.tmdbId} />

      <div className="max-w-3xl">
        <CommentSection key={review.id} reviewId={review.id} />
      </div>
    </article>
  )
}
