// Blogdaki incelemeler. Site yalnızca okunur: yeni inceleme eklemek için bu dosyaya
// bir kayıt eklenip commit + push yapılır, Netlify siteyi yeniden yayınlar.
// Film bilgileri ve görseller TMDB'den alınmıştır (afişler: orijinal/İngilizce).

export const reviews = [
  {
    id: 'burning',
    tmdbId: 491584,
    movieTitle: 'Şüphe',
    originalTitle: 'Burning (버닝)',
    year: 2018,
    director: 'Lee Chang-dong',
    genres: ['Gizem', 'Dram', 'Gerilim'],
    runtime: 148,
    posterPath: '/kXiF80o74fE9gf3Utf9moAI7ar0.jpg',
    backdropPath: '/qQEt2FqF8McryFBNX30dyDJKiEK.jpg',
    rating: 5,
    title: 'Orada olmayan bir mandalina',
    summary:
      'Bir kayboluş hikâyesi gibi başlayıp sınıf öfkesi, yalnızlık ve anlatının kendisi üzerine bir bilmeceye dönüşen, son yılların en sessiz ama en sarsıcı filmlerinden biri.',
    content: `## Bir pandomimle açılan film

Filmin başlarında Hae-mi, Jong-su’ya pandomim yaptığını anlatır ve elinde olmayan bir mandalinayı soyup yer. Püf noktası, mandalinanın orada olduğuna inanmak değil, orada olmadığını *unutmaktır*. Lee Chang-dong bu küçük sahneyle aslında bütün filmin kullanım kılavuzunu baştan veriyor. Sonraki iki saat boyunca biz de sürekli orada olmayan şeylere bakacağız: hiç görünmeyen bir kedi, hiç yanmadığı söylenen seralar, ortadan kaybolan bir kadın.

## Üç karakter, iki dünya

Hikâye Murakami’nin kısa öyküsü “Ahır Yakmak”tan uyarlanmış, ama film öykünün iskeletini alıp üzerine bambaşka bir beden giydiriyor. Jong-su, kuzeyde, Kuzey Kore sınırına yakın bir köyde babasından kalan çiftlik evinde yaşayan, yazar olmak isteyen ama ne yazacağını bilmeyen bir genç. Hae-mi çocukluk komşusu; hayata aç, biraz dağınık, Afrika’ya “büyük açlık”ı görmeye giden biri. Ve dönüşte yanında Ben var: Gangnam’da lüks bir dairede yaşayan, ne iş yaptığı belirsiz, her şeye hafif bir sıkılmışlıkla bakan, kibar ve rahat bir adam.

Steven Yeun’un Ben’i son yıllarda gördüğüm en ürkütücü karakterlerden biri, çünkü filmde hiçbir zaman açıkça kötü bir şey yapmıyor. Sadece esniyor. Sadece gülümsüyor. Jong-su’nun gözünden baktığımız için onun her hareketi bir tehdit gibi görünüyor, ama film bize bunun gerçekten öyle olup olmadığını hiçbir zaman söylemiyor.

## Gün batımında bir dans

Filmin ortasında, Jong-su’nun köy evinin bahçesinde, Miles Davis’in *Asansörden Darağacına* müziği eşliğinde Hae-mi’nin gün batımına karşı dans ettiği uzun bir sahne var. Arka planda sınırın öbür yanından gelen propaganda yayınlarının belli belirsiz sesi duyuluyor. Hong Kyung-pyo’nun kamerası ışığın yavaş yavaş çekilişini kesmeden izliyor. Bu sahne bence son on yılın en güzel sinema anlarından biri: hem çok özgür hem de çok kırılgan, ve ardından gelen her şeyin gölgesini şimdiden taşıyor.

## Öfkenin kaynağı

*Şüphe* bir gerilim filmi gibi ilerliyor ama asıl konusu bir sınıf öfkesi. Jong-su’nun Ben’e duyduğu şüphe ile ona duyduğu kıskançlık hiçbir zaman birbirinden ayrılmıyor. Ben’in Porsche’si, dairesi, misafirlerine yemek yaparken bile sergilediği rahatlık; Jong-su’nun eski kamyoneti, mahkemelik ve öfkeli babası, boş tarlaları. Film, “Ben gerçekten bir şey yaptı mı?” sorusuyla “Jong-su neden buna bu kadar inanmak istiyor?” sorusunu eşit ağırlıkta tutuyor.

Lee Chang-dong ipuçlarını öyle yerleştiriyor ki her ikisine de inanabiliyorsunuz. Bir saat, bir kedi, bir banyo çekmecesi... Her biri bir kanıt da olabilir, bir tesadüf de.

## Final ve sonrası

Finali burada anlatmayacağım, ama şunu söyleyebilirim: film bittiğinde cevap vermek yerine bir soru bırakıyor ve o soru günlerce peşinizi bırakmıyor. Jong-su’nun sonunda yazmaya başladığı ve kameranın odasından uzaklaştığı kısa bir an var. İkinci izleyişte o anın bütün filmi nasıl yeniden okuttuğunu fark ettim.

## Sonuç

*Şüphe* acele etmeyen bir film. İki buçuk saate yakın süresinde uzun sessizlikler, olaysız görünen sahneler var. Ama o sessizlikler boş değil; film sizi Jong-su’nun yalnızlığının içine yavaşça yerleştiriyor. Bittiğinde, tıpkı Hae-mi’nin mandalinası gibi, orada olmayan bir şeyi uzun süre elinizde tutmaya devam ediyorsunuz.`,
    pros: ['Belirsizliği ustaca koruyan senaryo', 'Steven Yeun’un tekinsiz performansı', 'Gün batımı dans sahnesi', 'Görüntü yönetimi'],
    cons: ['Yavaş temposu herkese göre değil'],
    tags: ['kore', 'murakami', 'gizem', 'sınıf'],
    hasSpoiler: false,
    featured: true,
    createdAt: '2026-12-10T12:00:00.000Z',
  },
  {
    id: 'eyes-wide-shut',
    tmdbId: 345,
    movieTitle: 'Gözü Tamamen Kapalı',
    originalTitle: 'Eyes Wide Shut',
    year: 1999,
    director: 'Stanley Kubrick',
    genres: ['Dram', 'Gerilim', 'Gizem'],
    runtime: 159,
    posterPath: '/knEIz1eNGl5MQDbrEAVWA7iRqF9.jpg',
    backdropPath: '/aC6wW62V6b0csr5iUnbOjYAqfhg.jpg',
    rating: 4.5,
    title: 'Bir gecelik rüya, bir ömürlük evlilik',
    summary:
      'Kubrick’in son filmi; kıskançlık, arzu ve evliliğin içindeki yabancılık üzerine, Noel ışıklarıyla süslenmiş tekinsiz bir rüya.',
    content: `## Kubrick’in vedası

*Gözü Tamamen Kapalı*, Stanley Kubrick’in son filmi. Kurguyu stüdyoya teslim ettikten kısa bir süre sonra hayatını kaybetti ve film ölümünden birkaç ay sonra vizyona girdi. Bu yüzden yıllarca hem fazla abartıldı hem de haksız biçimde küçümsendi. Gösterime girdiğinde birçok kişi bir erotik gerilim bekliyordu; karşılarına çıkan şey ise yavaş, soğuk ve tuhaf derecede komik bir evlilik filmi oldu.

## Bir itirafla başlayan gece

Dr. Bill Harford (Tom Cruise) ve eşi Alice (Nicole Kidman), Manhattan’da varlıklı bir hayat süren, dışarıdan bakınca kusursuz bir çift. Bir Noel partisinin ertesi akşamı, esrarın da etkisiyle Alice, bir yaz tatilinde gördüğü bir deniz subayına duyduğu ve her şeyi bırakmaya hazır olduğu anlık arzuyu anlatıyor. Hiçbir şey yaşanmamış; sadece bir düşünce. Ama bu itiraf Bill’in kendinden emin dünyasında bir çatlak açıyor ve film o çatlaktan içeri, bir gecelik bir yolculuğa çıkıyor.

Kidman bu monoloğu öyle bir oynuyor ki gülüşleri, duraksamaları ve sonunda sertleşen sesiyle sahne filmin tam ortasına gömülü bir bomba gibi duruyor. Cruise ise filmin geri kalanını, sürekli bir şeylere *neredeyse* dokunan ama hiçbir zaman dokunamayan bir adam olarak geçiriyor.

## New York değil, bir rüya şehri

Kubrick filmi tamamen Londra’da çekti ve New York sokaklarını stüdyoda yeniden kurdu. Bu yapaylık bir eksik değil, bir tercih. Sokaklar biraz fazla temiz, Noel ışıkları her yerde, mekânlar birbirine fazla benziyor. Arthur Schnitzler’in uyarlanan kitabının adı zaten *Rüya Hikâyesi*; film de gerçeklikle rüya arasında bir yerde geçiyor. Her sahnede arka planda yanan renkli Noel ışıkları bu masalsı, hafif sarhoş edici havayı sürekli canlı tutuyor.

## Maskeler

Filmin en çok konuşulan bölümü, Bill’in bir parolayla içeri sızdığı, maskeli insanların ayini andıran bir toplantıya katıldığı uzun sekans. Jocelyn Pook’un tersten çalınan dualara benzeyen müziği, kırmızı pelerinli figür ve maskelerin yüzlerdeki ifadesizliği gerçekten ürkütücü. Ama bence bu sahnenin asıl gücü erotizminde değil, sınıfsal soğukluğunda. Bill tüm o parasına ve doktor unvanına rağmen burada bir davetsiz misafir; asıl gücün nerede olduğunu ilk kez görüyor.

Filmin geri kalanında da Bill her girdiği yerde biraz daha küçülüyor. Victor Ziegler’in (Sydney Pollack) bilardo odasındaki uzun konuşma, tüm o gizemli olayların bir açıklaması mı yoksa ustaca bir örtbas mı, film bunu bilerek belirsiz bırakıyor.

## Müzik ve tekrar

Ligeti’nin *Musica ricercata*sından alınan, tek bir notanın inatla tekrarlandığı piyano parçası, Bill’in paranoyası arttıkça yeniden duyuluyor ve her seferinde biraz daha keskin geliyor. Kubrick tekrarı bir gerilim aracı olarak kullanıyor: aynı sokaklar, aynı kapılar, aynı sorular.

## Son söz

Film Alice’in çok kısa, çok sert ve neredeyse gülünç bir cümlesiyle bitiyor. Bütün o maskeler, parolalar ve tehditlerden sonra Kubrick’in vardığı yer bir ayin değil, bir oyuncak mağazasındaki sıradan bir konuşma. Evliliğin, birbirimizin içinden hiçbir zaman tamamen göremeyeceğimiz bir rüyayı paylaşmak olduğunu söylüyor. Ve sonra, kendi kariyerine de son noktayı koyuyor.

## Sonuç

Yavaş, uzun ve bilerek yapay bir film. İlk izleyişte “bu kadar mı?” diye düşündürebilir. Ama yıllar geçtikçe büyüyen, her izleyişte başka bir katmanını gösteren türden.`,
    pros: ['Nicole Kidman’ın monoloğu', 'Rüya gibi atmosfer ve Noel ışıkları', 'Ligeti ve Jocelyn Pook’un müzikleri'],
    cons: ['Temposu bazı bölümlerde fazla ağır', 'Tom Cruise’un rolü bilerek pasif; herkesi tatmin etmeyebilir'],
    tags: ['kubrick', 'evlilik', 'rüya', 'klasik'],
    hasSpoiler: true,
    featured: false,
    createdAt: '2026-12-04T12:00:00.000Z',
  },
  {
    id: 'la-la-land',
    tmdbId: 313369,
    movieTitle: 'Aşıklar Şehri',
    originalTitle: 'La La Land',
    year: 2016,
    director: 'Damien Chazelle',
    genres: ['Romantik', 'Dram', 'Müzik'],
    runtime: 128,
    posterPath: '/uDO8zWDhfWwoFdKS4fzkUJt0Rf0.jpg',
    backdropPath: '/nlPCdZlHtRNcF6C9hzUH4ebmV1w.jpg',
    rating: 4.5,
    title: 'Hayaller ile hayatın arasındaki beş dakika',
    summary:
      'Klasik Hollywood müzikallerine bir aşk mektubu gibi başlayıp, hayallerin bedeli üzerine acı tatlı bir finale varan, renkli ama hüzünlü bir film.',
    content: `## Trafikte bir şarkı

*Aşıklar Şehri* bir Los Angeles otoyolunda, trafikte sıkışmış arabaların arasında başlıyor. İnsanlar arabalarından inip dans etmeye başlıyor ve kamera, kesme yapmıyormuş gibi görünen tek bir uzun hareketle bu kalabalık koreografinin içinde dolaşıyor. Bu açılış filmin ne yapmak istediğini hemen anlatıyor: 1950’lerin MGM müzikallerinin coşkusunu bugünün sıradan, sıkışmış dünyasına taşımak.

## Mia ve Sebastian

Mia (Emma Stone), stüdyo kampüsündeki bir kafede çalışan ve seçmelerden seçmelere koşan bir oyuncu adayı. Sebastian (Ryan Gosling), caz kulüplerinin yerini tapas barlarına bıraktığı bir şehirde “gerçek caz”ı yaşatmak için kendi kulübünü açmayı hayal eden, inatçı bir piyanist. İlk karşılaşmaları kaba, ikincisi daha da kötü. Üçüncüsünde, şehre bakan bir tepede, gün batımında kavga eder gibi dans etmeye başlıyorlar.

Gosling ve Stone daha önce de birlikte oynamışlardı ve aralarındaki rahatlık her sahnede hissediliyor. İkisi de profesyonel şarkıcı ya da dansçı değil, ve film bunu saklamıyor. Sesleri biraz kırılgan, adımları biraz temkinli. Bu kusurlar filmi daha samimi kılıyor: bunlar yıldızlar değil, yıldız olmak isteyen iki insan.

## Mevsimler

Film mevsimlere bölünmüş: kış, bahar, yaz, sonbahar ve yeniden kış. Aşk baharda açıyor, yazın en parlak renklerine ulaşıyor ve sonbaharda, iki karakterin hayalleri birbirinin önüne geçmeye başladığında solmaya başlıyor. Linus Sandgren’in görüntüleri ana renklerle dolu: Mia’nın sarı, mavi ve yeşil elbiseleri, mor bir Los Angeles akşamı. Griffith Gözlemevi’nde yıldızların arasında süzüldükleri sahne filmin en masalsı anı.

Justin Hurwitz’in müzikleri ise filmin kalbi. Tekrar tekrar dönen piyano temaları bir noktadan sonra karakterlerin kendisi gibi duyulmaya başlıyor. Film boyunca farklı biçimlerde karşımıza çıkan o kısa melodiyi duyduğunuzda artık ne hissetmeniz gerektiğini biliyorsunuz.

## Bir tartışma sahnesi

Filmin en güçlü sahnesi bence şarkısız olanı: Mia ve Sebastian’ın akşam yemeğinde kavga ettikleri sahne. Sebastian başarılı ama sevmediği bir grupta çalmaktadır, Mia ise ondan hayalinden vazgeçmemesini ister. Kamera sabit, ışık sıcak, ve iki insanın birbirini en iyi tanıdığı yerden yaraladığını izliyoruz. Müzikalin parlak yüzeyinin altında film burada gerçek bir ilişki draması oluyor.

## Final

Filmin son on dakikası tartışmasız en çok konuşulan kısmı. Beş yıl sonra geçen bir epilogda Chazelle, karakterlerin yaşamadığı başka bir hayatı, tek bir müzikal sekansla gözümüzün önünden geçiriyor. Kendi kısa filmine sığmış bir “ya öyle olsaydı?” bu. O bakışma, o yarım gülümseme... Film mutlu bir son ile hüzünlü bir sonu aynı anda verip hiçbirini seçmiyor. Bazıları bunu kalp kırıcı buluyor, bazıları dürüst. Ben ikisi de olduğunu düşünüyorum.

## Eksikler

Film caz konusunda biraz fazla öğretici olabiliyor; Sebastian’ın cazın “ölmekte olduğu” üzerine konuşmaları zaman zaman bir derse dönüşüyor. Ayrıca filmin caz ve Los Angeles anlatısında beyaz bir kahramanın cazı “kurtarması” fikri haklı olarak eleştirildi. John Legend’ın karakteri bu tartışmaya film içinden bir cevap veriyor ama tam olarak kapatmıyor.

## Sonuç

*Aşıklar Şehri* her şeye rağmen içten bir film. Hayallerin peşinden gitmenin güzel olduğunu ama bunun her zaman bir bedeli olduğunu söylüyor. Ve o bedeli, hiç kimseyi suçlamadan, son bir bakışmaya sığdırıyor.`,
    pros: ['Justin Hurwitz’in müzikleri', 'Gosling ve Stone uyumu', 'Renk ve ışık kullanımı', 'Unutulmaz final sekansı'],
    cons: ['Caz üzerine konuşmalar yer yer öğretici', 'Şarkı performansları herkesi tatmin etmeyebilir'],
    tags: ['müzikal', 'caz', 'hollywood', 'aşk'],
    hasSpoiler: true,
    featured: false,
    createdAt: '2026-11-27T12:00:00.000Z',
  },
  {
    id: 'howls-moving-castle',
    tmdbId: 4935,
    movieTitle: 'Yürüyen Şato',
    originalTitle: 'Howl’s Moving Castle (ハウルの動く城)',
    year: 2004,
    director: 'Hayao Miyazaki',
    genres: ['Animasyon', 'Fantastik', 'Macera'],
    runtime: 119,
    posterPath: '/13kOl2v0nD2OLbVSHnHk8GUFEhO.jpg',
    backdropPath: '/nv5wwZou159v5OC61i4ElR7OqyY.jpg',
    rating: 4.5,
    title: 'Yaşlanarak gençleşen bir kız',
    summary:
      'Bir lanet, bir ateş iblisi ve yürüyen bir şato: Miyazaki’nin savaşa öfkesiyle masalsı sevgisini aynı çatı altında topladığı, sıcak ve dağınık bir başyapıt.',
    content: `## Bir şapkacı dükkânında başlayan masal

Sophie, babasından kalan şapkacı dükkânında çalışan, kendini sıradan ve güzel olmayan biri olarak gören genç bir kız. Bir gün sokakta yakışıklı ve gizemli büyücü Howl ile karşılaşıyor ve aynı akşam, Howl’un peşindeki Çorak Toprakların Cadısı tarafından lanetlenip doksan yaşında yaşlı bir kadına dönüştürülüyor. Laneti anlatamayan Sophie evden çıkıyor, kırlarda yürüyor ve sonunda, kendi kendine yürüyen, dumanlar tüttüren, borular ve kulelerden oluşmuş devasa bir yapıya, Howl’un şatosuna sığınıyor.

Film Diana Wynne Jones’un romanından uyarlandı, ama Miyazaki kitabın tonunu ve olay örgüsünün önemli bir kısmını kendi meselelerine göre değiştiriyor.

## Lanetin tuhaf tersliği

Filmin en güzel fikri, lanetin Sophie’yi aslında özgürleştirmesi. Genç Sophie çekingen ve kendine güvensizken, yaşlı Sophie dik başlı, pratik ve korkusuz. Şatoyu temizliyor, ateş iblisi Calcifer ile pazarlık ediyor, Howl’un çocuksu öfke krizlerini yönetiyor. Dikkatli bakınca Sophie’nin yaşının film boyunca sabit kalmadığını fark ediyorsunuz. Uyurken, cesur olduğunda ya da sevdiğini söylediğinde bir anlığına gençleşiyor; kendini küçük gördüğünde yeniden yaşlanıyor. Lanetin bir kısmı cadının, bir kısmı Sophie’nin kendisinin.

## Şatonun sakinleri

Şato yalnızca bir mekân değil, kendi başına bir karakter. Kapıdaki renkli çark onu farklı şehirlere açıyor; içerisi dağınık, sıcak, biraz kirli ve tamamen yaşanmış. Calcifer, Howl ile bir anlaşmayla şatoyu ayakta tutan, alaycı ve sevimli bir ateş. Markl, Howl’un çırağı. Sonradan aileye katılan yaşlı cadı ve konuşamayan şalgam kafalı korkuluk da dahil, film bir ailenin kan bağıyla değil, birbirine katlanmayı öğrenerek kurulabileceğini anlatıyor.

Howl ise Miyazaki’nin en ilginç erkek karakterlerinden biri: yakışıklı, kibirli, saçının rengi değişince dünyanın sonu gelmiş gibi davranan ve aslında savaştan ve sorumluluktan kaçan bir adam.

## Savaş

Masalın arka planında sürekli bir savaş var: gökyüzünde uçan bombardıman gemileri, yanan şehirler, büyücülerin canavarlara dönüşerek savaştırılması. Miyazaki filmi Irak Savaşı döneminde yaptı ve savaşa karşı öfkesini hiç saklamıyor. Howl’un geceleri bir kuş-canavara dönüşüp iki tarafın uçaklarına da saldırması, her seferinde biraz daha insanlığını kaybetmesi, filmin en karanlık katmanı.

Bu iki ton, sıcak bir aile masalı ile karanlık bir savaş hikâyesi, her zaman pürüzsüz bir şekilde bir araya gelmiyor. Ama Miyazaki’nin dünyasında güzellik ve yıkım hep yan yana duruyor.

## Görüntü ve müzik

Yeşil vadiler, çiçek tarlaları, göl kıyısındaki küçük ev... Studio Ghibli’nin el çizimi arka planları her karede bir tablo gibi. Joe Hisaishi’nin vals temalı ana müziği ise filmin ruhunu taşıyor: bir atlıkarınca gibi dönen, hem neşeli hem de hüzünlü bir melodi. Film bittikten sonra uzun süre kafanızda dönmeye devam ediyor.

## Eksikler

Filmin son yarım saati aceleye gelmiş hissettiriyor. Savaşın nasıl bittiği, bazı karakterlerin dönüşümleri ve laneti çözen anahtar çok hızlı geçiştiriliyor. Kitabı okuyanlar özellikle bu kısımda pek çok bağlantının kaybolduğunu düşünebilir.

## Sonuç

*Yürüyen Şato*, Miyazaki’nin en derli toplu filmi değil, ama belki de en sıcak olanı. Kendini değersiz hisseden bir kızın, yaşlanarak gençleşmesini anlatıyor. Ve sevginin, bir şatoyu ayakta tutan ateş kadar kırılgan ve güçlü olduğunu söylüyor.`,
    pros: ['Sophie’nin karakter gelişimi', 'Şatonun tasarımı ve dünyası', 'Joe Hisaishi’nin müziği'],
    cons: ['Son yarım saat aceleye gelmiş', 'Savaş hikâyesi yeterince açılmıyor'],
    tags: ['ghibli', 'miyazaki', 'animasyon', 'masal'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-11-19T12:00:00.000Z',
  },
  {
    id: 'across-the-universe',
    tmdbId: 4688,
    movieTitle: 'Seni İstiyorum',
    originalTitle: 'Across the Universe',
    year: 2007,
    director: 'Julie Taymor',
    genres: ['Müzik', 'Romantik', 'Dram'],
    runtime: 133,
    posterPath: '/447c8Te3DXC46rQvDEixKGO4dS6.jpg',
    backdropPath: '/s2mJnlqvRwVo1XpnmuPGvWso7pJ.jpg',
    rating: 3.5,
    title: '33 Beatles şarkısında altmışlar',
    summary:
      'Beatles şarkılarıyla anlatılan bir altmışlar hikâyesi: hikâyesi ince, ama görsel hayal gücü ve şarkı yorumlarıyla insanın içini ısıtan cesur bir müzikal.',
    content: `## Fikir

*Seni İstiyorum* (orijinal adıyla *Across the Universe*) tamamen Beatles şarkılarından oluşan bir müzikal. Karakterler birbirleriyle konuşmak yerine çoğu zaman bir Beatles şarkısıyla anlaşıyor ve hikâye, şarkıların sırasıyla değil, altmışların tarihsel akışıyla ilerliyor. Julie Taymor bu fikirle hem çok cesur hem de çok riskli bir şey denemiş.

## Liverpool’dan New York’a

Jude (Jim Sturgess), Liverpool limanında çalışan genç bir işçi. Hiç tanımadığı Amerikalı babasını bulmak için New York’a gidiyor. Orada Princeton’dan atılmak üzere olan, hayat dolu Max (Joe Anderson) ile arkadaş oluyor ve Max’in kız kardeşi Lucy’ye (Evan Rachel Wood) âşık oluyor. Greenwich Village’da bir evde; şarkıcı Sadie, gitarist Jo-Jo ve Ohio’dan kaçan Prudence ile birlikte yaşamaya başlıyorlar.

Karakterlerin adlarının çoğu Beatles şarkılarından geliyor ve film bununla oynamaktan hiç çekinmiyor. Prudence’ın kendini bir dolaba kapattığı sahnede arkadaşlarının kapıda ona hangi şarkıyı söylediğini tahmin etmek zor değil.

## Şarkılar

Filmin en güçlü yanı şarkı yorumları. Taymor şarkıları olduğu gibi kopyalamıyor, her birini yeni bir duyguya taşıyor. Neşeli bilinen bazı şarkılar burada yavaş ve kırık bir ağıta dönüşüyor; aşk şarkıları bir futbol sahasında ya da bowling salonunda söyleniyor. Siyahi bir gospel korosunun bir Beatles şarkısını Detroit ayaklanmaları sırasında ölen bir çocuğun cenazesinde söylediği sahne filmin en etkileyici anlarından biri.

Oyuncular şarkıları kendileri söylüyor ve çoğu, özellikle Jim Sturgess ve Dana Fuchs, gerçekten iyi. Bono ve Eddie Izzard’ın konuk oldukları psikedelik sahneler ise filmin en çılgın ve en dağınık kısımları.

## Taymor’un görsel dünyası

Julie Taymor tiyatro kökenli bir yönetmen ve bu her karede belli. Vietnam’a asker toplama sahnesinde, ünlü “Seni istiyorum” diyen Sam Amca afişi canlanıyor, askerler Vietnam ormanında dev bir Özgürlük Heykeli’ni sırtlarında taşıyor. Kukla gösterileri, sualtı sahneleri, renkli ışık efektleri... Bazıları muhteşem, bazıları biraz fazla. Ama film asla sıkıcı değil.

## Hikâyenin sorunu

Filmin zayıf noktası ne yazık ki hikâyesi. Altmışların büyük olayları (Vietnam, sivil haklar hareketi, öğrenci protestoları, psikedelik kültür) hızlı bir slayt gösterisi gibi geçiyor. Karakterler de şarkıların arasında birer simgeye dönüşüyor: savaşa giden genç, aktivist kız, sanatçı göçmen. Jude ve Lucy’nin aşk hikâyesi şarkılar sayesinde duygusal ama diyaloglar tek başına bu duyguyu taşıyamıyor.

Filmin vizyona girmeden önce stüdyoyla yönetmen arasında kurgu tartışması yaşandığı biliniyor ve bazı geçişlerde bunun izlerini hissetmek mümkün.

## Final

Yine de film finalinde, bir çatıda verilen bir konserle ve en bilinen Beatles şarkılarından biriyle, bütün eksiklerini affettiren bir sıcaklığa ulaşıyor. Beatles’ın neden bu kadar önemli olduğunu anlatmıyor, sadece gösteriyor: bu şarkılar hâlâ bir kalabalığı bir araya getirebiliyor.

## Sonuç

*Seni İstiyorum* kusursuz bir film değil. Hikâyesi zayıf, temposu dengesiz. Ama cesur, renkli ve samimi. Beatles seviyorsanız, şarkıları bambaşka hallerde dinlemenin keyfi tek başına izlemeye değer.`,
    pros: ['Şarkıların yaratıcı yorumları', 'Taymor’un görsel hayal gücü', 'Jim Sturgess ve Dana Fuchs’un vokalleri'],
    cons: ['İnce ve aceleci hikâye', 'Karakterler simgeden öteye geçemiyor', 'Psikedelik bölümler dağınık'],
    tags: ['beatles', 'müzikal', 'altmışlar', 'vietnam'],
    hasSpoiler: false,
    featured: false,
    createdAt: '2026-11-12T12:00:00.000Z',
  },
]

export function getReview(id) {
  return reviews.find((r) => r.id === id) ?? null
}

// Bir TMDB filmi için blogdaki inceleme (film sayfasında kullanılır)
export function getReviewByTmdbId(tmdbId) {
  return reviews.find((r) => r.tmdbId === Number(tmdbId)) ?? null
}

// Keşfet sayfası için arama, filtre ve sıralama
export function filterReviews({ query = '', genre = '', minRating = 0, sort = 'newest' } = {}) {
  const q = query.trim().toLocaleLowerCase('tr')
  const result = reviews.filter((r) => {
    const haystack = [r.movieTitle, r.originalTitle, r.title, r.director, ...r.tags]
      .join(' ')
      .toLocaleLowerCase('tr')
    return (!q || haystack.includes(q)) && (!genre || r.genres.includes(genre)) && r.rating >= minRating
  })
  const sorters = {
    newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
    oldest: (a, b) => a.createdAt.localeCompare(b.createdAt),
    rating: (a, b) => b.rating - a.rating,
    title: (a, b) => a.movieTitle.localeCompare(b.movieTitle, 'tr'),
  }
  return result.sort(sorters[sort] ?? sorters.newest)
}

export const allGenres = [...new Set(reviews.flatMap((r) => r.genres))].sort((a, b) => a.localeCompare(b, 'tr'))
