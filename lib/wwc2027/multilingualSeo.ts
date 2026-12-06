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
  | "/womens-world-cup-2027/stadiums";

export const WWC_SECTION_PATHS: readonly WwcSectionPath[] = [
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/draw",
  "/womens-world-cup-2027/teams",
  "/womens-world-cup-2027/stadiums",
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
    "Kadınlar Dünya Kupası 2027 Brezilya",
    "2027 Dünya Kupası kura çekimi",
    "Brezilya 2027 stadyumlar",
  ],
  pt: [
    "Copa do Mundo Feminina 2027",
    "Copa Feminina 2027 Brasil",
    "Sorteio Copa do Mundo Feminina 2027",
    "Estádios Copa Feminina 2027",
  ],
  es: [
    "Mundial Femenino 2027",
    "Copa Mundial Femenina 2027 Brasil",
    "Sorteo Mundial Femenino 2027",
    "Estadios Mundial Femenino 2027",
  ],
  fr: [
    "Coupe du Monde Féminine 2027",
    "Mondial Féminin 2027 Brésil",
    "Tirage au sort Coupe du Monde Féminine 2027",
    "Stades Brésil 2027",
  ],
  de: [
    "FIFA Frauen-WM 2027",
    "Frauen-Weltmeisterschaft 2027 Brasilien",
    "Frauen-WM 2027 Auslosung",
    "Frauen-WM 2027 Stadien",
  ],
  ar: [
    "كأس العالم للسيدات 2027",
    "كأس العالم للسيدات 2027 البرازيل",
    "قرعة كأس العالم للسيدات 2027",
    "ملاعب البرازيل 2027",
  ],
  ja: [
    "2027 FIFA女子ワールドカップ",
    "女子ワールドカップ 2027 ブラジル",
    "2027女子W杯 組み合わせ抽選会",
    "2027女子W杯 スタジアム",
  ],
};

