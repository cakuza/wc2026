import type { Metadata } from "next";
import type { Lang } from "@/lib/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";

const BASE = "https://www.worldcupmatchday.com";

export const LOCALIZED_LANGS = ["tr", "es", "fr", "de", "pt", "ar", "ja"] as const;
export type LocalizedLang = (typeof LOCALIZED_LANGS)[number];

export type WwcSectionPath =
  | "/womens-world-cup-2027"
  | "/womens-world-cup-2027/schedule"
  | "/womens-world-cup-2027/groups"
  | "/womens-world-cup-2027/bracket"
  | "/womens-world-cup-2027/draw"
  | "/womens-world-cup-2027/teams"
  | "/womens-world-cup-2027/stadiums"
  | "/womens-world-cup-2027/tickets"
  | "/womens-world-cup-2027/how-to-watch";

export const WWC_SECTION_PATHS: readonly WwcSectionPath[] = [
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/schedule",
  "/womens-world-cup-2027/groups",
  "/womens-world-cup-2027/bracket",
  "/womens-world-cup-2027/draw",
  "/womens-world-cup-2027/teams",
  "/womens-world-cup-2027/stadiums",
  "/womens-world-cup-2027/tickets",
  "/womens-world-cup-2027/how-to-watch",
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
    "Chaveamento Copa do Mundo Feminina 2027 simulador mata-mata",
    "Mascote da Copa do Mundo Feminina 2027 Zanara",
    "Ingressos Copa Feminina 2027 pré-venda Visa R$ 30 meia-entrada",
    "Onde o Brasil vai jogar Copa Feminina 2027",
  ],
  es: [
    "Mundial Femenino 2027",
    "Mundial Femenil 2027 grupos calendario y simulador de llaves",
    "Entradas Mundial Femenino 2027 preventa Visa precios",
    "Visa para Brasil Mundial Femenino 2027 guía de viaje",
    "Selecciones clasificadas y estadios Brasil 2027",
    "Repechaje Mundial Femenino 2027 Venezuela El Salvador Haití",
  ],
  fr: [
    "Coupe du Monde Féminine 2027",
    "Coupe du Monde Féminine 2027 groupes calendrier et tableau final",
    "Billets Mondial Féminin 2027 prévente Visa tarifs",
    "Voyage Brésil 2027 visa météo vols intérieurs",
    "Équipes qualifiées et stades Brésil 2027",
  ],
  de: [
    "FIFA Frauen-WM 2027",
    "Frauen-WM 2027 Turnierbaum Rechner & Spielplan",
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
        "2027 FIFA Kadınlar Dünya Kupası Brezilya (24 Haz–25 Tem 2027): 11 Aralık resmi A–H grupları, 24 Haz Brezilya–Yeni Zelanda açılışı, 8 stadyum ve bilet rehberi.",
    },
    "/womens-world-cup-2027/groups": {
      title: "2027 Kadınlar Dünya Kupası Resmi A–H Grupları",
      description:
        "2027 FIFA Kadınlar Dünya Kupası resmi A–H grupları: Rio Kurası sonrası tüm 32 grup koltuğu, grup aşaması maç tarihleri, yerel saatler ve ölüm grubu analizi.",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027 Kadınlar Dünya Kupası Kura Sonuçları (A–H)",
      description:
        "11 Aralık Rio Kurası sonuçları: Resmi A–H grupları kesinleşti (Brezilya–Yeni Zelanda açılışı, İspanya C, İngiltere B, ABD–İsveç H Grubu) ve eleme simülatörü.",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027 Kadınlar Dünya Kupası Katılan Takımlar 29/32",
      description:
        "Brezilya 2027'ye katılan 29/32 ülke listesi (Brezilya, İspanya, İngiltere, ABD, Almanya, Fransa, Japonya), torbalar ve 26 Şub Rabat play-off finalleri.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027 Kadınlar Dünya Kupası: 8 Stadyum & Maçları",
      description:
        "Brezilya 2027'nin 8 resmi stadyumunda oynanacak tüm 64 maç (Maracanã, Arena Itaquera, Brasília, Belo Horizonte...), yerel saatler ve Haziran–Temmuz iklim rehberi.",
    },
    "/womens-world-cup-2027/schedule": {
      title: "2027 Kadınlar Dünya Kupası Fikstürü: 64 Maç",
      description:
        "24 Haziran–25 Temmuz 2027 Brezilya Kadınlar Dünya Kupası tüm 64 maç günlük fikstürü, aşama/ülke/şehir filtreleri, yerel saat çevirici, .ics takvim ve A4 baskı.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "2027 Kadınlar Dünya Kupası Eleme Ağacı Tablo",
      description:
        "Brezilya 2027 resmi Son 16, Çeyrek Final, Yarı Final ve 25 Temmuz Maracanã Finali eleme ağacı, ilk 4 seri başı koruması, 2023 vs 2027 kıyaslaması ve A4 tablo.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "2027 Dünya Kupası Biletleri: Fiyatlar ve Satış",
      description:
        "1.097.053 bilet satıldı! 3. Aşama Genel Satış (23 Mart'a dek) ve PMA Taraftar Biletleri (27 Oca'ya dek) R$ 30'dan açık + Türkiye'ye 90 gün vizesiz giriş rehberi.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "2027 Kadınlar Dünya Kupası Hangi Kanalda? Yayın",
      description:
        "2027 FIFA Kadınlar Dünya Kupası TV ve canlı yayın rehberi: ABD/Kanada (Netflix), Brezilya (Globo, SporTV, CazéTV), İngiltere (BBC/ITV), TSİ maç saatleri ve .ics.",
    },
  },
  pt: {
    "/womens-world-cup-2027": {
      title: "Copa do Mundo Feminina 2027 Brasil: Guia e Datas",
      description:
        "Copa do Mundo Feminina da FIFA 2027 no Brasil (24 jun–25 jul 2027): Grupos A–H oficiais, abertura Brasil x Nova Zelândia no Maracanã, 8 sedes e ingressos.",
    },
    "/womens-world-cup-2027/groups": {
      title: "Grupos A–H e Tabela Copa Feminina 2027 Brasil",
      description:
        "Grupos oficiais A–H da Copa do Mundo Feminina 2027 no Brasil: as 32 vagas definidas no Rio, datas da fase de grupos, horários de Brasília e grupo da morte.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteio Copa Feminina 2027: Resultado e Simulador",
      description:
        "Resultado oficial do Sorteio de 11 dez no MAM Rio: Grupos A–H definidos (Brasil x Nova Zelândia na estreia, Espanha no C, EUA x Suécia no H) e simulador.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Seleções Classificadas Copa Feminina 2027 (29/32)",
      description:
        "Lista das 29/32 seleções no Brasil 2027 (Brasil, Espanha, Inglaterra, EUA, Alemanha, França, Japão, Canadá), potes e repescagem de 26 fev em Rabat.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estádios da Copa Feminina 2027 e Todos Jogos",
      description:
        "Todos os 64 jogos nos 8 estádios oficiais do Brasil 2027 (Maracanã, Arena Itaquera, Mané Garrincha, Mineirão, Castelão, Beira-Rio, Fonte Nova e Recife).",
    },
    "/womens-world-cup-2027/schedule": {
      title: "Tabela e Jogos da Copa Feminina 2027: 64 Datas",
      description:
        "Todos os 64 jogos da Copa Feminina 2027 dia a dia (24 jun–25 jul), filtros por seleção, sede e fase, fuso automático, agenda .ics e tabela A4 para imprimir.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "Chaveamento Copa Feminina 2027: Mata-Mata A4",
      description:
        "Chaveamento oficial das oitavas até a final de 25 jul no Maracanã, simulador interativo, proteção das 4 cabeças de chave, comparativo 2023 vs 2027 e A4.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Ingressos Copa Feminina 2027: Valores e Fase 3",
      description:
        "1.097.053 ingressos vendidos! Venda Geral Fase 3 (até 23 mar) e Ingressos PMA abertos em FIFA.com/tickets desde R$ 30 (meia-entrada DNE/CIE R$ 15) com PIX.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "Onde Assistir Copa Feminina 2027: Globo e CazéTV",
      description:
        "Onde assistir à Copa do Mundo Feminina 2027 ao vivo: TV Globo (até 56 jogos abertos), SporTV (64), CazéTV grátis no YouTube, Netflix (EUA) e horários dos jogos.",
    },
  },
  es: {
    "/womens-world-cup-2027": {
      title: "Mundial Femenino 2027 Brasil: Fechas y Guía",
      description:
        "Mundial Femenino / Mundial Femenil 2027 en Brasil (24 jun–25 jul 2027): Grupos A–H oficiales, fechas de México y España, 8 ciudades sede y entradas Visa.",
    },
    "/womens-world-cup-2027/groups": {
      title: "Grupos A–H Mundial Femenino 2027: Sorteo Oficial",
      description:
        "Grupos oficiales A–H del Mundial Femenino / Femenil 2027 en Brasil: las 32 plazas del sorteo en Río, fechas de fase de grupos, tu hora local y duelos clave.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Sorteo Mundial Femenino 2027: Grupos y Simulador",
      description:
        "Grupos A–H oficiales del Sorteo en Río y cruces del Repechaje Mundial Femenino 2027: Venezuela–Sudáfrica (D), El Salvador–Austria (A) y Haití–Ghana (E).",
    },
    "/womens-world-cup-2027/teams": {
      title: "Clasificadas y Repechaje Mundial Femenino 2027",
      description:
        "29/32 clasificadas y Repechaje Mundial Femenino 2027 en Rabat (26 feb): Venezuela–Sudáfrica, El Salvador–Austria y Haití–Ghana.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Estadios Mundial Femenino 2027 y Partidos",
      description:
        "Los 64 partidos ordenados en los 8 estadios oficiales de Brasil 2027 (Maracaná, Itaquera, Brasilia, Belo Horizonte, Fortaleza...), horarios locales, aforos y clima.",
    },
    "/womens-world-cup-2027/schedule": {
      title: "Calendario Mundial Femenino 2027: 64 Partidos",
      description:
        "Los 64 partidos del Mundial Femenino Brasil 2027 día por día (24 jun–25 jul), filtros por fase, país y sede, tu hora local, archivo .ics y cuadro imprimible A4.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "Cuadro y Llaves Mundial Femenino 2027 Brasil",
      description:
        "Cuadro eliminatorio oficial desde octavos hasta la final del Maracaná (25 jul), simulador interactivo, protección Top-4 FIFA, comparativa 2023 vs 2027 y PDF A4.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Entradas Mundial Femenino 2027: Precios y Fase 3",
      description:
        "¡1.097.053 entradas vendidas! Venta General Fase 3 (hasta 23 mar) y Entradas PMA abiertas desde R$ 30 (~US$ 5), PIX, app móvil y guía e-Visa para Brasil.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "Dónde Ver Mundial Femenino 2027: TV y Streaming",
      description:
        "Canales oficiales del Mundial Femenino 2027: RTVE en abierto en España, Netflix en EE. UU. (con Andrés Cantor) y Canadá, Globo/CazéTV en Brasil y horarios locales.",
    },
  },
  fr: {
    "/womens-world-cup-2027": {
      title: "Coupe du Monde Féminine 2027 Brésil : Guide",
      description:
        "Coupe du Monde Féminine FIFA 2027 au Brésil (24 juin–25 juil. 2027) : Groupes A–H officiels, ouverture Brésil–Nouvelle-Zélande, 8 villes hôtes et billets.",
    },
    "/womens-world-cup-2027/groups": {
      title: "Groupes A–H Coupe du Monde Féminine 2027 Brésil",
      description:
        "Groupes officiels A–H du Mondial Féminin 2027 au Brésil (France dans le Groupe F) : les 32 places du tirage de Rio, journées de poules, heures locales et chocs.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Tirage Mondial Féminin 2027 : Résultat & Groupes",
      description:
        "Résultat officiel du tirage du 11 déc. à Rio : Groupes A–H confirmés (France en F avec Islande, Cameroun et Jamaïque ; Brésil–Nouvelle-Zélande en ouverture).",
    },
    "/womens-world-cup-2027/teams": {
      title: "Équipes Qualifiées Mondial Féminin 2027 (29/32)",
      description:
        "Liste des 29/32 nations qualifiées pour Brésil 2027 (France, Espagne, Angleterre, Brésil, USA, Canada), chapeaux et barrages du 26 fév. à Rabat.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stades Mondial Féminin 2027 et Calendrier",
      description:
        "Les 64 matchs détaillés par stade et ville hôte au Brésil (Maracanã, Itaquera, Brasília, Belo Horizonte...), heures BRT/locales, capacités et météo d'hiver.",
    },
    "/womens-world-cup-2027/schedule": {
      title: "Calendrier Mondial Féminin 2027 : 64 Matchs",
      description:
        "Calendrier complet jour par jour des 64 matchs du Mondial Féminin 2027 (24 juin–25 juil.), filtres par équipe/ville/tour, heure locale, synchro .ics et tableau A4.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "Tableau Final Mondial Féminin 2027 & Arbre",
      description:
        "Tableau officiel de la phase finale (huitièmes à la finale du Maracanã le 25 juil.), simulateur, protection Top 4 FIFA, comparatif 2023 vs 2027 et version A4.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Billets Mondial Féminin 2027 : Prix et Phase 3",
      description:
        "1 097 053 billets vendus ! Vente générale Phase 3 (jusqu'au 23 mars) et billets PMA ouverts sur les 64 matchs dès 30 BRL (~5 $), app mobile et guide e-Visa.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "Où Voir Mondial Féminin 2027 : Chaînes TV (M6)",
      description:
        "Diffuseurs officiels du Mondial Féminin 2027 : Groupe M6 en France, Netflix au Canada et aux États-Unis, BBC/ITV au Royaume-Uni, Globo/CazéTV et horaires de Paris.",
    },
  },
  de: {
    "/womens-world-cup-2027": {
      title: "Frauen-WM 2027 Brasilien: Termine, Guide & Format",
      description:
        "FIFA Frauen-Weltmeisterschaft 2027 in Brasilien (24. Jun–25. Jul 2027): offizielle Gruppen A–H, Eröffnung Brasilien–Neuseeland, 8 Stadien und Ticket-Infos.",
    },
    "/womens-world-cup-2027/groups": {
      title: "Frauen-WM 2027 Gruppen A–H: Offizielle Übersicht",
      description:
        "Offizielle Gruppen A–H der Frauen-WM 2027 in Brasilien (Deutschland in Gruppe E): alle 32 Gruppenplätze aus Rio, Gruppenspieltage, Ortszeiten & Top-Duelle.",
    },
    "/womens-world-cup-2027/draw": {
      title: "Frauen-WM 2027 Auslosung: Ergebnis & Simulator",
      description:
        "Offizielles Ergebnis der Auslosung vom 11. Dez. in Rio: Gruppen A–H bestätigt (Deutschland in E mit Norwegen & Südkorea, USA–Schweden in H) + K.-o.-Simulator.",
    },
    "/womens-world-cup-2027/teams": {
      title: "Qualifizierte Teams Frauen-WM 2027 (29/32 Fix)",
      description:
        "Alle 29/32 Teams für Brasilien 2027 (Deutschland, Spanien, England, Brasilien, USA, Frankreich, Japan), Lostöpfe & Playoff-Finale am 26. Feb. in Rabat.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 Stadien der Frauen-WM 2027 & Spielplan",
      description:
        "Alle 64 Spiele nach Stadion & Spielort sortiert (Maracanã, Arena Itaquera, Brasília, Mineirão, Castelão, Beira-Rio, Salvador, Recife) mit Ortszeiten & Klima.",
    },
    "/womens-world-cup-2027/schedule": {
      title: "Frauen-WM 2027 Spielplan: Alle 64 Termine",
      description:
        "Alle 64 Spiele der Frauen-WM 2027 Tag für Tag (24. Jun–25. Jul) mit DFB-Filter, Ortszeiten, Ruhetagen, 1-Klick-.ics-Kalender und A4-Wandspielplan zum Drucken.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "Frauen-WM 2027 Turnierbaum & K.-o.-Plan A4",
      description:
        "Offizieller K.-o.-Turnierbaum vom Achtelfinale bis zum Maracanã-Finale (25. Juli), interaktiver Rechner, Top-4-Setzlistenschutz, 2023-vs-2027-Vergleich & A4.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "Frauen-WM 2027 Tickets: Preise & Freier Verkauf",
      description:
        "1.097.053 Tickets verkauft! Freier Verkauf Phase 3 (bis 23. März) & PMA-Fan-Tickets offen für alle 64 Spiele ab 30 BRL (~5 $), App-Pflicht & Reise-Tipps.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "Frauen-WM 2027 Übertragung: TV & Live-Streams",
      description:
        "Offizielle TV-Rechte der Frauen-WM 2027: EBU-Rahmenabkommen Europa, BBC/ITV (UK), RTVE (ES), M6 (FR), Netflix (USA/CA), Globo/CazéTV (BR) & alle MESZ-Anstoßzeiten.",
    },
  },
  ar: {
    "/womens-world-cup-2027": {
      title: "كأس العالم للسيدات 2027 البرازيل: الدليل والمواعيد",
      description:
        "كأس العالم للسيدات FIFA 2027 في البرازيل (24 يونيو–25 يوليو 2027): المجموعات الرسمية A–H، افتتاح البرازيل ونيوزيلندا، الملاعب الثمانية ودليل التذاكر.",
    },
    "/womens-world-cup-2027/groups": {
      title: "مجموعات كأس العالم للسيدات 2027 الرسمية (A–H)",
      description:
        "المجموعات الرسمية A–H لكأس العالم للسيدات 2027 في البرازيل: المقاعد الـ32 المعتمدة في قرعة ريو، مواجهات المغرب والجزائر، مواعيد دور المجموعات ومجموعة الموت.",
    },
    "/womens-world-cup-2027/draw": {
      title: "نتائج قرعة كأس العالم للسيدات 2027 والمحاكي",
      description:
        "نتائج قرعة ريو الرسمية في 11 ديسمبر: اعتماد المجموعات A–H كاملة (المغرب مع إنجلترا في B، الجزائر مع اليابان في G، البرازيل ونيوزيلندا في A) ومحاكي الإقصائيات.",
    },
    "/womens-world-cup-2027/teams": {
      title: "منتخبات كأس العالم للسيدات 2027 المتأهلة (29/32)",
      description:
        "القائمة الكاملة لـ29/32 منتخباً متأهلاً إلى البرازيل 2027 (البرازيل والمغرب والجزائر وإسبانيا وإنجلترا وأمريكا)، والأوعية وملحق 26 فبراير في الرباط.",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "8 ملاعب لكأس العالم للسيدات 2027 وجدولها",
      description:
        "المباريات الـ64 موزعة على الملاعب الثمانية الرسمية في البرازيل (ماراكانا، إيتاكيرا، برازيليا، بيلو هوريزونتي...) مع المواعيد المحلية والطقس والسعة.",
    },
    "/womens-world-cup-2027/schedule": {
      title: "جدول مباريات كأس العالم للسيدات 2027 كاملة",
      description:
        "الجدول الزمني الكامل لمباريات كأس العالم للسيدات 2027 يوماً بيوم (24 يونيو–25 يوليو) بتوقيتك المحلي مع تصفية حسب المنتخب والملعب وملف .ics ونسخة A4 للطباعة.",
    },
    "/womens-world-cup-2027/bracket": {
      title: "شجرة إقصائيات كأس العالم للسيدات 2027 كاملة",
      description:
        "المسار الرسمي للأدوار الإقصائية من دور الـ16 حتى نهائي ماراكانا (25 يوليو)، محاكي البطولة، حماية المصنفات الأربع الأوائل، مقارنة 2023 و2027 وجدول A4.",
    },
    "/womens-world-cup-2027/tickets": {
      title: "تذاكر كأس العالم للسيدات 2027: الأسعار والبيع",
      description:
        "بيع 1,097,053 تذكرة! المرحلة 3 العامة (حتى 23 مارس) وتذاكر مشجعي PMA مفتوحة الآن للـ64 مباراة من 30 ريالاً (~5$) ودليل التأشيرة والسفر للبرازيل.",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "القنوات الناقلة لكأس العالم للسيدات 2027 والبث",
      description:
        "القنوات الناقلة الرسمية لمونديال السيدات 2027: Netflix (أمريكا وكندا)، Globo وCazéTV (البرازيل)، BBC/ITV (بريطانيا)، RTVE (إسبانيا)، M6 (فرنسا) والمواعيد المحلية.",
    },
  },
  ja: {
    "/womens-world-cup-2027": {
      title: "2027女子ワールドカップ ブラジル大会ガイド・日程",
      description:
        "2027年FIFA女子ワールドカップ・ブラジル大会（6月24日〜7月25日）総合ガイド：公式グループA〜H確定、マラカナン開幕戦ブラジル対ニュージーランド、なでしこジャパン（G組）の対戦日程・公式8会場・チケット販売情報まとめ。",
    },
    "/womens-world-cup-2027/groups": {
      title: "2027女子W杯 公式グループA–H組み合わせ一覧",
      description:
        "2027年FIFA女子ワールドカップ・ブラジル大会の公式グループA〜H組み合わせ一覧：G組なでしこジャパン（メキシコ・オランダ・アルジェリアと同組）のグループステージ対戦日程・日本時間キックオフ、全32枠と注目カード解説。",
    },
    "/womens-world-cup-2027/draw": {
      title: "2027女子W杯 抽選会結果：全グループA–H確定＆シミュレーター",
      description:
        "2026年12月11日リオ本大会抽選会の公式結果まとめ：全グループA〜H確定（なでしこジャパンはG組でメキシコ・オランダ・アルジェリアと同組、開幕戦ブラジル対NZ）、公式ポット分け・大陸間プレーオフ＆決勝トーナメントシミュレーター。",
    },
    "/womens-world-cup-2027/teams": {
      title: "2027女子W杯 出場決定国一覧（29/32確定）",
      description:
        "2027年FIFA女子W杯出場決定国一覧（29/32カ国確定）：なでしこジャパン、ブラジル、スペイン、イングランド、アメリカなど大陸別予選突破国・FIFAランキング公式ポット分けと2027年2月26日ラバト開催の大陸間プレーオフ3枠の日程。",
    },
    "/womens-world-cup-2027/stadiums": {
      title: "2027女子W杯 全8スタジアム別の試合日程・会場",
      description:
        "2027年FIFA女子ワールドカップ公式8スタジアム完全ガイド：マラカナン（開幕戦＆決勝）、サンパウロ、ブラジリア、ベロオリゾンテなど全8都市の確定64試合一覧・日本時間（JST）キックオフ・6〜7月の気温・湿度比較と収容人数データ。",
    },
    "/womens-world-cup-2027/schedule": {
      title: "2027女子W杯 試合日程・全64試合スケジュール表",
      description:
        "2027年FIFA女子ワールドカップ全64試合の日別スケジュール表（6月24日〜7月25日）：なでしこジャパン＆代表国別フィルター、日本時間（JST）自動変換、Apple/Google対応.icsカレンダー一括登録＆A4印刷用トーナメント表。",
    },
    "/womens-world-cup-2027/bracket": {
      title: "2027女子W杯 決勝トーナメント表・組み合わせ図",
      description:
        "2027年FIFA女子ワールドカップ決勝トーナメント表（ラウンド16〜7月25日マラカナン決勝）：優勝予想シミュレーター＆PNG画像保存、上位4シード別ブロック保護ルール、2023年大会との組み合わせ比較表、A4印刷用ウォールチャート。",
    },
    "/womens-world-cup-2027/tickets": {
      title: "2027女子W杯チケット：価格・一般販売＆観戦ガイド",
      description:
        "2027年FIFA女子ワールドカップ公式チケット＆ブラジル現地観戦ガイド：累計1,097,053枚販売！第3期一般販売（〜3/23）＆PMAサポーターチケット（〜1/27）が全64試合30レアル〜で販売中。公式アプリ入場規約＆日本旅券90日ビザ免除。",
    },
    "/womens-world-cup-2027/how-to-watch": {
      title: "2027女子W杯 放送予定・配信ガイド・日本時間",
      description:
        "2027年FIFA女子ワールドカップ公式テレビ放送・ネット配信ガイド：米国・カナダNetflix独占、ブラジルTV Globo＆CazéTV無料配信、英国BBC＆ITV試合分担確定、なでしこジャパンG組全3戦の日本時間（JST）早見表。",
    },
  },
};

