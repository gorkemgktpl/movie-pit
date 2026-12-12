// Her tür için sabit renk; listede olmayanlar gri
const colors = {
  'Bilim Kurgu': 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  Aksiyon: 'bg-orange-500/15 text-orange-600 dark:text-orange-400',
  Gerilim: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
  Dram: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
  Komedi: 'bg-yellow-500/15 text-yellow-700 dark:text-yellow-400',
  Animasyon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  Fantastik: 'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-400',
  Aile: 'bg-teal-500/15 text-teal-600 dark:text-teal-400',
  Macera: 'bg-lime-500/15 text-lime-700 dark:text-lime-400',
  Suç: 'bg-red-500/15 text-red-600 dark:text-red-400',
  Korku: 'bg-night-500/25 text-night-700 dark:text-night-300',
}

export default function GenreBadge({ genre }) {
  return (
    <span
      className={`rounded-full px-2 py-0.5 text-xs font-medium ${colors[genre] ?? 'bg-night-500/15 text-night-600 dark:text-night-400'}`}
    >
      {genre}
    </span>
  )
}
