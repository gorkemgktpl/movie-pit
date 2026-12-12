import { useState } from 'react'

// Spoiler içeren metni bulanıklaştırır, tıklanınca gösterir
export default function SpoilerGuard({ active, children }) {
  const [revealed, setRevealed] = useState(false)
  if (!active || revealed) return children
  return (
    <div className="relative">
      <div className="pointer-events-none select-none blur-md" aria-hidden="true">
        {children}
      </div>
      <div className="absolute inset-0 flex items-start justify-center pt-16">
        <div className="flex flex-col items-center gap-3 rounded-xl bg-night-50/90 p-6 text-center shadow-lg dark:bg-night-900/90">
          <span className="text-3xl">🙈</span>
          <p className="font-semibold">Bu inceleme spoiler içeriyor</p>
          <p className="text-sm text-night-500">Filmi izlemediysen sonradan okumak isteyebilirsin.</p>
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="rounded-md bg-pit-500 px-4 py-2 text-sm font-medium text-white hover:bg-pit-600"
          >
            Yine de göster
          </button>
        </div>
      </div>
    </div>
  )
}
