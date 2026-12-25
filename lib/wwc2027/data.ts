/**
 * Verified official facts for the 2027 FIFA Women's World Cup (Brazil),
 * accurate as of December 23, 2026 (Final Draw & 64-match schedule confirmed Dec 11 at MAM Rio;
 * 29 of 32 teams confirmed + 3 Feb 26, 2027 Rabat global play-off finals; 1,097,053 seats sold across
 * Phase 1, Visa Presale & Hospitality; Phase 3 General Public Sales Dec 21, 2026 – Mar 23, 2027 &
 * PMA Supporter Tickets Dec 21, 2026 – Jan 27, 2027 open on FIFA.com/tickets).
 *
 * Official 64-match schedule (Groups A–H and Knockout rounds) follows FIFA's
 * December 11, 2026 release (FWWC27 Match Schedule). State verified FIFA announcements only.
 */

export type WwcConfederation =
  | "HOST"
  | "AFC"
  | "CAF"
  | "CONCACAF"
  | "CONMEBOL"
  | "OFC"
  | "UEFA"
  | "PLAYOFF";

export interface WwcQualifiedTeam {
  key: string;
  name: string;
  code: string; // ISO 3166-1 alpha-2 for flagcdn.com
  confederation: Exclude<WwcConfederation, "PLAYOFF">;
  regionLabel: string;
  isHost?: boolean;
  isDebut?: boolean;
  isDefendingChampion?: boolean;
  note?: string;
}

export interface WwcConfederationAllocation {
  id: WwcConfederation;
  label: string;
  region: string;
  totalSlots: number;
  confirmedCount: number;
  pendingCount: number;
  status: "completed" | "in_progress" | "scheduled";
  decisionDateLabel: string;
  details: string;
  activeContenders?: string[];
}

export interface WwcUefaPlayoffTie {
  id: string;
  homeKey: string;
  awayKey: string;
  homeSecondLeg: string;
  homeCode: string;
  awaySecondLeg: string;
  awayCode: string;
  firstLegResult: string;
  firstLegHomeGoals: number;
  firstLegAwayGoals: number;
  secondLegDate: string;
  secondLegUtcIso?: string;
  secondLegVenue?: string;
  impactsTopPots?: boolean;
  secondLegResult: string;
  secondLegHomeGoals: number;
  secondLegAwayGoals: number;
  aggregateResult: string;
  aggregateHomeGoals: number;
  aggregateAwayGoals: number;
  outcome: "qualified_direct" | "global_playoff";
}

export interface WwcProjectedPotEntry {
  team: string;
  code: string;
  status: "Host · Locked A1" | "Qualified";
  note: string;
}

export type WwcBrazilHostRegion = "northeast" | "central-west" | "southeast" | "south";

export interface WwcStadium {
  slug: string;
  name: string;
  officialTournamentName: string;
  city: string;
  state: string;
  regionId: WwcBrazilHostRegion;
  lat: number;
  lon: number;
  capacity: number;
  keyMatches: string;
  streetAddress: string;
  postalCode: string;
  description: string;
  womensFootballNote: string;
  image: string;
  imageCredit: string;
  imageLicense: string;
  avgTempC: number;
  avgLowC: number;
  avgHighC: number;
  humidityPct: number;
  elevationM: number;
  climateNote: string;
}

export interface WwcMilestone {
  id: string;
  dateIso: string; // YYYY-MM-DD
  timeBrt?: string; // HH:MM:SS in America/Sao_Paulo when officially announced
  displayDate: string;
  title: string;
  location: string;
  summary: string;
  status: "completed" | "upcoming" | "active";
}

export const WWC2027_META = {
  edition: "10th FIFA Women's World Cup",
  hostCountry: "Brazil",
  hostCode: "br",
  startDateIso: "2027-06-24",
  endDateIso: "2027-07-25",
  displayDates: "June 24 – July 25, 2027",
  totalTeams: 32,
  totalGroups: 8,
  teamsPerGroup: 4,
  totalMatches: 64,
  hostTimeZone: "America/Sao_Paulo",
  drawDateIso: "2026-12-11",
  drawTimeBrt: "13:30:00",
  drawUtcIso: "2026-12-11T16:30:00Z",
  drawDisplayDate: "Friday, December 11, 2026",
  openerDateIso: "2027-06-24",
  openerTimeBrt: "16:00:00",
  openerUtcIso: "2027-06-24T19:00:00Z",
  drawVenue: "Museum of Modern Art (MAM Rio), Rio de Janeiro",
  registryUpdatedDate: "2026-12-11",
  registryUpdatedDisplay: "December 11, 2026",
} as const;

/**
 * 29 teams officially confirmed into Groups A–H following the December 11, 2026 Final Draw
 * (only 3 slots remaining: Inter-Confederation Play-Off Tournament, Feb 26, 2027 in Rabat, Morocco).
 */
