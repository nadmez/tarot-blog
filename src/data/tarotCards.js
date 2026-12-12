const MAJOR_ARCANA = [
  {
    slug: "deli",
    name: "Deli",
    image: "/assets/images/thefool.jpeg",
    meaning:
      "Yeni bir yolculuğa cesaretle adım atmayı ve belirsizliği bir davet olarak görmeyi hatırlatır.",
  },
  {
    slug: "buyucu",
    name: "Büyücü",
    image: "/assets/images/themagician.jpeg",
    meaning:
      "Elindeki araçları fark edip niyetini netleştirdiğinde düşüncelerini gerçeğe dönüştürebileceğini anlatır.",
  },
  {
    slug: "yuksek-rahibe",
    name: "Yüksek Rahibe",
    image: "/assets/images/thehighpriestess.jpeg",
    meaning:
      "Sezgilerini dinlemenin ve görünmeyen bilgiye güvenmenin zamanı geldiğini fısıldar.",
  },
  {
    slug: "imparatorice",
    name: "İmparatoriçe",
    image: "/assets/images/theempress.jpeg",
    meaning:
      "Bereketi, şefkati ve yaratıcılığı besleyerek kendine de başkalarına da alan açmayı öğütler.",
  },
  {
    slug: "imparator",
    name: "İmparator",
    image: "/assets/images/theemperor.jpeg",
    meaning:
      "Sınırların ve düzenin, özgürlüğü tehdit etmek yerine ona sağlam bir zemin sunduğunu gösterir.",
  },
  {
    slug: "hierofan",
    name: "Hierofan",
    image: "/assets/images/thehierophant.jpeg",
    meaning:
      "Geleneğin bilgeliğiyle kendi inancını harmanlayarak anlam arayışına yön vermeyi önerir.",
  },
  {
    slug: "asiklar",
    name: "Aşıklar",
    image: "/assets/images/TheLovers.jpg",
    meaning:
      "Kalbinle aklın arasında değil, iki değer arasında dürüst bir seçim yapmayı hatırlatır.",
  },
  {
    slug: "savas-arabasi",
    name: "Savaş Arabası",
    image: "/assets/images/thechariot.jpeg",
    meaning:
      "İradeyi toplayıp zıt güçleri aynı yöne çevirdiğinde ilerlemenin kaçınılmaz olduğunu anlatır.",
  },
  {
    slug: "guc",
    name: "Güç",
    image: "/assets/images/thestrength.jpeg",
    meaning:
      "Gücün sertlikte değil, sabır ve şefkatle kendi dürtülerini yönetmekte saklı olduğunu hatırlatır.",
  },
  {
    slug: "ermis",
    name: "Ermiş",
    image: "/assets/images/thehermit.jpeg",
    meaning:
      "Dışarıdaki gürültüden çekilip iç sesini duymak için sessizliğe ihtiyacın olduğunu söyler.",
  },
  {
    slug: "kader-carki",
    name: "Kader Çarkı",
    image: "/assets/images/wheeloffortune.jpeg",
    meaning:
      "Hayatın döngülerine teslim olmayı ve değişimin getirdiği fırsatı fark etmeyi önerir.",
  },
  {
    slug: "adalet",
    name: "Adalet",
    image: "/assets/images/justice.jpeg",
    meaning:
      "Neden-sonuç dengesine bakarak dürüst, tarafsız ve hesap verebilir bir karar vermeyi salık verir.",
  },
  {
    slug: "asilan-adam",
    name: "Asılan Adam",
    image: "/assets/images/thehangedman.jpeg",
    meaning:
      "Beklemeyi kayıp değil, olaylara başka bir açıdan bakma fırsatı olarak görmeyi öğütler.",
  },
  {
    slug: "olum",
    name: "Ölüm",
    image: "/assets/images/death.jpeg",
    meaning:
      "Bir dönemin bitişini kabul ederek yeni bir başlangıca yer açmanın doğallığını anlatır.",
  },
  {
    slug: "denge",
    name: "Denge",
    image: "/assets/images/temperance.jpeg",
    meaning:
      "Uçların arasında ölçülü bir orta yol bularak ruhu ve gündelik hayatı uyumlamayı önerir.",
  },
  {
    slug: "seytan",
    name: "Şeytan",
    image: "/assets/images/thedevil.jpeg",
    meaning:
      "Bağımlılıkları ve korkuları fark edip onları besleyen seçimleri sorgulamaya çağırır.",
  },
  {
    slug: "kule",
    name: "Kule",
    image: "/assets/images/thetower.jpeg",
    meaning:
      "Sarsılan yapıların ardında daha dürüst ve sağlam bir temel kurma şansının yattığını gösterir.",
  },
  {
    slug: "yildiz",
    name: "Yıldız",
    image: "/assets/images/thestar.jpeg",
    meaning:
      "İyileşme ve umut için sessizce parlayan bir rehberin her zaman var olduğunu hatırlatır.",
  },
  {
    slug: "ay",
    name: "Ay",
    image: "/assets/images/themoon.jpeg",
    meaning:
      "Belirsizlikte bile sezgine güvenmeyi ve karanlığın içindeki ince işaretleri okumayı önerir.",
  },
  {
    slug: "gunes",
    name: "Güneş",
    image: "/assets/images/thesun.jpeg",
    meaning:
      "Neşeyi, açıklığı ve canlılığı paylaşarak hayatın aydınlık yüzüne güvenmeyi anlatır.",
  },
  {
    slug: "yargi",
    name: "Yargı",
    image: "/assets/images/judgement.jpeg",
    meaning:
      "Geçmişi dürüstçe değerlendirip kendini affederek daha yüksek bir farkındalığa uyanmayı önerir.",
  },
  {
    slug: "dunya",
    name: "Dünya",
    image: "/assets/images/theworld.jpeg",
    meaning:
      "Bir döngüyü tamamlamanın huzuruyla kazandığın deneyimi kutlamayı ve paylaşmayı hatırlatır.",
  },
];