export const LOCALIZED_HUB_FAQS: Record<LocalizedLang, WwcFaqItem[]> = {
  tr: [
    {
      q: "2027 FIFA Kadınlar Dünya Kupası ne zaman ve açılış maçı kimler arasında?",
      a: "24 Haziran – 25 Temmuz 2027 tarihleri arasında Brezilya'da düzenlenecek. 24 Haziran 2027'deki resmi açılış maçında ev sahibi Brezilya ile Yeni Zelanda Rio'daki Estádio do Maracanã'da karşılaşacak; Final de 25 Temmuz'da Maracanã'da oynanacak.",
    },
    {
      q: "11 Aralık 2026 Final Kurası'nda A–H grupları nasıl oluştu?",
      a: "MAM Rio'da çekilen kuraya göre A: Brezilya, Yeni Zelanda, Kuzey Kore, Yol 1 (Avusturya/El Salvador); B: İngiltere, Fas, Kolombiya, Danimarka; C: İspanya, Avustralya, Malavi, Arjantin; D: Kanada, Çin, İtalya, Yol 2 (Venezuela/G. Afrika); E: Almanya, Yol 3 (Haiti/Gana), Güney Kore, Norveç; F: Fransa, İzlanda, Kamerun, Jamaika; G: Japonya, Meksika, Hollanda, Cezayir; H: ABD, Filipinler, İrlanda, İsveç.",
    },
    {
      q: "2027 formatı 2026 Erkekler Dünya Kupası'ndan nasıl ayrılıyor?",
      a: "Brezilya 2027 klasik 32 takımlı (8 grup × 4 takım, 64 maç) formatı koruyor; her gruptan ilk 2 takım doğrudan Son 16'ya çıkıyor, Son 32 ve en iyi üçüncüler tablosu yok.",
    },
    {
      q: "2027 Kadınlar Dünya Kupası'nın resmi maskotu kimdir ve biletler ne zaman satışta?",
      a: "Resmi maskot, 6 Aralık 2026'da Marta tarafından tanıtılan Atlantik Ormanı ara papağanı Zanara'dır. Toplam 1.097.053 bilet satışı sonrası 3. Aşama Genel Satış (23 Mart 2027'ye kadar) ve PMA Taraftar Biletleri (27 Ocak 2027'ye kadar) FIFA.com/tickets üzerinde 30 BRL (~5 $) başlangıç fiyatıyla açık.",
    },
  ],
  pt: [
    {
      q: "Quando será a Copa do Mundo Feminina 2027 e qual é o jogo de abertura?",
      a: "De 24 de junho a 25 de julho de 2027 no Brasil. O jogo oficial de abertura será Brasil x Nova Zelândia em 24 de junho no Maracanã (Rio); depois o Brasil enfrenta Coreia do Norte em São Paulo (29 jun) e a vencedora da Chave 1 em Brasília (4 jul).",
    },
    {
      q: "Como ficaram os Grupos A–H após o Sorteio Final de 11 de dezembro?",
      a: "Definidos no MAM Rio: Grupo A: Brasil, Nova Zelândia, Coreia do Norte e Chave 1 (Áustria/El Salvador); Grupo B: Inglaterra, Marrocos, Colômbia e Dinamarca; Grupo C: Espanha, Austrália, Malawi e Argentina; Grupo D: Canadá, China, Itália e Chave 2 (Venezuela/África do Sul); Grupo E: Alemanha, Chave 3 (Haiti/Gana), Coreia do Sul e Noruega; Grupo F: França, Islândia, Camarões e Jamaica; Grupo G: Japão, México, Países Baixos e Argélia; Grupo H: EUA, Filipinas, Irlanda e Suécia.",
    },
    {
      q: "Qual é a diferença do formato de 2027 para a Copa masculina de 2026?",
      a: "O Brasil 2027 mantém 32 seleções em 8 grupos de 4 (64 jogos). As duas melhores de cada grupo avançam direto às oitavas de final, sem fase de 32 nem melhores terceiros.",
    },
    {
      q: "Quem é a mascote oficial e quando abre a venda de ingressos pós-sorteio?",
      a: "A mascote oficial é Zanara, arara da Mata Atlântica revelada por Marta em 6 dez 2026. Após 1.097.053 ingressos vendidos, a Venda Geral Fase 3 (até 23 mar 2027) e os Ingressos PMA de torcida (até 27 jan 2027) estão abertos em FIFA.com/tickets a partir de R$ 30 (meia-entrada DNE/CIE R$ 15).",
    },
  ],
  es: [
    {
      q: "¿Cuándo se juega el Mundial Femenino (Mundial Femenil) 2027 y cuál es el partido inaugural?",
      a: "Del 24 de junio al 25 de julio de 2027 en 8 sedes de Brasil. El partido inaugural del Mundial Femenil 2027 es Brasil vs. Nueva Zelanda el jueves 24 de junio de 2027 en el Estadio Maracaná de Río de Janeiro.",
    },
    {
      q: "¿Cómo quedaron los Grupos A–H en el Sorteo Final del 11 de diciembre?",
      a: "Sorteados en el MAM Río: Grupo A: Brasil, Nueva Zelanda, Corea del Norte, Ruta 1 (Austria/El Salvador); Grupo B: Inglaterra, Marruecos, Colombia, Dinamarca; Grupo C: España, Australia, Malaui, Argentina; Grupo D: Canadá, China, Italia, Ruta 2 (Venezuela/Sudáfrica); Grupo E: Alemania, Ruta 3 (Haití/Ghana), Corea del Sur, Noruega; Grupo F: Francia, Islandia, Camerún, Jamaica; Grupo G: Japón, México, Países Bajos, Argelia; Grupo H: EE. UU., Filipinas, Irlanda, Suecia.",
    },
    {
      q: "¿En qué se diferencia el formato 2027 del Mundial masculino 2026?",
      a: "Brasil 2027 mantiene el formato clásico de 32 selecciones (8 grupos de 4, 64 partidos): las dos primeras de cada grupo pasan directo a octavos, sin mejores terceros.",
    },
    {
      q: "¿Quién es la mascota oficial y cuándo reabre la venta de entradas?",
      a: "La mascota oficial es Zanara, una guacamaya de la Mata Atlántica presentada por Marta el 6 de diciembre. Tras 1.097.053 entradas vendidas, la Venta General Fase 3 (hasta el 23 mar 2027) y las Entradas PMA (hasta el 27 ene 2027) están abiertas en FIFA.com/tickets desde R$ 30 (~US$ 5).",
    },
  ],
  fr: [
    {
      q: "Quand a lieu la Coupe du Monde Féminine 2027 et quel est le match d'ouverture ?",
      a: "Du 24 juin au 25 juillet 2027 dans 8 stades brésiliens. Le match d'ouverture opposera le Brésil à la Nouvelle-Zélande le 24 juin 2027 au Maracanã de Rio de Janeiro.",
    },
    {
      q: "Quelle est la composition officielle des Groupes A–H (tirage du 11 décembre) ?",
      a: "Groupe A : Brésil, Nouvelle-Zélande, Corée du Nord, Voie 1 (Autriche/Salvador) ; Groupe B : Angleterre, Maroc, Colombie, Danemark ; Groupe C : Espagne, Australie, Malawi, Argentine ; Groupe D : Canada, Chine, Italie, Voie 2 (Venezuela/Afrique du Sud) ; Groupe E : Allemagne, Voie 3 (Haïti/Ghana), Corée du Sud, Norvège ; Groupe F : France, Islande, Cameroun, Jamaïque ; Groupe G : Japon, Mexique, Pays-Bas, Algérie ; Groupe H : États-Unis, Philippines, Irlande, Suède.",
    },
    {
      q: "En quoi le format 2027 diffère-t-il du Mondial masculin 2026 ?",
      a: "Brésil 2027 conserve 32 équipes (8 groupes de 4, 64 matchs) : les deux premières de chaque groupe accèdent directement aux huitièmes de finale.",
    },
    {
      q: "Qui est la mascotte officielle et quand rouvre la billetterie ?",
      a: "La mascotte officielle est Zanara, un ara de la forêt atlantique dévoilé par Marta le 6 décembre. Après 1 097 053 billets vendus, la Vente Générale Phase 3 (jusqu'au 23 mars 2027) et les billets PMA (jusqu'au 27 janv. 2027) sont ouverts sur FIFA.com/tickets dès 30 BRL (~5 $).",
    },
  ],
  de: [
    {
      q: "Wann findet die FIFA Frauen-WM 2027 statt und wie lautet das Eröffnungsspiel?",
      a: "Vom 24. Juni bis 25. Juli 2027 in 8 brasilianischen Stadien. Gastgeber Brasilien eröffnet das Turnier am 24. Juni 2027 im Maracanã in Rio de Janeiro gegen Neuseeland.",
    },
    {
      q: "Wie lauten die offiziellen Gruppen A–H nach der Auslosung vom 11. Dezember?",
      a: "Gruppe A: Brasilien, Neuseeland, Nordkorea, Pfad 1 (Österreich/El Salvador); Gruppe B: England, Marokko, Kolumbien, Dänemark; Gruppe C: Spanien, Australien, Malawi, Argentinien; Gruppe D: Kanada, China, Italien, Pfad 2 (Venezuela/Südafrika); Gruppe E: Deutschland, Pfad 3 (Haiti/Ghana), Südkorea, Norwegen; Gruppe F: Frankreich, Island, Kamerun, Jamaika; Gruppe G: Japan, Mexiko, Niederlande, Algerien; Gruppe H: USA, Philippinen, Irland, Schweden.",
    },
    {
      q: "Wie unterscheidet sich das WM-Format 2027 von der Männer-WM 2026?",
      a: "Brasilien 2027 bleibt beim 32-Team-Format (8 Vierergruppen, 64 Spiele): Nur die Top 2 jeder Gruppe erreichen direkt das Achtelfinale.",
    },
    {
      q: "Wie heißt das offizielle Maskottchen und wann startet der nächste Ticketverkauf?",
      a: "Das Maskottchen heißt Zanara (Ara aus dem Atlantischen Regenwald, am 6. Dez. von Marta vorgestellt). Nach 1.097.053 verkauften Tickets sind Phase 3 (bis 23. März 2027) und PMA-Fan-Tickets (bis 27. Jan. 2027) auf FIFA.com/tickets ab 30 BRL (~5 $) offen.",
    },
  ],
  ar: [
    {
      q: "متى تُقام كأس العالم للسيدات 2027 وما هي المباراة الافتتاحية؟",
      a: "تُقام من 24 يونيو إلى 25 يوليو 2027 عبر 8 ملاعب برازيلية، وتجمع المباراة الافتتاحية الرسمية البرازيل ونيوزيلندا يوم 24 يونيو 2027 على ملعب ماراكانا في ريو دي جانيرو.",
    },
    {
      q: "ما هي نتائج قرعة المجموعات الرسمية A–H في 11 ديسمبر؟",
      a: "المجموعة A: البرازيل، نيوزيلندا، كوريا الشمالية، مسار الملحق 1 (النمسا/السلفادور)؛ B: إنجلترا، المغرب، كولومبيا، الدنمارك؛ C: إسبانيا، أستراليا، مالاوي، الأرجنتين؛ D: كندا، الصين، إيطاليا، مسار 2 (فنزويلا/جنوب أفريقيا)؛ E: ألمانيا، مسار 3 (هايتي/غانا)، كوريا الجنوبية، النرويج؛ F: فرنسا، آيسلندا، الكاميرون، جامايكا؛ G: اليابان، المكسيك، هولندا، الجزائر؛ H: أمريكا، الفلبين، أيرلندا، السويد.",
    },
    {
      q: "كيف يختلف نظام 2027 عن كأس العالم 2026 للرجال؟",
      a: "تحتفظ البرازيل 2027 بنظام 32 منتخباً في 8 مجموعات (64 مباراة)، ويتأهل الأول والثاني مباشرة إلى دور الـ16 دون حسابات أفضل ثوالث.",
    },
    {
      q: "ما اسم التميمة الرسمية ومتى تُفتح المرحلة التالية من التذاكر؟",
      a: "التميمة الرسمية هي زانارا (Zanara)، ببغاء مكاو من الغابات الأطلسية كشفت عنها مارتا في 6 ديسمبر. وبعد بيع 1,097,053 تذكرة، أصبحت المرحلة 3 العامة (حتى 23 مارس 2027) وتذاكر مشجعي PMA (حتى 27 يناير 2027) مفتوحة عبر \u2066FIFA.com/tickets\u2069 بدءاً من 30 ريالاً برازيلياً.",
    },
  ],
  ja: [
    {
      q: "2027年FIFA女子ワールドカップの開催期間と開幕戦の対戦カードは？",
      a: "2027年6月24日から7月25日までブラジル8会場で開催され、6月24日の開幕戦（リオ・マラカナン）は開催国ブラジル対ニュージーランドに決定しました。",
    },
    {
      q: "12月11日の抽選会で確定した公式グループA〜Hの組み合わせは？",
      a: "A組：ブラジル、ニュージーランド、北朝鮮、POパス1（オーストリア/エルサルバドル）。B組：イングランド、モロッコ、コロンビア、デンマーク。C組：スペイン、オーストラリア、マラウイ、アルゼンチン。D組：カナダ、中国、イタリア、POパス2（ベネズエラ/南アフリカ）。E組：ドイツ、POパス3（ハイチ/ガーナ）、韓国、ノルウェー。F組：フランス、アイスランド、カメルーン、ジャマイカ。G組：日本、メキシコ、オランダ、アルジェリア。H組：アメリカ、フィリピン、アイルランド、スウェーデン。",
    },
    {
      q: "2027年大会の形式は2026年男子W杯とどう違いますか？",
      a: "ブラジル2027は32チーム制（4チーム×8組・全64試合）を維持し、各組上位2チームが直接ラウンド16へ進みます。",
    },
    {
      q: "公式マスコットとチケット販売（第3期一般販売・PMA枠）の日程は？",
      a: "公式マスコットは大西洋岸森林のコンゴウインコ「ザナラ（Zanara）」です。累計1,097,053枚販売後、第3期一般販売（2027年3月23日まで）とPMAサポーターチケット（2027年1月27日まで）がFIFA.com/ticketsで販売中（30レアル／約5ドル〜）。",
    },
  ],
};