export const WWC2027_QUALIFIED_TEAMS: WwcQualifiedTeam[] = [
  // Host (1)
  {
    key: "brazil",
    name: "Brazil",
    code: "br",
    confederation: "HOST",
    regionLabel: "Host · South America",
    isHost: true,
    note: "Host · Group A (Position A1)",
  },

  // CONCACAF — North, Central America & Caribbean (4/4 completed via quarterfinals)
  {
    key: "united-states",
    name: "United States",
    code: "us",
    confederation: "CONCACAF",
    regionLabel: "North America",
    note: "4× World Cup winners",
  },
  {
    key: "canada",
    name: "Canada",
    code: "ca",
    confederation: "CONCACAF",
    regionLabel: "North America",
    note: "CONCACAF W Championship finalist",
  },
  {
    key: "jamaica",
    name: "Jamaica",
    code: "jm",
    confederation: "CONCACAF",
    regionLabel: "Caribbean",
    note: "CONCACAF W Championship finalist",
  },
  {
    key: "mexico",
    name: "Mexico",
    code: "mx",
    confederation: "CONCACAF",
    regionLabel: "North America",
    note: "CONCACAF W Championship semi-finalist",
  },

  // UEFA — Europe (11/11 direct spots completed after Dec 5, 2026 play-offs)
  {
    key: "spain",
    name: "Spain",
    code: "es",
    confederation: "UEFA",
    regionLabel: "Europe",
    isDefendingChampion: true,
    note: "Defending champions",
  },
  {
    key: "germany",
    name: "Germany",
    code: "de",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "2× World Cup winners",
  },
  {
    key: "france",
    name: "France",
    code: "fr",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA League A group winner",
  },
  {
    key: "denmark",
    name: "Denmark",
    code: "dk",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA League A group winner",
  },
  {
    key: "england",
    name: "England",
    code: "gb-eng",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (7–0 agg)",
  },
  {
    key: "netherlands",
    name: "Netherlands",
    code: "nl",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (7–1 agg)",
  },
  {
    key: "sweden",
    name: "Sweden",
    code: "se",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (2–1 agg)",
  },
  {
    key: "italy",
    name: "Italy",
    code: "it",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (3–0 agg)",
  },
  {
    key: "norway",
    name: "Norway",
    code: "no",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (9–1 agg)",
  },
  {
    key: "iceland",
    name: "Iceland",
    code: "is",
    confederation: "UEFA",
    regionLabel: "Europe",
    isDebut: true,
    note: "World Cup debut",
  },
  {
    key: "ireland",
    name: "Republic of Ireland",
    code: "ie",
    confederation: "UEFA",
    regionLabel: "Europe",
    note: "UEFA Play-Off winner (3–0 agg)",
  },

  // AFC — Asia (6/6 completed)
  {
    key: "japan",
    name: "Japan",
    code: "jp",
    confederation: "AFC",
    regionLabel: "Asia",
    note: "2011 World Cup winners",
  },
  {
    key: "australia",
    name: "Australia",
    code: "au",
    confederation: "AFC",
    regionLabel: "Asia / Oceania",
    note: "2023 co-hosts · semi-finalists",
  },
  {
    key: "china",
    name: "China PR",
    code: "cn",
    confederation: "AFC",
    regionLabel: "Asia",
  },
  {
    key: "north-korea",
    name: "North Korea (Korea DPR)",
    code: "kp",
    confederation: "AFC",
    regionLabel: "Asia",
  },
  {
    key: "south-korea",
    name: "South Korea (Korea Republic)",
    code: "kr",
    confederation: "AFC",
    regionLabel: "Asia",
  },
  {
    key: "philippines",
    name: "Philippines",
    code: "ph",
    confederation: "AFC",
    regionLabel: "Asia",
  },

  // CAF — Africa (4/4 completed)
  {
    key: "algeria",
    name: "Algeria",
    code: "dz",
    confederation: "CAF",
    regionLabel: "Africa",
    isDebut: true,
    note: "World Cup debut",
  },
  {
    key: "cameroon",
    name: "Cameroon",
    code: "cm",
    confederation: "CAF",
    regionLabel: "Africa",
  },
  {
    key: "malawi",
    name: "Malawi",
    code: "mw",
    confederation: "CAF",
    regionLabel: "Africa",
    isDebut: true,
    note: "World Cup debut",
  },
  {
    key: "morocco",
    name: "Morocco",
    code: "ma",
    confederation: "CAF",
    regionLabel: "Africa",
  },

  // CONMEBOL — South America (2/2 non-host completed)
  {
    key: "argentina",
    name: "Argentina",
    code: "ar",
    confederation: "CONMEBOL",
    regionLabel: "South America",
  },
  {
    key: "colombia",
    name: "Colombia",
    code: "co",
    confederation: "CONMEBOL",
    regionLabel: "South America",
  },

  // OFC — Oceania (1/1 completed)
  {
    key: "new-zealand",
    name: "New Zealand",
    code: "nz",
    confederation: "OFC",
    regionLabel: "Oceania",
  },
];

