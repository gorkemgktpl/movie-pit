import { readJSON, writeJSON } from './storage.js'

const KEY = 'watchlist'

// Kayıt: { tmdbId, title, year, posterPath, addedAt, watched }
export function getWatchlist() {
  return readJSON(KEY, [])
}

export function isInWatchlist(tmdbId) {
  return getWatchlist().some((m) => m.tmdbId === tmdbId)
}

export function addToWatchlist(movie) {
  const list = getWatchlist()
  if (list.some((m) => m.tmdbId === movie.tmdbId)) return list
  const next = [{ ...movie, watched: false, addedAt: new Date().toISOString() }, ...list]
  writeJSON(KEY, next)
  return next
}

export function removeFromWatchlist(tmdbId) {
  const next = getWatchlist().filter((m) => m.tmdbId !== tmdbId)
  writeJSON(KEY, next)
  return next
}

export function toggleWatched(tmdbId) {
  const next = getWatchlist().map((m) => (m.tmdbId === tmdbId ? { ...m, watched: !m.watched } : m))
  writeJSON(KEY, next)
  return next
}
