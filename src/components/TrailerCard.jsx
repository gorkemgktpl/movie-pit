// Yan alanda küçük fragman kutusu
export default function TrailerCard({ details }) {
  if (details.status === 'disabled' || details.status === 'error') return null
  if (details.status === 'loading') {
    return <div className="aspect-video animate-pulse rounded-lg bg-night-200 dark:bg-night-900" />
  }
  const { movie } = details
  if (!movie.trailerKey) return null
  return (
    <div>
      <h3 className="mb-2 font-semibold">🎬 Fragman</h3>
      <div className="aspect-video overflow-hidden rounded-lg shadow-md">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${movie.trailerKey}`}
          title={`${movie.title} fragmanı`}
          loading="lazy"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