export const WWC2027_CONFEDERATIONS: WwcConfederationAllocation[] = [
  {
    id: "HOST",
    label: "Host",
    region: "Brazil (South America)",
    totalSlots: 1,
    confirmedCount: 1,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Confirmed",
    details:
      "Hosts Brazil (Group A, A1) open the tournament against New Zealand (A2) on June 24, 2027 at the Maracanã, then face North Korea (A3, Jun 29 in São Paulo) and Play-Off Path 1 winner Austria/El Salvador (A4, Jul 4 in Brasília).",
  },
  {
    id: "UEFA",
    label: "UEFA",
    region: "Europe",
    totalSlots: 11,
    confirmedCount: 11,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "All 11 direct European spots are confirmed: Spain, Germany, France, and Denmark won League A groups, while England, Netherlands, Sweden, Italy, Norway, Iceland (debut), and Republic of Ireland won the Dec 5 play-offs. Austria (8th-ranked winner) enter the global play-offs.",
  },
  {
    id: "CONCACAF",
    label: "CONCACAF",
    region: "North, Central America & Caribbean",
    totalSlots: 4,
    confirmedCount: 4,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "Canada, Jamaica, Mexico, and the United States won the 4 direct spots at the 2026 CONCACAF W Championship in Texas. Canada beat Jamaica 3–1 in the Dec 5 Final, while El Salvador and Haiti advanced to the global play-offs.",
  },
  {
    id: "AFC",
    label: "AFC",
    region: "Asia",
    totalSlots: 6,
    confirmedCount: 6,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "All 6 direct Asian places are confirmed. Uzbekistan and Chinese Taipei competed in the Rabat preliminary play-off round (eliminated Dec 5).",
  },
  {
    id: "CAF",
    label: "CAF",
    region: "Africa",
    totalSlots: 4,
    confirmedCount: 4,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "Decided at the Women's Africa Cup of Nations (WAFCON), sending Algeria and Malawi to their first-ever Women's World Cup alongside Cameroon and Morocco. South Africa and Ghana entered the global play-offs.",
  },
  {
    id: "CONMEBOL",
    label: "CONMEBOL",
    region: "South America (excl. host)",
    totalSlots: 2,
    confirmedCount: 2,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "Argentina and Colombia secured South America's two direct spots alongside host nation Brazil. Venezuela advanced to the Feb 26, 2027 global play-off final in Rabat (Ecuador were eliminated in the Dec preliminary round).",
  },
  {
    id: "OFC",
    label: "OFC",
    region: "Oceania",
    totalSlots: 1,
    confirmedCount: 1,
    pendingCount: 0,
    status: "completed",
    decisionDateLabel: "Completed",
    details:
      "New Zealand claimed Oceania's direct spot; Papua New Guinea were eliminated in the Rabat preliminary play-off round on Dec 5.",
  },
  {
    id: "PLAYOFF",
    label: "Global Play-Offs",
    region: "Inter-Confederation Tournament",
    totalSlots: 3,
    confirmedCount: 0,
    pendingCount: 3,
    status: "scheduled",
    decisionDateLabel: "Feb 26, 2027 · Rabat",
    details:
      "Triple-header on Friday, Feb 26, 2027 at Mohammed VI Football Complex in Rabat, Morocco (local / UTC): 13:00 Path 2 (Venezuela vs. South Africa, Pitch 3) → Group D (D4) · 16:30 Path 1 (Austria vs. El Salvador, Pitch 2) → Group A (A4) · 20:00 Path 3 (Haiti vs. Ghana, Pitch 3) → Group E (E2).",
    activeContenders: [
      "Austria",
      "El Salvador",
      "Ghana",
      "Haiti",
      "South Africa",
      "Venezuela",
    ],
  },
];

/**
 * Completed UEFA Play-Offs Round 2 two-legged ties (1st legs Dec 1, 2026; 2nd legs Dec 5, 2026).
 * Top 7 ranked aggregate winners qualified directly; 8th winner (Austria) entered the global play-offs.
 */
