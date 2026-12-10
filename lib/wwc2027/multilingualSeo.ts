import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";

const BASE = "https://www.worldcupmatchday.com";

export const LOCALIZED_LANGS = ["tr", "es", "fr", "de", "pt", "ar", "ja"] as const;
export type LocalizedLang = (typeof LOCALIZED_LANGS)[number];

export type WwcSectionPath =
  | "/womens-world-cup-2027"
  | "/womens-world-cup-2027/draw"
  | "/womens-world-cup-2027/teams"
  | "/womens-world-cup-2027/stadiums"
  | "/womens-world-cup-2027/tickets";

export const WWC_SECTION_PATHS: readonly WwcSectionPath[] = [
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/draw",
  "/womens-world-cup-2027/teams",
  "/womens-world-cup-2027/stadiums",
  "/womens-world-cup-2027/tickets",
];

export function isLocalizedLang(value: string): value is LocalizedLang {
  return (LOCALIZED_LANGS as readonly string[]).includes(value);
}

export function extractLangFromPathname(pathname: string | null): LocalizedLang | null {
  if (!pathname) return null;
  const match = pathname.match(/^\/(tr|es|fr|de|pt|ar|ja)(?:\/|$)/);
  return match ? (match[1] as LocalizedLang) : null;
}

export function stripLangPrefix(pathname: string | null): string {
  if (!pathname) return "/";
  const stripped = pathname.replace(/^\/(tr|es|fr|de|pt|ar|ja)(?=\/|$)/, "");
  return stripped === "" ? "/" : stripped;
}

export function localizedWwcHref(basePath: WwcSectionPath, lang: Lang): string {
  return lang === "en" ? basePath : `/${lang}${basePath}`;
}

export function buildWwcAlternates(basePath: WwcSectionPath, lang: Lang): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {
    "x-default": `${BASE}${basePath}`,
    en: `${BASE}${basePath}`,
  };
  for (const code of LOCALIZED_LANGS) {
    languages[code] = `${BASE}/${code}${basePath}`;
  }
  return {
    canonical: `${BASE}${localizedWwcHref(basePath, lang)}`,
    languages,
  };
}

interface LocalizedPageSeo {
  title: string;
  description: string;
}

export const LOCALIZED_OG_LOCALE: Record<LocalizedLang, string> = {
  tr: "tr_TR",
  pt: "pt_BR",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  ar: "ar_AR",
  ja: "ja_JP",
};

export const LOCALIZED_WWC_KEYWORDS: Record<LocalizedLang, string[]> = {
  tr: [
    "2027 FIFA Kadınlar Dünya Kupası",
    "2027 Kadınlar Dünya Kupası bilet fiyatları Visa ön satış",
    "Brezilya 2027 vize ve seyahat rehberi",
    "2027 Dünya Kupası katılan takımlar ve stadyumlar",
  ],
  pt: [
    "Copa do Mundo Feminina 2027",
    "Ingressos Copa Feminina 2027 pré-venda Visa R$ 30 meia-entrada",
    "Onde o Brasil vai jogar Copa Feminina 2027",
    "Seleções classificadas e estádios Copa Feminina 2027",
  ],
  es: [
    "Mundial Femenino 2027",
    "Entradas Mundial Femenino 2027 preventa Visa precios",
    "Visa para Brasil Mundial Femenino 2027 guía de viaje",
    "Selecciones clasificadas y estadios Brasil 2027",
  ],
  fr: [
    "Coupe du Monde Féminine 2027",
    "Billets Mondial Féminin 2027 prévente Visa tarifs",
    "Voyage Brésil 2027 visa météo vols intérieurs",
    "Équipes qualifiées et stades Brésil 2027",
  ],
  de: [
    "FIFA Frauen-WM 2027",
    "Frauen-WM 2027 Tickets Visa-Vorverkauf Preise",
    "Brasilien 2027 Reise Visum Wetter Inlandsflüge",
    "Qualifizierte Teams und Stadien Frauen-WM 2027",
  ],
  ar: [
    "كأس العالم للسيدات 2027",
    "تذاكر كأس العالم للسيدات 2027 بيع Visa المسبق والأسعار",
    "تأشيرة البرازيل 2027 ودليل السفر والطقس",
    "المنتخبات المتأهلة وملاعب البرازيل 2027",
  ],
  ja: [
    "2027 FIFA女子ワールドカップ",
    "2027女子W杯 チケット Visa先行販売 価格 購入方法",
    "ブラジル2027 現地観戦 ビザ免除 気候 国内線",
    "2027女子W杯 出場決定国 スタジアム",
  ],
};

