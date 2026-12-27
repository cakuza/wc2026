import type { Lang } from "@/lib/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";
import type { SimGroupLetter } from "@/lib/wwc2027/drawSimulator";

export interface GroupFixtureSpec {
  id: string;
  matchNumber: number;
  group: SimGroupLetter;
  matchday: 1 | 2 | 3;
  homeSlot: 0 | 1 | 2 | 3;
  awaySlot: 0 | 1 | 2 | 3;
  dateIso: string; // YYYY-MM-DD in Brazil host time (BRT, UTC-3)
  kickoffBrt: string; // HH:MM in Brazil host time (BRT, UTC-3)
  dateEndIso?: string;
  /** Exact stadium slug when locked to 1 stadium, or 2 candidate host city keys for that group matchday. */
  lockedVenueCity?: string;
  lockedStadium?: string;
  candidateCities?: readonly [string, string];
}

export interface KnockoutFixtureSpec {
  matchNumber: number;
  round: "r16" | "qf" | "sf" | "third" | "final";
  dateIso: string;
  kickoffBrt: string; // HH:MM in Brazil host time (BRT, UTC-3)
  homeCode: string;
  awayCode: string;
  stadium: string;
  city: string;
  stadiumSlug: string;
}

/**
 * Translates raw FIFA bracket slot codes ("1A", "2B", "W49", "L61") into clear,
 * everyday fan language across all 8 supported locales.
 */
export function formatKnockoutSeedCode(code: string, lang: Lang): string {
  const grpMatch = code.match(/^([12])([A-H])$/);
  if (grpMatch) {
    const isFirst = grpMatch[1] === "1";
    const g = grpMatch[2];
    switch (lang) {
      case "tr":
        return isFirst ? `${g} Grubu 1.'si` : `${g} Grubu 2.'si`;
      case "pt":
        return isFirst ? `1º Grupo ${g}` : `2º Grupo ${g}`;
      case "es":
        return isFirst ? `1.ª Grupo ${g}` : `2.ª Grupo ${g}`;
      case "fr":
        return isFirst ? `1re Groupe ${g}` : `2e Groupe ${g}`;
      case "de":
        return isFirst ? `1. Gruppe ${g}` : `2. Gruppe ${g}`;
      case "ar":
        return isFirst ? `أول المجموعة ${g}` : `ثاني المجموعة ${g}`;
      case "ja":
        return isFirst ? `グループ${g} 1位` : `グループ${g} 2位`;
      default:
        return isFirst ? `1st Group ${g}` : `2nd Group ${g}`;
    }
  }

  const winMatch = code.match(/^W(\d+)$/);
  if (winMatch) {
    const n = winMatch[1];
    switch (lang) {
      case "tr":
        return `#${n} Galibi`;
      case "pt":
        return `Vencedor #${n}`;
      case "es":
        return `Ganadora #${n}`;
      case "fr":
        return `Vainqueure #${n}`;
      case "de":
        return `Sieger #${n}`;
      case "ar":
        return `الفائز #${n}`;
      case "ja":
        return `#${n} 勝者`;
      default:
        return `Winner #${n}`;
    }
  }

  const loseMatch = code.match(/^L(\d+)$/);
  if (loseMatch) {
    const n = loseMatch[1];
    switch (lang) {
      case "tr":
        return `#${n} Mağlubu`;
      case "pt":
        return `Perdedor #${n}`;
      case "es":
        return `Perdedora #${n}`;
      case "fr":
        return `Perdante #${n}`;
      case "de":
        return `Verlierer #${n}`;
      case "ar":
        return `الخاسر #${n}`;
      case "ja":
        return `#${n} 敗者`;
      default:
        return `Loser #${n}`;
    }
  }

  return code;
}

/**
 * All 48 official Group Stage matchups (6 per group × 8 groups) with exact match numbers (#1–#48),
 * single stadium, single date, and official BRT (UTC-3) kickoff times verified against FIFA's
 * official post-draw Brazil 2027 Match Schedule (`FWWC27_Match_Schedule_11_12_2026.pdf`).
 */