export const WWC2027_UEFA_PLAYOFF_TIES: WwcUefaPlayoffTie[] = [
  {
    id: "eng-ukr",
    homeKey: "england",
    awayKey: "ukraine",
    homeSecondLeg: "England",
    homeCode: "gb-eng",
    awaySecondLeg: "Ukraine",
    awayCode: "ua",
    firstLegResult: "Ukraine 0–4 England",
    firstLegHomeGoals: 4,
    firstLegAwayGoals: 0,
    secondLegDate: "Dec 5 · Final",
    secondLegUtcIso: "2026-12-05T16:30:00Z",
    secondLegVenue: "Wembley Stadium, London",
    impactsTopPots: true,
    secondLegResult: "England 3–0 Ukraine",
    secondLegHomeGoals: 3,
    secondLegAwayGoals: 0,
    aggregateResult: "7–0",
    aggregateHomeGoals: 7,
    aggregateAwayGoals: 0,
    outcome: "qualified_direct",
  },
  {
    id: "ned-svn",
    homeKey: "netherlands",
    awayKey: "slovenia",
    homeSecondLeg: "Netherlands",
    homeCode: "nl",
    awaySecondLeg: "Slovenia",
    awayCode: "si",
    firstLegResult: "Slovenia 1–4 Netherlands",
    firstLegHomeGoals: 4,
    firstLegAwayGoals: 1,
    secondLegDate: "Dec 5 · Final",
    secondLegUtcIso: "2026-12-05T16:00:00Z",
    secondLegVenue: "Stadion Galgenwaard, Utrecht",
    impactsTopPots: true,
    secondLegResult: "Netherlands 3–0 Slovenia",
    secondLegHomeGoals: 3,
    secondLegAwayGoals: 0,
    aggregateResult: "7–1",
    aggregateHomeGoals: 7,
    aggregateAwayGoals: 1,
    outcome: "qualified_direct",
  },
  {
    id: "swe-sco",
    homeKey: "sweden",
    awayKey: "scotland",
    homeSecondLeg: "Sweden",
    homeCode: "se",
    awaySecondLeg: "Scotland",
    awayCode: "gb-sct",
    firstLegResult: "Scotland 0–2 Sweden",
    firstLegHomeGoals: 2,
    firstLegAwayGoals: 0,
    secondLegDate: "Dec 5 · Final",
    secondLegUtcIso: "2026-12-05T14:00:00Z",
    secondLegVenue: "3Arena, Stockholm",
    impactsTopPots: true,
    secondLegResult: "Sweden 0–1 Scotland",
    secondLegHomeGoals: 0,
    secondLegAwayGoals: 1,
    aggregateResult: "2–1",
    aggregateHomeGoals: 2,
    aggregateAwayGoals: 1,
    outcome: "qualified_direct",
  },
  {
    id: "ita-fin",
    homeKey: "italy",
    awayKey: "finland",
    homeSecondLeg: "Italy",
    homeCode: "it",
    awaySecondLeg: "Finland",
    awayCode: "fi",
    firstLegResult: "Finland 0–1 Italy",
    firstLegHomeGoals: 1,
    firstLegAwayGoals: 0,
    secondLegDate: "Dec 5 · Final",
    secondLegUtcIso: "2026-12-05T19:15:00Z",
    secondLegVenue: "Stadio Erasmo Iacovone, Taranto",
    impactsTopPots: true,
    secondLegResult: "Italy 2–0 Finland",
    secondLegHomeGoals: 2,
    secondLegAwayGoals: 0,
    aggregateResult: "3–0",
    aggregateHomeGoals: 3,
    aggregateAwayGoals: 0,
    outcome: "qualified_direct",
  },
  {
    id: "nor-wal",
    homeKey: "norway",
    awayKey: "wales",
    homeSecondLeg: "Norway",
    homeCode: "no",
    awaySecondLeg: "Wales",
    awayCode: "gb-wls",
    firstLegResult: "Wales 1–2 Norway",
    firstLegHomeGoals: 2,
    firstLegAwayGoals: 1,
    secondLegDate: "Dec 5 · Final",
    secondLegResult: "Norway 7–0 Wales",
    secondLegHomeGoals: 7,
    secondLegAwayGoals: 0,
    aggregateResult: "9–1",
    aggregateHomeGoals: 9,
    aggregateAwayGoals: 1,
    outcome: "qualified_direct",
  },
  {
    id: "isl-por",
    homeKey: "iceland",
    awayKey: "portugal",
    homeSecondLeg: "Iceland",
    homeCode: "is",
    awaySecondLeg: "Portugal",
    awayCode: "pt",
    firstLegResult: "Portugal 1–2 Iceland",
    firstLegHomeGoals: 2,
    firstLegAwayGoals: 1,
    secondLegDate: "Dec 5 · Final",
    secondLegResult: "Iceland 3–1 Portugal",
    secondLegHomeGoals: 3,
    secondLegAwayGoals: 1,
    aggregateResult: "5–2",
    aggregateHomeGoals: 5,
    aggregateAwayGoals: 2,
    outcome: "qualified_direct",
  },
  {
    id: "irl-pol",
    homeKey: "ireland",
    awayKey: "poland",
    homeSecondLeg: "Republic of Ireland",
    homeCode: "ie",
    awaySecondLeg: "Poland",
    awayCode: "pl",
    firstLegResult: "Poland 0–1 Rep. of Ireland",
    firstLegHomeGoals: 1,
    firstLegAwayGoals: 0,
    secondLegDate: "Dec 5 · Final",
    secondLegVenue: "Aviva Stadium, Dublin",
    secondLegResult: "Rep. of Ireland 2–0 Poland",
    secondLegHomeGoals: 2,
    secondLegAwayGoals: 0,
    aggregateResult: "3–0",
    aggregateHomeGoals: 3,
    aggregateAwayGoals: 0,
    outcome: "qualified_direct",
  },
  {
    id: "aut-sui",
    homeKey: "austria",
    awayKey: "switzerland",
    homeSecondLeg: "Austria",
    homeCode: "at",
    awaySecondLeg: "Switzerland",
    awayCode: "ch",
    firstLegResult: "Switzerland 0–1 Austria",
    firstLegHomeGoals: 1,
    firstLegAwayGoals: 0,
    secondLegDate: "Dec 5 · Final",
    secondLegResult: "Austria 1–1 Switzerland",
    secondLegHomeGoals: 1,
    secondLegAwayGoals: 1,
    aggregateResult: "2–1",
    aggregateHomeGoals: 2,
    aggregateAwayGoals: 1,
    outcome: "global_playoff",
  },
];

