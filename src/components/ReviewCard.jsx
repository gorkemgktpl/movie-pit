import { Link } from 'react-router-dom'
import Poster from './Poster.jsx'
import StarRating from './StarRating.jsx'
import GenreBadge from './GenreBadge.jsx'

export default function ReviewCard({ review }) {
  return (
    <Link
      to={`/inceleme/${review.id}`}
      className="group flex flex-col gap-3 rounded-xl p-2 transition hover:bg-night-100 dark:hover:bg-night-900"
    >
      <div className="overflow-hidden rounded-lg">
        <Poster
          path={review.posterPath}
          title={review.movieTitle}
          size="w342"
          className="transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col gap-1.5 px-1">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-semibold leading-tight">{review.movieTitle}</h3>
          <span className="text-xs text-night-500">{review.year}</span>
        </div>
        <StarRating value={review.rating} size="text-sm" />
        <p className="line-clamp-2 text-sm text-night-600 dark:text-night-400">{review.summary}</p>
        <div className="flex flex-wrap gap-1">
          {review.genres?.slice(0, 2).map((g) => <GenreBadge key={g} genre={g} />)}
        </div>
      </div>
    </Link>
  )
}
