// İlk açılışta LocalStorage boşsa yüklenen örnek incelemeler.
// posterPath boş bırakıldı: TMDB anahtarı tanımlıysa tmdbId ile afiş otomatik çekilir,
// tanımlı değilse kartlarda yer tutucu görsel gösterilir.

export const seedReviews = [
  {
    id: 'seed_inception',
    tmdbId: 27205,
    movieTitle: 'Inception',
    year: 2010,
    director: 'Christopher Nolan',
    genres: ['Bilim Kurgu', 'Aksiyon', 'Gerilim'],
    runtime: 148,
    posterPath: null,
    backdropPath: null,
    rating: 4.5,
    title: 'Rüya içinde rüya: Nolan’ın labirenti',
    summary:
      'Zihnin katmanları arasında geçen bir soygun hikâyesi. Kurgusu kadar müziğiyle de akıllarda kalan bir film.',
    content: `## Fikir

Bir fikri birinin zihnine yerleştirmek mümkün mü? Film bu soruyu bir **soygun filmi** kalıbına oturtuyor ve her katmanda kuralları yeniden tanımlıyor.

## Neler iyi?

- Katmanların paralel kurgusu, finale doğru gerilimi ustaca yükseltiyor.
- Müzik, sahnelerin temposunu taşıyan asıl karakter gibi.
- Dönen koridor sahnesi pratik efektin hâlâ ne kadar etkili olduğunu gösteriyor.

## Neler eksik?

Karakterlerin çoğu, Cobb dışında, yalnızca görevlerini tanımlayan cümlelerden ibaret.

> Son sahnedeki topacın dönüp dönmediği değil, Cobb’un artık bakmaması önemli.`,
    pros: ['Kurgu', 'Müzik', 'Pratik efektler'],
    cons: ['Yan karakterler zayıf'],
    tags: ['nolan', 'zihin', 'soygun'],
    hasSpoiler: true,
    featured: true,
    createdAt: '2026-11-02T19:30:00.000Z',
    updatedAt: '2026-11-02T19:30:00.000Z',
  },
  {
    id: 'seed_parasite',
    tmdbId: 496243,
    movieTitle: 'Parasite',
    year: 2019,
    director: 'Bong Joon-ho',
    genres: ['Dram', 'Gerilim', 'Komedi'],
    runtime: 133,
    posterPath: null,
    backdropPath: null,
    rating: 5,
    title: 'Merdivenlerle anlatılan sınıf farkı',
    summary:
      'Kara komedi olarak başlayıp gerilime dönüşen, her karesi bir anlam taşıyan modern bir başyapıt.',
    content: `## Mekânın dili

Bong Joon-ho sınıf farkını diyaloglarla değil **mekânla** anlatıyor: yarı bodrum ev, tepedeki villa ve aradaki sonsuz merdivenler.

## Tür değiştiren bir hikâye

İlk yarı neredeyse bir soygun komedisi. Yağmurlu gece sahnesinden sonra film bambaşka bir yöne dönüyor ve seyirciyi de yanında sürüklüyor.

## Sonuç

Bir kez izlemek yetmiyor; ikinci izleyişte ilk yarıdaki her ipucunu fark ediyorsunuz.`,
    pros: ['Senaryo', 'Mekân kullanımı', 'Oyunculuklar'],
    cons: [],
    tags: ['kore', 'sınıf', 'kara komedi'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-11-10T20:00:00.000Z',
    updatedAt: '2026-11-10T20:00:00.000Z',
  },
  {
    id: 'seed_spirited_away',
    tmdbId: 129,
    movieTitle: 'Ruhların Kaçışı',
    year: 2001,
    director: 'Hayao Miyazaki',
    genres: ['Animasyon', 'Fantastik', 'Aile'],
    runtime: 125,
    posterPath: null,
    backdropPath: null,
    rating: 5,
    title: 'Her yaşta ayrı bir film',
    summary:
      'Çocukken bir macera, büyüyünce emek, kimlik ve açgözlülük üzerine bir masal. Miyazaki’nin en dolu dünyası.',
    content: `## Bir dünyanın inşası

Hamam, içindeki ruhlar ve kuralları o kadar ayrıntılı ki film bittiğinde orada bir süre yaşamış gibi hissediyorsunuz.

## Chihiro’nun büyümesi

Film boyunca Chihiro’yu kimse kurtarmıyor; çalışarak, isimleri hatırlayarak ve cesaret ederek kendi yolunu buluyor.

## Neden tekrar izlenir?

Trendeki sessiz yolculuk sahnesi, animasyonun **acele etmeden** neler anlatabileceğini gösteriyor.`,
    pros: ['Dünya tasarımı', 'Müzik', 'Karakter gelişimi'],
    cons: ['Ortası biraz yavaş'],
    tags: ['ghibli', 'animasyon', 'masal'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-11-18T18:15:00.000Z',
    updatedAt: '2026-11-18T18:15:00.000Z',
  },
  {
    id: 'seed_interstellar',
    tmdbId: 157336,
    movieTitle: 'Yıldızlararası',
    year: 2014,
    director: 'Christopher Nolan',
    genres: ['Bilim Kurgu', 'Dram', 'Macera'],
    runtime: 169,
    posterPath: null,
    backdropPath: null,
    rating: 4,
    title: 'Uzayın sonsuzluğunda bir baba-kız hikâyesi',
    summary:
      'Görsel olarak nefes kesici, duygusal olarak güçlü; ama üçüncü perdede bilimden çok duyguya yaslanıyor.',
    content: `## Büyüklük duygusu

Kara delik ve dalga gezegeni sahneleri sinema salonunda izlenmek için yapılmış. Org ağırlıklı müzik bu büyüklük hissini katlıyor.

## Zaman

Gezegendeki her saatin Dünya’da yıllara denk gelmesi, filmin en etkili gerilim aracı. Mesaj videoları sahnesi uzun süre akılda kalıyor.

## Tartışmalı kısım

Final, bilimsel bir açıklamadan çok duygusal bir sıçramaya dayanıyor. Bazıları için bu filmin kalbi, bazıları için zayıf halkası.`,
    pros: ['Görsel efektler', 'Müzik', 'Duygusal etki'],
    cons: ['Uzun süre', 'Final tartışmalı'],
    tags: ['nolan', 'uzay', 'zaman'],
    hasSpoiler: true,
    featured: false,
    createdAt: '2026-11-25T21:45:00.000Z',
    updatedAt: '2026-11-25T21:45:00.000Z',
  },
  {
    id: 'seed_shawshank',
    tmdbId: 278,
    movieTitle: 'Esaretin Bedeli',
    year: 1994,
    director: 'Frank Darabont',
    genres: ['Dram', 'Suç'],
    runtime: 142,
    posterPath: null,
    backdropPath: null,
    rating: 4.5,
    title: 'Sabrın ve umudun filmi',
    summary:
      'Yavaş ama kararlı ilerleyen anlatımıyla, umudun bir hapishane duvarından nasıl sızabildiğini gösteren klasik.',
    content: `## Sabırlı bir anlatım

Film yıllara yayılan hikâyesini acele etmeden anlatıyor. Red’in anlatıcı sesi bu sabrı keyifli kılıyor.

## Küçük anlar

Çatıdaki bira sahnesi ve hoparlörden yayılan opera, filmin “özgürlük” fikrini büyük laflara gerek kalmadan veriyor.

## Neden hâlâ listelerin başında?

Çünkü izleyiciye kolay bir mutluluk değil, **kazanılmış** bir umut sunuyor.`,
    pros: ['Anlatıcı', 'Oyunculuklar', 'Final'],
    cons: ['Kadın karakter neredeyse yok'],
    tags: ['klasik', 'umut', 'hapishane'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-12-01T17:00:00.000Z',
    updatedAt: '2026-12-01T17:00:00.000Z',
  },
  {
    id: 'seed_dark_knight',
    tmdbId: 155,
    movieTitle: 'Kara Şövalye',
    year: 2008,
    director: 'Christopher Nolan',
    genres: ['Aksiyon', 'Suç', 'Dram'],
    runtime: 152,
    posterPath: null,
    backdropPath: null,
    rating: 4.5,
    title: 'Süper kahraman kılığında bir suç filmi',
    summary:
      'Kostümlü kahraman filmlerini ciddiye almayı öğreten yapım. Joker performansı tek başına izleme sebebi.',
    content: `## Bir şehir filmi

Gotham burada fantastik bir şehir değil, gerçek bir metropol. Film bu yüzden süper kahraman filminden çok bir **suç dramı** gibi akıyor.

## Joker

Joker’in planı yok gibi görünüyor ama her sahnede herkesten bir adım önde. Sorgu odası sahnesi filmin çekirdeği.

## Eksik kalan

Harvey Dent’in dönüşümü son yarım saate sıkıştırılmış; daha fazla zamanı hak ediyordu.`,
    pros: ['Joker', 'Gerilim', 'Gerçekçi atmosfer'],
    cons: ['Dent’in dönüşümü aceleye gelmiş'],
    tags: ['nolan', 'batman', 'suç'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-12-08T22:10:00.000Z',
    updatedAt: '2026-12-08T22:10:00.000Z',
  },
]

export const seedComments = [
  {
    id: 'seed_c1',
    reviewId: 'seed_parasite',
    author: 'Ece',
    text: 'Merdiven yorumuna katılıyorum, ikinci izleyişte çok daha fazlasını fark ettim.',
    createdAt: '2026-11-11T09:12:00.000Z',
  },
  {
    id: 'seed_c2',
    reviewId: 'seed_inception',
    author: 'Mert',
    text: 'Topaç hâlâ dönüyor bence :)',
    createdAt: '2026-11-03T12:40:00.000Z',
  },
]