/**
 * Confirmed Pot 1 seeds based on the official December 7, 2026 FIFA/Coca-Cola Women's World Ranking.
 * Host Brazil occupy Position A1; Canada (#8) moved into Pot 1 ahead of Netherlands (#9) and Sweden (#10).
 */
export const WWC2027_PROJECTED_POT1: WwcProjectedPotEntry[] = [
  { team: "Brazil", code: "br", status: "Host · Locked A1", note: "FIFA #7 · Drawn Group A (A1) · Opens vs New Zealand (Jun 24)" },
  { team: "Spain", code: "es", status: "Qualified", note: "FIFA #1 · Defending champions · Drawn Group C (C1)" },
  { team: "England", code: "gb-eng", status: "Qualified", note: "FIFA #2 · Drawn Group B (B1) with Denmark, Colombia & Morocco" },
  { team: "Germany", code: "de", status: "Qualified", note: "FIFA #3 · 2× champions · Drawn Group E (E1) with Norway & South Korea" },
  { team: "United States", code: "us", status: "Qualified", note: "FIFA #4 · 4× champions · Drawn Group H (H1) with Sweden & Ireland" },
  { team: "Japan", code: "jp", status: "Qualified", note: "FIFA #5 · 2011 champions · Drawn Group G (G1) with Netherlands & Mexico" },
  { team: "France", code: "fr", status: "Qualified", note: "FIFA #6 · Drawn Group F (F1) with Iceland, Cameroon & Jamaica" },
  { team: "Canada", code: "ca", status: "Qualified", note: "FIFA #8 · CONCACAF W champions · Drawn Group D (D1) with Italy & China" },
];

