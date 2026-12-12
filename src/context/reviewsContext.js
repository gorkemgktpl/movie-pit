import { createContext } from 'react'

// Context nesnesi ayrı dosyada: provider dosyası yalnızca bileşen dışa aktarır,
// böylece geliştirmede canlı yenileme (Fast Refresh) context'i bozmaz.
export const ReviewsContext = createContext(null)
