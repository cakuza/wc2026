import type { Lang } from "@/lib/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";
import type { SimGroupLetter } from "@/lib/wwc2027/drawSimulator";

export interface GroupFixtureSpec {
  id: string;
  group: SimGroupLetter;
  matchday: 1 | 2 | 3;
  homeSlot: 0 | 1 | 2 | 3;
  awaySlot: 0 | 1 | 2 | 3;
  dateIso: string; // Primary start date YYYY-MM-DD
  dateEndIso?: string; // Optional second day when FIFA splits a group matchday across 2 consecutive days
  /** Exact stadium slug when locked to 1 stadium, or 2 candidate host city keys for that group matchday. */
  lockedVenueCity?: string;
  lockedStadium?: string;
  candidateCities?: readonly [string, string];
}

export interface KnockoutFixtureSpec {
  matchNumber: number;
  round: "r16" | "qf" | "sf" | "third" | "final";
  dateIso: string;
  homeCode: string;
  awayCode: string;
  stadium: string;
  city: string;
  stadiumSlug: string;
}

/**
 * All 48 official Group Stage matchups (6 per group × 8 groups) with exact single
 * stadium and single date assignments verified against FIFA's official December 11, 2026
 * post-draw Brazil 2027 Match Schedule (`fifa.com/en/articles/match-schedule-results-fixtures-teams-stadiums`).
 */