export const LOCALIZED_WWC_SEO: Record<LocalizedLang, Record<WwcSectionPath, LocalizedPageSeo>> = {
  tr: {
    "/womens-world-cup-2027": {
      title: "2027 Kadınlar Dünya Kupası Brezilya: Rehber",
      description:
        "2027 FIFA Kadınlar Dünya Kupası Brezilya (24 Haz–25 Tem 2027): turnuva tarihleri, 32 takımlı format, kesinleşen 29/32 takım ve 8 ev sahibi şehir rehberi.",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027 Kadınlar Dünya Kupası Kurası: Resmi Torbalar",
      description:
        "7 Aralık FIFA sıralamasıyla kesinleşen 1–4. Torbalar (Brezilya A1, İspanya, İngiltere, Kanada) ve 11 Aralık TSİ 19:30 Rio Kurası simülatörü (FIFA+ canlı).",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027 Kadınlar Dünya Kupası Katılan Takımlar 29/32",
      description:
        "Brezilya 2027'ye katılan 29/32 ülke tam listesi (Brezilya, İspanya, İngiltere, ABD, Almanya, Fransa, Japonya, Kanada), 7 Aralık torbaları ve 10 Aralık play-off eşleşmeleri.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027 Kadınlar Dünya Kupası: 8 Brezilya Stadyumu",
      description:
        "Brezilya 2027'nin 8 resmi stadyumu: Maracanã (24 Haz Açılış & Final), Arena Itaquera (29 Haz Brezilya & Yarı Final), Brasília (4 Tem), iklim ve şehir rehberi.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "2027 Kadınlar Dünya Kupası Bilet ve Brezilya",
      description:
        "14–21 Aralık Visa Ön Satışı (64 maçın tamamı, R$ 30 / ~5 $ başlangıç), zorunlu mobil bilet uygulaması, Türkiye'ye 90 gün vizesiz giriş ve Brezilya seyahat rehberi.",
    },
  },
  pt: {
    "/womens-world-cup-2027": {
      title: "Copa do Mundo Feminina 2027 Brasil: Guia e Datas",
      description:
        "Copa do Mundo Feminina da FIFA 2027 no Brasil (24 jun–25 jul 2027): datas, formato de 32 seleções, 29/32 classificadas e 8 cidades-sede oficiais.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteio Copa Feminina 2027: Potes Oficiais 11 Dez",
      description:
        "Potes 1–4 confirmados pelo Ranking FIFA de 7 dez (Brasil A1, Espanha, Inglaterra, Canadá) para o Sorteio de 11 dez às 13h30 BRT no Rio + simulador ao vivo.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Seleções Classificadas Copa Feminina 2027 (29/32)",
      description:
        "Lista completa das 29/32 seleções classificadas ao Brasil 2027 (Brasil, Espanha, Inglaterra, EUA, Alemanha, França, Japão, Canadá), potes oficiais e repescagem.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estádios e Sedes da Copa Feminina 2027 Brasil",
      description:
        "Os 8 estádios da Copa Feminina 2027: Maracanã (24 jun Brasil e Final), Arena Itaquera (29 jun Brasil e Semifinal), Mané Garrincha (4 jul Brasil), clima e capacidades.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Ingressos Copa Feminina 2027: Fases e Guia Brasil",
      description:
        "Pré-venda Visa de 14 a 21 dez para todos os 64 jogos em FIFA.com/tickets (a partir de R$ 30 e meia-entrada R$ 15), regra do app móvel, clima e voos nas 8 sedes.",
    },
  },
  es: {
    "/womens-world-cup-2027": {
      title: "Mundial Femenino 2027 Brasil: Fechas y Guía",
      description:
        "Copa Mundial Femenina de la FIFA 2027 en Brasil (24 jun–25 jul 2027): fechas, formato de 32 equipos, 29/32 selecciones clasificadas y 8 ciudades sede.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteo Mundial Femenino 2027: Bombos Oficiales",
      description:
        "Bombos 1–4 confirmados con el Ranking FIFA del 7 dic (Brasil A1, España, Inglaterra, Canadá) para el Sorteo del 11 dic en Río (13:30 BRT) + simulador.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Selecciones Clasificadas Mundial Femenino 2027",
      description:
        "Lista completa de las 29/32 selecciones clasificadas a Brasil 2027 (España, Brasil, Inglaterra, EE. UU., Colombia, Argentina, México), bombos y repechaje.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estadios y Sedes Mundial Femenino 2027 Brasil",
      description:
        "Los 8 estadios oficiales de Brasil 2027: Maracaná (24 jun Inauguración y Final), Arena Itaquera (29 jun y Semifinal), Brasilia (4 jul), clima de invierno y aforos.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Entradas Mundial Femenino 2027: Fases y Viaje",
      description:
        "Preventa Visa del 14 al 21 dic para los 64 partidos en FIFA.com/tickets (desde R$ 30 / ~US$ 5), app móvil obligatoria, e-Visa de US$ 80,90 y guía de viaje a Brasil.",
    },
  },
  fr: {
    "/womens-world-cup-2027": {
      title: "Coupe du Monde Féminine 2027 Brésil : Guide",
      description:
        "Coupe du Monde Féminine FIFA 2027 au Brésil (24 juin–25 juil. 2027) : dates, format à 32 équipes, 29/32 nations qualifiées et les 8 villes hôtes.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Tirage Mondial Féminin 2027 : Chapeaux Officiels",
      description:
        "Chapeaux 1–4 confirmés au classement FIFA du 7 déc. (Brésil A1, Espagne, Angleterre, Canada) pour le tirage du 11 déc. à 17h30 CET à Rio + simulateur.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Équipes Qualifiées Mondial Féminin 2027 (29/32)",
      description:
        "Liste complète des 29/32 nations qualifiées pour Brésil 2027 (France, Espagne, Angleterre, Brésil, États-Unis, Canada), chapeaux officiels et barrages de février.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stades et Villes Hôtes Mondial Féminin 2027",
      description:
        "Les 8 stades officiels de Brésil 2027 : Maracanã (24 juin Ouverture et Finale), Arena Itaquera (29 juin et Demi-finale), Brasília (4 juil.), météo et capacités.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Billets Mondial Féminin 2027 : Phases et Brésil",
      description:
        "Prévente Visa du 14 au 21 déc. pour les 64 matchs sur FIFA.com/tickets (dès 30 BRL / ~5 $), billet mobile obligatoire, exemption de visa UE / e-Visa Canada et météo.",
    },
  },
  de: {
    "/womens-world-cup-2027": {
      title: "Frauen-WM 2027 Brasilien: Termine, Guide & Format",
      description:
        "FIFA Frauen-Weltmeisterschaft 2027 in Brasilien (24. Jun–25. Jul 2027): Termine, 32-Teams-Format, 29/32 qualifizierte Teams und alle 8 Spielorte.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Frauen-WM 2027 Auslosung: Offizielle Lostöpfe",
      description:
        "Bestätigte Lostöpfe 1–4 nach FIFA-Rangliste vom 7. Dez. (Brasilien A1, Spanien, England, Deutschland, Kanada) für die Auslosung am 11. Dez. (17:30 MEZ) + Simulator.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Qualifizierte Teams Frauen-WM 2027 (29/32 Fix)",
      description:
        "Alle 29/32 qualifizierten Teams für Brasilien 2027 (Deutschland, Spanien, England, Brasilien, USA, Frankreich, Japan, Kanada), Lostöpfe & Februar-Playoffs.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stadien & Spielorte der Frauen-WM 2027 Brasilien",
      description:
        "Alle 8 Stadien der Frauen-WM 2027: Maracanã (24. Juni Eröffnung & Finale), Arena Itaquera (29. Juni & Halbfinale), Brasília (4. Juli), Juni/Juli-Klima & Kapazitäten.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Frauen-WM 2027 Tickets: Phasen & Brasilien-Guide",
      description:
        "Visa-Vorverkauf vom 14.–21. Dez. für alle 64 Spiele auf FIFA.com/tickets (ab 30 BRL / ~5 $), App-Ticketpflicht, visafreie Einreise (DACH/EU) & Winterklima-Tipps.",
    },
  },
  ar: {
    "/womens-world-cup-2027": {
      title: "كأس العالم للسيدات 2027 البرازيل: الدليل والمواعيد",
      description:
        "كأس العالم للسيدات FIFA 2027 في البرازيل (24 يونيو–25 يوليو 2027): المواعيد، نظام الـ32 منتخباً، 29 منتخباً متأهلاً والمدن والملاعب الثمانية الرسمية.",
    },
    "/womens-world-cup-2027/draw": {
      title: "قرعة كأس العالم للسيدات 2027: الأوعية الرسمية",
      description:
        "الأوعية الرسمية 1–4 المعتمدة بتصنيف الفيفا 7 ديسمبر (البرازيل A1، إسبانيا، إنجلترا، كندا) لقرعة ريو في 11 ديسمبر (مباشر على FIFA+) مع محاكي القرعة.",
    },
    "/womens-world-cup-2027/teams": {
      title: "منتخبات كأس العالم للسيدات 2027 المتأهلة (29/32)",
      description:
        "القائمة الكاملة لـ29/32 منتخباً متأهلاً إلى البرازيل 2027 (البرازيل والمغرب والجزائر وإسبانيا وإنجلترا وأمريكا)، مع أوعية القرعة ومواجهات ملحق فبراير.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 ملاعب ومدن مستضيفة لكأس العالم للسيدات 2027",
      description:
        "الملاعب الثمانية الرسمية في البرازيل 2027: ماراكانا (24 يونيو الافتتاح والنهائي)، أرينا إيتاكيرا (29 يونيو ونصف النهائي)، برازيليا (4 يوليو)، والطقس والسعة.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "تذاكر كأس العالم للسيدات 2027 ودليل السفر",
      description:
        "البيع المسبق لحاملي Visa من 14 إلى 21 ديسمبر لجميع الـ64 مباراة عبر FIFA.com/tickets (من 30 ريالاً / ~5 دولارات)، تطبيق التذاكر الإلزامي والتأشيرة والطقس.",
    },
  },
  ja: {
    "/womens-world-cup-2027": {
      title: "2027女子ワールドカップ ブラジル大会ガイド・日程",
      description:
        "2027年FIFA女子ワールドカップ ブラジル大会（2027年6月24日〜7月25日）：大会日程、32チーム制フォーマット、確定29/32カ国、公式8開催都市ガイド。",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027女子W杯 抽選会：12月11日・公式ポット確定",
      description:
        "12月7日FIFAランキングで公式ポット1〜4確定（ブラジルA1・スペイン・イングランド・日本・カナダがポット1）。12月11日リオ抽選会シミュレーター＆視聴方法。",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027女子W杯 出場決定国一覧（29/32確定）",
      description:
        "なでしこジャパン、ブラジル、スペイン、イングランド、アメリカ、ドイツ、カナダなど確定29/32カ国の一覧、公式ポット分けと2月大陸間プレーオフ対戦カード。",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027女子W杯 ブラジル公式8スタジアム・開催都市",
      description:
        "ブラジル2027全8会場ガイド：マラカナン（6/24開幕戦・決勝）、アレーナ・イタケラ（6/29ブラジル戦・準決勝）、ブラジリア（7/4）、6〜7月の気候と収容人数。",
    },
    "/womens-world-cup-2027/tickets": {
      title: "2027女子W杯チケット購入方法・日程＆ブラジル旅行",
      description:
        "12月14日〜21日Visa先行販売（全64試合の単券・30レアル／約5ドル〜）、公式アプリ限定入場ルール、日本人の90日ビザ免除と6〜7月の雨季・国内線ガイド。",
    },
  },
};

