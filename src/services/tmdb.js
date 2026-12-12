// TMDB (The Movie Database) API servisi.
// Anahtar .env dosyasındaki VITE_TMDB_TOKEN değişkeninden okunur (API Read Access Token).
// Belgeler: https://developer.themoviedb.org/reference/intro/getting-started

const API_URL = 'https://api.themoviedb.org/3'
const IMAGE_URL = 'https://image.tmdb.org/t/p'
const TOKEN = import.meta.env.VITE_TMDB_TOKEN
const LANGUAGE = 'tr-TR'

export const isTmdbConfigured = Boolean(TOKEN)

export class TmdbError extends Error {
  constructor(message, status) {
    super(message)
    this.status = status
  }
}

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
  if (res.status === 401) throw new TmdbError('TMDB anahtarı geçersiz.', 401)
  if (res.status === 404) throw new TmdbError('Film bulunamadı.', 404)
  if (!res.ok) throw new TmdbError(`TMDB isteği başarısız oldu (${res.status}).`, res.status)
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

// Afişler: language=tr-TR ile TMDB Türkçe afiş verir. Metinler Türkçe kalsın, afişler orijinal
// (İngilizce) olsun diye aynı liste bir de en-US ile istenir ve yalnızca afiş adresleri alınır.
const ORIGINAL_POSTERS = { language: 'en-US' }

async function listWithOriginalPosters(path, params, options) {
  const [tr, en] = await Promise.all([
    request(path, params, options),
    request(path, { ...params, ...ORIGINAL_POSTERS }, options),
  ])
  const posters = new Map(en.results.map((m) => [m.id, m.poster_path]))
  return tr.results.map((m) => ({ ...toSummary(m), posterPath: posters.get(m.id) ?? m.poster_path }))
}

export async function searchMovies(query, options) {
  if (!query.trim()) return []
  return listWithOriginalPosters('/search/movie', { query, include_adult: 'false' }, options)
}

export async function getPopularMovies(options) {
  return listWithOriginalPosters('/movie/popular', {}, options)
}

// TMDB'nin Türkçe tür adlarını uygulamadaki adlarla eşler
const GENRE_NAMES = { 'Bilim-Kurgu': 'Bilim Kurgu', 'Vahşi Batı': 'Western', 'TV film': 'TV Filmi' }
const normalizeGenre = (name) => GENRE_NAMES[name] ?? name

// Detay: tür, süre, yönetmen, oyuncular, fragman ve benzer filmler tek istekte
// (benzer filmler için "recommendations" kullanılır; "similar" çok alakasız sonuç veriyor)
export async function getMovieDetails(tmdbId, options) {
  const [m, recommendations] = await Promise.all([
    request(
      `/movie/${tmdbId}`,
      {
        append_to_response: 'credits,videos,images',
        include_video_language: 'tr,en',
        include_image_language: 'en,null', // İngilizce ve yazısız afişler
      },
      options,
    ),
    listWithOriginalPosters(`/movie/${tmdbId}/recommendations`, {}, options),
  ])
  // TMDB'nin ana İngilizce afişi listede ilk sıradaki "en" afişidir
  const posters = m.images?.posters ?? []
  const originalPoster =
    posters.find((p) => p.iso_639_1 === 'en')?.file_path ?? posters[0]?.file_path ?? m.poster_path

  // Türkçe özeti olmayan filmlerde İngilizce özete düş
  let overview = m.overview
  if (!overview) {
    const en = await request(`/movie/${tmdbId}`, ORIGINAL_POSTERS, options)
    overview = en.overview
  }

  const trailer =
    m.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.iso_639_1 === 'tr') ??
    m.videos?.results.find((v) => v.site === 'YouTube' && v.type === 'Trailer')

  return {
    ...toSummary(m),
    posterPath: originalPoster,
    overview,
    releaseDate: m.release_date || null,
    voteCount: m.vote_count,
    countries: m.production_countries.map((c) => c.name),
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
    similar: recommendations.slice(0, 6),
  }
}