export const WWC2027_STADIUMS: WwcStadium[] = [
  {
    slug: "maracana-rio-de-janeiro",
    name: "Estádio do Maracanã",
    officialTournamentName: "Maracanã Stadium",
    city: "Rio de Janeiro",
    state: "RJ",
    regionId: "southeast",
    lat: -22.9122,
    lon: -43.2302,
    capacity: 78838,
    keyMatches: "Opening Match: Brazil vs. New Zealand (Jun 24), Quarter-final, Semi-final & Final (Jul 25)",
    streetAddress: "Av. Pres. Castelo Branco, Portão 3 — Maracanã",
    postalCode: "20271-130",
    description:
      "Officially named Estádio Jornalista Mário Filho, Brazil's largest tournament stadium (78,838) stages 9 matches, led by the June 24 Group A opener (Brazil vs. New Zealand), England vs. Denmark (Jul 5), Quarter-Final #58, Semi-Final #62, and the July 25 Final.",
    womensFootballNote:
      "Hosted the 2016 Olympic Women's Football gold-medal final and Brazil's semi-final in front of more than 70,000 spectators.",
    image: "/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg",
    imageCredit: "Arne Müseler",
    imageLicense: "CC BY-SA 3.0",
    avgTempC: 23,
    avgLowC: 20,
    avgHighC: 26,
    humidityPct: 76,
    elevationM: 11,
    climateNote: "20–26°C · Mild coastal winter, low rainfall",
  },
  {
    slug: "arena-itaquera-sao-paulo",
    name: "Arena Itaquera (Neo Química Arena)",
    officialTournamentName: "São Paulo Stadium",
    city: "São Paulo",
    state: "SP",
    regionId: "southeast",
    lat: -23.5453,
    lon: -46.4743,
    capacity: 49205,
    keyMatches: "England vs. Morocco (Jun 25), Brazil vs. North Korea (Jun 29), USA vs. Ireland (Jul 4), QF, Semi-Final & Third-Place Match",
    streetAddress: "Av. Miguel Ignácio Curi, 111 — Artur Alvim",
    postalCode: "08295-005",
    description:
      "Listed by FIFA without corporate naming as Arena Itaquera (Corinthians' Neo Química Arena), eastern São Paulo's tight-touchline stadium hosts a tournament-high 10 matches, including Quarter-Final #60, Semi-Final #61, and the July 24 Third-Place Match.",
    womensFootballNote:
      "Home ground of Corinthians Feminino, whose matches regularly draw Brasileirão Feminino crowds above 40,000.",
    image: "/images/wwc2027/stadiums/arena-itaquera-sao-paulo.jpg",
    imageCredit: "Wikimedia Commons",
    imageLicense: "CC0 Public Domain",
    avgTempC: 18,
    avgLowC: 14,
    avgHighC: 23,
    humidityPct: 74,
    elevationM: 775,
    climateNote: "14–23°C · Cool, crisp evening football",
  },
  {
    slug: "mane-garrincha-brasilia",
    name: "Estádio Nacional Mané Garrincha",
    officialTournamentName: "Estádio Nacional de Brasília",
    city: "Brasília",
    state: "DF",
    regionId: "central-west",
    lat: -15.7835,
    lon: -47.8992,
    capacity: 72788,
    keyMatches: "Path 1 Winner vs. Brazil (Jul 4), Sweden vs. USA (Jul 8) & Round of 16",
    streetAddress: "SRPN — Asa Norte",
    postalCode: "70070-701",
    description:
      "Second-largest ground in the 2027 lineup by capacity, sitting in central Brasília at 1,120 m elevation with dry June–July weather.",
    womensFootballNote:
      "Hosted 2016 Olympic women's tournament fixtures along with senior Brazil women's internationals.",
    image: "/images/wwc2027/stadiums/mane-garrincha-brasilia.jpg",
    imageCredit: "Danilo Borges / Portal da Copa",
    imageLicense: "CC BY 3.0 BR",
    avgTempC: 21,
    avgLowC: 15,
    avgHighC: 26,
    humidityPct: 48,
    elevationM: 1120,
    climateNote: "15–26°C · Dry air, 1,120 m altitude",
  },
  {
    slug: "mineirao-belo-horizonte",
    name: "Estádio Mineirão",
    officialTournamentName: "Estádio Mineirão",
    city: "Belo Horizonte",
    state: "MG",
    regionId: "southeast",
    lat: -19.8659,
    lon: -43.9711,
    capacity: 61927,
    keyMatches: "Spain vs. Australia (Jun 26), England vs. Colombia (Jun 30), Norway vs. Germany (Jul 7), R16 & Quarter-Final (Jul 16)",
    streetAddress: "Av. Antônio Abrahão Caram, 1001 — São José",
    postalCode: "31275-000",
    description:
      "Belo Horizonte's 61,927-seat Pampulha venue hosts 8 fixtures — including Spain vs. Australia, England vs. Colombia, Norway vs. Germany, and Quarter-Final #57 — in mild, dry winter evenings.",
    womensFootballNote:
      "Hosted the 2016 Olympic women's quarter-final between Brazil and Australia (decided on penalties) and a semi-final.",
    image: "/images/wwc2027/stadiums/mineirao-belo-horizonte.jpg",
    imageCredit: "Governo Federal Brasileiro",
    imageLicense: "CC BY-SA 3.0",
    avgTempC: 20,
    avgLowC: 15,
    avgHighC: 25,
    humidityPct: 60,
    elevationM: 850,
    climateNote: "15–25°C · Mild, dry, 850 m elevation",
  },
  {
    slug: "arena-castelao-fortaleza",
    name: "Arena Castelão",
    officialTournamentName: "Estádio Castelão",
    city: "Fortaleza",
    state: "CE",
    regionId: "northeast",
    lat: -3.8072,
    lon: -38.5224,
    capacity: 63903,
    keyMatches: "Group stage, Round of 16 & Quarter-final (Jul 17)",
    streetAddress: "Av. Alberto Craveiro, 2901 — Castelão",
    postalCode: "60861-211",
    description:
      "Fortaleza's 63,903-seat ground is the largest host venue in northeastern Brazil and brings warm, humid coastal weather during group play.",
    womensFootballNote:
      "One of three northeastern host grounds bringing senior FIFA women's tournament fixtures to Ceará.",
    image: "/images/wwc2027/stadiums/arena-castelao-fortaleza.jpg",
    imageCredit: "Brazilian Government",
    imageLicense: "CC BY 3.0 BR",
    avgTempC: 29,
    avgLowC: 24,
    avgHighC: 31,
    humidityPct: 79,
    elevationM: 28,
    climateNote: "24–31°C · Warm tropical coastal breeze",
  },
  {
    slug: "beira-rio-porto-alegre",
    name: "Estádio Beira-Rio",
    officialTournamentName: "Estádio Beira-Rio",
    city: "Porto Alegre",
    state: "RS",
    regionId: "south",
    lat: -30.0655,
    lon: -51.2361,
    capacity: 50842,
    keyMatches: "USA vs. Philippines (Jun 28), France vs. Cameroon (Jul 3), Philippines vs. Ireland (Jul 8) & Round of 16 (Jul 12)",
    streetAddress: "Av. Padre Cacique, 891 — Praia de Belas",
    postalCode: "90810-240",
    description:
      "Set beside Lake Guaíba in Porto Alegre, Beira-Rio is the coolest venue of the eight (10–19°C in June–July) and hosts 7 matches, including two Philippines Group H fixtures and Round of 16 Match #53.",
    womensFootballNote:
      "Home stadium of Internacional Feminino and a regular host for women's domestic knockout matches in Rio Grande do Sul.",
    image: "/images/wwc2027/stadiums/beira-rio-porto-alegre.jpg",
    imageCredit: "Luciano Lanes / PMPA",
    imageLicense: "CC BY",
    avgTempC: 14,
    avgLowC: 10,
    avgHighC: 19,
    humidityPct: 81,
    elevationM: 10,
    climateNote: "10–19°C · Coolest venue (austral winter)",
  },
  {
    slug: "arena-de-pernambuco-recife",
    name: "Arena de Pernambuco",
    officialTournamentName: "Arena de Pernambuco",
    city: "Recife",
    state: "PE",
    regionId: "northeast",
    lat: -8.0406,
    lon: -35.0082,
    capacity: 44300,
    keyMatches: "Path 1 Winner vs. New Zealand (Jun 29), Group stage & Round of 16",
    streetAddress: "Av. Deus é Fiel, 1 — Penedo, São Lourenço da Mata",
    postalCode: "54710-010",
    description:
      "Built for the 2014 World Cup in São Lourenço da Mata outside Recife, this 44,300-seat ground is the most compact stadium of the eight.",
    womensFootballNote:
      "Previously hosted senior Brazil women's national team internationals in Pernambuco.",
    image: "/images/wwc2027/stadiums/arena-de-pernambuco-recife.jpg",
    imageCredit: "Arne Müseler",
    imageLicense: "CC BY-SA 3.0",
    avgTempC: 26,
    avgLowC: 22,
    avgHighC: 29,
    humidityPct: 83,
    elevationM: 35,
    climateNote: "22–29°C · Humid tropical, passing showers",
  },
  {
    slug: "arena-fonte-nova-salvador",
    name: "Arena Fonte Nova",
    officialTournamentName: "Arena Fonte Nova",
    city: "Salvador",
    state: "BA",
    regionId: "northeast",
    lat: -12.9788,
    lon: -38.5044,
    capacity: 47915,
    keyMatches: "North Korea vs. Path 1 (Jun 25) & New Zealand vs. North Korea (Jul 4), Group stage & Round of 16",
    streetAddress: "Ladeira da Fonte das Pedras — Nazaré",
    postalCode: "40050-565",
    description:
      "Located next to Dique do Tororó in central Salvador, Fonte Nova has an open-ended horseshoe layout facing the lagoon.",
    womensFootballNote:
      "Hosted 2016 Olympic women's football matches in Salvador, home state of seven-time World Cup midfielder Formiga.",
    image: "/images/wwc2027/stadiums/arena-fonte-nova-salvador.jpg",
    imageCredit: "Faquini / Portal da Copa",
    imageLicense: "CC BY 3.0 BR",
    avgTempC: 25,
    avgLowC: 22,
    avgHighC: 28,
    humidityPct: 80,
    elevationM: 18,
    climateNote: "22–28°C · Warm Atlantic trade winds",
  },
];