export const LOCALIZED_HUB_FAQS: Record<LocalizedLang, WwcFaqItem[]> = {
  tr: [
    {
      q: "2027 FIFA Kadınlar Dünya Kupası ne zaman oynanacak?",
      a: "24 Haziran – 25 Temmuz 2027 tarihleri arasında Brezilya'da düzenlenecek. Açılış maçı (Brezilya) ve Final Rio'daki Estádio do Maracanã'da oynanacak.",
    },
    {
      q: "11 Aralık 2026 Final Kurası saat kaçta ve nasıl izlenir?",
      a: "11 Aralık 2026 Cuma günü Rio saatine göre 13:30 BRT (Türkiye saati 19:30 TSİ / Londra 16:30 GMT / New York 11:30 ET) başlayacak ve FIFA+ üzerinden dünya çapında ücretsiz canlı yayınlanacak.",
    },
    {
      q: "2027 formatı 2026 Erkekler Dünya Kupası'ndan nasıl ayrılıyor?",
      a: "Brezilya 2027 klasik 32 takımlı (8 grup × 4 takım, 64 maç) formatı koruyor; her gruptan ilk 2 takım doğrudan Son 16'ya çıkıyor, Son 32 ve en iyi üçüncüler tablosu yok.",
    },
    {
      q: "2027 Kadınlar Dünya Kupası'nın resmi maskotu kimdir?",
      a: "Resmi maskot, Brezilya'nın Atlantik Ormanı'na özgü renkli bir ara papağanı olan Zanara'dır. 6 Aralık 2026'da Marta tarafından São Paulo'daki CCXP'de tanıtıldı ve 11 Aralık Rio Kurası'nda sahnede olacak.",
    },
  ],
  pt: [
    {
      q: "Quando será a Copa do Mundo Feminina da FIFA 2027?",
      a: "De 24 de junho a 25 de julho de 2027 no Brasil, com abertura (Brasil) e Final no Estádio do Maracanã, no Rio de Janeiro.",
    },
    {
      q: "Que horas é o Sorteio Final de 11 de dezembro e onde assistir?",
      a: "Sexta-feira, 11 de dezembro de 2026 às 13h30 (horário de Brasília / BRT), no MAM Rio, com transmissão gratuita ao vivo na FIFA+.",
    },
    {
      q: "Qual é a diferença do formato de 2027 para a Copa masculina de 2026?",
      a: "O Brasil 2027 mantém 32 seleções em 8 grupos de 4 (64 jogos). As duas melhores de cada grupo avançam direto às oitavas de final, sem fase de 32 nem melhores terceiros.",
    },
    {
      q: "Qual é o nome da mascote oficial da Copa do Mundo Feminina 2027?",
      a: "A mascote oficial é Zanara, uma arara colorida nativa da Mata Atlântica, revelada em 6 de dezembro de 2026 por Marta na CCXP em São Paulo e presença confirmada no Sorteio de 11 de dezembro no Rio.",
    },
  ],
  es: [
    {
      q: "¿Cuándo se juega el Mundial Femenino 2027 en Brasil?",
      a: "Del 24 de junio al 25 de julio de 2027 en 8 sedes de Brasil, con partido inaugural y Final en el estadio Maracaná de Río de Janeiro.",
    },
    {
      q: "¿A qué hora es el Sorteo Final del 11 de diciembre y dónde verlo?",
      a: "El viernes 11 de diciembre de 2026 a las 13:30 BRT (11:30 ET / 17:30 CET), en directo y gratis en todo el mundo por FIFA+.",
    },
    {
      q: "¿En qué se diferencia el formato 2027 del Mundial masculino 2026?",
      a: "Brasil 2027 mantiene el formato clásico de 32 selecciones (8 grupos de 4, 64 partidos): las dos primeras de cada grupo pasan directo a octavos, sin mejores terceros.",
    },
    {
      q: "¿Quién es la mascota oficial del Mundial Femenino 2027?",
      a: "La mascota oficial es Zanara, una guacamaya de la Mata Atlántica de Brasil, presentada el 6 de diciembre de 2026 por Marta en la CCXP de São Paulo y presente en el Sorteo del 11 de diciembre.",
    },
  ],
  fr: [
    {
      q: "Quand a lieu la Coupe du Monde Féminine 2027 au Brésil ?",
      a: "Du 24 juin au 25 juillet 2027 dans 8 stades brésiliens, avec le match d'ouverture et la finale au Maracanã de Rio de Janeiro.",
    },
    {
      q: "À quelle heure et où regarder le tirage au sort du 11 décembre ?",
      a: "Vendredi 11 décembre 2026 à 13h30 BRT (17h30 CET / 16h30 GMT), diffusé gratuitement en direct dans le monde entier sur FIFA+.",
    },
    {
      q: "En quoi le format 2027 diffère-t-il du Mondial masculin 2026 ?",
      a: "Brésil 2027 conserve 32 équipes (8 groupes de 4, 64 matchs) : les deux premières de chaque groupe accèdent directement aux huitièmes de finale.",
    },
    {
      q: "Qui est la mascotte officielle de la Coupe du Monde Féminine 2027 ?",
      a: "La mascotte officielle s'appelle Zanara, un ara de la forêt atlantique brésilienne, dévoilée le 6 décembre 2026 par Marta à la CCXP de São Paulo et invitée du tirage du 11 décembre à Rio.",
    },
  ],
  de: [
    {
      q: "Wann findet die FIFA Frauen-WM 2027 in Brasilien statt?",
      a: "Vom 24. Juni bis 25. Juli 2027 in 8 brasilianischen Stadien; Eröffnungsspiel und Finale steigen im Maracanã in Rio de Janeiro.",
    },
    {
      q: "Wann startet die Auslosung am 11. Dezember und wo läuft sie live?",
      a: "Am Freitag, 11. Dezember 2026 um 17:30 MEZ (13:30 BRT in Rio), weltweit kostenlos im Livestream auf FIFA+.",
    },
    {
      q: "Wie unterscheidet sich das WM-Format 2027 von der Männer-WM 2026?",
      a: "Brasilien 2027 bleibt beim 32-Team-Format (8 Vierergruppen, 64 Spiele): Nur die Top 2 jeder Gruppe erreichen direkt das Achtelfinale.",
    },
    {
      q: "Wie heißt das offizielle Maskottchen der Frauen-WM 2027?",
      a: "Das offizielle Maskottchen heißt Zanara — ein Ara aus Brasiliens Atlantischem Regenwald, am 6. Dezember 2026 von Marta auf der CCXP in São Paulo vorgestellt und am 11. Dezember bei der Auslosung in Rio dabei.",
    },
  ],
  ar: [
    {
      q: "متى تُقام بطولة كأس العالم للسيدات 2027 في البرازيل؟",
      a: "تُقام من 24 يونيو إلى 25 يوليو 2027 عبر 8 ملاعب برازيلية، مع الافتتاح والنهائي على ملعب ماراكانا في ريو دي جانيرو.",
    },
    {
      q: "متى موعد قرعة 11 ديسمبر وكيف يمكن مشاهدتها؟",
      a: "يوم الجمعة 11 ديسمبر 2026 الساعة 13:30 بتوقيت برازيليا (19:30 بتوقيت مكة / 16:30 غرينتش)، وتُبث مجاناً ومباشرة عبر \u2066FIFA+\u2069.",
    },
    {
      q: "كيف يختلف نظام 2027 عن كأس العالم 2026 للرجال؟",
      a: "تحتفظ البرازيل 2027 بنظام 32 منتخباً في 8 مجموعات (64 مباراة)، ويتأهل الأول والثاني مباشرة إلى دور الـ16 دون حسابات أفضل ثوالث.",
    },
    {
      q: "ما اسم التميمة الرسمية لكأس العالم للسيدات 2027؟",
      a: "التميمة الرسمية هي زانارا (Zanara)، ببغاء مكاو ملون من غابات البرازيل الأطلسية، كشفت عنها مارتا في 6 ديسمبر 2026 بساو باولو وتشارك في حفل قرعة 11 ديسمبر في ريو.",
    },
  ],
  ja: [
    {
      q: "2027年FIFA女子ワールドカップはいつ開催されますか？",
      a: "2027年6月24日から7月25日までブラジル8会場で開催され、開幕戦と決勝はリオのマラカナンで行われます。",
    },
    {
      q: "12月11日の組み合わせ抽選会は何時から視聴できますか？",
      a: "現地12月11日(金) 13:30 BRT（日本時間12月12日 1:30 JST）開始。FIFA+で世界中に無料ライブ配信されます。",
    },
    {
      q: "2027年大会の形式は2026年男子W杯とどう違いますか？",
      a: "ブラジル2027は32チーム制（4チーム×8組・全64試合）を維持し、各組上位2チームが直接ラウンド16へ進みます。",
    },
    {
      q: "2027年FIFA女子ワールドカップの公式マスコットは？",
      a: "ブラジルの大西洋岸森林に生息するコンゴウインコをモチーフにした「ザナラ（Zanara）」です。2026年12月6日にサンパウロCCXPでマルタによってお披露目され、12月11日のリオ抽選会にも登場します。",
    },
  ],
};

