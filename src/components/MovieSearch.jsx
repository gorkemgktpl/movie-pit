import { useEffect, useState } from 'react'
import useDebounce from '../hooks/useDebounce.js'
import { getMovieDetails, imageUrl, searchMovies } from '../services/tmdb.js'

// TMDB'de film arar; seçilen filmin detaylarını onSelect ile forma verir
export default function MovieSearch({ onSelect }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [status, setStatus] = useState('idle') // idle | loading | error | selecting
  const [error, setError] = useState('')
  const [open, setOpen] = useState(false)
  const debounced = useDebounce(query)
  // Kısa sorguda eski sonuçları gösterme (state'i effect içinde sıfırlamak yerine türetilir)
  const visible = debounced.trim().length >= 2 ? results : []

  useEffect(() => {
    if (debounced.trim().length < 2) return
    const controller = new AbortController()
    searchMovies(debounced, { signal: controller.signal })
      .then((r) => {
        setResults(r.slice(0, 8))
        setStatus('idle')
        setOpen(true)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        setError(err.message)
        setStatus('error')
      })
    return () => controller.abort()
  }, [debounced])

  async function handleSelect(movie) {
    setOpen(false)
    setStatus('selecting')
    try {
      const details = await getMovieDetails(movie.tmdbId)
      onSelect(details)
      setQuery('')
      setResults([])
      setStatus('idle')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  return (
    <div className="relative">
      <input
        type="search"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value)
          setStatus(e.target.value.trim().length >= 2 ? 'loading' : 'idle')
        }}
        onFocus={() => visible.length && setOpen(true)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        placeholder="Film adı yazın, ör. Matrix"
        aria-label="TMDB'de film ara"
        className="w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 outline-none focus:border-pit-500 dark:border-zinc-700"
      />
      <div className="mt-1 h-4 text-xs text-zinc-500">
        {status === 'loading' && 'Aranıyor…'}
        {status === 'selecting' && 'Film bilgileri getiriliyor…'}
        {status === 'error' && <span className="text-pit-500">{error}</span>}
        {status === 'idle' && open && debounced.length >= 2 && visible.length === 0 && 'Sonuç bulunamadı.'}
      </div>

      {open && visible.length > 0 && (
        <ul className="absolute z-20 mt-1 max-h-96 w-full overflow-auto rounded-lg border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
          {visible.map((m) => (
            <li key={m.tmdbId}>
              <button
                type="button"
                onClick={() => handleSelect(m)}
                className="flex w-full items-center gap-3 px-3 py-2 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800"
              >
                {m.posterPath ? (
                  <img src={imageUrl(m.posterPath, 'w92')} alt="" className="h-14 w-10 rounded object-cover" />
                ) : (
                  <div className="h-14 w-10 rounded bg-zinc-300 dark:bg-zinc-700" />
                )}
                <span className="flex flex-col">
                  <span className="font-medium">{m.title}</span>
                  <span className="text-xs text-zinc-500">
                    {m.year ?? 'Tarih yok'}
                    {m.originalTitle !== m.title && ` · ${m.originalTitle}`}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
