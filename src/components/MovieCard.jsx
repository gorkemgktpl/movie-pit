import { Link } from 'react-router-dom'
import Poster from './Poster.jsx'
import { getReviewByTmdbId } from '../data/reviews.js'

// TMDB filmi için küçük, tıklanabilir kart. Blogda incelemesi varsa rozet gösterir.
export default function MovieCard({ movie }) {
  const reviewed = getReviewByTmdbId(movie.tmdbId)
  return (
    <Link to={`/film/${movie.tmdbId}`} className="group flex flex-col gap-1">
      <div className="relative overflow-hidden rounded-lg">
        <Poster
          path={movie.posterPath}
          title={movie.title}
          size="w185"
          className="transition duration-300 group-hover:scale-105"
        />
        {reviewed && (
          <span className="absolute top-1.5 left-1.5 rounded bg-pit-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">
            İncelendi
          </span>
        )}
      </div>
      <span className="line-clamp-1 text-xs group-hover:text-pit-500">{movie.title}</span>
      {movie.year && <span className="text-[11px] text-night-500">{movie.year}</span>}
    </Link>
  )
}