export const LOCALIZED_WWC_SEO: Record<LocalizedLang, Record<WwcSectionPath, LocalizedPageSeo>> = {
  tr: {
    "/womens-world-cup-2027": {
      title: "2027 Kadınlar Dünya Kupası Brezilya",
      description:
        "2027 FIFA Kadınlar Dünya Kupası Brezilya (24 Haz–25 Tem 2027): 11 Aralık Rio Kurası, kesinleşen 29/32 takım, 8 ev sahibi stadyum ve 32 takımlı format rehberi.",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027 Kadınlar Dünya Kupası Kurası: 11 Ara",
      description:
        "2027 Kadınlar Dünya Kupası Final Kurası 11 Aralık 2026'da TSİ 19:30'da Rio'da (FIFA+ canlı). Kura simülatörü, 1–4. Torbalar ve konfederasyon kuralları.",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027 Kadınlar Dünya Kupası Takımları (29/32)",
      description:
        "Brezilya 2027'ye katılan 29/32 takım (Brezilya, İspanya, ABD, İngiltere, İsveç, Hollanda, İzlanda), 5 Aralık UEFA play-off sonuçları ve kıta kotaları.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027 Kadınlar Dünya Kupası: 8 Stadyum",
      description:
        "2027 Brezilya'nın 8 resmi stadyumu: Maracanã (Açılış ve Final), Arena Itaquera (Yarı Final), Brasília, Belo Horizonte, Fortaleza, Porto Alegre, Recife, Salvador.",
    },
  },
  pt: {
    "/womens-world-cup-2027": {
      title: "Copa do Mundo Feminina 2027 Brasil",
      description:
        "Copa do Mundo Feminina da FIFA 2027 no Brasil (24 jun–25 jul 2027): Sorteio em 11 dez no MAM Rio, 29/32 seleções classificadas, 8 estádios e formato.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteio Copa Feminina 2027: 11 Dez & Potes",
      description:
        "Sorteio Final da Copa Feminina 2027 em 11 de dezembro de 2026 às 13h30 BRT no Rio (ao vivo na FIFA+). Simulador oficial, Potes 1–4 e regras de grupos.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Seleções Copa Feminina 2027 (29/32)",
      description:
        "29 de 32 seleções confirmadas para o Brasil 2027 — Brasil, Espanha, EUA, Inglaterra, Suécia, Holanda e Islândia — mais resultados dos playoffs e repescagem.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estádios da Copa Feminina 2027 Brasil",
      description:
        "Conheça os 8 estádios oficiais do Brasil 2027: Maracanã (Abertura e Final), Arena Itaquera, Mané Garrincha, Mineirão, Castelão, Beira-Rio, Pernambuco e Fonte Nova.",
    },
  },
  es: {
    "/womens-world-cup-2027": {
      title: "Mundial Femenino 2027 Brasil: Guía y Sedes",
      description:
        "Copa Mundial Femenina de la FIFA 2027 en Brasil (24 jun–25 jul 2027): Sorteo Final el 11 dic en Río, 29/32 selecciones clasificadas y los 8 estadios sede.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteo Mundial Femenino 2027: 11 Dic",
      description:
        "Sorteo Final de Brasil 2027 el viernes 11 de diciembre de 2026 a las 13:30 BRT en Río (en vivo por FIFA+). Simulador interactivo, Bombos 1–4 y reglas.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Selecciones Mundial Femenino 2027 (29/32)",
      description:
        "29 de 32 selecciones confirmadas para Brasil 2027 — España, Brasil, EE. UU., Inglaterra, Suecia, Países Bajos e Islandia — más resultados UEFA y repechaje.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estadios del Mundial Femenino 2027",
      description:
        "Guía de los 8 estadios oficiales de Brasil 2027: Maracaná (Inauguración y Final), Arena Itaquera, Mané Garrincha, Mineirão, Castelão, Beira-Rio, Recife y Salvador.",
    },
  },
  fr: {
    "/womens-world-cup-2027": {
      title: "Coupe du Monde Féminine 2027 Brésil",
      description:
        "Coupe du Monde Féminine FIFA 2027 au Brésil (24 juin–25 juil. 2027) : tirage au sort le 11 déc. à Rio, 29/32 équipes qualifiées et les 8 stades officiels.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Tirage Mondial Féminin 2027 : 11 Déc.",
      description:
        "Tirage au sort final le 11 décembre 2026 à 17h30 CET à Rio (en direct sur FIFA+). Simulateur interactif, Chapeaux 1–4 et règles de séparation par continent.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Équipes Mondial Féminin 2027 (29/32)",
      description:
        "29 nations sur 32 qualifiées pour Brésil 2027 — France, Espagne, Brésil, États-Unis, Angleterre, Suède, Pays-Bas — résultats des barrages UEFA et quotas.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stades du Mondial Féminin 2027 Brésil",
      description:
        "Tous les 8 stades officiels au Brésil : Maracanã (Ouverture et Finale), Arena Itaquera, Brasília, Belo Horizonte, Fortaleza, Porto Alegre, Recife et Salvador.",
    },
  },
  de: {
    "/womens-world-cup-2027": {
      title: "Frauen-WM 2027 Brasilien: Auslosung & Teams",
      description:
        "FIFA Frauen-Weltmeisterschaft 2027 in Brasilien (24. Jun–25. Jul 2027): Auslosung am 11. Dez. in Rio, 29/32 qualifizierte Teams und alle 8 WM-Stadien.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Frauen-WM 2027 Auslosung: 11. Dez. & Töpfe",
      description:
        "Gruppenauslosung am 11. Dezember 2026 um 17:30 MEZ in Rio (live auf FIFA+). Interaktiver Simulator, Lostöpfe 1–4, Uhrzeiten und Kontinentalregeln.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Teams der Frauen-WM 2027 (29/32 Fix)",
      description:
        "29 von 32 Teams für Brasilien 2027 fix — Deutschland, Spanien, Brasilien, USA, England, Schweden & Island — plus UEFA-Playoff-Ergebnisse und globales Playoff.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stadien der Frauen-WM 2027 Brasilien",
      description:
        "Alle 8 Spielorte in Brasilien: Maracanã (Eröffnung & Finale), Arena Itaquera, Brasília, Belo Horizonte, Fortaleza, Porto Alegre, Recife & Salvador.",
    },
  },
  ar: {
    "/womens-world-cup-2027": {
      title: "كأس العالم للسيدات 2027 البرازيل",
      description:
        "كأس العالم للسيدات FIFA 2027 في البرازيل (24 يونيو–25 يوليو 2027): قرعة ريو في 11 ديسمبر، 29 من 32 منتخباً متأهلاً، والملاعب الثمانية الرسمية.",
    },
    "/womens-world-cup-2027/draw": {
      title: "قرعة كأس العالم للسيدات 2027: 11 ديسمبر",
      description:
        "قرعة دور المجموعات في 11 ديسمبر 2026 بمتحف الفن الحديث في ريو (مباشر على FIFA+). محاكي القرعة، الأوعية 1–4، المواعيد العالمية وقواعد الفصل القاري.",
    },
    "/womens-world-cup-2027/teams": {
      title: "منتخبات كأس العالم للسيدات 2027 (29/32)",
      description:
        "تأهل 29 من أصل 32 منتخباً إلى البرازيل 2027 — منها البرازيل والمغرب وإسبانيا وإنجلترا والسويد وأيسلندا — مع نتائج ملحق أوروبا والملحق العالمي.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "ملاعب كأس العالم للسيدات 2027 (8 ملاعب)",
      description:
        "دليل الملاعب الثمانية الرسمية في البرازيل 2027: ماراكانا (الافتتاح والنهائي)، أرينا إيتاكيرا، برازيليا، بيلو هوريزونتي، فورتاليزا، بورتو أليغري، ريسيفي وسلفادور.",
    },
  },
  ja: {
    "/womens-world-cup-2027": {
      title: "2027女子ワールドカップ ブラジル大会ガイド",
      description:
        "2027年FIFA女子ワールドカップ ブラジル大会（2027年6月24日〜7月25日）：12月11日リオ組み合わせ抽選会、確定29/32カ国、公式8スタジアム完全ガイド。",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027女子W杯 抽選会：12月11日・ポット予想",
      description:
        "2026年12月11日リオ開催の本大会抽選会（日本時間翌1:30・FIFA+無料配信）。抽選シミュレーター、ポット1〜4予想、大陸別制約ルールを解説。",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027女子W杯 出場決定国一覧（29/32確定）",
      description:
        "なでしこジャパン、ブラジル、スペイン、イングランド、スウェーデン、アイスランドなど29カ国が出場確定。12月5日欧州PO結果と残り3枠の大陸間POを掲載。",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027女子W杯 ブラジル公式8スタジアム",
      description:
        "マラカナン（開幕戦・決勝）、サンパウロ、ブラジリア、ベロオリゾンテ、フォルタレザ、ポルトアレグレ、レシフェ、サルバドールの全8会場と気候データ。",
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
      q: "4 seri başı torbası ne zaman kesinleşiyor?",
      a: "Torbalar 7 Aralık 2026 Pazartesi günü yayımlanan FIFA Kadınlar Dünya Sıralaması ile kesinleşir; ev sahibi Brezilya otomatik olarak 1. Torba A1 konumundadır.",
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
      q: "Como são definidos os 4 potes do sorteio?",
      a: "Pelo Ranking Feminino da FIFA de 7 de dezembro de 2026. O Brasil fica fixo no Pote 1 (posição A1) e as 3 vagas da repescagem mundial entram no Pote 4.",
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
      q: "¿Cuándo se confirman los 4 bombos oficiales?",
      a: "El lunes 7 de diciembre de 2026 según el Ranking Femenino FIFA. Brasil va fijo al Bombo 1 (A1) y los 3 cupos del repechaje mundial van al Bombo 4.",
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
      q: "Comment les 4 chapeaux sont-ils établis ?",
      a: "À partir du classement mondial féminin FIFA du 7 décembre 2026. Le Brésil est placé en A1 (Chapeau 1) et les 3 barrages mondiaux figurent dans le Chapeau 4.",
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
      q: "Wie werden die vier Lostöpfe festgelegt?",
      a: "Anhand der FIFA-Frauen-Weltrangliste vom 7. Dezember 2026. Gastgeber Brasilien ist auf A1 gesetzt; die 3 Playoff-Platzhalter landen in Topf 4.",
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
      q: "متى تُعتمد الأوعية الأربعة الرسمية للقرعة؟",
      a: "يوم الإثنين 7 ديسمبر 2026 بناءً على تصنيف الفيفا للسيدات، مع تثبيت البرازيل في الوعاء الأول (A1) وإدراج مقاعد الملحق العالمي الثلاثة في الوعاء الرابع.",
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
      q: "4つのポット分けはいつ確定しますか？",
      a: "2026年12月7日発表のFIFA女子世界ランキングで確定します。開催国ブラジルはポット1・A1固定、大陸間PO勝者3枠はポット4に入ります。",
    },
  ],
};
