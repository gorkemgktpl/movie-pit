import { imageUrl } from '../services/tmdb.js'

// Başlıktan sabit bir renk üretir; afişi olmayan filmler için yer tutucu
function hue(text = '') {
  let h = 0
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) % 360
  return h
}

export default function Poster({ path, title, size = 'w500', className = '' }) {
  const src = imageUrl(path, size)
  if (src) {
    return (
      <img
        src={src}
        alt={`${title} afişi`}
        loading="lazy"
        className={`aspect-[2/3] w-full rounded-lg object-cover ${className}`}
      />
    )
  }
  const h = hue(title)
  return (
    <div
      role="img"
      aria-label={`${title} için afiş yok`}
      className={`flex aspect-[2/3] w-full items-end rounded-lg p-3 ${className}`}
      style={{ background: `linear-gradient(160deg, hsl(${h} 45% 30%), hsl(${(h + 40) % 360} 55% 12%))` }}
    >
      <span className="font-display text-2xl leading-none tracking-wide text-white/90">{title}</span>
    </div>
  )
}