export const WWC2027_GROUP_FIXTURES: readonly GroupFixtureSpec[] = [
  // Group A (Brazil, New Zealand, North Korea, Play-Off Path 1)
  { id: "A-1", matchNumber: 1, group: "A", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-24", kickoffBrt: "16:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "A-2", matchNumber: 2, group: "A", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-25", kickoffBrt: "20:00", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "A-4", matchNumber: 17, group: "A", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-29", kickoffBrt: "13:00", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "A-3", matchNumber: 18, group: "A", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-06-29", kickoffBrt: "20:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "A-6", matchNumber: 33, group: "A", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-04", kickoffBrt: "19:00", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "A-5", matchNumber: 34, group: "A", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-04", kickoffBrt: "19:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },

  // Group B (England, Morocco, Colombia, Denmark)
  { id: "B-2", matchNumber: 3, group: "B", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-25", kickoffBrt: "13:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "B-1", matchNumber: 4, group: "B", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-25", kickoffBrt: "16:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "B-4", matchNumber: 20, group: "B", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-30", kickoffBrt: "15:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "B-3", matchNumber: 19, group: "B", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-06-30", kickoffBrt: "18:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "B-6", matchNumber: 35, group: "B", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-05", kickoffBrt: "16:00", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "B-5", matchNumber: 36, group: "B", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-05", kickoffBrt: "16:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },

  // Group C (Spain, Australia, Malawi, Argentina)
  { id: "C-1", matchNumber: 5, group: "C", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-26", kickoffBrt: "15:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "C-2", matchNumber: 6, group: "C", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-26", kickoffBrt: "18:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "C-4", matchNumber: 21, group: "C", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-06-30", kickoffBrt: "21:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "C-3", matchNumber: 22, group: "C", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-01", kickoffBrt: "14:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "C-5", matchNumber: 37, group: "C", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-05", kickoffBrt: "19:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "C-6", matchNumber: 38, group: "C", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-05", kickoffBrt: "19:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },

  // Group D (Canada, China PR, Italy, Play-Off Path 2)
  { id: "D-2", matchNumber: 7, group: "D", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-26", kickoffBrt: "12:30", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "D-1", matchNumber: 8, group: "D", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-26", kickoffBrt: "21:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "D-3", matchNumber: 24, group: "D", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-01", kickoffBrt: "17:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "D-4", matchNumber: 23, group: "D", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-01", kickoffBrt: "20:00", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "D-5", matchNumber: 39, group: "D", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-06", kickoffBrt: "20:00", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "D-6", matchNumber: 40, group: "D", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-06", kickoffBrt: "20:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },

  // Group E (Germany, Play-Off Path 3, South Korea, Norway)
  { id: "E-1", matchNumber: 9, group: "E", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-27", kickoffBrt: "12:30", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "E-2", matchNumber: 10, group: "E", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-27", kickoffBrt: "21:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "E-3", matchNumber: 25, group: "E", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-02", kickoffBrt: "16:00", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "E-4", matchNumber: 26, group: "E", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-02", kickoffBrt: "19:00", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "E-6", matchNumber: 41, group: "E", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-07", kickoffBrt: "14:00", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "E-5", matchNumber: 42, group: "E", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-07", kickoffBrt: "14:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },

  // Group F (France, Iceland, Cameroon, Jamaica)
  { id: "F-1", matchNumber: 11, group: "F", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-27", kickoffBrt: "15:30", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "F-2", matchNumber: 12, group: "F", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-27", kickoffBrt: "18:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "F-4", matchNumber: 27, group: "F", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-02", kickoffBrt: "13:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "F-3", matchNumber: 28, group: "F", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-03", kickoffBrt: "16:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "F-6", matchNumber: 43, group: "F", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-07", kickoffBrt: "17:00", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "F-5", matchNumber: 44, group: "F", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-07", kickoffBrt: "17:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },

  // Group G (Japan, Mexico, Netherlands, Algeria)
  { id: "G-2", matchNumber: 13, group: "G", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-28", kickoffBrt: "15:00", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "G-1", matchNumber: 14, group: "G", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-28", kickoffBrt: "18:00", lockedStadium: "Estádio Mineirão", lockedVenueCity: "Belo Horizonte" },
  { id: "G-4", matchNumber: 29, group: "G", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-03", kickoffBrt: "13:00", lockedStadium: "Arena de Pernambuco", lockedVenueCity: "Recife" },
  { id: "G-3", matchNumber: 30, group: "G", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-03", kickoffBrt: "20:00", lockedStadium: "Estádio do Maracanã", lockedVenueCity: "Rio de Janeiro" },
  { id: "G-6", matchNumber: 45, group: "G", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-08", kickoffBrt: "16:00", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "G-5", matchNumber: 46, group: "G", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-08", kickoffBrt: "16:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },

  // Group H (United States, Philippines, Republic of Ireland, Sweden)
  { id: "H-1", matchNumber: 15, group: "H", matchday: 1, homeSlot: 0, awaySlot: 1, dateIso: "2027-06-28", kickoffBrt: "21:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
  { id: "H-2", matchNumber: 16, group: "H", matchday: 1, homeSlot: 2, awaySlot: 3, dateIso: "2027-06-29", kickoffBrt: "16:00", lockedStadium: "Arena Fonte Nova", lockedVenueCity: "Salvador" },
  { id: "H-4", matchNumber: 31, group: "H", matchday: 2, homeSlot: 3, awaySlot: 1, dateIso: "2027-07-04", kickoffBrt: "13:00", lockedStadium: "Arena Castelão", lockedVenueCity: "Fortaleza" },
  { id: "H-3", matchNumber: 32, group: "H", matchday: 2, homeSlot: 0, awaySlot: 2, dateIso: "2027-07-04", kickoffBrt: "16:00", lockedStadium: "Arena Itaquera", lockedVenueCity: "São Paulo" },
  { id: "H-5", matchNumber: 47, group: "H", matchday: 3, homeSlot: 3, awaySlot: 0, dateIso: "2027-07-08", kickoffBrt: "21:00", lockedStadium: "Estádio Nacional Mané Garrincha", lockedVenueCity: "Brasília" },
  { id: "H-6", matchNumber: 48, group: "H", matchday: 3, homeSlot: 1, awaySlot: 2, dateIso: "2027-07-08", kickoffBrt: "21:00", lockedStadium: "Estádio Beira-Rio", lockedVenueCity: "Porto Alegre" },
];

/**
 * All 16 official Knockout Stage matches (Matches 49–64, July 10–25, 2027)
 * verified directly against FIFA's official Brazil 2027 Match Schedule (`FWWC27_Match_Schedule_11_12_2026.pdf`).
 */
export const WWC2027_KNOCKOUT_FIXTURES: readonly KnockoutFixtureSpec[] = [
  { matchNumber: 49, round: "r16", dateIso: "2027-07-10", kickoffBrt: "20:00", homeCode: "1A", awayCode: "2B", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 50, round: "r16", dateIso: "2027-07-10", kickoffBrt: "16:00", homeCode: "1C", awayCode: "2D", stadium: "Arena de Pernambuco", city: "Recife", stadiumSlug: "arena-de-pernambuco-recife" },
  { matchNumber: 51, round: "r16", dateIso: "2027-07-11", kickoffBrt: "13:00", homeCode: "1B", awayCode: "2A", stadium: "Estádio Mineirão", city: "Belo Horizonte", stadiumSlug: "mineirao-belo-horizonte" },
  { matchNumber: 52, round: "r16", dateIso: "2027-07-11", kickoffBrt: "17:00", homeCode: "1D", awayCode: "2C", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 53, round: "r16", dateIso: "2027-07-12", kickoffBrt: "16:00", homeCode: "1E", awayCode: "2F", stadium: "Estádio Beira-Rio", city: "Porto Alegre", stadiumSlug: "beira-rio-porto-alegre" },
  { matchNumber: 54, round: "r16", dateIso: "2027-07-12", kickoffBrt: "20:00", homeCode: "1G", awayCode: "2H", stadium: "Arena Fonte Nova", city: "Salvador", stadiumSlug: "arena-fonte-nova-salvador" },
  { matchNumber: 55, round: "r16", dateIso: "2027-07-13", kickoffBrt: "14:00", homeCode: "1F", awayCode: "2E", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 56, round: "r16", dateIso: "2027-07-13", kickoffBrt: "18:00", homeCode: "1H", awayCode: "2G", stadium: "Estádio Nacional Mané Garrincha", city: "Brasília", stadiumSlug: "mane-garrincha-brasilia" },

  { matchNumber: 57, round: "qf", dateIso: "2027-07-16", kickoffBrt: "20:00", homeCode: "W49", awayCode: "W50", stadium: "Estádio Mineirão", city: "Belo Horizonte", stadiumSlug: "mineirao-belo-horizonte" },
  { matchNumber: 58, round: "qf", dateIso: "2027-07-16", kickoffBrt: "16:00", homeCode: "W53", awayCode: "W54", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },
  { matchNumber: 59, round: "qf", dateIso: "2027-07-17", kickoffBrt: "17:00", homeCode: "W51", awayCode: "W52", stadium: "Arena Castelão", city: "Fortaleza", stadiumSlug: "arena-castelao-fortaleza" },
  { matchNumber: 60, round: "qf", dateIso: "2027-07-17", kickoffBrt: "13:00", homeCode: "W55", awayCode: "W56", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },

  { matchNumber: 61, round: "sf", dateIso: "2027-07-20", kickoffBrt: "16:00", homeCode: "W57", awayCode: "W58", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 62, round: "sf", dateIso: "2027-07-21", kickoffBrt: "16:00", homeCode: "W59", awayCode: "W60", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },

  { matchNumber: 63, round: "third", dateIso: "2027-07-24", kickoffBrt: "16:00", homeCode: "L61", awayCode: "L62", stadium: "Arena Itaquera", city: "São Paulo", stadiumSlug: "arena-itaquera-sao-paulo" },
  { matchNumber: 64, round: "final", dateIso: "2027-07-25", kickoffBrt: "16:00", homeCode: "W61", awayCode: "W62", stadium: "Estádio do Maracanã", city: "Rio de Janeiro", stadiumSlug: "maracana-rio-de-janeiro" },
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
  tzSelectLabel: string;
  tzBrazilOption: string;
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

export const BRAZIL_HOST_TIMEZONE = "America/Sao_Paulo";

/** Canonical ISO-8601 timestamp in Brazil host timezone (permanent UTC-3 across all 8 host cities). */
export function toBrazilKickoffIso(dateIso: string, kickoffBrt: string): string {
  return `${dateIso}T${kickoffBrt}:00-03:00`;
}

/**
 * Formats a Brazil-time kickoff (`dateIso` + `kickoffBrt` in UTC-3) into the viewer's
 * selected IANA timezone. Returns `null` when `viewerTz` is unset or already `America/Sao_Paulo`.
 * If the match crosses midnight into a different calendar date in `viewerTz`, prepends the
 * localized viewer date so fans in Europe/Africa/Asia/Oceania never confuse the day.
 */
export function formatViewerLocalKickoff(
  dateIso: string,
  kickoffBrt: string,
  viewerTz: string | null | undefined,
  lang: Lang,
): string | null {
  if (!viewerTz || viewerTz === BRAZIL_HOST_TIMEZONE) return null;
  try {
    const instant = new Date(toBrazilKickoffIso(dateIso, kickoffBrt));
    if (Number.isNaN(instant.getTime())) return null;

    const dtfParts = new Intl.DateTimeFormat("en-CA", {
      timeZone: viewerTz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(instant);

    const getPart = (type: Intl.DateTimeFormatPartTypes) =>
      dtfParts.find((p) => p.type === type)?.value ?? "";
    const yyyy = getPart("year");
    const mm = getPart("month");
    const dd = getPart("day");
    const rawHh = getPart("hour");
    const hh = rawHh === "24" ? "00" : rawHh;
    const min = getPart("minute");
    if (!yyyy || !mm || !dd || !hh || !min) return null;

    const localDateIso = `${yyyy}-${mm}-${dd}`;
    const tzShort =
      new Intl.DateTimeFormat("en-US", {
        timeZone: viewerTz,
        timeZoneName: "short",
      })
        .formatToParts(instant)
        .find((p) => p.type === "timeZoneName")?.value ?? "";

    const timeWithZone = tzShort ? `${hh}:${min} ${tzShort}` : `${hh}:${min}`;
    if (localDateIso !== dateIso) {
      return `${formatScheduleDate(localDateIso, undefined, lang)} · ${timeWithZone}`;
    }
    return timeWithZone;
  } catch {
    return null;
  }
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
    tzSelectLabel: "Kickoff Timezone:",
    tzBrazilOption: "Brazil Host Time (BRT, UTC-3)",
    colRankPot: "FIFA Rank · Pot",
    colAdvOdds: "Top-2 Prob.",
    fixturesHeading: "Group Stage Matchups, Dates & Kickoff Times",
    matchdayLabel: (md) => `Matchday ${md}`,
    venueAllocationNote:
      "All 64 official match numbers (#1–#64), single stadiums, dates, and local kickoff times (BRT, UTC-3 across all 8 host cities) are confirmed per FIFA's official post-draw match schedule (FIFA.com, Dec 11, 2026). Both Matchday 3 fixtures in every group kick off simultaneously. Select your timezone above to view converted local kickoff times alongside BRT.",
    koSectionHeading: "Knockout Stage Schedule (Matches 49–64 · July 10–25, 2027)",
    koSectionLead:
      "Matching the 32-team 2023 Women's World Cup format (and unlike the expanded 48-team 2026 Men's World Cup), Brazil 2027 sends only the top two teams from each group directly into the Round of 16 — zero third-place cutoff math.",
    koTableCaption: "Official FIFA Brazil 2027 Knockout Stage Calendar (16 Matches)",
    koColMatch: "Match",
    koColRound: "Round",
    koColDate: "Date & Time (BRT)",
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
    ctaTickets: "Phase 3 Tickets (from BRL 30) & Travel →",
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
        a: "Brazil (A1) play all three Group A matches in different host cities: Thursday, June 24 at 16:00 BRT against New Zealand at Estádio do Maracanã in Rio de Janeiro (Match #1); Tuesday, June 29 at 20:00 BRT against North Korea at Arena Itaquera in São Paulo (Match #18); and Sunday, July 4 at 19:00 BRT against Play-Off Path 1 winner (Austria or El Salvador) at Estádio Nacional Mané Garrincha in Brasília (Match #34).",
      },
      {
        q: "What is the USWNT Group H match schedule in Brazil 2027?",
        a: "Drawn at H1, the United States open Matchday 1 against the Philippines on Monday, June 28, 2027 at 21:00 BRT (8:00 p.m. ET) at Estádio Beira-Rio in Porto Alegre, face Republic of Ireland on Matchday 2 on Sunday, July 4 at 16:00 BRT (3:00 p.m. ET) at Arena Itaquera in São Paulo, and close Group H against Sweden on Thursday, July 8, 2027 at 21:00 BRT (8:00 p.m. ET) at Estádio Nacional Mané Garrincha in Brasília.",
      },
      {
        q: "How many teams advance from each group in the 2027 Women's World Cup?",
        a: "Exactly two teams advance from each of the eight groups (16 teams total) straight to the Round of 16 (July 10–13, 2027). Group winners face runners-up from paired groups (1A vs 2B, 1C vs 2D, 1B vs 2A, 1D vs 2C, 1E vs 2F, 1G vs 2H, 1F vs 2E, and 1H vs 2G).",
      },
      {
        q: "When and where are the 2027 Women's World Cup Semi-Finals and Final?",
        a: "Semi-Final 1 (Match #61) takes place on Tuesday, July 20 at 16:00 BRT at Arena Itaquera in São Paulo, and Semi-Final 2 (Match #62) is on Wednesday, July 21 at 16:00 BRT at Estádio do Maracanã in Rio de Janeiro. São Paulo hosts the Third-Place Match (Match #63) on Saturday, July 24 at 16:00 BRT, and Rio's Maracanã stages the Final (Match #64) on Sunday, July 25, 2027 at 16:00 BRT (3:00 p.m. ET).",
      },
      {
        q: "How can fans buy tickets for specific group or knockout matches?",
        a: "Following 1,097,053 seats sold (Phase 1, Visa Presale & Hospitality), Phase 3 General Public Sales (Dec 21, 2026 – Mar 23, 2027) and PMA Supporter Tickets (Dec 21 – Jan 27, 2027) are open now at FIFA.com/tickets from BRL 30 (~$5 USD; BRL 15 Brazilian meia-entrada).",
      },
      {
        q: "Which group is the 2027 Women's World Cup Group of Death?",
        a: "Two groups top the statistical Group of Death rankings depending on the metric: Group B ranks #1 by Top-3 weighted Elo power (1,847), pairing European champions England (#2), Denmark (#11), 2023 quarter-finalists Colombia (#22), and 2023 Round-of-16 side Morocco (#65). By four-team average FIFA ranking, Group H is the tightest group in the draw (17.5 average rank — the only group with all four confirmed qualifiers already inside the top 40: United States #4, Sweden #10, Republic of Ireland #17, and Philippines #39), while Group E (1,838 Elo power) pairs two past World Cup winners in Germany (#3) and Norway (#13) alongside South Korea (#20) and Play-Off Path 3 (Haiti or Ghana).",
      },
      {
        q: "When and where do the Philippines (Filipinas) play in Group H at Brazil 2027?",
        a: "Drawn into slot H2 from Pot 4 (FIFA #39), the Philippines play three Group H fixtures across two cities: Matchday 1 vs. United States on Monday, June 28, 2027 at 21:00 BRT (Tuesday, June 29 at 08:00 PHT Manila) at Estádio Beira-Rio in Porto Alegre (Match #15); Matchday 2 vs. Sweden on Sunday, July 4 at 13:00 BRT (Monday, July 5 at 00:00 PHT) at Arena Castelão in Fortaleza (Match #31); and Matchday 3 vs. Republic of Ireland on Thursday, July 8 at 21:00 BRT (Friday, July 9 at 08:00 PHT) back at Estádio Beira-Rio in Porto Alegre (Match #48).",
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
    tzSelectLabel: "Saat Dilimi:",
    tzBrazilOption: "Brezilya Ev Sahibi Saati (BRT, UTC-3)",
    colRankPot: "FIFA Sırası · Torba",
    colAdvOdds: "İlk 2 Şansı",
    fixturesHeading: "Grup Maç Eşleşmeleri, Tarihler ve Başlama Saatleri",
    matchdayLabel: (md) => `${md}. Maç Günü`,
    venueAllocationNote:
      "1'den 64'e kadar tüm resmi FIFA maç numaraları, tekil stadyumlar, tarihler ve başlama saatleri (8 ev sahibi şehrin tamamında BRT / UTC-3), FIFA'nın 11 Aralık 2026 tarihli resmi maç takvimine (FIFA.com) göre kesinleşmiştir. Her grupta 3. maç günü karşılaşmaları aynı anda başlar; kendi yerel saatinizi görmek için yukarıdan saat diliminizi seçebilirsiniz.",
    koSectionHeading: "Eleme Aşaması Fikstürü (49–64. Maçlar · 10–25 Temmuz 2027)",
    koSectionLead:
      "32 takımlı 2023 Kadınlar Dünya Kupası formatıyla birebir aynı şekilde (ve 48 takımlı 2026 Erkekler Dünya Kupası'ndan farklı olarak) Brezilya 2027'de her gruptan yalnızca ilk iki takım doğrudan Son 16 Turu'na yükselir; en iyi üçüncüler tablosu yoktur.",
    koTableCaption: "Resmi FIFA Brezilya 2027 Eleme Turları Takvimi (16 Maç)",
    koColMatch: "Maç",
    koColRound: "Tur",
    koColDate: "Tarih ve Saat (BRT)",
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
    ctaTickets: "3. Aşama Biletler (R$ 30+) ve Seyahat →",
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
        a: "Brezilya (A1) ilk maçını 24 Haziran 2027 saat 16:00 BRT'de (22:00 TSİ) Rio Maracanã'da Yeni Zelanda'ya karşı, ikinci maçını 29 Haziran saat 20:00 BRT'de São Paulo Arena Itaquera'da Kuzey Kore'ye karşı, üçüncü maçını ise 4 Temmuz saat 19:00 BRT'de Brasília Mané Garrincha'da Yol 1 galibine (Avusturya/El Salvador) karşı oynayacak.",
      },
      {
        q: "Grup maçları ne zaman bitiyor ve Son 16 Turu nasıl eşleşiyor?",
        a: "48 maçlık grup aşaması 24 Haziran – 8 Temmuz 2027 arasında tamamlanır. Her gruptan ilk 2 takım (toplam 16 ülke) 10–13 Temmuz'daki Son 16 Turu'na çıkar (1A–2B, 1C–2D, 1B–2A, 1D–2C, 1E–2F, 1G–2H, 1F–2E, 1H–2G).",
      },
      {
        q: "Yarı finaller ve Final hangi stadyumlarda oynanacak?",
        a: "İlk yarı final 20 Temmuz'da São Paulo Arena Itaquera'da, ikinci yarı final 21 Temmuz'da Rio Maracanã'da, üçüncülük maçı 24 Temmuz'da São Paulo'da ve Dünya Kupası Finali (64. Maç) 25 Temmuz 2027 Pazar günü Rio Maracanã'da oynanacaktır; dördü de 16:00 BRT (22:00 TSİ) başlama saatine sahiptir.",
      },
      {
        q: "İsveç – ABD grup maçı ne zaman ve nerede?",
        a: "Kadınlar Dünya Kupası tarihinin en çok oynanan eşleşmesi olan İsveç – ABD karşılaşması, H Grubu'nun 3. maç gününde 8 Temmuz 2027 Perşembe saat 21:00 BRT'de (Türkiye saatiyle 9 Temmuz 03:00 TSİ) Brasília'daki Estádio Nacional Mané Garrincha'da oynanacak.",
      },
      {
        q: "Grup ve eleme maçları için biletler nereden alınır?",
        a: "Toplam 1.097.053 bilet satışı sonrasında 3. Aşama Genel Satış (21 Ara 2026 – 23 Mar 2027) ve PMA Taraftar Biletleri (21 Ara – 27 Oca 2027) FIFA.com/tickets üzerinde 30 BRL (~5 $) başlangıç fiyatıyla açıktır.",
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
    tzSelectLabel: "Fuso Horário:",
    tzBrazilOption: "Horário de Brasília (BRT, UTC-3)",
    colRankPot: "Ranking · Pote",
    colAdvOdds: "Chance Top 2",
    fixturesHeading: "Confrontos da Fase de Grupos, Datas e Horários",
    matchdayLabel: (md) => `${md}ª Rodada`,
    venueAllocationNote:
      "Todos os 64 jogos oficiais (#1 a #64), estádios únicos, datas e horários de início (horário de Brasília, BRT / UTC-3 nas 8 cidades-sede) estão confirmados na tabela oficial da FIFA (FIFA.com, 11 dez 2026). Os dois jogos da 3ª rodada de cada grupo começam simultaneamente.",
    koSectionHeading: "Tabela do Mata-Mata (Jogos 49 a 64 · 10 a 25 de Julho de 2027)",
    koSectionLead:
      "As duas melhores seleções de cada grupo avançam diretamente às oitavas de final — sem fase de 32 avos nem classificação de terceiros colocados.",
    koTableCaption: "Calendário Oficial do Mata-Mata da Copa Feminina 2027 (16 Jogos)",
    koColMatch: "Jogo",
    koColRound: "Fase",
    koColDate: "Data e Hora (BRT)",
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
    ctaTickets: "Ingressos Fase 3 (desde R$ 30) e Viagem →",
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
        a: "O Brasil (A1) estreia em 24 de junho às 16h00 BRT contra a Nova Zelândia no Maracanã (Rio de Janeiro), joga a 2ª rodada em 29 de junho às 20h00 BRT contra a Coreia do Norte na Arena Itaquera (São Paulo) e encerra o Grupo A em 4 de julho às 19h00 BRT contra a vencedora de Áustria x El Salvador no Mané Garrincha (Brasília).",
      },
      {
        q: "Onde o Brasil joga nas oitavas de final se passar em 1º ou 2º do Grupo A?",
        a: "Se vencer o Grupo A (1A), o Brasil disputa o Jogo 49 em 10 de julho às 20h00 BRT na Arena Castelão, em Fortaleza, contra o 2º do Grupo B. Se avançar em 2º lugar (2A), joga o Jogo 51 em 11 de julho às 13h00 BRT no Mineirão, em Belo Horizonte, contra o 1º do Grupo B.",
      },
      {
        q: "Quantas seleções passam de fase em cada grupo?",
        a: "Apenas as 2 primeiras colocadas de cada um dos 8 grupos (16 seleções no total) avançam diretamente às oitavas de final (10 a 13 de julho de 2027).",
      },
      {
        q: "Quando e onde serão as Semifinais e a Final da Copa Feminina 2027?",
        a: "As semifinais acontecem em 20 de julho na Arena Itaquera (São Paulo) e 21 de julho no Maracanã (Rio), a disputa de 3º lugar é em 24 de julho em São Paulo e a grande Final (Jogo 64) será em 25 de julho de 2027 no Maracanã — todos com início às 16h00 BRT.",
      },
      {
        q: "Como comprar ingressos para os jogos da tabela?",
        a: "Após 1.097.053 ingressos vendidos, a Venda Geral Fase 3 (21 dez 2026 – 23 mar 2027) e os Ingressos PMA (21 dez – 27 jan 2027) estão abertos em FIFA.com/tickets a partir de R$ 30 (meia-entrada DNE/CIE R$ 15).",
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
    tzSelectLabel: "Zona Horaria:",
    tzBrazilOption: "Hora Oficial de Brasil (BRT, UTC-3)",
    colRankPot: "Ranking · Bombo",
    colAdvOdds: "Prob. Top 2",
    fixturesHeading: "Partidos de Fase de Grupos, Fechas y Horarios",
    matchdayLabel: (md) => `Jornada ${md}`,
    venueAllocationNote:
      "Los 64 números de partido oficiales (#1–#64), estadios únicos, fechas y horarios locales (BRT / UTC-3 en las 8 sedes) están confirmados según el calendario oficial de la FIFA (FIFA.com, 11 dic 2026). Los dos duelos de la Jornada 3 de cada grupo se juegan en simultáneo; selecciona tu zona horaria arriba para ver la conversión automática.",
    koSectionHeading: "Calendario Fase Eliminatoria (Partidos 49–64 · 10 al 25 de Julio de 2027)",
    koSectionLead:
      "En el Mundial Femenil Brasil 2027 avanzan directamente a octavos de final las dos mejores selecciones de cada grupo, sin ronda de dieciseisavos ni tabla de mejores terceros.",
    koTableCaption: "Calendario Oficial de Eliminatorias Brasil 2027 (16 Partidos)",
    koColMatch: "Partido",
    koColRound: "Ronda",
    koColDate: "Fecha y Hora (BRT)",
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
    ctaTickets: "Entradas Fase 3 (desde R$ 30) y Viaje →",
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
        a: "La Selección Mexicana Femenil quedó ubicada en el Grupo G (posición G2): debuta en la Jornada 1 el 28 de junio de 2027 a las 18:00 BRT ante Japón en el Mineirão (Belo Horizonte), juega la Jornada 2 el 3 de julio a las 13:00 BRT frente a Argelia en la Arena de Pernambuco (Recife) y cierra la Jornada 3 el 8 de julio a las 16:00 BRT contra Países Bajos en la Arena Castelão (Fortaleza).",
      },
      {
        q: "¿Cuándo juegan España, Argentina y Colombia en la fase de grupos?",
        a: "En el Grupo C, España debuta ante Australia el 26 de junio (15:00 BRT) en Belo Horizonte, se mide a Malaui el 1 de julio (14:00 BRT) en Brasilia y cierra el duelo directo Argentina vs. España el 5 de julio (19:00 BRT) en Belo Horizonte (Argentina juega el 26 jun a las 18:00 BRT en Porto Alegre y el 30 jun a las 21:00 BRT en el Maracaná). En el Grupo B, Colombia juega el 25 de junio (13:00 BRT) en Brasilia ante Dinamarca, el 30 de junio (18:00 BRT) en Belo Horizonte ante Inglaterra y el 5 de julio (16:00 BRT) en Recife ante Marruecos.",
      },
      {
        q: "¿Cuándo es el partido inaugural y el duelo Estados Unidos vs. Suecia?",
        a: "Brasil inaugura el torneo contra Nueva Zelanda el jueves 24 de junio de 2027 (16:00 BRT) en el Estadio Maracaná de Río de Janeiro. En el Grupo H, Suecia y Estados Unidos se enfrentan el jueves 8 de julio de 2027 (21:00 BRT) en el Estadio Nacional Mané Garrincha de Brasilia.",
      },
      {
        q: "¿Cuándo se juegan los Octavos, Semifinales y la Final en Brasil 2027?",
        a: "Octavos de final del 10 al 13 de julio; Cuartos de final el 16 y 17 de julio; Semifinales el 20 de julio (São Paulo) y 21 de julio (Maracaná, Río), Tercer puesto el 24 de julio (São Paulo) y la Final el domingo 25 de julio de 2027 en el Maracaná, los cuatro partidos a las 16:00 BRT.",
      },
      {
        q: "¿Cuándo abre la venta de entradas para los 64 partidos?",
        a: "Tras 1.097.053 entradas vendidas, la Venta General Fase 3 (21 dic 2026 – 23 mar 2027) y las Entradas PMA (21 dic – 27 ene 2027) están abiertas en FIFA.com/tickets desde R$ 30 (~US$ 5).",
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
    tzSelectLabel: "Fuseau Horaire :",
    tzBrazilOption: "Heure du Brésil (BRT, UTC-3)",
    colRankPot: "Rang FIFA · Chapeau",
    colAdvOdds: "Chance Top 2",
    fixturesHeading: "Affiches de Poules, Dates et Horaires Officiels",
    matchdayLabel: (md) => `Journée ${md}`,
    venueAllocationNote:
      "Les 64 numéros de matchs officiels (#1–#64), stades uniques, dates et heures de coup d'envoi (BRT / UTC-3 dans les 8 villes hôtes) sont confirmés dans le calendrier officiel de la FIFA (FIFA.com, 11 déc. 2026). Les deux rencontres de la 3e journée de chaque groupe se jouent simultanément ; choisissez votre fuseau horaire ci-dessus pour convertir les horaires.",
    koSectionHeading: "Calendrier de la Phase Finale (Matchs 49–64 · 10 au 25 Juillet 2027)",
    koSectionLead:
      "Les deux premières équipes de chaque groupe se qualifient directement pour les huitièmes de finale, sans repêchage des meilleurs troisièmes.",
    koTableCaption: "Calendrier Officiel Phase Finale Coupe du Monde Féminine 2027 (16 Matchs)",
    koColMatch: "Match",
    koColRound: "Tour",
    koColDate: "Date & Heure (BRT)",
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
    ctaTickets: "Billets Phase 3 (dès 30 BRL) & Voyage →",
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
        a: "Tête de série F1, la France débute contre l'Islande le 27 juin 2027 à 15h30 BRT à Salvador (Arena Fonte Nova), affronte le Cameroun lors de la 2e journée le 3 juillet à 16h00 BRT à Porto Alegre (Estádio Beira-Rio), puis conclut face à la Jamaïque le 7 juillet à 17h00 BRT à Rio de Janeiro (Maracanã).",
      },
      {
        q: "Quels sont les matchs du Maroc, de l'Algérie et du Cameroun ?",
        a: "Le Maroc (Groupe B) affronte l'Angleterre (25 juin, 16h00 BRT), le Danemark (30 juin, 15h00 BRT) et la Colombie (5 juillet, 16h00 BRT). L'Algérie (Groupe G) joue contre les Pays-Bas (28 juin, 15h00 BRT), le Mexique (3 juillet, 13h00 BRT) et le Japon (8 juillet, 16h00 BRT). Le Cameroun (Groupe F) défie la Jamaïque (27 juin, 18h00 BRT), la France (3 juillet, 16h00 BRT) et l'Islande (7 juillet, 17h00 BRT).",
      },
      {
        q: "Quand ont lieu les huitièmes, les demi-finales et la finale ?",
        a: "Huitièmes de finale du 10 au 13 juillet, quarts les 16 et 17 juillet, demi-finales les 20 juillet (São Paulo) et 21 juillet (Maracanã, Rio), petite finale le 24 juillet à São Paulo et Finale le dimanche 25 juillet 2027 au Maracanã — les quatre dernières affiches toutes programmées à 16h00 BRT.",
      },
      {
        q: "Quelle est l'affiche du match d'ouverture le 24 juin 2027 ?",
        a: "Le pays hôte, le Brésil, ouvre la Coupe du Monde Féminine 2027 contre la Nouvelle-Zélande le jeudi 24 juin 2027 à 16h00 BRT au stade Maracanã de Rio de Janeiro.",
      },
      {
        q: "Quand ouvre la billetterie pour les 64 matchs du calendrier ?",
        a: "Après 1 097 053 billets vendus, la Vente Générale Phase 3 (21 déc. 2026 – 23 mars 2027) et les billets PMA (21 déc. – 27 janv. 2027) sont ouverts sur FIFA.com/tickets à partir de 30 BRL (~5 $).",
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
    tzSelectLabel: "Zeitzone:",
    tzBrazilOption: "Brasilien Ortszeit (BRT, UTC-3)",
    colRankPot: "FIFA-Rang · Topf",
    colAdvOdds: "Top-2-Chance",
    fixturesHeading: "Gruppenspiele, Spieltage & Offizielle Anstoßzeiten",
    matchdayLabel: (md) => `${md}. Spieltag`,
    venueAllocationNote:
      "Alle 64 offiziellen Spielnummern (#1–#64), Einzelstadien, Daten und Anstoßzeiten (BRT / UTC-3 in allen 8 Spielorten) sind im offiziellen FIFA-Spielplan (FIFA.com, 11. Dez. 2026) bestätigt. Beide Partien des 3. Spieltags jeder Gruppe werden zeitgleich angepfiffen; wählen Sie oben Ihre Zeitzone für die automatische Umrechnung.",
    koSectionHeading: "K.-o.-Runden-Spielplan (Spiele 49–64 · 10. bis 25. Juli 2027)",
    koSectionLead:
      "Die jeweils zwei besten Teams jeder Vierergruppe ziehen direkt ins Achtelfinale ein — ohne Sechzehntelfinale und ohne Gruppendritten-Wertung.",
    koTableCaption: "Offizieller FIFA K.-o.-Spielplan Brasilien 2027 (16 Spiele)",
    koColMatch: "Spiel",
    koColRound: "Runde",
    koColDate: "Datum & Zeit (BRT)",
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
    ctaTickets: "Phase-3-Tickets (ab 30 BRL) & Reise →",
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
        a: "Deutschland (E1) startet am Sonntag, 27. Juni 2027 um 12:30 BRT in Recife gegen den Sieger aus Pfad 3 (Haiti oder Ghana), trifft am Freitag, 2. Juli um 16:00 BRT in Fortaleza auf Südkorea und spielt am Mittwoch, 7. Juli um 14:00 BRT im Estádio Mineirão in Belo Horizonte gegen Norwegen.",
      },
      {
        q: "In welche Gruppe kommt Österreich bei einem Playoff-Sieg gegen El Salvador?",
        a: "Gewinnt Österreich das Playoff-Finale von Pfad 1 am Freitag, 26. Februar 2027 (16:30 Uhr Ortszeit / 17:30 Uhr MEZ im Mohammed-VI.-Fußballkomplex in Rabat, Marokko) gegen El Salvador, rückt das ÖFB-Team auf Position A4 in Gruppe A: am 25. Juni (20:00 BRT) in Salvador gegen Nordkorea, am 29. Juni (13:00 BRT) in Recife gegen Neuseeland und am 4. Juli (19:00 BRT) in Brasília gegen Gastgeber Brasilien.",
      },
      {
        q: "Wann finden Achtelfinale, Halbfinale und Finale statt?",
        a: "Achtelfinale vom 10. bis 13. Juli, Viertelfinale am 16. und 17. Juli, Halbfinale am 20. Juli (São Paulo) und 21. Juli (Maracanã, Rio), Spiel um Platz 3 am 24. Juli in São Paulo und das WM-Finale am Sonntag, 25. Juli 2027 im Maracanã — jeweils um 16:00 BRT.",
      },
      {
        q: "Wie viele Teams kommen pro Gruppe weiter?",
        a: "Genau die Plätze 1 und 2 jeder der acht Gruppen erreichen das Achtelfinale (16 Teams insgesamt).",
      },
      {
        q: "Wann gibt es Tickets für alle 64 WM-Spiele?",
        a: "Nach 1.097.053 verkauften Tickets sind Phase 3 im freien Verkauf (21. Dez. 2026 – 23. März 2027) und PMA-Fan-Tickets (21. Dez. – 27. Jan. 2027) auf FIFA.com/tickets ab 30 BRL (~5 $) offen.",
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
    tzSelectLabel: "المنطقة الزمنية:",
    tzBrazilOption: "توقيت البرازيل الرسمي (BRT, UTC-3)",
    colRankPot: "تصنيف الفيفا · الوعاء",
    colAdvOdds: "فرصة أول 2",
    fixturesHeading: "مباريات دور المجموعات والتواريخ وساعات الانطلاق",
    matchdayLabel: (md) => `الجولة ${md}`,
    venueAllocationNote:
      "جميع أرقام المباريات الـ64 الرسمية (#1 إلى #64) والملاعب الفردية والتواريخ وساعات الانطلاق المحلية (توقيت البرازيل BRT / UTC-3 في المدن الثماني) معتمدة رسمياً وفق جدول الفيفا (\u2066FIFA.com\u2069، 11 ديسمبر 2026). تنطلق مباراتا الجولة الثالثة في كل مجموعة في التوقيت نفسه؛ اختر منطقتك الزمنية أعلاه لعرض التوقيت المحلي تلقائياً.",
    koSectionHeading: "جدول الأدوار الإقصائية (المباريات 49–64 · 10 إلى 25 يوليو 2027)",
    koSectionLead:
      "يتأهل صاحبا المركزين الأول والثاني من كل مجموعة مباشرة إلى دور الـ16 دون حسابات أفضل ثوالث.",
    koTableCaption: "الجدول الرسمي للأدوار الإقصائية في البرازيل 2027 (16 مباراة)",
    koColMatch: "مباراة",
    koColRound: "الدور",
    koColDate: "التاريخ والوقت (BRT)",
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
    ctaTickets: "تذاكر المرحلة 3 (من 30 ريالاً) والسفر ←",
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
        a: "يلعب المغرب في المجموعة B يوم 25 يونيو (16:00 BRT) ضد إنجلترا، ويوم 30 يونيو (15:00 BRT) ضد الدنمارك، ويوم 5 يوليو (16:00 BRT) ضد كولومبيا. وتلعب الجزائر في المجموعة G يوم 28 يونيو (15:00 BRT) ضد هولندا، ويوم 3 يوليو (13:00 BRT) ضد المكسيك، ويوم 8 يوليو (16:00 BRT) ضد اليابان.",
      },
      {
        q: "ما هي مواعيد وملاعب مباريات البرازيل في المجموعة A؟",
        a: "تواجه البرازيل نيوزيلندا في الافتتاح يوم 24 يونيو (16:00 BRT) بملعب ماراكانا (ريو)، ثم كوريا الشمالية يوم 29 يونيو (20:00 BRT) في أرينا إيتاكيرا (ساو باولو)، والفائز من المسار 1 يوم 4 يوليو (19:00 BRT) في ماني غارينشا (برازيليا).",
      },
      {
        q: "متى تُقام مباريات دور الـ16 ونصف النهائي والنهائي؟",
        a: "دور الـ16 من 10 إلى 13 يوليو، وربع النهائي يومي 16 و17 يوليو، ونصف النهائي يومي 20 يوليو (ساو باولو) و21 يوليو (ماراكانا)، والمركز الثالث يوم 24 يوليو، والنهائي يوم الأحد 25 يوليو 2027 في ماراكانا؛ وتنطلق مباريات نصف النهائي والثالث والنهائي عند الساعة 16:00 BRT.",
      },
      {
        q: "كم منتخباً يتأهل من كل مجموعة إلى الأدوار الإقصائية؟",
        a: "يتأهل الأول والثاني فقط من كل مجموعة من المجموعات الثماني مباشرة إلى دور الـ16 (16 منتخباً).",
      },
      {
        q: "كيف يمكن شراء تذاكر المباريات الـ64؟",
        a: "بعد بيع 1,097,053 تذكرة، فُتحت المرحلة 3 العامة (21 ديسمبر 2026 – 23 مارس 2027) وتذاكر مشجعي PMA (حتى 27 يناير 2027) عبر \u2066FIFA.com/tickets\u2069 بدءاً من 30 ريالاً برازيلياً.",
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
    tzSelectLabel: "タイムゾーン:",
    tzBrazilOption: "ブラジル現地時間 (BRT, UTC-3)",
    colRankPot: "FIFA順位 · ポット",
    colAdvOdds: "2位以内確率",
    fixturesHeading: "グループステージ対戦カード・日程＆開始時刻",
    matchdayLabel: (md) => `第${md}節`,
    venueAllocationNote:
      "全64試合の公式マッチ番号（#1〜#64）、開催スタジアム、日程、現地キックオフ時刻（全8都市共通 BRT / UTC-3）はFIFA公式マッチスケジュール（FIFA.com、2026年12月11日発表）に基づきすべて確定済みです。各グループ第3節の2試合は同時刻キックオフとなります。上部のタイムゾーン選択で日本時間（JST）等の現地時刻を併記できます。",
    koSectionHeading: "決勝トーナメント公式日程（第49〜64試合 · 2027年7月10日〜25日）",
    koSectionLead:
      "ブラジル2027は各組上位2チーム（計16カ国）が直接ラウンド16に進出します（3位通過の計算はありません）。",
    koTableCaption: "2027女子ワールドカップ 決勝トーナメント全16試合スケジュール",
    koColMatch: "試合",
    koColRound: "ラウンド",
    koColDate: "開催日時 (BRT)",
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
    ctaTickets: "第3期一般販売＆PMAチケット（30レアル〜）→",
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
        a: "グループG首位シード（G1）の日本は、第1節（2027年6月28日 18:00 BRT / 日本時間29日 06:00）にベロオリゾンテ（ミネイロン）でメキシコ戦、第2節（7月3日 20:00 BRT / 日本時間4日 08:00）にリオデジャネイロ（マラカナン）でオランダ戦、第3節（7月8日 16:00 BRT / 日本時間9日 04:00）にサンパウロ（アレーナ・イタケラ）でアルジェリア戦を戦います。",
      },
      {
        q: "日本がグループGを突破した場合、ラウンド16はいつ・どこで行われますか？",
        a: "グループGを1位通過（1G）した場合は7月12日 20:00 BRTにサルヴァドール（アレーナ・フォンチ・ノヴァ）でグループH2位と対戦（第54試合）。2位通過（2G）の場合は7月13日 18:00 BRTにブラジリア（マネ・ガリンシャ）でグループH1位と対戦します（第56試合）。",
      },
      {
        q: "開幕戦ブラジル対ニュージーランドとアメリカ対スウェーデンの日程は？",
        a: "開幕戦ブラジル対ニュージーランドは2027年6月24日（16:00 BRT）にリオのマラカナンで開催。グループHの注目カード、スウェーデン対アメリカは7月8日（21:00 BRT）にブラジリアのマネ・ガリンシャで開催されます。",
      },
      {
        q: "準決勝と決勝はいつ・どのスタジアムで行われますか？",
        a: "準決勝は7月20日（サンパウロ）と7月21日（リオ・マラカナン）、3位決定戦は7月24日（サンパウロ）、決勝（第64試合）は2027年7月25日(日)にリオのマラカナンですべて16:00 BRT（日本時間翌日 04:00）キックオフで開催されます。",
      },
      {
        q: "全64試合のチケット販売（第3期一般販売・PMA枠）はいつですか？",
        a: "累計1,097,053枚販売後、第3期一般販売（2026年12月21日〜2027年3月23日）とPMAサポーターチケット（2027年1月27日まで）がFIFA.com/ticketsで販売中です（30レアル／約5米ドル〜）。",
      },
    ],
  },
};

export function getWwcGroupsPageCopy(lang: Lang): WwcGroupsPageCopy {
  return GROUPS_PAGE_COPY[lang] ?? GROUPS_PAGE_COPY.en;
}
