# 🎬 Movie Pit

Kişisel bir film inceleme blogu. Blog sahibinin yazdığı uzun film incelemeleri okunabilir, film bilgileri (afiş, özet, oyuncular, fragman, benzer filmler) [TMDB](https://www.themoviedb.org/) API'sinden canlı olarak çekilir ve filmden filme gezinilebilir.

**Canlı site:** https://movie-pit.netlify.app

![Movie Pit ana sayfası](docs/screenshots/anasayfa.webp)

## Özellikler

- **Ana sayfa:** Öne çıkan inceleme (alanın tamamı tıklanabilir), inceleme sayısı / ortalama puan / son inceleme tarihi özeti ve son incelemeler listesi.
- **İnceleme sayfası:** Markdown ile yazılmış uzun inceleme metni, yarım yıldızlı puan, okuma süresi, artılar / eksiler, etiketler ve yan alanda fragman.
- **Spoiler koruması:** Spoiler içeren incelemeler bulanık gösterilir, okuyucu "Yine de göster" ile açar.
- **Film sayfası (`/film/:id`):** TMDB'deki her film için afiş, slogan, özet, yönetmen, süre, ülke, TMDB puanı, oyuncular, fragman ve benzer filmler. Film blogda incelenmişse inceleme kartı, incelenmemişse bilgi notu gösterilir.
- **İncelemeler sayfası:** Film adı, yönetmen veya etikete göre arama; tür, puan ve sıralama filtreleri. Filtreler adres çubuğunda tutulur, yani filtrelenmiş bir liste link olarak paylaşılabilir.
- **Orijinal afişler:** Metinler Türkçe olsa da afişler filmlerin orijinal (İngilizce) afişleridir.
- **Koyu lacivert tema**, mobil uyumlu tasarım ve bulunamayan sayfalar için "Sayfa bulunamadı" ekranı.

## Kullanılan teknolojiler

| Alan | Teknoloji |
|---|---|
| Arayüz | [React 19](https://react.dev/) |
| Derleme / geliştirme sunucusu | [Vite 8](https://vite.dev/) |
| Stil | [Tailwind CSS 4](https://tailwindcss.com/) ve `@tailwindcss/typography` |
| Sayfa yönlendirme | [React Router 7](https://reactrouter.com/) |
| İnceleme metinleri | [react-markdown](https://github.com/remarkjs/react-markdown) |
| Film verisi | [TMDB API](https://developer.themoviedb.org/) |
| Kod denetimi | [oxlint](https://oxc.rs/) |
| Yayın | [Netlify](https://www.netlify.com/) |
| Yapay zekâ asistanı | [Claude](https://claude.ai/) (Claude Code) |
| Editör | VS Code |

## Kurulum

Gereksinim: **Node.js 22.12 veya üzeri** (Vite 8 bunu istiyor).

1. Repoyu klonlayın ve bağımlılıkları kurun:

   ```bash
   git clone https://github.com/gorkemgktpl/movie-pit.git
   cd movie-pit
   npm install
   ```

2. TMDB anahtarını ekleyin:
   1. [themoviedb.org](https://www.themoviedb.org/)'da ücretsiz hesap açın.
   2. **Ayarlar → API** bölümünden bir API anahtarı isteyin.
   3. Aynı sayfadaki **API Read Access Token**'ı (`eyJ` ile başlayan uzun olan) kopyalayın.
   4. `.env.example` dosyasını `.env` olarak kopyalayıp token'ı yapıştırın:

   ```bash
   cp .env.example .env
   ```

   ```env
   VITE_TMDB_TOKEN=eyJ...
   ```

   `.env` dosyası `.gitignore`'da olduğu için GitHub'a yüklenmez. Token girilmezse incelemeler ve afişler yine görünür; sadece film sayfası, fragman, oyuncular ve benzer filmler çalışmaz.

3. Geliştirme sunucusunu başlatın ve http://localhost:5173 adresini açın:

   ```bash
   npm run dev
   ```

Diğer komutlar:

| Komut | Ne yapar |
|---|---|
| `npm run build` | Yayın için `dist/` klasörüne derler |
| `npm run preview` | Derlenmiş sürümü yerelde açar |
| `npm run lint` | Kodu oxlint ile denetler |

### Netlify'a yayınlama

1. Netlify'da **Add new site → Import an existing project → GitHub** ile repoyu seçin.
2. Build komutu `npm run build`, yayın klasörü `dist` (Netlify bunları kendisi bulur).
3. **Environment variables** bölümüne `VITE_TMDB_TOKEN` değişkenini ekleyin.

`public/_redirects` dosyası, `/film/313369` gibi adreslerin sayfa yenilendiğinde 404 vermemesini sağlar.

## Proje yapısı

```
src/
├── data/reviews.js          # 5 inceleme ve arama / filtreleme fonksiyonları
├── services/tmdb.js         # TMDB API istekleri (detay, öneriler, orijinal afişler)
├── hooks/useMovieDetails.js # Film detayını yükleme / hata durumlarını yöneten hook
├── components/              # Layout, Poster, StarRating, SpoilerGuard, TrailerCard, MovieCard...
├── pages/                   # Home, Explore, ReviewDetail, MovieDetail, NotFound
└── utils/format.js          # Tarih, süre ve okuma süresi biçimlendirme
```

**Veri modeli:** Her inceleme `src/data/reviews.js` içinde bir nesnedir. Alanları şunlardır:

- `id`: adreste kullanılır
- `tmdbId`: TMDB'deki filmle eşleştirme için
- film bilgileri: Türkçe ve orijinal ad, yıl, yönetmen, türler, süre, afiş ve arka plan görseli
- `rating`: 0,5–5 arası puan
- inceleme: `title`, `summary`, Markdown biçiminde `content`
- `pros` / `cons`: artılar ve eksiler
- `tags`: etiketler
- `hasSpoiler`, `featured`, `createdAt`

Proje bir veritabanı kullanmıyor: blog tek yazarlı ve salt okunur olduğu için incelemeler kodun içinde duruyor. Film bilgileri her ziyarette TMDB'den çekiliyor.

## Yapay zekâ kullanımı

Proje baştan sona **Claude** (Claude Code) ile birlikte geliştirildi. Kararları ben verdim, yapay zekâdan gelen her öneriyi ve kodu tarayıcıda deneyerek kontrol ettim. Aşama aşama:

### 1. Fikir ve planlama
- Proje yönergesini Claude'a okutup gereksinimleri çıkardık (çatı, stil, teslim maddeleri, veritabanı zorunluluğunun olmaması).
- Konu olarak "film inceleme blogu" fikrini birlikte geliştirdik; ücretsiz film API'si olarak TMDB önerildi.
- Ekranlar (ana sayfa, inceleme, incelemeler listesi, film sayfası) ve inceleme veri modeli birlikte planlandı.
- İlk sürümde LocalStorage'a inceleme yazma formu, yorumlar ve izleme listesi vardı. Daha sonra projeyi **tek yazarlı, salt okunur bir blog** olarak sadeleştirmeye karar verdim ve bu özellikler kaldırıldı (Git geçmişinde duruyor).

### 2. Kurulum
- Vite + React projesinin kurulumu, Tailwind CSS 4 ve React Router entegrasyonu Claude ile yapıldı.
- Kurulumda Node 22.11'in Vite 8 için eski olduğu hatası çıktı; Claude sebebi buldu ve Node'u güncelledim.

### 3. Bileşen üretimi
- Sayfalar ve bileşenler (yıldız puanı, spoiler koruması, fragman kutusu, film kartı, açılır menü vb.) Claude'a tarif edilerek üretildi. Örnek istemler:
  - *"Fragman kutusunu artılar / eksiler alanına daha küçük bir şekilde yerleştir."*
  - *"Film adına basınca film sayfasına gitsin; öne çıkan incelemenin tüm alanı tıklanabilir olsun, hover efekti ekle."*
  - *"Afişler Türkçe geliyor, filmlerin orijinal afişleri olsun."*

### 4. Hata ayıklama
Claude ile bulup düzelttiğimiz bazı hatalar:
- Türkçe büyük harf kuralı yüzünden logonun "MOVIE **PİT**" görünmesi (`lang="en"` ile çözüldü).
- Sayfa geçişinde kaydırmayı sıfırlayan kodun boş sayfaya yol açması.
- TMDB'nin aynı türü iki farklı adla ("Bilim-Kurgu" / "Bilim Kurgu") döndürmesi.
- "Benzer filmler" listesinin alakasız gelmesi (TMDB'nin `recommendations` uç noktasına geçildi).
- İnceleme tarihlerinin Türkiye saatinde bir gün kayması.

### 5. Stil önerileri
- Koyu lacivert renk paleti, sekme ikonu, hover efektleri ve mobil düzen Claude ile birlikte tasarlandı.

### 6. İçerik
- Filmleri ben seçtim: *Eyes Wide Shut, Burning, La La Land, Howl's Moving Castle, Across the Universe*.
- **İnceleme metinleri yapay zekâ tarafından yazıldı**, bu blog için örnek içerik olarak.

### 7. Yayın ve dokümantasyon
- Netlify mi Vercel mi kararı, Netlify kurulumu, ortam değişkeni ve GitHub reposunun herkese açılması Claude'un yönlendirmesiyle yapıldı.
- Bu README'nin taslağı Claude ile hazırlandı.

## Bilinen sınırlamalar

- **TMDB token'ı:** Vite, `VITE_` ile başlayan değişkenleri tarayıcıya giden koda yerleştirir; yani token canlı sitede teknik olarak görülebilir. Token yalnızca film bilgisi okuyabildiği için bu proje için kabul edilebilir. Daha güvenli çözüm, istekleri bir Netlify Function üzerinden yapmaktır.

## Gelecek planları

- **Çoklu kullanıcı:** Kullanıcı hesapları (ör. Supabase ile) sayesinde ziyaretçilerin de inceleme yazabilmesi.
- **Yorumlar** ve incelemelere beğeni.
- Tüm TMDB'de **film arama** sayfası ve popüler / vizyondaki film listeleri.
- **İzleme listesi** ve açık / koyu tema seçimi.
- TMDB isteklerinin bir Netlify Function arkasına taşınması.

## Kaynak

Film verileri ve görselleri [TMDB](https://www.themoviedb.org/)'den alınmaktadır. Bu ürün TMDB API'sini kullanır, ancak TMDB tarafından onaylanmış veya desteklenmiş değildir.
