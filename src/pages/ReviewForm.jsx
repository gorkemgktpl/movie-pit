import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import useReviews from '../hooks/useReviews.js'
import MovieSearch from '../components/MovieSearch.jsx'
import RatingInput from '../components/RatingInput.jsx'
import Poster from '../components/Poster.jsx'
import { isTmdbConfigured } from '../services/tmdb.js'

const GENRES = [
  'Aksiyon', 'Animasyon', 'Belgesel', 'Bilim Kurgu', 'Dram', 'Fantastik', 'Gerilim',
  'Gizem', 'Komedi', 'Korku', 'Macera', 'Müzik', 'Romantik', 'Savaş', 'Suç', 'Tarih', 'Aile', 'Western',
]

const empty = {
  tmdbId: null,
  movieTitle: '',
  year: '',
  director: '',
  genres: [],
  runtime: '',
  posterPath: '',
  backdropPath: '',
  rating: 0,
  title: '',
  summary: '',
  content: '',
  pros: '',
  cons: '',
  tags: '',
  hasSpoiler: false,
  featured: false,
}

// Kayıtlı inceleme → form alanları (listeler satır/virgül metnine çevrilir)
function toForm(review) {
  return {
    ...empty,
    ...review,
    year: review.year ?? '',
    runtime: review.runtime ?? '',
    posterPath: review.posterPath ?? '',
    backdropPath: review.backdropPath ?? '',
    pros: (review.pros ?? []).join('\n'),
    cons: (review.cons ?? []).join('\n'),
    tags: (review.tags ?? []).join(', '),
  }
}

// Form alanları → kaydedilecek inceleme
function fromForm(f) {
  const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean)
  return {
    tmdbId: f.tmdbId,
    movieTitle: f.movieTitle.trim(),
    year: f.year ? Number(f.year) : null,
    director: f.director.trim(),
    genres: f.genres,
    runtime: f.runtime ? Number(f.runtime) : null,
    posterPath: f.posterPath.trim() || null,
    backdropPath: f.backdropPath || null,
    posterLang: f.posterLang ?? null,
    rating: f.rating,
    title: f.title.trim(),
    summary: f.summary.trim(),
    content: f.content.trim(),
    pros: lines(f.pros),
    cons: lines(f.cons),
    tags: f.tags.split(',').map((t) => t.trim().toLocaleLowerCase('tr')).filter(Boolean),
    hasSpoiler: f.hasSpoiler,
    featured: f.featured,
  }
}

function validate(f) {
  const errors = {}
  if (!f.movieTitle.trim()) errors.movieTitle = 'Film adı gerekli.'
  if (f.year && (f.year < 1888 || f.year > new Date().getFullYear() + 5)) errors.year = 'Geçerli bir yıl girin.'
  if (!f.rating) errors.rating = 'Bir puan seçin.'
  if (!f.title.trim()) errors.title = 'İnceleme başlığı gerekli.'
  if (!f.summary.trim()) errors.summary = 'Kısa özet gerekli.'
  if (f.content.trim().length < 50) errors.content = 'İnceleme en az 50 karakter olmalı.'
  return errors
}

const inputCls =
  'w-full rounded-md border border-zinc-300 bg-transparent px-3 py-2 outline-none focus:border-pit-500 dark:border-zinc-700'

function Field({ label, error, hint, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="text-xs text-pit-500">{error}</span> : hint && <span className="text-xs text-zinc-500">{hint}</span>}
    </label>
  )
}

