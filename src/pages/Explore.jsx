import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allGenres, filterReviews } from '../data/reviews.js'
import ReviewCard from '../components/ReviewCard.jsx'

const SORTS = [
  ['newest', 'En yeni'],
  ['oldest', 'En eski'],
  ['rating', 'En yüksek puan'],
  ['title', 'Film adı (A-Z)'],
]

const RATINGS = [
  [0, 'Tüm puanlar'],
  [3, '3+ yıldız'],
  [4, '4+ yıldız'],
  [4.5, '4.5+ yıldız'],
]

const selectCls =
  'rounded-md border border-night-300 bg-night-50 px-3 py-2 text-sm outline-none focus:border-pit-500 dark:border-night-700 dark:bg-night-950'

export default function Explore() {
  // Filtreler adres çubuğunda tutulur: paylaşılabilir ve geri tuşuyla çalışır (ör. /kesfet?q=nolan&tur=Dram)
  const [params, setParams] = useSearchParams()
  const filters = {
    query: params.get('q') ?? '',
    genre: params.get('tur') ?? '',
    minRating: Number(params.get('puan') ?? 0),
    sort: params.get('sirala') ?? 'newest',
  }

  function update(key, value, defaultValue = '') {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value === defaultValue || value === '') next.delete(key)
        else next.set(key, value)
        return next
      },
      { replace: key === 'q' }, // her harf için geçmişe kayıt eklenmesin
    )
  }

  const results = useMemo(
    () => filterReviews(filters),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [filters.query, filters.genre, filters.minRating, filters.sort],
  )
  const hasFilters = filters.query || filters.genre || filters.minRating > 0

  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <h1 className="font-display text-5xl tracking-wide">İncelemeler</h1>
        <p className="text-night-500">Blogdaki tüm incelemeler arasında film adı, yönetmen veya etiketle ara.</p>
      </header>

      <div className="flex flex-col gap-4">
        <input
          type="search"
          value={filters.query}
          onChange={(e) => update('q', e.target.value)}
          placeholder="Ara: film, yönetmen, etiket…"
          aria-label="İncelemelerde ara"
          className="w-full rounded-md border border-night-300 bg-transparent px-4 py-3 outline-none focus:border-pit-500 dark:border-night-700"
        />

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Puan filtresi"
            className={selectCls}
            value={filters.minRating}
            onChange={(e) => update('puan', e.target.value, '0')}
          >
            {RATINGS.map(([v, label]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>
          <select
            aria-label="Sıralama"
            className={selectCls}
            value={filters.sort}
            onChange={(e) => update('sirala', e.target.value, 'newest')}
          >
            {SORTS.map(([v, label]) => (
              <option key={v} value={v}>{label}</option>
            ))}
          </select>
          {hasFilters && (
            <button
              type="button"
              onClick={() => setParams(filters.sort === 'newest' ? {} : { sirala: filters.sort })}
              className="text-sm text-pit-500 hover:underline"
            >
              Filtreleri temizle
            </button>
          )}
          <span className="ml-auto text-sm text-night-500" aria-live="polite">
            {results.length} inceleme
          </span>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Tür filtresi">
          {['', ...allGenres].map((g) => {
            const active = filters.genre === g
            return (
              <button
                key={g || 'all'}
                type="button"
                aria-pressed={active}
                onClick={() => update('tur', g)}
                className={`rounded-full border px-3 py-1 text-sm transition ${
                  active
                    ? 'border-pit-500 bg-pit-500 text-white'
                    : 'border-night-300 hover:border-pit-500 dark:border-night-700'
                }`}
              >
                {g || 'Tümü'}
              </button>
            )
          })}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {results.map((r) => (
            <ReviewCard key={r.id} review={r} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-20 text-center">
          <span className="text-4xl">🎬</span>
          <p className="font-semibold">Aramana uygun inceleme bulunamadı.</p>
          <button type="button" onClick={() => setParams({})} className="text-sm text-pit-500 hover:underline">
            Filtreleri temizle
          </button>
        </div>
      )}
    </div>
  )
}
