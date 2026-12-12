// LocalStorage için küçük, hataya dayanıklı bir yardımcı.
// Tüm anahtarlar "moviepit:" önekiyle saklanır.

const PREFIX = 'moviepit:'

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    // Bozuk veri veya erişim hatası: varsayılan değere dön
    return fallback
  }
}

export function writeJSON(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
    return true
  } catch {
    // Kota dolu veya gizli mod: uygulama çökmesin
    return false
  }
}

export function removeKey(key) {
  localStorage.removeItem(PREFIX + key)
}

export function createId(prefix) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
}
