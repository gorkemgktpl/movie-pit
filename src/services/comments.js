import { readJSON, writeJSON, createId } from './storage.js'
import { seedComments } from '../data/seedReviews.js'

const KEY = 'comments'

function getAll() {
  const stored = readJSON(KEY, null)
  if (stored === null) {
    writeJSON(KEY, seedComments)
    return seedComments
  }
  return stored
}

export function getComments(reviewId) {
  return getAll()
    .filter((c) => c.reviewId === reviewId)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
}

export function addComment(reviewId, { author, text }) {
  const comment = {
    id: createId('c'),
    reviewId,
    author: author.trim() || 'Anonim',
    text: text.trim(),
    createdAt: new Date().toISOString(),
  }
  writeJSON(KEY, [...getAll(), comment])
  return comment
}

export function deleteComment(id) {
  writeJSON(KEY, getAll().filter((c) => c.id !== id))
}

// İnceleme silinince yorumları da temizlenir
export function deleteCommentsForReview(reviewId) {
  writeJSON(KEY, getAll().filter((c) => c.reviewId !== reviewId))
}
