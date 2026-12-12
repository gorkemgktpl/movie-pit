export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function formatRuntime(minutes) {
  if (!minutes) return ''
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h ? `${h} sa ${m} dk` : `${m} dk`
}

// Markdown metnin okunma süresi (dakika, en az 1)
export function readingTime(text = '') {
  return Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200))
}