export const WWC2027_GROUP_FIXTURES: readonly GroupFixtureSpec[] = [
  // Group A (Brazil, New Zealand, North Korea, Play-Off Path 1)
  { id: "A-1", group: "A", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-24", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "A-2", group: "A", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-25", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "A-3", group: "A", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-06-29", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "A-4", group: "A", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-29", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "A-5", group: "A", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-04", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "A-6", group: "A", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-04", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },

  // Group B (England, Morocco, Colombia, Denmark)
  { id: "B-1", group: "B", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-25", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "B-2", group: "B", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-25", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "B-3", group: "B", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-06-30", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "B-4", group: "B", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-30", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "B-5", group: "B", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-05", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "B-6", group: "B", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-05", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },

  // Group C (Spain, Australia, Malawi, Argentina)
  { id: "C-1", group: "C", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-26", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "C-2", group: "C", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-26", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "C-4", group: "C", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-30", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "C-3", group: "C", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-01", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "C-5", group: "C", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-05", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "C-6", group: "C", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-05", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },

  // Group D (Canada, China PR, Italy, Play-Off Path 2)
  { id: "D-1", group: "D", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-26", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "D-2", group: "D", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-26", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "D-3", group: "D", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-01", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "D-4", group: "D", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-01", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "D-5", group: "D", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-06", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "D-6", group: "D", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-06", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },

  // Group E (Germany, Play-Off Path 3, South Korea, Norway)
  { id: "E-1", group: "E", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-27", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "E-2", group: "E", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-27", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "E-3", group: "E", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-02", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "E-4", group: "E", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-02", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "E-5", group: "E", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-07", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "E-6", group: "E", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-07", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },

  // Group F (France, Iceland, Cameroon, Jamaica)
  { id: "F-1", group: "F", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-27", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "F-2", group: "F", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-27", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "F-4", group: "F", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-02", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "F-3", group: "F", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-03", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "F-5", group: "F", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-07", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "F-6", group: "F", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-07", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },

  // Group G (Japan, Mexico, Netherlands, Algeria)
  { id: "G-1", group: "G", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-28", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "G-2", group: "G", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-28", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "G-3", group: "G", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-03", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "G-4", group: "G", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-03", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "G-5", group: "G", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-08", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "G-6", group: "G", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-08", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },

  // Group H (United States, Philippines, Republic of Ireland, Sweden)
  { id: "H-1", group: "H", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-28", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "H-2", group: "H", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-29", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "H-3", group: "H", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-04", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "H-4", group: "H", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-04", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "H-5", group: "H", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-08", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "H-6", group: "H", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-08", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
];

/**
 * All 16 official Knockout Stage matches (Matches 49–64, July 10–25, 2027)
 * verified directly against FIFA's official Brazil 2027 Match Schedule.
 */
export const WWC2027_KNOCKOUT_FIXTURES: readonly KnockoutFixtureSpec[] = [
  { matchNumber: 49, round: "r16", dateIso: "2027-07-10", homeCode: "1A", awayCode: "2B", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 50, round: "r16", dateIso: "2027-07-10", homeCode: "1C", awayCode: "2D", stadium: "Arena de Pernambuco", city: "Recife", stadiumSlug: "arena-de-pernambuco-recife" },
  { matchNumber: 51, round: "r16", dateIso: "2027-07-11", homeCode: "1B", awayCode: "2A", stadium: "Estádio Mineirão", city: "Belo Horizonte", stadiumSlug: "mineirao-belo-horizonte" },
  { matchNumber: 52, round: "r16", dateIso: "2027-07-11", homeCode: "1D", awayCode: "2C", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 53, round: "r16", dateIso: "2027-07-12", homeCode: "1E", awayCode: "2F", stadium: "Estádio Beira-Rio", city: "Porto Alegre", stadiumSlug: "beira-rio-porto-alegre" },
  { matchNumber: 54, round: "r16", dateIso: "2027-07-12", homeCode: "1G", awayCode: "2H", stadium: "Arena Fonte Nova", city: "Salvador", stadiumSlug: "arena-fonte-nova-salvador" },
  { matchNumber: 55, round: "r16", dateIso: "2027-07-13", homeCode: "1F", awayCode: "2E", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 56, round: "r16", dateIso: "2027-07-13", homeCode: "1H", awayCode: "2G", stadium: "Estádio Nacional Mané Garrincha", city: "Brasília", stadiumSlug: "mane-garrincha-brasilia" },

  { matchNumber: 57, round: "qf", dateIso: "2027-07-16", homeCode: "W49", awayCode: "W50", stadium: "Estádio Mineirão", city: "Belo Horizonte", stadiumSlug: "mineirao-belo-horizonte" },
  { matchNumber: 58, round: "qf", dateIso: "2027-07-16", homeCode: "W53", awayCode: "W54", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },
  { matchNumber: 59, round: "qf", dateIso: "2027-07-17", homeCode: "W51", awayCode: "W52", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 60, round: "qf", dateIso: "2027-07-17", homeCode: "W55", awayCode: "W56", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },

  { matchNumber: 61, round: "sf", dateIso: "2027-07-20", homeCode: "W57", awayCode: "W58", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 62, round: "sf", dateIso: "2027-07-21", homeCode: "W59", awayCode: "W60", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },

  { matchNumber: 63, round: "third", dateIso: "2027-07-24", homeCode: "L61", awayCode: "L62", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 64, round: "final", dateIso: "2027-07-25", homeCode: "W61", awayCode: "W62", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },
];

export interface WwcGroupsPageCopy {
  crumbGroups: string;
  eyebrow: string;
  h1: string;
  lead: string;
  stats: readonly { label: string; value: string; sub: string }[];
  filterGroupLabel: string;
  filterAllGroups: string;
  filterTeamPlaceholder: string;
  filterClear: string;
  colRankPot: string;
  colAdvOdds: string;
  fixturesHeading: string;
  matchdayLabel: (md: 1 | 2 | 3) => string;
  venueAllocationNote: string;
  koSectionHeading: string;
  koSectionLead: string;
  koTableCaption: string;
  koColMatch: string;
  koColRound: string;
  koColDate: string;
  koColPairing: string;
  koColVenue: string;
  roundLabels: Record<KnockoutFixtureSpec["round"], string>;
  ctaSimulator: string;
  ctaTickets: string;
  ctaTeams: string;
  ctaStadiums: string;
  faqHeading: string;
  faqs: readonly WwcFaqItem[];
}

const CITY_AR: Record<string, string> = {
  "Rio de Janeiro": "ريو دي جانيرو",
  "São Paulo": "ساو باولو",
  Brasília: "برازيليا",
  "Belo Horizonte": "بيلو هوريزونتي",
  Fortaleza: "فورتاليزا",
  "Porto Alegre": "بورتو أليغري",
  Recife: "ريسيفي",
  Salvador: "سلفادور",
};

const CITY_JA: Record<string, string> = {
  "Rio de Janeiro": "リオデジャネイロ",
  "São Paulo": "サンパウロ",
  Brasília: "ブラジリア",
  "Belo Horizonte": "ベロオリゾンテ",
  Fortaleza: "フォルタレザ",
  "Porto Alegre": "ポルト・アレグレ",
  Recife: "レシフェ",
  Salvador: "サルヴァドール",
};

export function localizeBrazilCity(city: string, lang: Lang): string {
  if (lang === "ar") return CITY_AR[city] ?? city;
  if (lang === "ja") return CITY_JA[city] ?? city;
  if (lang === "es" && city === "Rio de Janeiro") return "Río de Janeiro";
  if (lang === "es" && city === "Brasília") return "Brasilia";
  return city;
}

const MONTH_SHORT: Record<Lang, { jun: string; jul: string }> = {
  en: { jun: "Jun", jul: "Jul" },
  tr: { jun: "Haz", jul: "Tem" },
  pt: { jun: "jun", jul: "jul" },
  es: { jun: "jun", jul: "jul" },
  fr: { jun: "juin", jul: "juil." },
  de: { jun: "Juni", jul: "Juli" },
  ar: { jun: "يونيو", jul: "يوليو" },
  ja: { jun: "6月", jul: "7月" },
};

export function formatScheduleDate(dateIso: string, dateEndIso: string | undefined, lang: Lang): string {
  const [, m1, d1Raw] = dateIso.split("-");
  const d1 = Number(d1Raw);
  const mName1 = m1 === "06" ? MONTH_SHORT[lang].jun : MONTH_SHORT[lang].jul;

  const fmtSingle = (day: number, mName: string, monthNum: string) => {
    if (lang === "en") return `${mName} ${day}`;
    if (lang === "ja") return `${Number(monthNum)}/${day}`;
    if (lang === "de") return `${day}. ${mName}`;
    return `${day} ${mName}`;
  };

  if (!dateEndIso) return fmtSingle(d1, mName1, m1);

  const [, m2, d2Raw] = dateEndIso.split("-");
  const d2 = Number(d2Raw);
  const mName2 = m2 === "06" ? MONTH_SHORT[lang].jun : MONTH_SHORT[lang].jul;
  if (m1 === m2) {
    if (lang === "en") return `${mName1} ${d1}–${d2}`;
    if (lang === "ja") return `${Number(m1)}/${d1}–${d2}`;
    if (lang === "de") return `${d1}.–${d2}. ${mName1}`;
    return `${d1}–${d2} ${mName1}`;
  }
  return `${fmtSingle(d1, mName1, m1)} – ${fmtSingle(d2, mName2, m2)}`;
}

const GROUPS_PAGE_COPY: Record<Lang, WwcGroupsPageCopy> = {
  en: {
    crumbGroups: "Groups & Schedule",
    eyebrow: "2027 FIFA Women's World Cup Brazil · Official Groups & 64-Match Calendar",
    h1: "Official Groups A–H & 64-Match Schedule",
    lead:
      "Complete Group A–H standings order from the December 11, 2026 MAM Rio Final Draw, all 48 group-stage matchups (June 24 – July 8, 2027), and the full 16-match knockout bracket schedule (July 10 – July 25) across Brazil's 8 host stadiums.",
    stats: [
      { label: "Official Groups", value: "A – H", sub: "8 groups × 4 teams (top 2 advance)" },
      { label: "Group Stage", value: "48", sub: "Matches · Jun 24 – Jul 8, 2027" },
      { label: "Knockout Stage", value: "16", sub: "Matches · Jul 10 – Jul 25 Final" },
      { label: "Opening Match", value: "Jun 24", sub: "Brazil vs New Zealand · Maracanã" },
    ],
    filterGroupLabel: "Jump / Filter Group:",
    filterAllGroups: "All 8 Groups",
    filterTeamPlaceholder: "Filter by country (e.g. USA, Brazil, Mexico, Spain)...",
    filterClear: "Reset",
    colRankPot: "FIFA Rank · Pot",
    colAdvOdds: "Top-2 Prob.",
    fixturesHeading: "Group Stage Matchups & Official Dates",
    matchdayLabel: (md) => `Matchday ${md}`,
    venueAllocationNote:
      "All 48 Group Stage fixtures (June 24 – July 8, 2027) and all 16 Knockout ties (July 10 – July 25) have single official dates and stadiums confirmed on FIFA's December 11, 2026 post-draw match schedule (FIFA.com). Host Brazil kick off against New Zealand at 16:00 BRT on June 24 at Estádio do Maracanã; exact kickoff hours for Matches 2–64 are TBC by FIFA for global broadcast windows (all 8 host cities share BRT, UTC-3).",
    koSectionHeading: "Knockout Stage Schedule (Matches 49–64 · July 10–25, 2027)",
    koSectionLead:
      "Matching the 32-team 2023 Women's World Cup format (and unlike the expanded 48-team 2026 Men's World Cup), Brazil 2027 sends only the top two teams from each group directly into the Round of 16 — zero third-place cutoff math.",
    koTableCaption: "Official FIFA Brazil 2027 Knockout Stage Calendar (16 Matches)",
    koColMatch: "Match",
    koColRound: "Round",
    koColDate: "Date (2027)",
    koColPairing: "Bracket Pairing",
    koColVenue: "Stadium & Host City",
    roundLabels: {
      r16: "Round of 16",
      qf: "Quarter-Final",
      sf: "Semi-Final",
      third: "Third-Place Match",
      final: "World Cup Final",
    },
    ctaSimulator: "Run Knockout Bracket Simulator →",
    ctaTickets: "Dec 14–21 Visa Presale & Travel →",
    ctaTeams: "All 29/32 Qualified Teams",
    ctaStadiums: "8 Brazil Host Stadiums",
    faqHeading: "2027 Women's World Cup Groups & Schedule FAQ",
    faqs: [
      {
        q: "What are the 8 official groups for the 2027 FIFA Women's World Cup?",
        a: "Group A: Brazil, New Zealand, North Korea, Play-Off Path 1 (Austria/El Salvador). Group B: England, Morocco, Colombia, Denmark. Group C: Spain, Australia, Malawi, Argentina. Group D: Canada, China PR, Italy, Play-Off Path 2 (Venezuela/South Africa). Group E: Germany, Play-Off Path 3 (Haiti/Ghana), South Korea, Norway. Group F: France, Iceland, Cameroon, Jamaica. Group G: Japan, Mexico, Netherlands, Algeria. Group H: United States, Philippines, Republic of Ireland, Sweden.",
      },
      {
        q: "When and where do hosts Brazil play in Group A?",
        a: "Brazil (A1) play all three Group A matches in different host cities: Thursday, June 24 against New Zealand at Estádio do Maracanã in Rio de Janeiro (Opening Match); Tuesday, June 29 against North Korea at Arena Itaquera in São Paulo; and Sunday, July 4 against Play-Off Path 1 winner (Austria or El Salvador) at Estádio Nacional Mané Garrincha in Brasília.",
      },
      {
        q: "What is the USWNT Group H match schedule in Brazil 2027?",
        a: "Drawn at H1, the United States open Matchday 1 against the Philippines on Monday, June 28, 2027 at Estádio Beira-Rio in Porto Alegre, face Republic of Ireland on Matchday 2 on Sunday, July 4 at Arena Itaquera in São Paulo, and close Group H against Sweden on Thursday, July 8, 2027 at Estádio Nacional Mané Garrincha in Brasília.",
      },
      {
        q: "How many teams advance from each group in the 2027 Women's World Cup?",
        a: "Exactly two teams advance from each of the eight groups (16 teams total) straight to the Round of 16 (July 10–13, 2027). Group winners face runners-up from paired groups (1A vs 2B, 1C vs 2D, 1B vs 2A, 1D vs 2C, 1E vs 2F, 1G vs 2H, 1F vs 2E, and 1H vs 2G).",
      },
      {
        q: "When and where are the 2027 Women's World Cup Semi-Finals and Final?",
        a: "Semi-Final 1 (Match 61) takes place on Tuesday, July 20 at Arena Itaquera in São Paulo, and Semi-Final 2 (Match 62) is on Wednesday, July 21 at Estádio do Maracanã in Rio de Janeiro. São Paulo hosts the Third-Place Match on Saturday, July 24, and Rio's Maracanã stages the Final (Match 64) on Sunday, July 25, 2027.",
      },
      {
        q: "How can fans buy tickets for specific group or knockout matches?",
        a: "FIFA's Exclusive Visa Presale covers all 64 matches from December 14 (10:00 BRT) to December 21 (06:00 BRT), 2026 at FIFA.com/tickets, with category prices starting from BRL 30 (~$5 USD; BRL 15 Brazilian meia-entrada).",
      },
    ],
  },
  tr: {
    crumbGroups: "Gruplar ve Fikstür",
    eyebrow: "2027 FIFA Kadınlar Dünya Kupası Brezilya · Resmi Gruplar ve 64 Maç Takvimi",
    h1: "Resmi A–H Grupları ve 64 Maçlık Turnuva Fikstürü",
    lead:
      "11 Aralık 2026 Rio Modern Sanat Müzesi (MAM Rio) Kurası ile kesinleşen A–H grupları tam sıralaması, 48 grup aşaması eşleşmesi (24 Haziran – 8 Temmuz 2027) ve Brezilya'daki 8 stadyumda oynanacak 16 maçlık eleme turu takvimi (10 – 25 Temmuz 2027).",
    stats: [
      { label: "Resmi Gruplar", value: "A – H", sub: "8 grup × 4 takım (ilk 2 tur atlar)" },
      { label: "Grup Aşaması", value: "48", sub: "Maç · 24 Haz – 8 Tem 2027" },
      { label: "Eleme Turları", value: "16", sub: "Maç · 10 Tem – 25 Tem Final" },
      { label: "Açılış Maçı", value: "24 Haz", sub: "Brezilya – Yeni Zelanda · Maracanã" },
    ],
    filterGroupLabel: "Grup Seç / Filtrele:",
    filterAllGroups: "Tüm 8 Grup",
    filterTeamPlaceholder: "Ülke ara (örn. Brezilya, ABD, İspanya, İngiltere)...",
    filterClear: "Sıfırla",
    colRankPot: "FIFA Sırası · Torba",
    colAdvOdds: "İlk 2 Şansı",
    fixturesHeading: "Grup Maç Eşleşmeleri ve Resmi Tarihler",
    matchdayLabel: (md) => `${md}. Maç Günü`,
    venueAllocationNote:
      "48 grup maçının tamamı (24 Haziran – 8 Temmuz 2027) ve 16 eleme turu eşleşmesi (10 – 25 Temmuz), FIFA'nın 11 Aralık 2026'da yayımladığı resmi maç takviminde (FIFA.com) tekil stadyum ve kesin tarih bazında sabittir. Açılış maçı (Brezilya – Yeni Zelanda) 24 Haziran saat 16:00 BRT'de (22:00 TSİ) Maracanã'da başlar; 2–64. maçların kesin başlama saatleri FIFA yayın onayıyla eklenecektir (8 şehrin tamamı BRT / UTC-3 kullanır).",
    koSectionHeading: "Eleme Aşaması Fikstürü (49–64. Maçlar · 10–25 Temmuz 2027)",
    koSectionLead:
      "32 takımlı 2023 Kadınlar Dünya Kupası formatıyla birebir aynı şekilde (ve 48 takımlı 2026 Erkekler Dünya Kupası'ndan farklı olarak) Brezilya 2027'de her gruptan yalnızca ilk iki takım doğrudan Son 16 Turu'na yükselir; en iyi üçüncüler tablosu yoktur.",
    koTableCaption: "Resmi FIFA Brezilya 2027 Eleme Turları Takvimi (16 Maç)",
    koColMatch: "Maç",
    koColRound: "Tur",
    koColDate: "Tarih (2027)",
    koColPairing: "Eşleşme Kodu",
    koColVenue: "Stadyum ve Şehir",
    roundLabels: {
      r16: "Son 16 Turu",
      qf: "Çeyrek Final",
      sf: "Yarı Final",
      third: "Üçüncülük Maçı",
      final: "Dünya Kupası Finali",
    },
    ctaSimulator: "Eleme Ağacını Simüle Et →",
    ctaTickets: "14–21 Ara Visa Ön Satışı ve Seyahat →",
    ctaTeams: "Kesinleşen 29/32 Takım",
    ctaStadiums: "8 Brezilya Stadyumu",
    faqHeading: "2027 Kadınlar Dünya Kupası Gruplar ve Fikstür SSS",
    faqs: [
      {
        q: "2027 FIFA Kadınlar Dünya Kupası resmi A–H grupları nelerdir?",
        a: "A Grubu: Brezilya, Yeni Zelanda, Kuzey Kore, Yol 1 (Avusturya/El Salvador). B Grubu: İngiltere, Fas, Kolombiya, Danimarka. C Grubu: İspanya, Avustralya, Malavi, Arjantin. D Grubu: Kanada, Çin, İtalya, Yol 2 (Venezuela/Güney Afrika). E Grubu: Almanya, Yol 3 (Haiti/Gana), Güney Kore, Norveç. F Grubu: Fransa, İzlanda, Kamerun, Jamaika. G Grubu: Japonya, Meksika, Hollanda, Cezayir. H Grubu: ABD, Filipinler, İrlanda, İsveç.",
      },
      {
        q: "Ev sahibi Brezilya'nın A Grubu maçları hangi tarihlerde ve hangi şehirlerde?",
        a: "Brezilya (A1) ilk maçını 24 Haziran 2027'de Rio Maracanã'da Yeni Zelanda'ya karşı, ikinci maçını 29 Haziran'da São Paulo Arena Itaquera'da Kuzey Kore'ye karşı, üçüncü maçını ise 4 Temmuz'da Brasília Mané Garrincha'da Yol 1 galibine (Avusturya/El Salvador) karşı oynayacak.",
      },
      {
        q: "Grup maçları ne zaman bitiyor ve Son 16 Turu nasıl eşleşiyor?",
        a: "48 maçlık grup aşaması 24 Haziran – 8 Temmuz 2027 arasında tamamlanır. Her gruptan ilk 2 takım (toplam 16 ülke) 10–13 Temmuz'daki Son 16 Turu'na çıkar (1A–2B, 1C–2D, 1B–2A, 1D–2C, 1E–2F, 1G–2H, 1F–2E, 1H–2G).",
      },
      {
        q: "Yarı finaller ve Final hangi stadyumlarda oynanacak?",
        a: "İlk yarı final 20 Temmuz'da São Paulo Arena Itaquera'da, ikinci yarı final 21 Temmuz'da Rio Maracanã'da oynanır. Üçüncülük maçı 24 Temmuz'da São Paulo'da, Dünya Kupası Finali (64. Maç) ise 25 Temmuz 2027 Pazar günü Rio Maracanã'dadır.",
      },
      {
        q: "İsveç – ABD grup maçı ne zaman ve nerede?",
        a: "Kadınlar Dünya Kupası tarihinin en çok oynanan eşleşmesi olan İsveç – ABD karşılaşması, H Grubu'nun 3. maç gününde 8 Temmuz 2027 Perşembe günü Brasília'daki Estádio Nacional Mané Garrincha'da oynanacak.",
      },
      {
        q: "Grup ve eleme maçları için biletler nereden alınır?",
        a: "64 maçın tamamını kapsayan Özel Visa Ön Satışı 14 Aralık (10:00 BRT) – 21 Aralık (06:00 BRT) 2026 tarihlerinde FIFA.com/tickets üzerinde 30 BRL (~5 $) başlangıç fiyatıyla açıktır.",
      },
    ],
  },
  pt: {
    crumbGroups: "Grupos e Tabela",
    eyebrow: "Copa do Mundo Feminina da FIFA 2027 Brasil · Grupos Oficiais e 64 Jogos",
    h1: "Grupos Oficiais A–H e Tabela Completa de Jogos",
    lead:
      "Confira todos os Grupos A–H definidos no Sorteio Oficial de 11 de dezembro no MAM Rio, os 48 confrontos da fase de grupos (24 de junho a 8 de julho de 2027) e o chaveamento completo do mata-mata (10 a 25 de julho) nos 8 estádios brasileiros.",
    stats: [
      { label: "Grupos Oficiais", value: "A – H", sub: "8 grupos × 4 seleções (top 2 avançam)" },
      { label: "Fase de Grupos", value: "48", sub: "Jogos · 24 jun – 8 jul 2027" },
      { label: "Mata-Mata", value: "16", sub: "Jogos · 10 jul – 25 jul Final" },
      { label: "Jogo de Abertura", value: "24 jun", sub: "Brasil x Nova Zelândia · Maracanã" },
    ],
    filterGroupLabel: "Filtrar Grupo:",
    filterAllGroups: "Todos os 8 Grupos",
    filterTeamPlaceholder: "Filtrar por seleção (ex.: Brasil, Espanha, EUA, Japão)...",
    filterClear: "Limpar",
    colRankPot: "Ranking · Pote",
    colAdvOdds: "Chance Top 2",
    fixturesHeading: "Confrontos da Fase de Grupos e Datas",
    matchdayLabel: (md) => `${md}ª Rodada`,
    venueAllocationNote:
      "Todos os 48 jogos da fase de grupos (24 de junho a 8 de julho de 2027) e os 16 confrontos do mata-mata (10 a 25 de julho) têm data única e estádio oficial confirmados na tabela pós-sorteio da FIFA (FIFA.com, 11 dez 2026). A abertura Brasil x Nova Zelândia começa às 16h00 BRT em 24 de junho no Maracanã; os horários exatos dos demais jogos serão confirmados pela FIFA.",
    koSectionHeading: "Tabela do Mata-Mata (Jogos 49 a 64 · 10 a 25 de Julho de 2027)",
    koSectionLead:
      "As duas melhores seleções de cada grupo avançam diretamente às oitavas de final — sem fase de 32 avos nem classificação de terceiros colocados.",
    koTableCaption: "Calendário Oficial do Mata-Mata da Copa Feminina 2027 (16 Jogos)",
    koColMatch: "Jogo",
    koColRound: "Fase",
    koColDate: "Data (2027)",
    koColPairing: "Confronto",
    koColVenue: "Estádio e Cidade-Sede",
    roundLabels: {
      r16: "Oitavas de Final",
      qf: "Quartas de Final",
      sf: "Semifinal",
      third: "Disputa de 3º Lugar",
      final: "Final da Copa",
    },
    ctaSimulator: "Simular Chaveamento do Mata-Mata →",
    ctaTickets: "Pré-venda Visa (14–21 Dez) e Ingressos →",
    ctaTeams: "As 29/32 Seleções Classificadas",
    ctaStadiums: "Os 8 Estádios no Brasil",
    faqHeading: "Perguntas Frequentes: Grupos e Tabela da Copa 2027",
    faqs: [
      {
        q: "Quais são os 8 grupos da Copa do Mundo Feminina 2027 no Brasil?",
        a: "Grupo A: Brasil, Nova Zelândia, Coreia do Norte e Chave 1 (Áustria/El Salvador). Grupo B: Inglaterra, Marrocos, Colômbia e Dinamarca. Grupo C: Espanha, Austrália, Malawi e Argentina. Grupo D: Canadá, China, Itália e Chave 2 (Venezuela/África do Sul). Grupo E: Alemanha, Chave 3 (Haiti/Gana), Coreia do Sul e Noruega. Grupo F: França, Islândia, Camarões e Jamaica. Grupo G: Japão, México, Países Baixos e Argélia. Grupo H: Estados Unidos, Filipinas, Irlanda e Suécia.",
      },
      {
        q: "Quais são as datas e cidades dos jogos do Brasil na fase de grupos?",
        a: "O Brasil (A1) estreia em 24 de junho contra a Nova Zelândia no Maracanã (Rio de Janeiro), joga a 2ª rodada em 29 de junho contra a Coreia do Norte na Arena Itaquera (São Paulo) e encerra o Grupo A em 4 de julho contra a vencedora de Áustria x El Salvador no Mané Garrincha (Brasília).",
      },
      {
        q: "Onde o Brasil joga nas oitavas de final se passar em 1º ou 2º do Grupo A?",
        a: "Se vencer o Grupo A (1A), o Brasil disputa o Jogo 49 em 10 de julho na Arena Castelão, em Fortaleza, contra o 2º do Grupo B. Se avançar em 2º lugar (2A), joga o Jogo 51 em 11 de julho no Mineirão, em Belo Horizonte, contra o 1º do Grupo B.",
      },
      {
        q: "Quantas seleções passam de fase em cada grupo?",
        a: "Apenas as 2 primeiras colocadas de cada um dos 8 grupos (16 seleções no total) avançam diretamente às oitavas de final (10 a 13 de julho de 2027).",
      },
      {
        q: "Quando e onde serão as Semifinais e a Final da Copa Feminina 2027?",
        a: "As semifinais acontecem em 20 de julho na Arena Itaquera (São Paulo) e 21 de julho no Maracanã (Rio). A disputa de 3º lugar é em 24 de julho em São Paulo e a grande Final (Jogo 64) será em 25 de julho de 2027 no Maracanã.",
      },
      {
        q: "Como comprar ingressos para os jogos da tabela?",
        a: "A Pré-venda Exclusiva Visa para todos os 64 jogos vai de 14 de dezembro (10h BRT) a 21 de dezembro (06h BRT) de 2026 em FIFA.com/tickets, com entradas a partir de R$ 30 (R$ 15 meia-entrada).",
      },
    ],
  },
  es: {
    crumbGroups: "Grupos y Calendario",
    eyebrow: "Mundial Femenino / Mundial Femenil FIFA 2027 Brasil · Grupos y 64 Partidos",
    h1: "Grupos Oficiales A–H y Calendario de 64 Partidos",
    lead:
      "Tabla completa de los Grupos A–H del Mundial Femenino 2027 (Mundial Femenil Brasil 2027) tras el sorteo del 11 de diciembre en el MAM Río, los 48 cruces de fase de grupos (24 jun – 8 jul) — incluidos México en el Grupo G, España y Argentina en el C y Colombia en el B — y las 16 llaves eliminatorias (10 – 25 jul).",
    stats: [
      { label: "Grupos Oficiales", value: "A – H", sub: "8 grupos × 4 equipos (top 2 avanzan)" },
      { label: "Fase de Grupos", value: "48", sub: "Partidos · 24 jun – 8 jul 2027" },
      { label: "Fase Eliminatoria", value: "16", sub: "Partidos · 10 jul – 25 jul Final" },
      { label: "Partido Inaugural", value: "24 jun", sub: "Brasil vs Nueva Zelanda · Maracaná" },
    ],
    filterGroupLabel: "Filtrar Grupo:",
    filterAllGroups: "Los 8 Grupos",
    filterTeamPlaceholder: "Filtrar por selección (ej. México, España, Colombia, Argentina)...",
    filterClear: "Limpiar",
    colRankPot: "Ranking · Bombo",
    colAdvOdds: "Prob. Top 2",
    fixturesHeading: "Partidos de Fase de Grupos y Fechas Oficiales",
    matchdayLabel: (md) => `Jornada ${md}`,
    venueAllocationNote:
      "Los 48 partidos de la fase de grupos (24 de junio – 8 de julio de 2027) y las 16 llaves eliminatorias (10 – 25 de julio) cuentan con fecha única y estadio oficial confirmados en el calendario de la FIFA (FIFA.com, 11 dic 2026). Brasil vs. Nueva Zelanda inaugura el torneo el 24 de junio a las 16:00 BRT en el Maracaná; los demás horarios exactos serán confirmados por la FIFA.",
    koSectionHeading: "Calendario Fase Eliminatoria (Partidos 49–64 · 10 al 25 de Julio de 2027)",
    koSectionLead:
      "En el Mundial Femenil Brasil 2027 avanzan directamente a octavos de final las dos mejores selecciones de cada grupo, sin ronda de dieciseisavos ni tabla de mejores terceros.",
    koTableCaption: "Calendario Oficial de Eliminatorias Brasil 2027 (16 Partidos)",
    koColMatch: "Partido",
    koColRound: "Ronda",
    koColDate: "Fecha (2027)",
    koColPairing: "Cruce",
    koColVenue: "Estadio y Sede",
    roundLabels: {
      r16: "Octavos de Final",
      qf: "Cuartos de Final",
      sf: "Semifinal",
      third: "Tercer Puesto",
      final: "Final del Mundial",
    },
    ctaSimulator: "Simular Cuadro Eliminatorio →",
    ctaTickets: "Preventa Visa (14–21 Dic) y Viaje →",
    ctaTeams: "Las 29/32 Clasificadas",
    ctaStadiums: "8 Estadios en Brasil",
    faqHeading: "Preguntas Frecuentes: Grupos y Calendario Mundial Femenino / Femenil 2027",
    faqs: [
      {
        q: "¿Cómo quedaron los Grupos A–H del Mundial Femenino (Mundial Femenil) 2027?",
        a: "Grupo A: Brasil, Nueva Zelanda, Corea del Norte, Ruta 1 (Austria/El Salvador). Grupo B: Inglaterra, Marruecos, Colombia, Dinamarca. Grupo C: España, Australia, Malaui, Argentina. Grupo D: Canadá, China, Italia, Ruta 2 (Venezuela/Sudáfrica). Grupo E: Alemania, Ruta 3 (Haití/Ghana), Corea del Sur, Noruega. Grupo F: Francia, Islandia, Camerún, Jamaica. Grupo G: Japón, México, Países Bajos, Argelia. Grupo H: Estados Unidos, Filipinas, Irlanda, Suecia.",
      },
      {
        q: "¿Contra quién y cuándo juega México en el Mundial Femenil 2027?",
        a: "La Selección Mexicana Femenil quedó ubicada en el Grupo G (posición G2): debuta en la Jornada 1 el 28 de junio de 2027 ante Japón en el Mineirão (Belo Horizonte), juega la Jornada 2 el 3 de julio frente a Argelia en la Arena de Pernambuco (Recife) y cierra la Jornada 3 el 8 de julio contra Países Bajos en la Arena Castelão (Fortaleza).",
      },
      {
        q: "¿Cuándo juegan España, Argentina y Colombia en la fase de grupos?",
        a: "En el Grupo C, España debuta ante Australia el 26 de junio en Belo Horizonte, se mide a Malaui el 1 de julio en Brasilia y cierra el duelo directo Argentina vs. España el 5 de julio en Belo Horizonte (Argentina juega el 26 jun en Porto Alegre y el 30 jun en el Maracaná). En el Grupo B, Colombia juega el 25 de junio en Brasilia (ante Dinamarca), el 30 de junio en Belo Horizonte (ante Inglaterra) y el 5 de julio en Recife (ante Marruecos).",
      },
      {
        q: "¿Cuándo es el partido inaugural y el duelo Estados Unidos vs. Suecia?",
        a: "Brasil inaugura el torneo contra Nueva Zelanda el jueves 24 de junio de 2027 (16:00 BRT) en el Estadio Maracaná de Río de Janeiro. En el Grupo H, Suecia y Estados Unidos se enfrentan el jueves 8 de julio de 2027 en el Estadio Nacional Mané Garrincha de Brasilia.",
      },
      {
        q: "¿Cuándo se juegan los Octavos, Semifinales y la Final en Brasil 2027?",
        a: "Octavos de final del 10 al 13 de julio; Cuartos de final el 16 y 17 de julio; Semifinales el 20 de julio (São Paulo) y 21 de julio (Maracaná, Río); Tercer puesto el 24 de julio (São Paulo) y la Final el domingo 25 de julio de 2027 en el Maracaná.",
      },
      {
        q: "¿Cuándo abre la venta de entradas para los 64 partidos?",
        a: "La Preventa Exclusiva Visa para los 64 partidos está abierta del 14 de diciembre (10:00 BRT) al 21 de diciembre (06:00 BRT) de 2026 en FIFA.com/tickets desde R$ 30 (~US$ 5).",
      },
    ],
  },
  fr: {
    crumbGroups: "Groupes & Calendrier",
    eyebrow: "Coupe du Monde Féminine FIFA 2027 Brésil · Groupes Officiels & 64 Matchs",
    h1: "Groupes Officiels A–H et Calendrier des 64 Matchs",
    lead:
      "Composition complète des Groupes A–H de la Coupe du Monde Féminine 2027 après le tirage du 11 décembre au MAM Rio, les 48 affiches de poules (24 juin – 8 juillet, dont la France dans le Groupe F) et le calendrier intégral de la phase finale (10 – 25 juillet).",
    stats: [
      { label: "Groupes Officiels", value: "A – H", sub: "8 groupes × 4 nations (top 2 en 8es)" },
      { label: "Phase de Groupes", value: "48", sub: "Matchs · 24 juin – 8 juil. 2027" },
      { label: "Phase Finale", value: "16", sub: "Matchs · 10 juil. – 25 juil. Finale" },
      { label: "Match d'Ouverture", value: "24 juin", sub: "Brésil – Nouvelle-Zélande · Maracanã" },
    ],
    filterGroupLabel: "Filtrer Groupe :",
    filterAllGroups: "Les 8 Groupes",
    filterTeamPlaceholder: "Filtrer par équipe (ex. France, Brésil, Maroc, Canada)...",
    filterClear: "Effacer",
    colRankPot: "Rang FIFA · Chapeau",
    colAdvOdds: "Chance Top 2",
    fixturesHeading: "Affiches de Poules et Dates Officielles",
    matchdayLabel: (md) => `Journée ${md}`,
    venueAllocationNote:
      "Les 48 matchs de poules (24 juin – 8 juillet 2027) et les 16 rencontres à élimination directe (10 – 25 juillet) disposent tous d'une date unique et d'un stade officiel confirmés par la FIFA (FIFA.com, 11 déc. 2026). Le match d'ouverture Brésil – Nouvelle-Zélande débutera à 16h00 BRT le 24 juin au Maracanã ; les autres horaires de coup d'envoi seront précisés par la FIFA.",
    koSectionHeading: "Calendrier de la Phase Finale (Matchs 49–64 · 10 au 25 Juillet 2027)",
    koSectionLead:
      "Les deux premières équipes de chaque groupe se qualifient directement pour les huitièmes de finale, sans repêchage des meilleurs troisièmes.",
    koTableCaption: "Calendrier Officiel Phase Finale Coupe du Monde Féminine 2027 (16 Matchs)",
    koColMatch: "Match",
    koColRound: "Tour",
    koColDate: "Date (2027)",
    koColPairing: "Affiche",
    koColVenue: "Stade et Ville Hôte",
    roundLabels: {
      r16: "Huitième de finale",
      qf: "Quart de finale",
      sf: "Demi-finale",
      third: "Match 3e place",
      final: "Finale",
    },
    ctaSimulator: "Simuler le Tableau de la Phase Finale →",
    ctaTickets: "Prévente Visa (14–21 Déc.) & Voyage →",
    ctaTeams: "Les 29/32 Équipes Qualifiées",
    ctaStadiums: "Les 8 Stades au Brésil",
    faqHeading: "Questions Fréquentes : Groupes & Calendrier Coupe du Monde Féminine 2027",
    faqs: [
      {
        q: "Quels sont les 8 groupes officiels de la Coupe du Monde Féminine 2027 ?",
        a: "Groupe A : Brésil, Nouvelle-Zélande, Corée du Nord, Voie 1 (Autriche/Salvador). Groupe B : Angleterre, Maroc, Colombie, Danemark. Groupe C : Espagne, Australie, Malawi, Argentine. Groupe D : Canada, Chine, Italie, Voie 2 (Venezuela/Afrique du Sud). Groupe E : Allemagne, Voie 3 (Haïti/Ghana), Corée du Sud, Norvège. Groupe F : France, Islande, Cameroun, Jamaïque. Groupe G : Japon, Mexique, Pays-Bas, Algérie. Groupe H : États-Unis, Philippines, Irlande, Suède.",
      },
      {
        q: "Quel est le calendrier de l'équipe de France dans le Groupe F ?",
        a: "Tête de série F1, la France débute contre l'Islande le 27 juin 2027 à Salvador (Arena Fonte Nova), affronte le Cameroun lors de la 2e journée le 3 juillet à Porto Alegre (Estádio Beira-Rio), puis conclut face à la Jamaïque le 7 juillet à Rio de Janeiro (Maracanã).",
      },
      {
        q: "Quels sont les matchs du Maroc, de l'Algérie et du Cameroun ?",
        a: "Le Maroc (Groupe B) affronte l'Angleterre (25 juin), le Danemark (30 juin) et la Colombie (5 juillet). L'Algérie (Groupe G) joue contre les Pays-Bas (28 juin), le Mexique (3 juillet) et le Japon (8 juillet). Le Cameroun (Groupe F) défie la Jamaïque (27 juin), la France (2–3 juillet) et l'Islande (7 juillet).",
      },
      {
        q: "Quand ont lieu les huitièmes, les demi-finales et la finale ?",
        a: "Huitièmes de finale du 10 au 13 juillet, quarts les 16 et 17 juillet, demi-finales les 20 juillet (São Paulo) et 21 juillet (Maracanã, Rio), petite finale le 24 juillet à São Paulo et Finale le dimanche 25 juillet 2027 au Maracanã.",
      },
      {
        q: "Quelle est l'affiche du match d'ouverture le 24 juin 2027 ?",
        a: "Le pays hôte, le Brésil, ouvre la Coupe du Monde Féminine 2027 contre la Nouvelle-Zélande le jeudi 24 juin 2027 au stade Maracanã de Rio de Janeiro.",
      },
      {
        q: "Quand ouvre la billetterie pour les 64 matchs du calendrier ?",
        a: "La prévente exclusive Visa pour l'ensemble des 64 matchs se déroule du 14 décembre (10h00 BRT) au 21 décembre (06h00 BRT) 2026 sur FIFA.com/tickets à partir de 30 BRL (~5 $).",
      },
    ],
  },
  de: {
    crumbGroups: "Gruppen & Spielplan",
    eyebrow: "FIFA Frauen-WM 2027 Brasilien · Offizielle Gruppen A–H & 64-Spiele-Plan",
    h1: "Offizielle Gruppen A–H & Kompletter WM-Spielplan",
    lead:
      "Alle 8 offiziellen Gruppen A–H nach der Auslosung vom 11. Dezember im MAM Rio, sämtliche 48 Gruppenspiele (24. Juni – 8. Juli 2027, darunter Deutschland in Gruppe E) sowie alle 16 K.-o.-Spiele vom Achtelfinale bis zum Finale (10. – 25. Juli).",
    stats: [
      { label: "Offizielle Gruppen", value: "A – H", sub: "8 Gruppen × 4 Teams (Top 2 weiter)" },
      { label: "Gruppenphase", value: "48", sub: "Spiele · 24. Juni – 8. Juli 2027" },
      { label: "K.-o.-Runde", value: "16", sub: "Spiele · 10. Juli – 25. Juli Finale" },
      { label: "Eröffnungsspiel", value: "24. Juni", sub: "Brasilien – Neuseeland · Maracanã" },
    ],
    filterGroupLabel: "Gruppe filtern:",
    filterAllGroups: "Alle 8 Gruppen",
    filterTeamPlaceholder: "Team suchen (z. B. Deutschland, Österreich, Brasilien, USA)...",
    filterClear: "Zurücksetzen",
    colRankPot: "FIFA-Rang · Topf",
    colAdvOdds: "Top-2-Chance",
    fixturesHeading: "Gruppenspiele & Offizielle Spieltage",
    matchdayLabel: (md) => `${md}. Spieltag`,
    venueAllocationNote:
      "Alle 48 Gruppenspiele (24. Juni – 8. Juli 2027) sowie alle 16 K.-o.-Spiele (10. – 25. Juli) sind im offiziellen FIFA-Spielplan (FIFA.com, 11. Dez. 2026) festen Einzelstadien und Einzeldaten zugewiesen. Das Eröffnungsspiel Brasilien – Neuseeland startet am 24. Juni um 16:00 Uhr BRT im Maracanã; die weiteren Anstoßzeiten folgen durch die FIFA.",
    koSectionHeading: "K.-o.-Runden-Spielplan (Spiele 49–64 · 10. bis 25. Juli 2027)",
    koSectionLead:
      "Die jeweils zwei besten Teams jeder Vierergruppe ziehen direkt ins Achtelfinale ein — ohne Sechzehntelfinale und ohne Gruppendritten-Wertung.",
    koTableCaption: "Offizieller FIFA K.-o.-Spielplan Brasilien 2027 (16 Spiele)",
    koColMatch: "Spiel",
    koColRound: "Runde",
    koColDate: "Datum (2027)",
    koColPairing: "Paarung",
    koColVenue: "Stadion & Spielort",
    roundLabels: {
      r16: "Achtelfinale",
      qf: "Viertelfinale",
      sf: "Halbfinale",
      third: "Spiel um Platz 3",
      final: "WM-Finale",
    },
    ctaSimulator: "K.-o.-Turnierbaum simulieren →",
    ctaTickets: "Visa-Vorverkauf (14.–21. Dez.) & Reise →",
    ctaTeams: "Alle 29/32 Qualifizierten Teams",
    ctaStadiums: "Alle 8 Stadien in Brasilien",
    faqHeading: "Häufige Fragen: Frauen-WM 2027 Gruppen & Spielplan",
    faqs: [
      {
        q: "Wie sehen alle Gruppen A–H der Frauen-WM 2027 aus?",
        a: "Gruppe A: Brasilien, Neuseeland, Nordkorea, Pfad 1 (Österreich/El Salvador). Gruppe B: England, Marokko, Kolumbien, Dänemark. Gruppe C: Spanien, Australien, Malawi, Argentinien. Gruppe D: Kanada, China, Italien, Pfad 2 (Venezuela/Südafrika). Gruppe E: Deutschland, Pfad 3 (Haiti/Ghana), Südkorea, Norwegen. Gruppe F: Frankreich, Island, Kamerun, Jamaika. Gruppe G: Japan, Mexiko, Niederlande, Algerien. Gruppe H: USA, Philippinen, Irland, Schweden.",
      },
      {
        q: "Wann spielt Deutschland in der Gruppe E der Frauen-WM 2027?",
        a: "Deutschland (E1) startet am Sonntag, 27. Juni 2027 in Recife gegen den Sieger aus Pfad 3 (Haiti oder Ghana), trifft am Freitag, 2. Juli in Fortaleza auf Südkorea und spielt am Mittwoch, 7. Juli im Estádio Mineirão in Belo Horizonte gegen Norwegen.",
      },
      {
        q: "In welche Gruppe kommt Österreich bei einem Playoff-Sieg gegen El Salvador?",
        a: "Gewinnt Österreich das Playoff-Finale von Pfad 1 (23. Feb – 6. März 2027) gegen El Salvador, rückt das ÖFB-Team auf Position A4 in Gruppe A: am 25. Juni in Salvador gegen Nordkorea, am 29. Juni in Recife gegen Neuseeland und am 4. Juli in Brasília gegen Gastgeber Brasilien.",
      },
      {
        q: "Wann finden Achtelfinale, Halbfinale und Finale statt?",
        a: "Achtelfinale vom 10. bis 13. Juli, Viertelfinale am 16. und 17. Juli, Halbfinale am 20. Juli (São Paulo) und 21. Juli (Maracanã, Rio), Spiel um Platz 3 am 24. Juli in São Paulo und das WM-Finale am Sonntag, 25. Juli 2027 im Maracanã.",
      },
      {
        q: "Wie viele Teams kommen pro Gruppe weiter?",
        a: "Genau die Plätze 1 und 2 jeder der acht Gruppen erreichen das Achtelfinale (16 Teams insgesamt).",
      },
      {
        q: "Wann gibt es Tickets für alle 64 WM-Spiele?",
        a: "Der exklusive Visa-Vorverkauf für alle 64 Spiele läuft vom 14. Dezember (10:00 BRT) bis 21. Dezember (06:00 BRT) 2026 auf FIFA.com/tickets ab 30 BRL (~5 $).",
      },
    ],
  },
  ar: {
    crumbGroups: "المجموعات والجدول",
    eyebrow: "كأس العالم للسيدات FIFA 2027 البرازيل · المجموعات الرسمية وجدول 64 مباراة",
    h1: "المجموعات الرسمية A–H وجدول المباريات الـ64",
    lead:
      "الترتيب الرسمي الكامل للمجموعات A–H بعد قرعة 11 ديسمبر في ريو، وجميع مواجهات دور المجموعات الـ48 (24 يونيو – 8 يوليو 2027، بما فيها المغرب في B والجزائر في G)، وجدول الأدوار الإقصائية الـ16 (10 – 25 يوليو) عبر ملاعب البرازيل الثمانية.",
    stats: [
      { label: "المجموعات الرسمية", value: "A – H", sub: "8 مجموعات × 4 منتخبات (يتأهل أول 2)" },
      { label: "دور المجموعات", value: "48", sub: "مباراة · 24 يونيو – 8 يوليو 2027" },
      { label: "الأدوار الإقصائية", value: "16", sub: "مباراة · 10 يوليو – 25 يوليو النهائي" },
      { label: "مباراة الافتتاح", value: "24 يونيو", sub: "البرازيل ضد نيوزيلندا · ماراكانا" },
    ],
    filterGroupLabel: "تصفية المجموعة:",
    filterAllGroups: "جميع المجموعات الـ8",
    filterTeamPlaceholder: "ابحث عن منتخب (مثل المغرب، الجزائر، البرازيل، إسبانيا)...",
    filterClear: "مسح",
    colRankPot: "تصنيف الفيفا · الوعاء",
    colAdvOdds: "فرصة أول 2",
    fixturesHeading: "مباريات دور المجموعات والتواريخ الرسمية",
    matchdayLabel: (md) => `الجولة ${md}`,
    venueAllocationNote:
      "جميع مباريات دور المجموعات الـ48 (24 يونيو – 8 يوليو 2027) ومواجهات الأدوار الإقصائية الـ16 (10 – 25 يوليو) محددة بتاريخ فردي وملعب رسمي معتمد في جدول الفيفا (FIFA.com، 11 ديسمبر 2026). تنطلق مباراة الافتتاح بين البرازيل ونيوزيلندا يوم 24 يونيو الساعة 16:00 بتوقيت البرازيل في ماراكانا، بينما تُعلن ساعات انطلاق بقية المباريات لاحقاً.",
    koSectionHeading: "جدول الأدوار الإقصائية (المباريات 49–64 · 10 إلى 25 يوليو 2027)",
    koSectionLead:
      "يتأهل صاحبا المركزين الأول والثاني من كل مجموعة مباشرة إلى دور الـ16 دون حسابات أفضل ثوالث.",
    koTableCaption: "الجدول الرسمي للأدوار الإقصائية في البرازيل 2027 (16 مباراة)",
    koColMatch: "مباراة",
    koColRound: "الدور",
    koColDate: "التاريخ (2027)",
    koColPairing: "المواجهة",
    koColVenue: "الملعب والمدينة",
    roundLabels: {
      r16: "دور الـ16",
      qf: "ربع النهائي",
      sf: "نصف النهائي",
      third: "المركز الثالث",
      final: "النهائي",
    },
    ctaSimulator: "تشغيل محاكي الأدوار الإقصائية ←",
    ctaTickets: "بيع Visa المسبق (14–21 ديسمبر) والسفر ←",
    ctaTeams: "جميع المنتخبات الـ29 المتأهلة",
    ctaStadiums: "الملاعب الـ8 في البرازيل",
    faqHeading: "الأسئلة الشائعة: مجموعات وجدول كأس العالم للسيدات 2027",
    faqs: [
      {
        q: "ما هي المجموعات الثماني الرسمية لكأس العالم للسيدات 2027؟",
        a: "المجموعة A: البرازيل، نيوزيلندا، كوريا الشمالية، المسار 1 (النمسا/السلفادور). المجموعة B: إنجلترا، المغرب، كولومبيا، الدنمارك. المجموعة C: إسبانيا، أستراليا، مالاوي، الأرجنتين. المجموعة D: كندا، الصين، إيطاليا، المسار 2 (فنزويلا/جنوب أفريقيا). المجموعة E: ألمانيا، المسار 3 (هايتي/غانا)، كوريا الجنوبية، النرويج. المجموعة F: فرنسا، آيسلندا، الكاميرون، جامايكا. المجموعة G: اليابان، المكسيك، هولندا، الجزائر. المجموعة H: أمريكا، الفلبين، أيرلندا، السويد.",
      },
      {
        q: "متى يلعب منتخبا المغرب والجزائر في دور المجموعات؟",
        a: "يلعب المغرب في المجموعة B يوم 25 يونيو ضد إنجلترا، ويوم 30 يونيو ضد الدنمارك، ويوم 5 يوليو ضد كولومبيا. وتلعب الجزائر في المجموعة G يوم 28 يونيو ضد هولندا، ويوم 3 يوليو ضد المكسيك، ويوم 8 يوليو ضد اليابان.",
      },
      {
        q: "ما هي مواعيد وملاعب مباريات البرازيل في المجموعة A؟",
        a: "تواجه البرازيل نيوزيلندا في الافتتاح يوم 24 يونيو بملعب ماراكانا (ريو)، ثم كوريا الشمالية يوم 29 يونيو في أرينا إيتاكيرا (ساو باولو)، والفائز من المسار 1 يوم 4 يوليو في ماني غارينشا (برازيليا).",
      },
      {
        q: "متى تُقام مباريات دور الـ16 ونصف النهائي والنهائي؟",
        a: "دور الـ16 من 10 إلى 13 يوليو، وربع النهائي يومي 16 و17 يوليو، ونصف النهائي يومي 20 يوليو (ساو باولو) و21 يوليو (ماراكانا)، والمركز الثالث يوم 24 يوليو، والنهائي يوم الأحد 25 يوليو 2027 في ماراكانا.",
      },
      {
        q: "كم منتخباً يتأهل من كل مجموعة إلى الأدوار الإقصائية؟",
        a: "يتأهل الأول والثاني فقط من كل مجموعة من المجموعات الثماني مباشرة إلى دور الـ16 (16 منتخباً).",
      },
      {
        q: "كيف يمكن شراء تذاكر المباريات الـ64؟",
        a: "يتاح البيع المسبق لحاملي Visa لجميع الـ64 مباراة من 14 ديسمبر (10:00 BRT) إلى 21 ديسمبر (06:00 BRT) 2026 عبر \u2066FIFA.com/tickets\u2069 بدءاً من 30 ريالاً برازيلياً.",
      },
    ],
  },
  ja: {
    crumbGroups: "グループ＆全日程",
    eyebrow: "2027 FIFA女子ワールドカップ ブラジル · 公式グループA–H＆全64試合日程",
    h1: "公式グループA–H一覧＆全64試合スケジュール",
    lead:
      "2026年12月11日のMAM Rio抽選会で確定したグループA〜Hの公式配置、グループステージ全48試合（6月24日〜7月8日、なでしこジャパンのグループG全3戦を含む）、およびラウンド16からマラカナン決勝までの決勝トーナメント全16試合（7月10日〜25日）の公式日程表。",
    stats: [
      { label: "公式グループ", value: "A – H", sub: "8組×4カ国（各組上位2カ国突破）" },
      { label: "グループ戦", value: "48", sub: "試合 · 2027年6月24日〜7月8日" },
      { label: "決勝トーナメント", value: "16", sub: "試合 · 7月10日〜7月25日決勝" },
      { label: "開幕戦", value: "6/24", sub: "ブラジル対NZ · マラカナン" },
    ],
    filterGroupLabel: "グループ絞り込み:",
    filterAllGroups: "全8グループ",
    filterTeamPlaceholder: "国名で絞り込み（例：日本、ブラジル、アメリカ、スペイン）...",
    filterClear: "リセット",
    colRankPot: "FIFA順位 · ポット",
    colAdvOdds: "2位以内確率",
    fixturesHeading: "グループステージ対戦カード＆公式日程",
    matchdayLabel: (md) => `第${md}節`,
    venueAllocationNote:
      "グループステージ全48試合（2027年6月24日〜7月8日）および決勝トーナメント全16試合（7月10日〜25日）はすべてFIFA公式日程（FIFA.com、2026年12月11日発表）で単一スタジアムと開催日が確定済みです。開幕戦ブラジル対ニュージーランドは6月24日16:00 BRTにマラカナンで開始（第2〜64試合の開始時刻はFIFA発表後に追記）。",
    koSectionHeading: "決勝トーナメント公式日程（第49〜64試合 · 2027年7月10日〜25日）",
    koSectionLead:
      "ブラジル2027は各組上位2チーム（計16カ国）が直接ラウンド16に進出します（3位通過の計算はありません）。",
    koTableCaption: "2027女子ワールドカップ 決勝トーナメント全16試合スケジュール",
    koColMatch: "試合",
    koColRound: "ラウンド",
    koColDate: "開催日 (2027)",
    koColPairing: "対戦カード",
    koColVenue: "スタジアム・開催都市",
    roundLabels: {
      r16: "ラウンド16",
      qf: "準々決勝",
      sf: "準決勝",
      third: "3位決定戦",
      final: "決勝",
    },
    ctaSimulator: "決勝トーナメントをシミュレート →",
    ctaTickets: "12/14〜21 Visa先行販売＆旅行ガイド →",
    ctaTeams: "出場決定29/32カ国一覧",
    ctaStadiums: "ブラジル公式8会場",
    faqHeading: "よくある質問：2027女子W杯 グループ組み合わせ＆試合日程",
    faqs: [
      {
        q: "2027年女子ワールドカップの公式グループA〜Hの組み合わせは？",
        a: "A組：ブラジル、ニュージーランド、北朝鮮、POパス1（オーストリア/エルサルバドル）。B組：イングランド、モロッコ、コロンビア、デンマーク。C組：スペイン、オーストラリア、マラウイ、アルゼンチン。D組：カナダ、中国、イタリア、POパス2（ベネズエラ/南アフリカ）。E組：ドイツ、POパス3（ハイチ/ガーナ）、韓国、ノルウェー。F組：フランス、アイスランド、カメルーン、ジャマイカ。G組：日本、メキシコ、オランダ、アルジェリア。H組：アメリカ、フィリピン、アイルランド、スウェーデン。",
      },
      {
        q: "なでしこジャパン（日本・グループG）の試合日程と開催スタジアムは？",
        a: "グループG首位シード（G1）の日本は、第1節（2027年6月28日）にベロオリゾンテ（ミネイロン）でメキシコ戦、第2節（7月3日）にリオデジャネイロ（マラカナン）でオランダ戦、第3節（7月8日）にサンパウロ（アレーナ・イタケラ）でアルジェリア戦を戦います。",
      },
      {
        q: "日本がグループGを突破した場合、ラウンド16はいつ・どこで行われますか？",
        a: "グループGを1位通過（1G）した場合は7月12日にサルヴァドール（アレーナ・フォンチ・ノヴァ）でグループH2位と対戦（第54試合）。2位通過（2G）の場合は7月13日にブラジリア（マネ・ガリンシャ）でグループH1位と対戦します（第56試合）。",
      },
      {
        q: "開幕戦ブラジル対ニュージーランドとアメリカ対スウェーデンの日程は？",
        a: "開幕戦ブラジル対ニュージーランドは2027年6月24日（16:00 BRT）にリオのマラカナンで開催。グループHの注目カード、スウェーデン対アメリカは7月8日にブラジリアのマネ・ガリンシャで開催されます。",
      },
      {
        q: "準決勝と決勝はいつ・どのスタジアムで行われますか？",
        a: "準決勝は7月20日（サンパウロ）と7月21日（リオ・マラカナン）、3位決定戦は7月24日（サンパウロ）、決勝（第64試合）は2027年7月25日(日)にリオのマラカナンで開催されます。",
      },
      {
        q: "全64試合のチケット販売（Visa先行販売）はいつですか？",
        a: "全64試合対象のVisa限定先行販売は2026年12月14日（10:00 BRT）〜12月21日（06:00 BRT）にFIFA.com/ticketsで実施され、価格は30レアル（約5米ドル）からです。",
      },
    ],
  },
};

export function getWwcGroupsPageCopy(lang: Lang): WwcGroupsPageCopy {
  return GROUPS_PAGE_COPY[lang] ?? GROUPS_PAGE_COPY.en;
}
