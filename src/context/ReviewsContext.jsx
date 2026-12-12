import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import * as reviewService from '../services/reviews.js'
import { deleteCommentsForReview } from '../services/comments.js'
import { getMovieDetails, isTmdbConfigured } from '../services/tmdb.js'

const ReviewsContext = createContext(null)

export function ReviewsProvider({ children }) {
  const [reviews, setReviews] = useState(() => reviewService.getReviews())

  const refresh = useCallback(() => setReviews(reviewService.getReviews()), [])

  const createReview = useCallback((data) => {
    const review = reviewService.createReview(data)
    refresh()
    return review
  }, [refresh])

  const updateReview = useCallback((id, changes) => {
    const review = reviewService.updateReview(id, changes)
    refresh()
    return review
  }, [refresh])

  const deleteReview = useCallback((id) => {
    reviewService.deleteReview(id)
    deleteCommentsForReview(id)
    refresh()
  }, [refresh])

  // Afişi olmayan ama tmdbId'si olan incelemeleri TMDB'den tamamla (örnek veriler gibi)
  useEffect(() => {
    if (!isTmdbConfigured) return
    const missing = reviews.filter((r) => r.tmdbId && !r.posterPath)
    if (missing.length === 0) return
    const controller = new AbortController()
    Promise.allSettled(
      missing.map(async (r) => {
        const movie = await getMovieDetails(r.tmdbId, { signal: controller.signal })
        reviewService.updateReview(
          r.id,
          { posterPath: movie.posterPath, backdropPath: movie.backdropPath },
          { touch: false },
        )
      }),
    ).then(() => {
      if (!controller.signal.aborted) refresh()
    })
    return () => controller.abort()
    // Yalnızca ilk yüklemede çalışsın
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const value = useMemo(
    () => ({ reviews, createReview, updateReview, deleteReview, refresh }),
    [reviews, createReview, updateReview, deleteReview, refresh],
  )

  return <ReviewsContext.Provider value={value}>{children}</ReviewsContext.Provider>
}

export function useReviews() {
  const ctx = useContext(ReviewsContext)
  if (!ctx) throw new Error('useReviews, ReviewsProvider içinde kullanılmalı')
  return ctx
}
