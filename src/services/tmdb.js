// TMDB (The Movie Database) API servisi.
// Anahtar .env dosyasındaki VITE_TMDB_TOKEN değişkeninden okunur (API Read Access Token).
// Belgeler: https://developer.themoviedb.org/reference/intro/getting-started

const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const TOKEN = import.meta.env.VITE_TMDB_TOKEN
const LANGUAGE = 'tr-TR'

export const isTmdbConfigured = Boolean(TOKEN)

export class TmdbError extends Error {}

async function request(path, params = {}, { signal } = {}) {
  if (!isTmdbConfigured) {
    throw new TmdbError('TMDB anahtarı tanımlı değil. .env dosyasına VITE_TMDB_TOKEN ekleyin.')
  }
  const url = new URL(API_URL + path)
  Object.entries({ language: LANGUAGE, ...params }).forEach(([k, v]) => url.searchParams.set(k, v))

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${TOKEN}`, accept: 'application/json' },
    signal,
  })
  if (res.status === 401) throw new TmdbError('TMDB anahtarı geçersiz.')
  if (!res.ok) throw new TmdbError(`TMDB isteği başarısız oldu (${res.status}).`)
  return res.json()
}

// Afiş/arka plan görseli adresi. size: w92, w185, w342, w500, w780, original
// Elle girilmiş tam adresler (https://...) olduğu gibi döner.
export function imageUrl(path, size = 'w500') {
  if (!path) return null
  return path.startsWith('http') ? path : `${IMAGE_URL}/${size}${path}`
}

// Arama sonuçlarını formda kullanılacak sade bir biçime çevirir
function toSummary(m) {
  return {
    tmdbId: m.id,
    title: m.title,
    originalTitle: m.original_title,
    year: m.release_date ? Number(m.release_date.slice(0, 4)) : null,
    posterPath: m.poster_path,
    backdropPath: m.backdrop_path,
    overview: m.overview,
    voteAverage: m.vote_average,
  }
}

export async function searchMovies(query, options) {
  if (!query.trim()) return []
  const data = await request('/search/movie', { query, include_adult: 'false' }, options)
  return data.results.map(toSummary)
}

export async function getPopularMovies(options) {
  const data = await request('/movie/popular', {}, options)
  return data.results.map(toSummary)
}

// TMDB'nin Türkçe tür adlarını uygulamadaki adlarla eşler
const GENRE_NAMES = { 'Bilim-Kurgu': 'Bilim Kurgu', 'Vahşi Batı': 'Western', 'TV film': 'TV Filmi' }
const normalizeGenre = (name) => GENRE_NAMES[name] ?? name

// Detay: tür, süre, yönetmen, oyuncular, fragman ve benzer filmler tek istekte
// (benzer filmler için "recommendations" kullanılır; "similar" çok alakasız sonuç veriyor)
export async function getMovieDetails(tmdbId, options) {
  const m = await request(
    `/movie/${tmdbId}`,
    { append_to_response: 'credits,videos,recommendations', include_video_language: 'tr,en' },
    options,
  )
  const trailer =
    m.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.iso_639_1 === 'tr') ??
    m.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer')

  return {
    ...toSummary(m),
    genres: m.genres.map((g) => normalizeGenre(g.name)),
    runtime: m.runtime,
    tagline: m.tagline,
    director: m.credits?.crew.find((c) => c.job === 'Director')?.name ?? '',
    cast: (m.credits?.cast ?? []).slice(0, 8).map((c) => ({
      id: c.id,
      name: c.name,
      character: c.character,
      profilePath: c.profile_path,
    })),
    trailerKey: trailer?.key ?? null,
    similar: (m.recommendations?.results ?? []).slice(0, 6).map(toSummary),
  }
}
