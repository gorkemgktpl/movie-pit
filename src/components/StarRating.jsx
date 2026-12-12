// 0–5 arası puanı yarım yıldız hassasiyetiyle gösterir
export default function StarRating({ value, size = 'text-base' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${size}`} aria-label={`5 üzerinden ${value} puan`}>
      {[1, 2, 3, 4, 5].map((i) => {
        const fill = value >= i ? 100 : value >= i - 0.5 ? 50 : 0
        return (
          <span key={i} className="relative leading-none text-night-300 dark:text-night-700" aria-hidden="true">
            ★
            <span className="absolute inset-0 overflow-hidden text-amber-400" style={{ width: `${fill}%` }}>
              ★
            </span>
          </span>
        )
      })}
      <span className="ml-1 text-xs font-medium text-night-500">{value.toFixed(1)}</span>
    </span>
  )
}