function ReviewFormInner({ existing }) {
  const navigate = useNavigate()
  const { createReview, updateReview } = useReviews()
  const [form, setForm] = useState(() => (existing ? toForm(existing) : empty))
  const [errors, setErrors] = useState({})
  const [tab, setTab] = useState('write')

  const set = (field) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setForm((f) => ({ ...f, [field]: value }))
    // Kullanıcı alanı düzeltirken eski hata mesajı kalmasın
    setErrors((er) => ({ ...er, [field]: undefined }))
  }

  function toggleGenre(g) {
    setForm((f) => ({
      ...f,
      genres: f.genres.includes(g) ? f.genres.filter((x) => x !== g) : [...f.genres, g],
    }))
  }

  // TMDB'den seçilen filmle film alanlarını doldur (inceleme metnine dokunmaz)
  function handleMovieSelect(movie) {
    setForm((f) => ({
      ...f,
      tmdbId: movie.tmdbId,
      movieTitle: movie.title,
      year: movie.year ?? '',
      director: movie.director,
      genres: movie.genres,
      runtime: movie.runtime ?? '',
      posterPath: movie.posterPath ?? '',
      backdropPath: movie.backdropPath ?? '',
      posterLang: 'en', // getMovieDetails orijinal (İngilizce) afişi verir
    }))
    setErrors((e) => ({ ...e, movieTitle: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) {
      document.querySelector(`[name="${Object.keys(found)[0]}"]`)?.focus()
      return
    }
    const data = fromForm(form)
    const saved = existing ? updateReview(existing.id, data) : createReview(data)
    navigate(`/inceleme/${saved.id}`)
  }

  const allGenres = [...new Set([...GENRES, ...form.genres])].sort((a, b) => a.localeCompare(b, 'tr'))

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-10">
      <div className="flex items-baseline justify-between">
        <h1 className="font-display text-5xl tracking-wide">{existing ? 'İncelemeyi düzenle' : 'Yeni inceleme'}</h1>
        <Link to={existing ? `/inceleme/${existing.id}` : '/'} className="text-sm text-zinc-500 hover:text-pit-500">
          Vazgeç
        </Link>
      </div>

      {/* 1. Film bilgileri */}
      <section className="flex flex-col gap-5">
        <h2 className="font-display text-3xl tracking-wide">1. Film</h2>

        {isTmdbConfigured ? (
          <Field label="TMDB'de ara" hint="Film seçince bilgiler otomatik dolar; dilersen sonra düzenleyebilirsin.">
            <MovieSearch onSelect={handleMovieSelect} />
          </Field>
        ) : (
          <p className="rounded-md border border-dashed border-zinc-300 p-3 text-sm text-zinc-500 dark:border-zinc-700">
            TMDB anahtarı tanımlı olmadığı için film bilgilerini elle girmen gerekiyor. Anahtar eklenince burada film
            arama kutusu görünecek.
          </p>
        )}

        <div className="grid gap-6 sm:grid-cols-[160px_1fr]">
          <Poster path={form.posterPath} title={form.movieTitle || 'Afiş'} size="w342" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Film adı *" error={errors.movieTitle}>
              <input name="movieTitle" className={inputCls} value={form.movieTitle} onChange={set('movieTitle')} />
            </Field>
            <Field label="Yönetmen">
              <input name="director" className={inputCls} value={form.director} onChange={set('director')} />
            </Field>
            <Field label="Yıl" error={errors.year}>
              <input name="year" type="number" className={inputCls} value={form.year} onChange={set('year')} />
            </Field>
            <Field label="Süre (dakika)">
              <input name="runtime" type="number" min="1" className={inputCls} value={form.runtime} onChange={set('runtime')} />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Afiş adresi" hint="TMDB'den seçersen otomatik gelir. Elle bir görsel adresi (https://…) de yapıştırabilirsin.">
                <input name="posterPath" className={inputCls} value={form.posterPath} onChange={set('posterPath')} />
              </Field>
            </div>
          </div>
        </div>

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-sm font-medium">Türler</legend>
          <div className="flex flex-wrap gap-2">
            {allGenres.map((g) => {
              const active = form.genres.includes(g)
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleGenre(g)}
                  className={`rounded-full border px-3 py-1 text-sm transition ${
                    active
                      ? 'border-pit-500 bg-pit-500 text-white'
                      : 'border-zinc-300 hover:border-pit-500 dark:border-zinc-700'
                  }`}
                >
                  {g}
                </button>
              )
            })}
          </div>
        </fieldset>
      </section>

      {/* 2. İnceleme */}
      <section className="flex flex-col gap-5">
        <h2 className="font-display text-3xl tracking-wide">2. İnceleme</h2>

        <div className="flex flex-col gap-1.5">
          <span className="text-sm font-medium">Puanın *</span>
          <RatingInput
            value={form.rating}
            onChange={(v) => {
              setForm((f) => ({ ...f, rating: v }))
              setErrors((er) => ({ ...er, rating: undefined }))
            }}
          />
          {errors.rating && <span className="text-xs text-pit-500">{errors.rating}</span>}
        </div>

        <Field label="Başlık *" error={errors.title} hint="Kartlarda ve detay sayfasında büyük görünür.">
          <input name="title" className={inputCls} value={form.title} onChange={set('title')} maxLength={100} />
        </Field>

        <Field label="Kısa özet *" error={errors.summary} hint={`${form.summary.length}/200 · Kartlarda görünür.`}>
          <textarea name="summary" className={`${inputCls} min-h-20`} value={form.summary} onChange={set('summary')} maxLength={200} />
        </Field>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-end justify-between">
            <span className="text-sm font-medium">İnceleme metni *</span>
            <div className="flex rounded-md border border-zinc-300 text-xs dark:border-zinc-700" role="tablist">
              {[
                ['write', 'Yaz'],
                ['preview', 'Önizle'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`px-3 py-1 ${tab === key ? 'bg-pit-500 text-white' : ''}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          {tab === 'write' ? (
            <textarea
              name="content"
              aria-label="İnceleme metni"
              className={`${inputCls} min-h-72 font-mono text-sm`}
              value={form.content}
              onChange={set('content')}
              placeholder={'## Başlık\n\nMetin… **kalın**, *italik*, - madde, > alıntı'}
            />
          ) : (
            <div className="prose prose-zinc min-h-72 max-w-none rounded-md border border-zinc-300 p-4 dark:prose-invert dark:border-zinc-700 prose-headings:font-display prose-headings:tracking-wide">
              {form.content.trim() ? <Markdown>{form.content}</Markdown> : <p className="text-zinc-500">Önizlenecek metin yok.</p>}
            </div>
          )}
          {errors.content ? (
            <span className="text-xs text-pit-500">{errors.content}</span>
          ) : (
            <span className="text-xs text-zinc-500">Markdown desteklenir: ## başlık, **kalın**, *italik*, - liste, &gt; alıntı</span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="👍 Artılar" hint="Her satıra bir madde.">
            <textarea name="pros" className={`${inputCls} min-h-24`} value={form.pros} onChange={set('pros')} />
          </Field>
          <Field label="👎 Eksiler" hint="Her satıra bir madde.">
            <textarea name="cons" className={`${inputCls} min-h-24`} value={form.cons} onChange={set('cons')} />
          </Field>
        </div>

        <Field label="Etiketler" hint="Virgülle ayır, ör. nolan, uzay, zaman">
          <input name="tags" className={inputCls} value={form.tags} onChange={set('tags')} />
        </Field>

        <div className="flex flex-col gap-2 text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.hasSpoiler} onChange={set('hasSpoiler')} className="accent-pit-500" />
            Bu inceleme spoiler içeriyor (okurlar metni açmadan önce uyarılır)
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured} onChange={set('featured')} className="accent-pit-500" />
            Ana sayfada öne çıkar (önceki öne çıkan inceleme kaldırılır)
          </label>
        </div>
      </section>

      <div className="flex gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <button type="submit" className="rounded-md bg-pit-500 px-5 py-2 font-medium text-white hover:bg-pit-600">
          {existing ? 'Değişiklikleri kaydet' : 'İncelemeyi yayınla'}
        </button>
        {Object.values(errors).some(Boolean) && (
          <span className="self-center text-sm text-pit-500">Lütfen işaretli alanları düzelt.</span>
        )}
      </div>
    </form>
  )
}

export default function ReviewForm() {
  const { id } = useParams()
  const { reviews } = useReviews()
  const existing = id ? reviews.find((r) => r.id === id) : null

  if (id && !existing) {
    return (
      <div className="flex flex-col items-center gap-4 py-24 text-center">
        <h1 className="font-display text-5xl">İnceleme bulunamadı</h1>
        <Link to="/" className="text-pit-500 hover:underline">Ana sayfaya dön</Link>
      </div>
    )
  }

  // key: /yeni ile düzenleme sayfası arasında geçişte formun sıfırlanması için
  return <ReviewFormInner key={id ?? 'new'} existing={existing} />
}
