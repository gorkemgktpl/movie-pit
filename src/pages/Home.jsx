import { Link } from 'react-router-dom'
import { reviews } from '../data/reviews.js'
import Poster from '../components/Poster.jsx'
import StarRating from '../components/StarRating.jsx'
import GenreBadge from '../components/GenreBadge.jsx'
import ReviewCard from '../components/ReviewCard.jsx'
import { imageUrl } from '../services/tmdb.js'
import { formatDate } from '../utils/format.js'

function FeaturedReview({ review }) {
  const backdrop = imageUrl(review.backdropPath, 'w1280')
  return (
    <Link
      to={`/inceleme/${review.id}`}
      aria-label={`Öne çıkan inceleme: ${review.title}`}
      className="group relative block overflow-hidden rounded-2xl bg-night-900 text-white ring-1 ring-transparent transition duration-300 hover:shadow-2xl hover:shadow-pit-500/20 hover:ring-pit-500/60 focus-visible:ring-pit-500"
    >
      {backdrop && (
        <img
          src={backdrop}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-55"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-night-950 via-night-950/80 to-transparent" />
      <div className="relative grid gap-8 p-6 sm:grid-cols-[200px_1fr] sm:p-10">
        <div className="hidden sm:block">
          <Poster
            path={review.posterPath}
            title={review.movieTitle}
            size="w342"
            className="shadow-2xl transition duration-300 group-hover:-translate-y-1 group-hover:rotate-[-1deg]"
          />
        </div>
        <div className="flex flex-col justify-center gap-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-pit-500">Öne çıkan inceleme</span>
          <h1 className="font-display text-5xl leading-none tracking-wide sm:text-6xl">{review.title}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-night-300">
            <span className="font-semibold text-white">
              {review.movieTitle} ({review.year})
            </span>
            <span className="text-night-400">{review.originalTitle}</span>
            <span>·</span>
            <span>{review.director}</span>
            <StarRating value={review.rating} />
          </div>
          <p className="max-w-2xl text-night-300">{review.summary}</p>
          <div className="flex flex-wrap gap-1">
            {review.genres?.map((g) => <GenreBadge key={g} genre={g} />)}
          </div>
          {/* Tüm alan bağlantı olduğu için bu yalnızca görsel bir ipucu */}
          <span className="mt-2 w-fit rounded-md bg-pit-500 px-4 py-2 text-sm font-medium transition group-hover:bg-pit-600">
            İncelemeyi oku <span className="inline-block transition group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function Home() {
  const sorted = [...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt))
  const featured = sorted.find((r) => r.featured) ?? sorted[0]
  const latest = sorted.filter((r) => r.id !== featured.id)
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  return (
    <div className="flex flex-col gap-12">
      <FeaturedReview review={featured} />

      <section className="grid grid-cols-3 gap-4 text-center">
        {[
          { label: 'İnceleme', value: reviews.length },
          { label: 'Ortalama puan', value: average.toFixed(1) },
          { label: 'Son inceleme', value: formatDate(sorted[0].createdAt) },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-night-200 p-4 dark:border-night-800">
            <div className="font-display text-3xl tracking-wide">{s.value}</div>
            <div className="text-xs text-night-500">{s.label}</div>
          </div>
        ))}
      </section>

      {latest.length > 0 && (
        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-3xl tracking-wide">Son incelemeler</h2>
            <Link to="/kesfet" className="text-sm text-pit-500 hover:underline">
              Tümünü gör →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {latest.slice(0, 10).map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
