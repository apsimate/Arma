// Parça metinleri. ad: başlık, okunus: 1905 tarifnamesindeki okunuş, acik: bugünkü Türkçesi,
// tarifname: tarifnamenin verdiği anlam (yoksa boş), yorum: sonraki yayınların yüklediği anlam, not: ek açıklama
var GRUPLAR = [
  { ad: "Üst bölüm", parcalar: ["tugra", "gunes", "hilal"] },
  { ad: "Merkez", parcalar: ["tac", "kalkan", "mizrak", "kirmizi", "yesil"] },
  { ad: "Sağ taraf", parcalar: ["tekteber_sag", "cifteber", "kargi", "seyf", "top", "zirh", "asiret", "tomar", "gulle"] },
  { ad: "Sol taraf", parcalar: ["tufek", "tekteber_sol", "revolver", "asa", "terazi", "kitap", "cicek", "capa"] },
  { ad: "Kaide", parcalar: ["boru", "okluk", "mesale", "ok", "yay", "kaide"] },
  { ad: "Nişanlar", parcalar: ["sefkat", "osmani", "iftihar", "mecidi", "imtiyaz"] }
];
const M = "Mutlu, 2025", K = "Kırıkçı, 2011";
var PARCALAR = {
  tugra: { ad: "Tuğra", okunus: "tuğrâ-yı garrâ-yı hümâyûn", acik: "Padişahın parlak, gösterişli tuğrası",
    yorum: [["Hem devleti hem hükümdarı temsil eder.", M]],
    not: "Bu çizimdeki tuğra Sultan II. Abdülhamid’indir. Sağ üstünde “el-Gazi” unvanı yazar." },
  gunes: { ad: "Güneş ışınları", okunus: "şu‘â‘-ı zerrîn içerüsünde", acik: "Altın renkli ışınlar içinde",
    yorum: [["Güneş, imparatorluğun bütün topraklarını aydınlatır.", M]] },
  hilal: { ad: "Yazılı hilal", okunus: "Muhît-i dâiresinde “el-Müstenid” ibâre-i celîlesi menkûş", acik: "Çevresinde “el-Müstenid” yüce ibaresi işlenmiş",
    yorum: [["Hilal, devletin bir İslam devleti olduğunu ve hilafeti belirtir.", K]],
    not: "Tarifname bu ibareyi kalkanın çevresinde anlatır, hilalden ayrıca söz etmez. 1897 çiziminde yazı hilalin üzerindedir. “El-Müstenid”, “Allah’ın yardımlarına dayanan Osmanlı Devleti’nin hükümdarı Abdülhamid Han” anlamındaki cümlenin ilk kelimesidir." },
  tac: { ad: "Sorguçlu başlık", okunus: "Selâtîn-i izâm-ı Osmâniyye’nin serpûş-ı mefhareti olan tâc", acik: "Büyük Osmanlı padişahlarının övünç başlığı olan taç",
    tarifname: "Osmanlı padişahlarının onur başlığıdır.",
    yorum: [["Devletin kurucusu Osman Gazi’yi temsil eder.", K + "; " + M]] },
  kalkan: { ad: "Kalkan", okunus: "kadîmen vâsıta-i tahaffuz ittihâz olunan kalkan arma-i hümâyûnun merkezini teşkîl eyler", acik: "Eskiden korunma aracı olarak kullanılan kalkan, armanın merkezini oluşturur",
    yorum: [["Devletin koruyuculuğunu simgeler.", K + "; " + M], ["Çevresindeki yıldızlar on iki burcu ya da eyaletleri gösterir.", M]],
    not: "Tarifname kalkanı elips biçiminde ve tam karşıdan görünür diye tarif eder. Yıldızlardan söz etmez." },
  mizrak: { ad: "Mızraklar", okunus: "serpûşa yakın bir noktasında birer aded mızrak mâilen", acik: "Başlığa yakın bir noktada, iki yanda birer mızrak, eğik olarak",
    yorum: [["Türklerin geleneksel silahıdır, süvarileri simgeler.", M]] },
  kirmizi: { ad: "Kırmızı sancak", okunus: "püsküller ile berâber sağda kırmızı … sancaklar", acik: "Püsküllerle birlikte, sağda kırmızı sancak",
    yorum: [["Osmanlı sancağıdır, bağımsızlığı simgeler.", K + "; " + M]],
    not: "Tarifname yalnız rengini söyler. Hilal sayısını ve rengin anlamını yazmaz. Bu çizimde tek ay-yıldız vardır." },
  yesil: { ad: "Yeşil sancak", okunus: "püsküller ile berâber … solda yeşil sancaklar", acik: "Püsküllerle birlikte, solda yeşil sancak",
    yorum: [["Hilafet sancağı olarak anılır. Oysa hilafet sancağının rengi siyahtır, yalnız kılıfı yeşildir.", K + "; " + M]],
    not: "Tarifname yalnız rengini söyler. 1908 tarihli kartpostalda bu sancakta da tek ay-yıldız vardır. Safranbolu Hükümet Konağı’ndaki armada ise üç hilal işlenmiştir (Mutlu, 2025)." },
  tekteber_sag: { ad: "Tek ağızlı teber", okunus: "Esliha-i atîkadan tek … ağızlı birer aded teber", acik: "Eski silahlardan, tek ağızlı bir teber (uzun saplı balta)",
    yorum: [["Tören silahıdır.", K + "; " + M]] },
  cifteber: { ad: "Çift ağızlı teber", okunus: "Esliha-i atîkadan … çift ağızlı birer aded teber", acik: "Eski silahlardan, çift ağızlı bir teber",
    yorum: [["Dervişlerin simgesel silahlarındandır.", K + "; " + M]] },
  kargi: { ad: "Kargı", okunus: "bir aded kargı", acik: "Bir kargı (uzun saplı, sivri uçlu silah)",
    not: "Bazı yayınlarda mızrak diye geçer. Tarifname burada “kargı” kelimesini kullanır." },
  seyf: { ad: "Yeni tarz kılıç", okunus: "piyâde ve süvârî asâkir-i şâhâneye mahsûs nev-usûl bir aded seyf", acik: "Piyade ve süvari askerlerine özgü, yeni tarzda bir kılıç",
    yorum: [["19. yüzyıl subaylarının tören kılıçlarını andırır.", M]] },
  top: { ad: "Top", okunus: "top", acik: "Top",
    yorum: [["Topçu Ocağı’nı temsil eder, İstanbul’un fethini hatırlatır.", M]] },
  zirh: { ad: "Zırh", okunus: "bir aded zırh", acik: "Bir zırh",
    not: "Bazı yayınlar bu parçaya borazan der. Tarifname bu tarafta boru saymaz, zırh sayar. Parça bu nedenle zırh olarak eşleştirilmiştir." },
  asiret: { ad: "Aşiret kılıcı", okunus: "kadîmen isti‘mâl olunan aşîret kılıncı", acik: "Eskiden kullanılan aşiret kılıcı",
    yorum: [["Geleneksel Türk kılıcıdır; adalet, güç ve savaşçılığı simgeler.", K + "; " + M]] },
  tomar: { ad: "Tomar", okunus: "tomar", acik: "Topun içini silmekte kullanılan, ucu fırçalı çubuk",
    not: "Bazı yayınlarda bozdoğan (gürz) diye geçer. Tarifname gürz saymaz. Topun yanındaki bu parça, kelimenin askerlikteki anlamına uyduğu için tomar olarak eşleştirilmiştir." },
  gulle: { ad: "Gülleler", okunus: "", acik: "Top gülleleri",
    not: "Çizimde vardır, ancak tarifnamede adı geçmez. Benzer üç gülle 1850 tarihli Tanzimat Madalyası’nda da bulunur (Eldem, 2009)." },
  tufek: { ad: "Süngülü tüfek", okunus: "Esliha-i cedîdeden ma‘ süngü tüfenk", acik: "Yeni silahlardan, süngüsüyle birlikte tüfek",
    yorum: [["19. yüzyıl ordusunun ana silahıdır.", M]] },
  tekteber_sol: { ad: "Tek ağızlı teber", okunus: "bunun altında tek ağızlı bir aded teber", acik: "Tüfeğin altında, tek ağızlı bir teber (uzun saplı balta)",
    yorum: [["Tören silahıdır.", K + "; " + M]] },
  revolver: { ad: "Revolver", okunus: "bir aded revolver", acik: "Bir toplu tabanca",
    yorum: [["Ordunun modernleşmesini simgeler.", M]] },
  asa: { ad: "Asa", okunus: "daha aşağısında asâ", acik: "Daha aşağıda asa",
    yorum: [["Hz. Musa’nın asası olarak yorumlanır; bilgiyi ve yönetimi simgeler.", K + "; " + M]],
    not: "1905 tarihli nüshada terazi bu asaya asılıdır. 1906 tarihli yazının eki olan nüshada asadan söz edilmez." },
  terazi: { ad: "Terazi", okunus: "mîzân-ı adâlet olan terâzû", acik: "Adalet ölçüsü olan terazi",
    tarifname: "Adaleti temsil eder.",
    yorum: [["Devletin ve sultanın adaletini simgeler.", K + "; " + M]] },
  kitap: { ad: "Kitaplar", okunus: "ahkâm-ı şer‘iyye ve nizâmiyyeyi câmi‘ kitâb", acik: "Şeriat ve kanun hükümlerini içinde toplayan kitap",
    tarifname: "Hukuku temsil eder.",
    yorum: [["Biri Kur’an-ı Kerim, diğeri 1876 tarihli Kanun-ı Esasi’dir.", K + "; " + M]],
    not: "Tarifnamede Kur’an-ı Kerim ve Kanun-ı Esasi adları geçmez." },
  cicek: { ad: "Çiçeklik ve çiçek demeti", okunus: "şükûfedân içinde bir demet ezhâr", acik: "Çiçeklik içinde bir demet çiçek",
    tarifname: "“Nümûne-i musâfât olan şükûfe”, yani samimiyetin örneği olan çiçek.",
    yorum: [["Bereket boynuzudur; devletin bereketli topraklarını temsil eder.", "Altıer, 2018; " + M]],
    not: "Tarifnamede bereket boynuzu adı geçmez." },
  capa: { ad: "Gemi çapası", okunus: "süfün-i hümâyûna mahsûs lenger", acik: "Donanma gemilerine özgü çapa",
    yorum: [["Osmanlı donanmasını ve denizciliği temsil eder.", M]] },
  boru: { ad: "Boru", okunus: "ortada asâkir-i şâhâneye mahsûs boru", acik: "Ortada, askerlere özgü boru",
    yorum: [["Haber vermenin sembolüdür.", K + "; " + M]] },
  okluk: { ad: "Okluk", okunus: "bunun sağ cihetinde ok gılâfı", acik: "Borunun sağ yanında ok kılıfı",
    yorum: [["Ok ve yayla birlikte ata silahlarını simgeler.", M]] },
  mesale: { ad: "Meşale", okunus: "sol cihetinde meş‘ale", acik: "Borunun sol yanında meşale",
    yorum: [["Aydınlatır ve yol gösterir; eğitimi temsil eder.", M]] },
  ok: { ad: "Oklar", okunus: "iki aded ok", acik: "İki ok",
    yorum: [["Geleneksel ata silahıdır.", M]] },
  yay: { ad: "Yay", okunus: "bir aded yay al kordalya ile merbût", acik: "Kırmızı kurdeleyle bağlı bir yay",
    yorum: [["Geleneksel ata silahıdır.", M]],
    not: "Tarifnameye göre boru, okluk, meşale, oklar ve yay al kurdeleyle birbirine bağlıdır." },
  kaide: { ad: "Süslemeli kaide", okunus: "Arma-i hümâyûnun kâ‘idesini teşkîl eden … menkûşât", acik: "Armanın kaidesini oluşturan ve nişanların asılmasına ayrılan işlemeli süsler",
    not: "Kıvrık dallı bu Batı tarzı süslemenin Tanzimat Madalyası’ndan geldiği düşünülmektedir (Mutlu, 2025)." },
  sefkat: { ad: "Şefkat Nişanı", okunus: "sol cihetine murassa‘ Osmânî ve Şefkat nişân-ı zî-şân-ı hümâyûnları", acik: "Sol tarafına, değerli taşlarla süslü Osmanî ve Şefkat nişanları",
    not: "1878’de II. Abdülhamid döneminde çıkarıldı. Savaş ve afetlerde yardımı dokunan kadınlara verilirdi (Kırıkçı, 2011)." },
  osmani: { ad: "Osmanî Nişanı", okunus: "sol cihetine murassa‘ Osmânî ve Şefkat nişân-ı zî-şân-ı hümâyûnları", acik: "Sol tarafına, değerli taşlarla süslü Osmanî ve Şefkat nişanları",
    not: "1862’de Sultan Abdülaziz tarafından çıkarıldı. Devlet hizmetinde üstün başarı gösterenlere verilirdi (Kırıkçı, 2011)." },
  iftihar: { ad: "İftihar Madalyası", okunus: "Sultân Mahmûd Hân-ı Sânî hazretlerinin ihdâs buyurdukları murassa‘ İftihâr madalyası", acik: "Sultan II. Mahmud’un çıkardığı, değerli taşlarla süslü İftihar Madalyası",
    not: "Bugünkü yayınlarda Nişan-ı İftihar adıyla geçer." },
  mecidi: { ad: "Mecidî Nişanı", okunus: "sağ cihetine … Mecîdî ve İmtiyâz nişânı", acik: "Sağ tarafına Mecidî ve İmtiyaz nişanları",
    not: "1851’de Sultan Abdülmecid tarafından çıkarıldı. Üzerinde “Gayret, Hamiyet, Sadakat” yazar (Kırıkçı, 2011)." },
  imtiyaz: { ad: "İmtiyaz Nişanı", okunus: "sağ cihetine … Mecîdî ve İmtiyâz nişânı", acik: "Sağ tarafına Mecidî ve İmtiyaz nişanları",
    not: "II. Abdülhamid tarafından çıkarıldı. 1878 tarihini taşır, ancak Aralık 1881’de çıkarıldığı anlaşılmaktadır (Eldem, 2009)." }
};
const TARIFNAME = [
  ["Arma-i Osmânî, Devlet-i Aliyye-i Osmâniyye’nin kuvve-i berriye ve bahriyesi, esliha-i kadîme ve cedîdesi, sancağını, ahkâm-ı şer‘iyye ve nizâmiyyeyi câmi‘ kitâbı, mîzân-ı adâlet olan terâzû ile nümûne-i musâfât olan şükûfe ve nişân-ı zî-şân-ı devleti ihtivâ eyler.",
   "Osmanlı arması; devletin kara ve deniz kuvvetlerini, eski ve yeni silahlarını, sancağını, şeriat ve kanun hükümlerini toplayan kitabı, adalet ölçüsü olan teraziyi, samimiyet örneği olan çiçeği ve devletin şanlı nişanlarını içerir."],
  ["Emâkin-i emîriyye ve askeriyye ve mebânî-i sâireye vaz‘ olunan arma-i hümâyûnlar tûlânî, nişân-ı hümâyûn ile madalyalardaki armalar dâire sûretinde resm olunur. Muhît-i dâiresinde “el-Müstenid” ibâre-i celîlesi menkûş olub kat‘-ı nâkıs şeklinde tâm cebheden irâe olunmak şartıyla kadîmen vâsıta-i tahaffuz ittihâz olunan kalkan arma-i hümâyûnun merkezini teşkîl eyler.",
   "Resmî ve askerî yerlere ve diğer binalara konulan armalar uzunlamasına, nişan ve madalyalardaki armalar daire biçiminde çizilir. Çevresinde “el-Müstenid” yüce ibaresi işlenmiş, elips biçiminde ve tam karşıdan gösterilen, eskiden korunma aracı olarak kullanılan kalkan armanın merkezini oluşturur."],
  ["Selâtîn-i izâm-ı Osmâniyye’nin serpûş-ı mefhareti olan tâc kalkanın muntasıf bir noktasında bâlâsına resm olunacağı gibi cüz’î fâsıla ile daha yukarusunda şu‘â‘-ı zerrîn içerüsünde tuğrâ-yı garrâ-yı hümâyûn tersîm olunur.",
   "Büyük Osmanlı padişahlarının övünç başlığı olan taç, kalkanın ortasında ve üstünde çizilir. Biraz aralıkla daha yukarıda, altın ışınlar içinde padişahın tuğrası yer alır."],
  ["Kalkanın sağ ve sol cihetlerinde serpûşa yakın bir noktasında birer aded mızrak mâilen ve ânı müte‘âkib püsküller ile berâber sağda kırmızı ve solda yeşil sancaklar toplanmış bir vaz‘iyyetde kezâlik mâilen kalkanın sağ ve sol cihetlerine vaz‘ olunur.",
   "Kalkanın sağında ve solunda, başlığa yakın bir noktada birer mızrak eğik olarak durur. Ardından püskülleriyle birlikte sağda kırmızı, solda yeşil sancak, toplanmış hâlde ve yine eğik olarak yerleştirilir."],
  ["Esliha-i atîkadan tek ve çift ağızlı birer aded teberle bir aded kargı, piyâde ve süvârî asâkir-i şâhâneye mahsûs nev-usûl bir aded seyf ile top ve bir aded zırh, kadîmen isti‘mâl olunan aşîret kılıncı ile tomar arma-i hümâyûnun sağ cihetini tezyîn eyler.",
   "Eski silahlardan tek ve çift ağızlı birer teber ile bir kargı, piyade ve süvari askerlerine özgü yeni tarzda bir kılıç, top, bir zırh, eskiden kullanılan aşiret kılıcı ve tomar armanın sağ tarafını süsler."],
  ["Esliha-i cedîdeden ma‘ süngü tüfenk ve bunun altında tek ağızlı bir aded teber ve bir aded revolver, daha aşağısında asâ, buna mu‘allak mîzân ile kefeleri altına resm olunan kitâblar, şükûfedân içinde bir demet ezhâr ve süfün-i hümâyûna mahsûs lenger arma-i hümâyûnun sol cihetini teşkîl eder.",
   "Yeni silahlardan süngülü tüfek, altında tek ağızlı bir teber ve bir toplu tabanca; daha aşağıda asa, ona asılı terazi ve kefelerinin altında çizilen kitaplar; çiçeklik içinde bir demet çiçek ve donanma gemilerine özgü çapa armanın sol tarafını oluşturur."],
  ["Arma-i hümâyûnun kâ‘idesini teşkîl eden ve nişân-ı zî-şân-ı hümâyûnun ta‘lîkine hasr olunan menkûşâtlar [?] kalkanın arasındaki boşluğa ortada asâkir-i şâhâneye mahsûs boru, bunun sağ cihetinde ok gılâfı ve sol cihetinde meş‘ale, iki aded ok, bir aded yay al kordalya ile merbût arma vaz‘iyyetinde resm olunur.",
   "Armanın kaidesini oluşturan ve nişanların asılmasına ayrılan süslerle kalkan arasındaki boşluğa, ortada askerlere özgü boru, sağında ok kılıfı, solunda meşale, iki ok ve bir yay, al kurdeleyle bağlı olarak çizilir."],
  ["Hâkân-ı merhûm ve mağfûrun-leh cennet-mekân Sultân Mahmûd Hân-ı Sânî hazretlerinin ihdâs buyurdukları murassa‘ İftihâr madalyası, sağ cihetine mevzi‘ [?] Mecîdî ve İmtiyâz nişânı ve sol cihetine murassa‘ Osmânî ve Şefkat nişân-ı zî-şân-ı hümâyûnları tezyînât-ı menkûşeye ta‘lîk olunur. 24 Teşrîn-i Sânî [1]321",
   "Merhum Sultan II. Mahmud’un çıkardığı, değerli taşlarla süslü İftihar Madalyası’nın sağ tarafına Mecidî ve İmtiyaz, sol tarafına Osmanî ve Şefkat nişanları işlemeli süslere asılır. 7 Aralık 1905"]
];