const RANKS = [
  { display: "Ası", slug: "asi", file: "ace" },
  { display: "İkilisi", slug: "ikilisi", file: "two" },
  { display: "Üçlüsü", slug: "uclusu", file: "three" },
  { display: "Dörtlüsü", slug: "dortlusu", file: "four" },
  { display: "Beşlisi", slug: "beslisi", file: "five" },
  { display: "Altılısı", slug: "altilisi", file: "six" },
  { display: "Yedilisi", slug: "yedilisi", file: "seven" },
  { display: "Sekizlisi", slug: "sekizlisi", file: "eight" },
  { display: "Dokuzlusu", slug: "dokuzlusu", file: "nine" },
  { display: "Onlusu", slug: "onlusu", file: "ten" },
  { display: "Valesi", slug: "valesi", file: "page" },
  { display: "Şövalyesi", slug: "sovalyesi", file: "knight" },
  { display: "Kraliçesi", slug: "kralicesi", file: "queen" },
  { display: "Kralı", slug: "krali", file: "king" },
];

const SUITS = [
  {
    id: "asalar",
    heading: "Asalar",
    genitive: "Asaların",
    slugBase: "asalar",
    file: "wands",
    meanings: [
      "İçindeki kıvılcımın peşinden gitmek için enerjini toplayabileceğin bir başlangıç sunar.",
      "Yeni bir plan mı yoksa mevcut yol mu diye düşünürken cesaretini ikiye bölmemeyi öğütler.",
      "Attığın adımların ufku genişlettiğini görüp ileriye dönük beklentini canlı tutmayı önerir.",
      "Sevinçli bir dönüm noktasını kutlamak ve emeğinin karşılığını paylaşmak için alan açar.",
      "Rekabetin ve küçük çatışmaların seni yıldırmasına izin vermeden kendi tarzını korumayı öğütler.",
      "Küçük de olsa görünür bir başarı, doğru yolda olduğuna dair güvenini tazeler.",
      "Sana yüklenen beklentilere karşı durup kendi savunma alanını sevgiyle korumayı önerir.",
      "Haberler ve hareket hızlanırken akışı zorlamadan enerjini doğru yere yönlendirmeni öğütler.",
      "Yorgunluğa rağmen son bir gayretle direnç göstermenin değerini hatırlatır.",
      "Omuzlarında taşıdığın gereksiz yükleri bırakarak sorumluluğu paylaşmayı önerir.",
      "Meraklı bir öğrenci gibi yeni bir tutkuyu keşfetmeye açık olmayı teşvik eder.",
      "İlham geldiğinde tereddüt etmeden harekete geçmenin getirdiği canlılığı anlatır.",
      "Kendi ateşini besleyip çevresine güven ve sıcaklık yayarak liderlik etmeyi gösterir.",
      "Vizyonunu cesurca sahiplenip başkalarını da bu yolda yürümeye davet etmeyi salık verir.",
    ],
  },
  {
    id: "kupalar",
    heading: "Kupalar",
    genitive: "Kupaların",
    slugBase: "kupalar",
    file: "cups",
    meanings: [
      "Kalbinin yeni bir duyguya açılmasına izin vererek sevgiyi sessizce kucaklamayı gösterir.",
      "Karşılıklı güven ve ilgiyle kurulan bağın iki kişiyi de besleyen bir aynaya dönüştüğünü anlatır.",
      "Paylaşılan sevincin ve dostluğun, kutlamayı daha anlamlı kıldığını hatırlatır.",
      "Bir teklife hemen atlamak yerine kendi ihtiyaçlarının farkına varmayı öğütler.",
      "Kaybın yasını tutarken geride kalanlara bakmanın sessiz tesellisini önerir.",
      "Geçmişten bir hatıra, bugün sana neyin gerçekten değerli olduğunu fısıldar.",
      "Seçeneklerin çokluğu içinde hayal ile gerçeği ayırt etmeyi salık verir.",
      "Duygusal olarak doyurmayan bir durumu geride bırakma kararını nazikçe destekler.",
      "Kendi mutluluğunu başkasının onayına bağlamadan tatmayı hatırlatır.",
      "Sevgiyi ve uyumu paylaşarak ait olduğun yeri bulmanın huzurunu anlatır.",
      "İçinden gelen yaratıcı ve duyarlı sesi dinlemeye, onu küçümsememeye çağırır.",
      "Kalbinin çağrısına romantik bir cesaretle cevap vermeyi, ama zemini de görmeyi önerir.",
      "Empatiyle dinleyip duygulara güvenli bir alan açmanın iyileştirici gücünü gösterir.",
      "Duygularını olgunlukla yönetip sakin bir güvenle çevresine denge vermeyi salık verir.",
    ],
  },
  {
    id: "kiliclar",
    heading: "Kılıçlar",
    genitive: "Kılıçların",
    slugBase: "kiliclar",
    file: "swords",
    meanings: [
      "Düşüncelerini berraklaştırıp gerçeği cesurca dile getirmek için zihinsel bir eşik açar.",
      "Kararsızlığın içinde kalıp kendini yormak yerine dürüst bir seçim yapmayı öğütler.",
      "Acı veren bir gerçeğin, yanılsamadan kurtulmanın ilk adımı olabileceğini anlatır.",
      "Zihni dinlendirmek için geri çekilmenin zayıflık değil, bilinçli bir seçim olduğunu gösterir.",
      "Haklı çıkmak uğruna ilişkileri harcamanın bedelini hatırlatır.",
      "Karmaşadan bilinçli bir yolculuğa çıkarak daha sakin bir zihne doğru ilerlemeyi önerir.",
      "Kendini kandırmadan, eksik bilgiyle karar vermenin riskini fark etmeyi salık verir.",
      "Kendini sınırlayan düşünce kalıplarının çoğunun zihinde kurulduğunu gösterir.",
      "Gece yarısı endişelerinin büyüttüğü korkuları gün ışığına çıkarmayı önerir.",
      "En zor döngünün sonunda bile yeni bir sabahın mümkün olduğunu anlatır.",
      "Meraklı ve gözlemci bir zihinle bilgiyi sorgulamayı, dedikoduya kapılmamayı önerir.",
      "Düşüncelerini hızla eyleme dönüştürürken karşındakini de duymayı hatırlatır.",
      "Keskin bir zekayı şefkatle birleştirerek açık ve adil iletişim kurmayı gösterir.",
      "Soğukkanlı mantığı ilkelerle birleştirip net ve tutarlı kararlar almayı salık verir.",
    ],
  },
  {
    id: "tilsimlar",
    heading: "Tılsımlar",
    genitive: "Tılsımların",
    slugBase: "tilsimlar",
    file: "pentacles",
    meanings: [
      "Somut bir fırsatın tohumunu sabırla ekmeye ve emeğine güvenmeye çağırır.",
      "İş ile hayat arasında esnek bir denge kurmak için önceliklerini yeniden tartmayı önerir.",
      "Birlikte çalışmanın, tek başına ulaşamayacağın bir ustalığa kapı açtığını gösterir.",
      "Elindekini koruma ihtiyacının bazen yeniliğe kapanmaya dönüşebileceğini hatırlatır.",
      "Maddi zorluğun içinde yardım istemenin ve dayanışmanın değerini fark ettirir.",
      "Verdiğin ve aldığın arasında adil bir denge kurarak cömertliği ölçülü yaşamayı öğütler.",
      "Emeğinin karşılığını beklerken sabırla ilerlemeyi ve aceleci hükümlerden kaçınmayı önerir.",
      "Küçük, düzenli adımlarla ustalaşmanın sessiz ve sağlam sevincini anlatır.",
      "Kendi emeğinle kurduğun bağımsızlığın ve öz yeterliliğin tadını çıkarmayı hatırlatır.",
      "Uzun vadeli bir bolluğu aile ve sevdiklerinle paylaşmanın doyumunu gösterir.",
      "Yeni bir beceriye merakla başlamayı ve öğrenmenin sabırlı ritmine güvenmeyi önerir.",
      "Kararlı ama aceleci olmayan bir tempoyla hedefe doğru istikrarlı ilerlemeyi salık verir.",
      "Bereketi ve şefkati gündelik hayatta somutlaştırarak kendine ve başkalarına bakmayı gösterir.",
      "Sağlam bir birikimi cömertlik ve sorumlulukla yönetmenin olgunluğunu anlatır.",
    ],
  },
];

function buildSuitCards(suit) {
  return RANKS.map((rank, index) => ({
    slug: `${suit.slugBase}-${rank.slug}`,
    name: `${suit.genitive} ${rank.display}`,
    image: `/assets/images/${rank.file}of${suit.file}.jpeg`,
    meaning: suit.meanings[index],
  }));
}

export const tarotCardGroups = [
  {
    id: "buyuk-arkana",
    heading: "Büyük Arkana",
    cards: MAJOR_ARCANA,
  },
  ...SUITS.map((suit) => ({
    id: suit.id,
    heading: suit.heading,
    cards: buildSuitCards(suit),
  })),
];
