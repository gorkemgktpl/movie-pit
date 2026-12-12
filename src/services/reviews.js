import { readJSON, writeJSON, createId } from './storage.js'
import { seedReviews } from '../data/seedReviews.js'

const KEY = 'reviews'

// İlk açılışta (anahtar hiç yoksa) örnek incelemeleri yükler.
// Kullanıcı tüm incelemeleri silerse boş liste korunur, örnekler geri gelmez.
export function getReviews() {
  const stored = readJSON(KEY, null)
  if (stored === null) {
    writeJSON(KEY, seedReviews)
    return seedReviews
  }
  return stored
}

export function getReview(id) {
  return getReviews().find((r) => r.id === id) ?? null
}

export function createReview(data) {
  const now = new Date().toISOString()
  const review = { ...data, id: createId('r'), createdAt: now, updatedAt: now }
  let reviews = getReviews()
  // Yalnızca bir inceleme öne çıkan olabilir
  if (review.featured) reviews = reviews.map((r) => ({ ...r, featured: false }))
  writeJSON(KEY, [review, ...reviews])
  return review
}

// touch: false ise "son güncelleme" tarihi değişmez (ör. afişin otomatik eklenmesi)
export function updateReview(id, changes, { touch = true } = {}) {
  let updated = null
  const reviews = getReviews().map((r) => {
    if (r.id === id) {
      updated = { ...r, ...changes, id, updatedAt: touch ? new Date().toISOString() : r.updatedAt }
      return updated
    }
    return changes.featured ? { ...r, featured: false } : r
  })
  writeJSON(KEY, reviews)
  return updated
}

export function deleteReview(id) {
  writeJSON(KEY, getReviews().filter((r) => r.id !== id))
}

export function resetReviews() {
  writeJSON(KEY, seedReviews)
  return seedReviews
}

// Keşfet sayfası için arama, filtre ve sıralama
export function filterReviews(reviews, { query = '', genre = '', minRating = 0, sort = 'newest' } = {}) {
  const q = query.trim().toLocaleLowerCase('tr')
  const result = reviews.filter((r) => {
    const haystack = [r.movieTitle, r.title, r.director, ...(r.tags ?? [])]
      .join(' ')
      .toLocaleLowerCase('tr')
    return (
      (!q || haystack.includes(q)) &&
      (!genre || r.genres?.includes(genre)) &&
      r.rating >= minRating
    )
  })
  const sorters = {
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
    rating: (a, b) => b.rating - a.rating,
    title: (a, b) => a.movieTitle.localeCompare(b.movieTitle, 'tr'),
  }
  return result.sort(sorters[sort] ?? sorters.newest)
}

export function getAllGenres(reviews) {
  return [...new Set(reviews.flatMap((r) => r.genres ?? []))].sort((a, b) => a.localeCompare(b, 'tr'))
}