export const WWC2027_MILESTONES: WwcMilestone[] = [
  {
    id: "uefa-rabat-finish",
    dateIso: "2026-12-05",
    displayDate: "December 5, 2026 · Completed",
    title: "UEFA Play-Offs & Rabat Round Completed (29 of 32 Teams)",
    location: "Europe, Houston & Rabat",
    summary:
      "England, Netherlands, Sweden, Italy, Norway, Iceland (debut), and Republic of Ireland claimed Europe's final 7 direct spots. Ghana, South Africa, and Austria completed the 6-team global play-offs, while Canada beat Jamaica 3–1 in the CONCACAF Final.",
    status: "completed",
  },
  {
    id: "fifa-ranking-pots",
    dateIso: "2026-12-07",
    displayDate: "December 7, 2026 · Completed",
    title: "FIFA Women's World Ranking Published (Draw Pots Confirmed)",
    location: "FIFA",
    summary:
      "Published Dec 7: Spain (#1), England (#2), Germany (#3), USA (#4), Japan (#5), France (#6), hosts Brazil (#7, A1), and Canada (#8) make up Pot 1. Netherlands (#9) and Sweden (#10) lead Pot 2; Jamaica (#35) moved into Pot 3 and Philippines (#39) into Pot 4.",
    status: "completed",
  },
  {
    id: "playoff-draw",
    dateIso: "2026-12-10",
    timeBrt: "11:00:00",
    displayDate: "December 10, 2026 · Completed",
    title: "Global Play-Off Tournament Draw Completed",
    location: "Rio de Janeiro, Brazil",
    summary:
      "Drawn Dec 10 in Rio: Path 1 Austria vs. El Salvador · Path 2 Venezuela vs. South Africa · Path 3 Haiti vs. Ghana (single-match triple-header on Friday, Feb 26, 2027 in Rabat, Morocco; dual-confederation limits locked for Pot 4).",
    status: "completed",
  },
  {
    id: "final-draw",
    dateIso: "2026-12-11",
    timeBrt: "13:30:00",
    displayDate: "December 11, 2026 · Completed",
    title: "Final Group Stage Draw Completed (Groups A–H Confirmed)",
    location: "Museum of Modern Art (MAM Rio), Rio de Janeiro",
    summary:
      "Drawn Dec 11 at MAM Rio: hosts Brazil open against New Zealand on June 24 at the Maracanã (Group A with North Korea & Path 1), while defending champions Spain lead Group C alongside Australia, Malawi, and Argentina, and USA meet Sweden, Republic of Ireland, and Philippines in Group H.",
    status: "completed",
  },
  {
    id: "visa-presale",
    dateIso: "2026-12-14",
    timeBrt: "10:00:00",
    displayDate: "December 14–21, 2026 · Completed",
    title: "Exclusive Visa Presale Completed (1,097,053 Total Tickets Sold)",
    location: "FIFA.com/tickets",
    summary:
      "Closed Dec 21 (06:00 BRT / 10:00 CET) after 400,000+ opening-day sales pushed overall tournament sales across Phase 1 (596,521), Visa Presale, and Hospitality to 1,097,053 seats (Maracanã Opener & Final Visa allocations sold out in 70 minutes).",
    status: "completed",
  },
  {
    id: "phase3-general-sales",
    dateIso: "2026-12-21",
    timeBrt: "10:00:00",
    displayDate: "Dec 21, 2026 – Mar 23, 2027 · Open Now",
    title: "Phase 3 General Public Sales & PMA Supporter Tickets Open Now",
    location: "FIFA.com/tickets",
    summary:
      "Open from Dec 21 (10:00 BRT / 14:00 CET) across all valid payment methods (+ PIX in Brazil) with additional inventory for all 64 matches, including the Maracanã Opener and Final (from BRL 30 / ~$5). PMA Supporter Tickets for qualified teams run Dec 21 – Jan 27, 2027.",
    status: "active",
  },
  {
    id: "playoff-tournament",
    dateIso: "2027-02-26",
    displayDate: "Friday, February 26, 2027",
    title: "Global Play-Off Finals in Rabat (Final 3 Spots)",
    location: "Mohammed VI Football Complex, Rabat, Morocco",
    summary:
      "Back-to-back single-match finals on Friday, Feb 26, 2027 in Rabat (local / UTC): 13:00 Path 2 (Venezuela vs. South Africa, Pitch 3 → Group D, D4), 16:30 Path 1 (Austria vs. El Salvador, Pitch 2 → Group A, A4), and 20:00 Path 3 (Haiti vs. Ghana, Pitch 3 → Group E, E2).",
    status: "upcoming",
  },
  {
    id: "opening-match",
    dateIso: "2027-06-24",
    displayDate: "June 24, 2027",
    title: "Opening Match: Brazil vs. New Zealand at Maracanã",
    location: "Rio de Janeiro, Brazil",
    summary:
      "Host nation Brazil (A1) kick off South America's first FIFA Women's World Cup against New Zealand (A2) at Estádio do Maracanã.",
    status: "upcoming",
  },
  {
    id: "final-match",
    dateIso: "2027-07-25",
    displayDate: "July 25, 2027",
    title: "2027 FIFA Women's World Cup Final",
    location: "Estádio do Maracanã, Rio de Janeiro",
    summary:
      "Match 64 decides the 2027 FIFA Women's World Cup champion at the Maracanã.",
    status: "upcoming",
  },
];
