import { useEffect, useState } from 'react'

// Değer değişmeyi bıraktıktan `delay` ms sonra güncellenir (arama kutusu için)
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}
