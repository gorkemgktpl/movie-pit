import { useState } from 'react'

// Yarım yıldız destekli puan seçici. Yıldızın sol yarısı x.5, sağ yarısı tam puan verir.
export default function RatingInput({ value, onChange }) {
  const [hover, setHover] = useState(null)
  const shown = hover ?? value

  return (
    <div className="flex items-center gap-3">
      <div className="flex text-3xl" onMouseLeave={() => setHover(null)}>
        {[1, 2, 3, 4, 5].map((i) => {
          const fill = shown >= i ? 100 : shown >= i - 0.5 ? 50 : 0
          return (
            <span key={i} className="relative cursor-pointer leading-none text-zinc-300 dark:text-zinc-700">
              ★
              <span className="pointer-events-none absolute inset-0 overflow-hidden text-amber-400" style={{ width: `${fill}%` }}>
                ★
              </span>
              {[i - 0.5, i].map((v, half) => (
                <button
                  key={v}
                  type="button"
                  aria-label={`${v} puan`}
                  onMouseEnter={() => setHover(v)}
                  onClick={() => onChange(v)}
                  className={`absolute top-0 h-full w-1/2 ${half ? 'right-0' : 'left-0'}`}
                />
              ))}
            </span>
          )
        })}
      </div>
      <input
        type="number"
        min="0.5"
        max="5"
        step="0.5"
        value={value || ''}
        onChange={(e) => onChange(Math.min(5, Math.max(0, Number(e.target.value))))}
        aria-label="Puan (0.5–5)"
        className="w-16 rounded-md border border-zinc-300 bg-transparent px-2 py-1 text-sm dark:border-zinc-700"
      />
    </div>
  )
}