export const LOCALIZED_DRAW_FAQS: Record<LocalizedLang, WwcFaqItem[]> = {
  tr: [
    {
      q: "2027 Kadınlar Dünya Kupası resmi A–H grupları nasıl eşleşti?",
      a: "11 Aralık 2026 MAM Rio kurası: A Grubu: Brezilya, Yeni Zelanda, Kuzey Kore, Play-Off Yol 1 (Avusturya/El Salvador). B Grubu: İngiltere, Fas, Kolombiya, Danimarka. C Grubu: İspanya, Avustralya, Malavi, Arjantin. D Grubu: Kanada, Çin, İtalya, Yol 2 (Venezuela/G. Afrika). E Grubu: Almanya, Yol 3 (Haiti/Gana), Güney Kore, Norveç. F Grubu: Fransa, İzlanda, Kamerun, Jamaika. G Grubu: Japonya, Meksika, Hollanda, Cezayir. H Grubu: ABD, Filipinler, İrlanda, İsveç.",
    },
    {
      q: "Açılış maçı ve öne çıkan grup karşılaşmaları hangileri?",
      a: "Ev sahibi Brezilya, 24 Haziran 2027'de (16:00 BRT) Rio Maracanã'da Yeni Zelanda ile açılış maçına çıkacak; ardından 29 Haziran'da São Paulo'da Kuzey Kore ve 4 Temmuz'da Brasília'da Yol 1 galibiyle karşılaşacak. H Grubu'ndaki İsveç – ABD karşılaşması ise 8 Temmuz 2027'de Brasília Mané Garrincha'da oynanacak.",
    },
    {
      q: "Aynı konfederasyondan iki takım aynı gruba düşebilir mi?",
      a: "Avrupa (UEFA) hariç hayır. UEFA dışındaki konfederasyonlardan her grupta en fazla bir takım yer alır; UEFA'dan ise B, E, F ve H gruplarında olduğu gibi en fazla iki takım aynı grupta bulunabilir.",
    },
    {
      q: "7 Aralık FIFA sıralamasına göre 4 resmi torba nasıldı ve biletler nasıl alınır?",
      a: "1. Torba: Brezilya (A1), İspanya (#1), İngiltere (#2), Almanya (#3), ABD (#4), Japonya (#5), Fransa (#6), Kanada (#8). Hollanda (#9) ve İsveç (#10) 2. Torbada, 3 kıtalararası play-off yolu ise 4. Torbada yer aldı. Toplam 1.097.053 bilet satışı sonrası 3. Aşama Genel Satış (23 Mart'a dek) ve PMA Taraftar Biletleri (27 Ocak'a dek) FIFA.com/tickets üzerinde 30 BRL (~5 $) başlangıçla açık.",
    },
    {
      q: "Rabat'taki 26 Şubat 2027 kıtalararası play-off takvimi nasıl?",
      a: "FIFA üç tek maçlık finalin 26 Şubat 2027 Cuma günü Fas'ın Rabat kentindeki Mohammed VI Futbol Kompleksi'nde (yerel / UTC) arka arkaya oynanacağını doğruladı: 13:00 (16:00 TSİ, Saha 3) Venezuela – Güney Afrika (D Grubu, D4); 16:30 (19:30 TSİ, Saha 2) Avusturya – El Salvador (A Grubu, A4); ve 20:00 (23:00 TSİ, Saha 3) Haiti – Gana (E Grubu, E2).",
    },
  ],
  pt: [
    {
      q: "Quais são os grupos oficiais (Grupos A–H) da Copa Feminina 2027?",
      a: "Sorteados em 11 dez 2026 no MAM Rio: Grupo A: Brasil, Nova Zelândia, Coreia do Norte e Chave 1 (Áustria/El Salvador). Grupo B: Inglaterra, Marrocos, Colômbia e Dinamarca. Grupo C: Espanha, Austrália, Malawi e Argentina. Grupo D: Canadá, China, Itália e Chave 2 (Venezuela/África do Sul). Grupo E: Alemanha, Chave 3 (Haiti/Gana), Coreia do Sul e Noruega. Grupo F: França, Islândia, Camarões e Jamaica. Grupo G: Japão, México, Países Baixos e Argélia. Grupo H: EUA, Filipinas, Irlanda e Suécia.",
    },
    {
      q: "Onde e contra quem o Brasil joga na fase de grupos?",
      a: "O Brasil (A1) estreia contra a Nova Zelândia (A2) em 24 de junho de 2027 no Maracanã (Rio de Janeiro), enfrenta a Coreia do Norte (A3) em 29 de junho na Arena Itaquera (São Paulo) e fecha o Grupo A em 4 de julho no Mané Garrincha (Brasília) contra a vencedora de Áustria x El Salvador (A4).",
    },
    {
      q: "Duas seleções da mesma confederação podem cair no mesmo grupo?",
      a: "Não, exceto a Europa (UEFA), que pode ter até duas seleções por grupo (como ocorreu nos Grupos B, E, F e H).",
    },
    {
      q: "Quais seleções estavam nos 4 potes oficiais e como comprar ingressos na Fase 3?",
      a: "Pelo Ranking FIFA de 7 dez 2026, o Pote 1 reuniu Brasil (A1), Espanha (#1), Inglaterra (#2), Alemanha (#3), EUA (#4), Japão (#5), França (#6) e Canadá (#8), com Países Baixos e Suécia no Pote 2. Após 1.097.053 bilhetes vendidos, a Fase 3 geral (até 23 mar 2027) e os Ingressos PMA (até 27 jan) estão abertos em FIFA.com/tickets desde R$ 30 (meia DNE/CIE R$ 15).",
    },
    {
      q: "Qual é a programação da repescagem mundial em Rabat (26 fev 2027)?",
      a: "A FIFA confirmou rodada tripla em jogo único na sexta, 26 de fevereiro de 2027, no Complexo de Futebol Mohammed VI em Rabat, Marrocos (hora local / UTC): 13:00 (10h00 BRT, Campo 3) Venezuela x África do Sul (Grupo D, D4); 16:30 (13h30 BRT, Campo 2) Áustria x El Salvador (Grupo A, A4); e 20:00 (17h00 BRT, Campo 3) Haiti x Gana (Grupo E, E2).",
    },
  ],
  es: [
    {
      q: "¿Cuáles son los grupos oficiales (Grupos A–H) del Mundial Femenino 2027?",
      a: "Sorteados el 11 dic 2026 en el MAM Río: Grupo A: Brasil, Nueva Zelanda, Corea del Norte, Ruta 1 (Austria/El Salvador). Grupo B: Inglaterra, Marruecos, Colombia, Dinamarca. Grupo C: España, Australia, Malaui, Argentina. Grupo D: Canadá, China, Italia, Ruta 2 (Venezuela/Sudáfrica). Grupo E: Alemania, Ruta 3 (Haití/Ghana), Corea del Sur, Noruega. Grupo F: Francia, Islandia, Camerún, Jamaica. Grupo G: Japón, México, Países Bajos, Argelia. Grupo H: EE. UU., Filipinas, Irlanda, Suecia.",
    },
    {
      q: "¿Cuál es el partido inaugural y cuándo juega México en el Mundial Femenil 2027?",
      a: "Brasil inaugura el torneo contra Nueva Zelanda el jueves 24 de junio de 2027 (16:00 BRT) en el Maracaná de Río. En el Grupo G del Mundial Femenil 2027, México (G2) juega ante Japón (28 jun, Belo Horizonte), Argelia (3 jul, Recife) y Países Bajos (8 jul, Fortaleza), mientras Suecia y EE. UU. cierran el Grupo H el 8 de julio en Brasilia.",
    },
    {
      q: "¿Pueden coincidir dos selecciones de la misma confederación?",
      a: "No, salvo Europa (UEFA), que tiene hasta dos equipos en los Grupos B, E, F y H.",
    },
    {
      q: "¿Cómo fueron los 4 bombos oficiales y cómo comprar entradas en Fase 3?",
      a: "Con el Ranking FIFA del 7 dic 2026: Bombo 1 con Brasil (A1), España (#1), Inglaterra (#2), Alemania (#3), EE. UU. (#4), Japón (#5), Francia (#6) y Canadá (#8). Tras 1.097.053 entradas vendidas, la Venta General Fase 3 (hasta 23 mar 2027) y las Entradas PMA (hasta 27 ene) están abiertas en FIFA.com/tickets desde R$ 30 (~US$ 5).",
    },
    {
      q: "¿Cuándo se juega el Repechaje Mundial Femenino 2027 y qué rivales tienen Venezuela, El Salvador y Haití?",
      a: "El Torneo de Repechaje Intercontinental del Mundial Femenino 2027 se disputa como triple jornada el viernes 26 de febrero de 2027 en el Complejo de Fútbol Mohammed VI de Rabat, Marruecos (hora local / UTC): 13:00 (08:00 ET, Cancha 3) Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) entra al Grupo D (D4, con Canadá, China e Italia); 16:30 (11:30 ET, Cancha 2) Ruta 1 El Salvador (#77) vs. Austria (#23) entra al Grupo A (A4, ante Brasil el 4 de julio en Brasilia); y 20:00 (15:00 ET, Cancha 3) Ruta 3 Haití (#45) vs. Ghana (#55) entra al Grupo E (E2, con Alemania, Corea del Sur y Noruega).",
    },
  ],
  fr: [
    {
      q: "Quels sont les groupes officiels (Groupes A–H) de la Coupe du Monde Féminine 2027 ?",
      a: "Tirés le 11 déc. 2026 au MAM Rio : Groupe A : Brésil, Nouvelle-Zélande, Corée du Nord, Voie 1 (Autriche/Salvador). Groupe B : Angleterre, Maroc, Colombie, Danemark. Groupe C : Espagne, Australie, Malawi, Argentine. Groupe D : Canada, Chine, Italie, Voie 2 (Venezuela/Afrique du Sud). Groupe E : Allemagne, Voie 3 (Haïti/Ghana), Corée du Sud, Norvège. Groupe F : France, Islande, Cameroun, Jamaïque. Groupe G : Japon, Mexique, Pays-Bas, Algérie. Groupe H : États-Unis, Philippines, Irlande, Suède.",
    },
    {
      q: "Quelle est l'affiche du match d'ouverture et des chocs confirmés ?",
      a: "Le Brésil affrontera la Nouvelle-Zélande en match d'ouverture le jeudi 24 juin 2027 (16h00 BRT) au Maracanã de Rio, avant la Corée du Nord à São Paulo (29 juin) et la Voie 1 à Brasília (4 juil.). Dans le Groupe H, Suède – États-Unis se jouera le 8 juillet 2027 à Brasília (Mané Garrincha).",
    },
    {
      q: "Deux équipes d'une même confédération peuvent-elles se rencontrer en poules ?",
      a: "Non, sauf pour l'Europe (UEFA) qui compte deux sélections dans les Groupes B, E, F et H.",
    },
    {
      q: "Quelle était la composition des 4 chapeaux et comment acheter en Phase 3 ?",
      a: "Fixés au classement FIFA du 7 déc. 2026 : Chapeau 1 avec Brésil (A1), Espagne (#1), Angleterre (#2), Allemagne (#3), États-Unis (#4), Japon (#5), France (#6) et Canada (#8). Après 1 097 053 billets vendus, la Phase 3 grand public (jusqu'au 23 mars 2027) et les billets PMA (jusqu'au 27 janv.) sont ouverts sur FIFA.com/tickets dès 30 BRL (~5 $).",
    },
    {
      q: "Quel est le programme des barrages mondiaux à Rabat le 26 février 2027 ?",
      a: "La FIFA a confirmé trois finales consécutives le vendredi 26 février 2027 au Complexe Mohammed VI de Football à Rabat, Maroc (heure locale / UTC) : 13:00 (14h00 CET, Terrain 3) Venezuela – Afrique du Sud (Groupe D, D4) ; 16:30 (17h30 CET, Terrain 2) Autriche – Salvador (Groupe A, A4) ; et 20:00 (21h00 CET, Terrain 3) Haïti – Ghana (Groupe E, E2).",
    },
  ],
  de: [
    {
      q: "Wie lauten die offiziellen Gruppen A–H der Frauen-WM 2027?",
      a: "Gelost am 11. Dez. 2026 im MAM Rio: Gruppe A: Brasilien, Neuseeland, Nordkorea, Pfad 1 (Österreich/El Salvador). Gruppe B: England, Marokko, Kolumbien, Dänemark. Gruppe C: Spanien, Australien, Malawi, Argentinien. Gruppe D: Kanada, China, Italien, Pfad 2 (Venezuela/Südafrika). Gruppe E: Deutschland, Pfad 3 (Haiti/Ghana), Südkorea, Norwegen. Gruppe F: Frankreich, Island, Kamerun, Jamaika. Gruppe G: Japan, Mexiko, Niederlande, Algerien. Gruppe H: USA, Philippinen, Irland, Schweden.",
    },
    {
      q: "Wer bestreitet das Eröffnungsspiel und welche Topspiele stehen fest?",
      a: "Gastgeber Brasilien eröffnet das Turnier am 24. Juni 2027 (16:00 BRT) im Maracanã gegen Neuseeland, spielt am 29. Juni in São Paulo gegen Nordkorea und am 4. Juli in Brasília gegen Pfad 1. In Gruppe H treffen Schweden und die USA am 8. Juli 2027 in Brasília (Mané Garrincha) aufeinander.",
    },
    {
      q: "Dürfen zwei Teams desselben Kontinents in eine Gruppe?",
      a: "Nein, außer Europa (UEFA): Maximal zwei UEFA-Teams teilen sich eine Gruppe (Gruppen B, E, F und H).",
    },
    {
      q: "Wie sahen die 4 offiziellen Lostöpfe aus und wie läuft Phase 3?",
      a: "Nach FIFA-Weltrangliste vom 7. Dez. 2026 bildeten Brasilien (A1), Spanien (#1), England (#2), Deutschland (#3), USA (#4), Japan (#5), Frankreich (#6) und Kanada (#8) Topf 1. Nach 1.097.053 verkauften Tickets sind Phase 3 (bis 23. März 2027) und PMA-Fan-Tickets (bis 27. Jan.) auf FIFA.com/tickets ab 30 BRL (~5 $) offen.",
    },
    {
      q: "Wie lautet der Playoff-Spielplan am 26. Februar 2027 in Rabat?",
      a: "Die FIFA bestätigte alle drei Einzel-Endspiele für Freitag, 26. Februar 2027 im Mohammed-VI.-Fußballkomplex in Rabat, Marokko (Ortszeit / UTC): 13:00 (14:00 MEZ, Platz 3) Venezuela – Südafrika (Gruppe D, D4); 16:30 (17:30 MEZ, Platz 2) Österreich – El Salvador (Gruppe A, A4); und 20:00 (21:00 MEZ, Platz 3) Haiti – Ghana (Gruppe E, E2).",
    },
  ],
  ar: [
    {
      q: "ما هي المجموعات الرسمية (A–H) لكأس العالم للسيدات 2027؟",
      a: "نتائج قرعة 11 ديسمبر 2026 في ريو: المجموعة A: البرازيل، نيوزيلندا، كوريا الشمالية، مسار 1 (النمسا/السلفادور). المجموعة B: إنجلترا، المغرب، كولومبيا، الدنمارك. المجموعة C: إسبانيا، أستراليا، مالاوي، الأرجنتين. المجموعة D: كندا، الصين، إيطاليا، مسار 2 (فنزويلا/جنوب أفريقيا). المجموعة E: ألمانيا، مسار 3 (هايتي/غانا)، كوريا الجنوبية، النرويج. المجموعة F: فرنسا، آيسلندا، الكاميرون، جامايكا. المجموعة G: اليابان، المكسيك، هولندا، الجزائر. المجموعة H: الولايات المتحدة، الفلبين، أيرلندا، السويد.",
    },
    {
      q: "من يلعب في مباراة الافتتاح وأبرز المواجهات المؤكدة؟",
      a: "تواجه البرازيل منتخب نيوزيلندا في المباراة الافتتاحية يوم 24 يونيو 2027 (16:00 بتوقيت البرازيل) على ملعب ماراكانا في ريو، ثم كوريا الشمالية في ساو باولو (29 يونيو) والفائز من المسار 1 في برازيليا (4 يوليو). وفي المجموعة H تلتقي السويد والولايات المتحدة يوم 8 يوليو 2027 في برازيليا (ملعب ماني غارينشا).",
    },
    {
      q: "هل يمكن وقوع منتخبين من نفس القارة في مجموعة واحدة؟",
      a: "لا، باستثناء أوروبا (UEFA) بحد أقصى منتخبين في المجموعة الواحدة كما حدث في المجموعات B وE وF وH.",
    },
    {
      q: "كيف توزعت الأوعية الأربعة ومتى تُباع تذاكر المرحلة 3؟",
      a: "وفق تصنيف الفيفا في 7 ديسمبر 2026 ضم الوعاء الأول البرازيل (A1) وإسبانيا وإنجلترا وألمانيا وأمريكا واليابان وفرنسا وكندا. وبعد بيع 1,097,053 تذكرة، فُتحت المرحلة 3 العامة (حتى 23 مارس 2027) وتذاكر مشجعي PMA (حتى 27 يناير) عبر \u2066FIFA.com/tickets\u2069 بدءاً من 30 ريالاً برازيلياً.",
    },
    {
      q: "ما هو جدول نهائيات الملحق العالمي في الرباط يوم 26 فبراير 2027؟",
      a: "أكد الفيفا إقامة النهائيات الثلاثة متتالية يوم الجمعة 26 فبراير 2027 في مركب محمد السادس لكرة القدم بالرباط، المغرب (التوقيت المحلي / UTC): \u206613:00\u2069 (الملعب 3) فنزويلا ضد جنوب أفريقيا (المجموعة D، D4)، و\u206616:30\u2069 (الملعب 2) النمسا ضد السلفادور (المجموعة A، A4)، و\u206620:00\u2069 (الملعب 3) هايتي ضد غانا (المجموعة E، E2).",
    },
  ],
  ja: [
    {
      q: "2027年女子ワールドカップの公式グループ（A〜H組）の組み合わせは？",
      a: "12月11日MAM Rio抽選結果：A組：ブラジル、ニュージーランド、北朝鮮、POパス1（オーストリア/エルサルバドル）。B組：イングランド、モロッコ、コロンビア、デンマーク。C組：スペイン、オーストラリア、マラウイ、アルゼンチン。D組：カナダ、中国、イタリア、POパス2（ベネズエラ/南アフリカ）。E組：ドイツ、POパス3（ハイチ/ガーナ）、韓国、ノルウェー。F組：フランス、アイスランド、カメルーン、ジャマイカ。G組：日本、メキシコ、オランダ、アルジェリア。H組：アメリカ、フィリピン、アイルランド、スウェーデン。",
    },
    {
      q: "開幕戦および注目カードの開催日・会場は？",
      a: "開幕戦は2027年6月24日（16:00 BRT）にリオのマラカナンで開催国ブラジル対ニュージーランドが行われ、続いてブラジルは6月29日にサンパウロで北朝鮮、7月4日にブラジリアでパス1勝者と対戦します。H組のスウェーデン対アメリカは7月8日にブラジリア（マネ・ガリンシャ）で開催されます。",
    },
    {
      q: "同じ大陸連盟の国が同じグループに入ることはありますか？",
      a: "欧州（UEFA・最大2カ国、B・E・F・H組）を除き、同じ大陸連盟の国は同じグループに入りません。",
    },
    {
      q: "公式ポット分けと第3期一般販売・PMA枠の購入方法は？",
      a: "12月7日FIFAランキングによりポット1はブラジル、スペイン、イングランド、ドイツ、アメリカ、日本、フランス、カナダ。累計1,097,053枚販売後、第3期一般販売（2027年3月23日まで）とPMAサポーターチケット（2027年1月27日まで）がFIFA.com/ticketsで販売中（30レアル〜）。",
    },
    {
      q: "2027年2月26日ラバトの大陸間プレーオフ試合日程は？",
      a: "FIFAは2027年2月26日（金）にモロッコ・ラバトのモハメド6世フットボールコンプレックスで3試合連続開催すると確定しました（現地 / UTC）：13:00（22:00 JST・ピッチ3）ベネズエラ対南アフリカ（D組D4）、16:30（翌01:30 JST・ピッチ2）オーストリア対エルサルバドル（A組A4）、20:00（翌05:00 JST・ピッチ3）ハイチ対ガーナ（E組E2）。",
    },
  ],
};
