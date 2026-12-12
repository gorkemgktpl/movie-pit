import { useContext } from 'react'
import { ReviewsContext } from '../context/reviewsContext.js'

export default function useReviews() {
  const ctx = useContext(ReviewsContext)
  if (!ctx) throw new Error('useReviews, ReviewsProvider içinde kullanılmalı')
  return ctx
}