export const LOCALIZED_DRAW_FAQS: Record<LocalizedLang, WwcFaqItem[]> = {
  tr: [
    {
      q: "2027 Kadınlar Dünya Kupası Kurası saat kaçta başlıyor?",
      a: "11 Aralık 2026 Cuma günü 13:30 BRT (19:30 TSİ / 16:30 GMT / 11:30 ET) saatinde MAM Rio'da başlıyor ve FIFA+'ta ücretsiz yayınlanıyor.",
    },
    {
      q: "Aynı konfederasyondan iki takım aynı gruba düşebilir mi?",
      a: "Avrupa (UEFA) hariç hayır. UEFA'nın 11–12 takımı olduğu için bir grupta en fazla iki Avrupa takımı yer alabilir; diğer kıtalardan en fazla bir takım bulunur.",
    },
    {
      q: "7 Aralık FIFA sıralamasına göre 4 resmi torba nasıl oluştu?",
      a: "7 Aralık 2026 FIFA Kadınlar Sıralamasıyla 1. Torba: Brezilya (A1), İspanya (#1), İngiltere (#2), Almanya (#3), ABD (#4), Japonya (#5), Fransa (#6), Kanada (#8). Hollanda (#9) ve İsveç (#10) 2. Torbada; 3 kıtalararası play-off galibi 4. Torbada yer alır.",
    },
  ],
  pt: [
    {
      q: "Qual é o horário do Sorteio Final de 11 de dezembro?",
      a: "Sexta-feira, 11 de dezembro de 2026 às 13h30 BRT no MAM Rio, com transmissão gratuita ao vivo pela FIFA+.",
    },
    {
      q: "Duas seleções da mesma confederação podem cair no mesmo grupo?",
      a: "Não, exceto a Europa (UEFA), que pode ter até duas seleções por grupo devido às suas 11–12 vagas.",
    },
    {
      q: "Quais seleções estão nos 4 potes oficiais (Ranking de 7 dez)?",
      a: "Definidos pelo Ranking Feminino da FIFA de 7 de dezembro de 2026: o Pote 1 reúne Brasil (A1), Espanha (#1), Inglaterra (#2), Alemanha (#3), EUA (#4), Japão (#5), França (#6) e Canadá (#8). Países Baixos (#9) e Suécia (#10) lideram o Pote 2, e as 3 vagas da repescagem ficam no Pote 4.",
    },
  ],
  es: [
    {
      q: "¿Cuándo y a qué hora es el Sorteo Final de Brasil 2027?",
      a: "El viernes 11 de diciembre de 2026 a las 13:30 BRT (11:30 ET / 17:30 CET) en el MAM Río, en directo gratis en FIFA+.",
    },
    {
      q: "¿Pueden coincidir dos selecciones de la misma confederación?",
      a: "No, salvo Europa (UEFA), que puede tener hasta dos equipos en un mismo grupo.",
    },
    {
      q: "¿Qué selecciones integran los 4 bombos oficiales (Ranking 7 dic)?",
      a: "Fijados por el Ranking FIFA del 7 de diciembre de 2026: el Bombo 1 incluye a Brasil (A1), España (#1), Inglaterra (#2), Alemania (#3), EE. UU. (#4), Japón (#5), Francia (#6) y Canadá (#8). Países Bajos (#9) y Suecia (#10) encabezan el Bombo 2, y los 3 cupos del repechaje van al Bombo 4.",
    },
  ],
  fr: [
    {
      q: "Quelle est l'heure du tirage au sort du 11 décembre ?",
      a: "Vendredi 11 décembre 2026 à 13h30 BRT (17h30 CET / 16h30 GMT) au MAM Rio, diffusé en direct gratuit sur FIFA+.",
    },
    {
      q: "Deux équipes d'une même confédération peuvent-elles se rencontrer en poules ?",
      a: "Non, sauf pour l'Europe (UEFA) qui peut compter jusqu'à deux sélections dans un même groupe.",
    },
    {
      q: "Quelle est la composition officielle des 4 chapeaux (7 déc.) ?",
      a: "Établis au classement FIFA du 7 décembre 2026 : le Chapeau 1 réunit Brésil (A1), Espagne (#1), Angleterre (#2), Allemagne (#3), États-Unis (#4), Japon (#5), France (#6) et Canada (#8). Pays-Bas (#9) et Suède (#10) sont dans le Chapeau 2, et les 3 barrages mondiaux dans le Chapeau 4.",
    },
  ],
  de: [
    {
      q: "Wann genau findet die Auslosung am 11. Dezember statt?",
      a: "Am Freitag, 11. Dezember 2026 um 17:30 MEZ (13:30 BRT) im MAM Rio, live und kostenlos auf FIFA+.",
    },
    {
      q: "Dürfen zwei Teams desselben Kontinents in eine Gruppe?",
      a: "Nein, außer Europa (UEFA): Durch 11–12 europäische Starter dürfen maximal zwei UEFA-Teams in einer Gruppe landen.",
    },
    {
      q: "Welche Teams stehen in den 4 offiziellen Lostöpfen (7. Dez.)?",
      a: "Laut FIFA-Weltrangliste vom 7. Dezember 2026: Topf 1 bilden Brasilien (A1), Spanien (#1), England (#2), Deutschland (#3), USA (#4), Japan (#5), Frankreich (#6) und Kanada (#8). Niederlande (#9) und Schweden (#10) führen Topf 2 an; die 3 Playoff-Plätze landen in Topf 4.",
    },
  ],
  ar: [
    {
      q: "متى تبدأ قرعة 11 ديسمبر 2026؟",
      a: "الجمعة 11 ديسمبر 2026 الساعة 13:30 بتوقيت برازيليا (19:30 مكة / 16:30 غرينتش) في ريو دي جانيرو، ومباشر على \u2066FIFA+\u2069.",
    },
    {
      q: "هل يمكن وقوع منتخبين من نفس القارة في مجموعة واحدة؟",
      a: "لا، باستثناء أوروبا (UEFA) التي يُسمح بوجود منتخبين منها كحد أقصى في المجموعة الواحدة.",
    },
    {
      q: "ما هي المنتخبات في الأوعية الأربعة الرسمية (تصنيف 7 ديسمبر)؟",
      a: "وفق تصنيف الفيفا الصادر في 7 ديسمبر 2026: يضم الوعاء الأول البرازيل (A1) وإسبانيا (#1) وإنجلترا (#2) وألمانيا (#3) وأمريكا (#4) واليابان (#5) وفرنسا (#6) وكندا (#8)، وتتصدر هولندا (#9) والسويد (#10) الوعاء الثاني، وتُدرج مقاعد الملحق الثلاثة في الوعاء الرابع.",
    },
  ],
  ja: [
    {
      q: "12月11日の組み合わせ抽選会は何時開始ですか？",
      a: "現地12月11日(金) 13:30 BRT（日本時間12月12日 1:30 JST）にMAM Rioで開始し、FIFA+で無料配信されます。",
    },
    {
      q: "同じ大陸連盟の国が同じグループに入ることはありますか？",
      a: "欧州（UEFA・最大2カ国）を除き、同じ大陸連盟の国は同じグループに入りません。",
    },
    {
      q: "12月7日ランキング確定後の公式ポット分けは？",
      a: "2026年12月7日発表のFIFA女子ランキングで確定：ポット1はブラジル（A1）・スペイン（1位）・イングランド（2位）・ドイツ（3位）・アメリカ（4位）・日本（5位）・フランス（6位）・カナダ（8位）、ポット2にオランダ（9位）とスウェーデン（10位）、ポット4に大陸間PO勝者3枠が入ります。",
    },
  ],
};