// Merak uyandıran sorular: [soru, açılacak parça]
const SORULAR = [
  ["Bu gerçekten bereket boynuzu mu?", "cicek"],
  ["Yeşil sancakta kaç hilal var?", "yesil"],
  ["Kitapların adı belgede yazıyor mu?", "kitap"],
  ["Terazi neye asılı?", "asa"],
  ["Belgede hiç adı geçmeyen parça hangisi?", "gulle"],
  ["Hilaldeki yazı ne diyor?", "hilal"]
];
// Belge ile sonraki yorumun ayrıldığı parçalar
const KARSILASTIR = ["cicek", "kitap", "yesil", "tac", "kalkan", "asa"];
// Oyun ipuçları. yetiskin: tarifnamenin kendi sözleri, cocuk: bilmece
const OYUN = {
  yetiskin: [["mîzân-ı adâlet olan terâzû", "terazi"], ["şükûfedân içinde bir demet ezhâr", "cicek"], ["süfün-i hümâyûna mahsûs lenger", "capa"], ["selâtîn-i izâm-ı Osmâniyye’nin serpûş-ı mefhareti olan tâc", "tac"], ["ahkâm-ı şer‘iyye ve nizâmiyyeyi câmi‘ kitâb", "kitap"], ["ma‘ süngü tüfenk", "tufek"], ["bir aded revolver", "revolver"], ["kadîmen vâsıta-i tahaffuz ittihâz olunan kalkan", "kalkan"], ["tuğrâ-yı garrâ-yı hümâyûn", "tugra"], ["sol cihetinde meş‘ale", "mesale"], ["ortada asâkir-i şâhâneye mahsûs boru", "boru"], ["sağda kırmızı sancak", "kirmizi"], ["bir aded kargı", "kargi"], ["murassa‘ İftihâr madalyası", "iftihar"]],
  cocuk: [["Tartarım ama konuşmam. Adaleti gösteririm.", "terazi"], ["Rengârenk açarım. Samimiyetin örneğiyim.", "cicek"], ["Denizde gemiyi yerinde tutarım.", "capa"], ["Sayfalarım var. Hukuku gösteririm.", "kitap"], ["Oval biçimliyim, eskiden askerleri korurdum.", "kalkan"], ["Kırmızıyım, üzerimde ay ve yıldız var.", "kirmizi"], ["Yeşil renkli sancak benim.", "yesil"], ["Padişahın imzasıyım, en yukarıdayım.", "tugra"], ["Ucumda ateş yanar, karanlığı aydınlatırım.", "mesale"], ["Üflenince ses çıkarırım, askerleri çağırırım.", "boru"], ["Padişahların başlığıyım.", "tac"], ["Altın gibi parlarım, tuğranın çevresine ışık saçarım.", "gunes"]]
};
// Zaman çizelgesi: yil, baslik, metin, kaynak, resim (belge klasöründe, yoksa boş), oran
const ZAMAN = [
  { yil: "1798–1799", baslik: "Benzer semboller görülüyor", metin: "Sultan III. Selim dönemine tarihlenen bir mühürde sonraki armayı andıran semboller vardır. Bu mührü 1905 armasına doğrudan bağlayan bir belge bulunmamıştır.", kaynak: "Özdemir, 1997; Mutlu, 2025" },
  { yil: "1850", baslik: "Tanzimat Madalyası", metin: "Madalyadaki kıvrık dallı süsleme ve üç gülle, sonraki armada da karşımıza çıkar.", kaynak: "Eldem, 2009; Mutlu, 2025" },
  { yil: "1857", baslik: "Londra’dan bir yazı", metin: "Mart 1857 tarihli bu belge, Londra’da hazırlanan arma tasarımıyla ilgilidir.", kaynak: "BOA, A.AMD, 72/29", resim: "mektup.jpg" },
  { yil: "1860", baslik: "Kadife kaptaki amblem", metin: "Tasdiknâmenin kabında güneş ışınları, sancaklar ve silahlar bir aradadır. Bu amblemin arma olarak kullanıldığı düşünülür. Üzerinde tuğra ve terazi yoktur.", kaynak: "BOA, MHD, 168", resim: "amblem.jpg" },
  { yil: "1883", baslik: "İmtiyaz Madalyası", metin: "Arşiv özetine göre madalyanın bir yüzünde Devlet-i Aliyye’nin arması bulunur.", kaynak: "BOA, MB.İ, 127/139" },
  { yil: "1888–1902", baslik: "Arma çarşıya çıkıyor", metin: "Mezar taşına, mağazaya ve fabrikaya arma koymak izne bağlıydı. 1902 tarihli belgeler armanın ticari marka olarak kullanılmasının yasaklandığını gösterir.", kaynak: "BOA, Y.MTV, 33/68; İ.HUS, 49/15; DH.MKT, 515/6; Y.A.RES, 116/34" },
  { yil: "1897", baslik: "Bu sitedeki çizim", metin: "Cidde’deki gümrük binasına konacak levhayla ilgili yazışmada bu arma resmi yer alır. Sitedeki bütün parçalar bu çizimden çıkarıldı.", kaynak: "BOA, İ.RSM, 7/61", resim: "cizim.jpg" },
  { yil: "1905", baslik: "Tarifname yazılıyor", metin: "Devlet, armanın parçalarını 7 Aralık 1905 tarihli bir metinle tek tek anlattı. Hangi parçanın nerede duracağı da burada yazar.", kaynak: "BOA, Y.A.RES, 135/22", resim: "tarifname.jpg" },
  { yil: "1906", baslik: "Bir nüsha elçiliğe", metin: "Armanın tarifi ve resmi Avusturya Sefareti’ne verildi.", kaynak: "BOA, İ.DH, 1447/32" },
  { yil: "1908", baslik: "Renkli bir kartpostal", metin: "Meşrutiyet’in ilanı anısına basılan kartpostalda arma renklidir. İki sancakta da tek ay-yıldız görülür. Sitedeki renkler bu karttan ve tarifnameden alındı.", kaynak: "Moda Müzayede, 5 Mart 2023, lot 1310", resim: "kartpostal.jpg" }
];
// Anket tahminleri (106 yetişkin): soru, doğru yüzde, açıklama
const TAHMIN = [
  ["106 yetişkinin yüzde kaçı “yeşil sancakta üç hilal var” dedi?", 63.2, "Tek hilal diyenler yüzde 13,2’de kaldı. Tarifname hilal sayısı vermez. 1908 kartpostalında tek ay-yıldız, Safranbolu Hükümet Konağı’ndaki armada üç hilal vardır."],
  ["Yüzde kaçı armanın hangi dönemde yapıldığını bilmediğini söyledi?", 36.8, "Yüzde 27,4’ü de Fatih, Yavuz ya da Kanuni dönemini işaretledi. II. Abdülhamid diyenler yüzde 28,3’tür."],
  ["Yüzde kaçı armadaki teraziyi hatırladı?", 28.3, "En çok hatırlanan parça yüzde 88,7 ile tuğraydı. Çiçekliği hatırlayanlar yüzde 13,2’de kaldı."]
];
// STL klasörünün açık adresi (ör. Google Drive). Boşsa sayfa indirme bağlantısı göstermez.
const STL_ADRES = "arma-stl.zip";
// 3B parçalar: dosya adı, görünen ad, bağlı olduğu parça
var MODELLER = [
  ["terazi", "Terazi", "terazi"], ["cicek", "Çiçek demeti", "cicek"], ["ciceklik", "Çiçeklik", "cicek"], ["kalkan", "Kalkan", "kalkan"], ["baslik", "Sorguçlu başlık", "tac"], ["kitaplar", "Kitaplar", "kitap"],
  ["kirmizi-sancak", "Kırmızı sancak", "kirmizi"], ["yesil-sancak", "Yeşil sancak", "yesil"], ["sancak-gonderleri", "Sancak gönderleri", "kirmizi"], ["mizraklar", "Mızraklar", "mizrak"], ["gunes", "Güneş ışınları", "gunes"], ["asa", "Asa", "asa"],
  ["revolver", "Revolver", "revolver"], ["kilic", "Tören kılıcı", "seyf"], ["top", "Top", "top"], ["capa", "Gemi çapası", "capa"], ["boru-ok-yay", "Boru, meşale, ok ve yay", "boru"], ["kaide", "Süslemeli kaide", "kaide"],
  ["sefkat", "Şefkat Nişanı", "sefkat"], ["osmani", "Osmanî Nişanı", "osmani"], ["iftihar", "İftihar Madalyası", "iftihar"], ["mecidi", "Mecidî Nişanı", "mecidi"], ["imtiyaz", "İmtiyaz Nişanı", "imtiyaz"]
];
