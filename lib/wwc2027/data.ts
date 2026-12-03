/**
 * Verified official facts for the 2027 FIFA Women's World Cup (Brazil),
 * accurate as of December 3, 2026.
 *
 * Data integrity rule: never invent unplayed group assignments, kickoff times,
 * or pending qualifiers. Pending slots explicitly carry their official
 * confirmation dates (Dec 5, 2026 / Dec 11, 2026 / Feb–Mar 2027).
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
  homeSecondLeg: string;
  homeCode: string;
  awaySecondLeg: string;
  awayCode: string;
  firstLegResult: string;
  secondLegDate: string;
  secondLegVenue?: string;
}

export interface WwcProjectedPotEntry {
  team: string;
  code: string;
  status: "Host · Locked A1" | "Qualified" | "UEFA Dec 5 Play-Off";
  note: string;
}

export interface WwcStadium {
  slug: string;
  name: string;
  officialTournamentName: string;
  city: string;
  state: string;
  capacity: number;
  keyMatches: string;
  streetAddress: string;
  postalCode: string;
  description: string;
  womensFootballNote: string;
}

export interface WwcMilestone {
  id: string;
  dateIso: string; // YYYY-MM-DD
  timeBrt?: string; // HH:MM:SS in America/Sao_Paulo when officially announced
  displayDate: string;
  title: string;
  location: string;
  summary: string;
  status: "upcoming" | "active";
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
  openerTimeBrt: "17:00:00",
  openerUtcIso: "2027-06-24T20:00:00Z",
  drawVenue: "Museum of Modern Art (MAM Rio), Rio de Janeiro",
  registryUpdatedDate: "2026-12-03",
  registryUpdatedDisplay: "December 3, 2026",
} as const;

/**
 * 22 teams officially confirmed as of December 3, 2026 (10 slots remaining:
 * 7 UEFA direct spots on Dec 5 + 3 Inter-Confederation Play-Off spots in Feb–Mar 2027).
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

  // UEFA — Europe (4/11 direct confirmed; 7 decided Dec 5, 2026)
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
      "Brazil qualify automatically as tournament hosts and are locked into Pot 1, Group A (Position A1) for the Maracanã opener.",
  },
  {
    id: "UEFA",
    label: "UEFA",
    region: "Europe",
    totalSlots: 11,
    confirmedCount: 4,
    pendingCount: 7,
    status: "in_progress",
    decisionDateLabel: "Dec 5, 2026",
    details:
      "Spain, Germany, France, and Denmark qualified directly as League A group winners. Eight two-legged Round 2 play-off ties finish December 5, 2026: the 7 highest-ranked winners go straight to Brazil, while the 8th winner enters the global play-offs.",
    activeContenders: [
      "England",
      "Ukraine",
      "Netherlands",
      "Slovenia",
      "Sweden",
      "Scotland",
      "Italy",
      "Finland",
      "Norway",
      "Wales",
      "Iceland",
      "Portugal",
      "Austria",
      "Switzerland",
      "Republic of Ireland",
      "Poland",
    ],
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
      "All 4 direct spots were clinched via the 2026 CONCACAF W Championship quarterfinals in Texas by Canada, Jamaica, Mexico, and the United States. Canada play Jamaica in the Dec 5 Final (after Jamaica's historic 1–0 semi-final upset of the USA), while El Salvador and Haiti won the Dec 2 play-ins to reach the global play-offs.",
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
      "All 6 direct Asian places are locked in. Uzbekistan and Chinese Taipei moved on to the Rabat preliminary round of the global play-offs.",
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
      "Argentina and Colombia secured South America's two direct spots alongside host nation Brazil. Ecuador and Venezuela reached the global play-off pathway.",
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
      "New Zealand claimed Oceania's direct spot; Papua New Guinea moved into the global play-off preliminary round in Rabat.",
  },
  {
    id: "PLAYOFF",
    label: "Global Play-Offs",
    region: "Inter-Confederation Tournament",
    totalSlots: 3,
    confirmedCount: 0,
    pendingCount: 3,
    status: "scheduled",
    decisionDateLabel: "Feb 23 – Mar 6, 2027",
    details:
      "Last-chance pathway for the final 3 tickets to Brazil. Six nations (Chinese Taipei, Ecuador, Ghana, Papua New Guinea, South Africa, Uzbekistan) play a preliminary mini-tournament in Rabat through Dec 5 for 2 places in the final play-off phase alongside El Salvador, Haiti, Venezuela, and the 8th UEFA Round 2 winner.",
    activeContenders: [
      "El Salvador (final phase)",
      "Haiti (final phase)",
      "Venezuela (final phase)",
      "South Africa",
      "Ghana",
      "Chinese Taipei",
      "Ecuador",
      "Uzbekistan",
      "Papua New Guinea",
      "8th UEFA Play-Off winner",
    ],
  },
];

/**
 * Verified UEFA Play-Offs Round 2 two-legged ties (1st legs Dec 1, 2026; 2nd legs Dec 5, 2026).
 * Top 7 ranked aggregate winners qualify directly; 8th winner enters the global play-offs.
 */
export const WWC2027_UEFA_PLAYOFF_TIES: WwcUefaPlayoffTie[] = [
  {
    id: "eng-ukr",
    homeSecondLeg: "England",
    homeCode: "gb-eng",
    awaySecondLeg: "Ukraine",
    awayCode: "ua",
    firstLegResult: "Ukraine 0–4 England",
    secondLegDate: "Dec 5 · 4:30 PM GMT",
    secondLegVenue: "Wembley Stadium, London",
  },
  {
    id: "ned-svn",
    homeSecondLeg: "Netherlands",
    homeCode: "nl",
    awaySecondLeg: "Slovenia",
    awayCode: "si",
    firstLegResult: "Slovenia 1–4 Netherlands",
    secondLegDate: "Dec 5 · 5:00 PM CET",
    secondLegVenue: "Stadion Galgenwaard, Utrecht",
  },
  {
    id: "swe-sco",
    homeSecondLeg: "Sweden",
    homeCode: "se",
    awaySecondLeg: "Scotland",
    awayCode: "gb-sct",
    firstLegResult: "Scotland 0–2 Sweden",
    secondLegDate: "Dec 5 · 3:00 PM CET",
    secondLegVenue: "3Arena, Stockholm",
  },
  {
    id: "ita-fin",
    homeSecondLeg: "Italy",
    homeCode: "it",
    awaySecondLeg: "Finland",
    awayCode: "fi",
    firstLegResult: "Finland 0–1 Italy",
    secondLegDate: "Dec 5 · 8:15 PM CET",
    secondLegVenue: "Stadio Erasmo Iacovone, Taranto",
  },
  {
    id: "nor-wal",
    homeSecondLeg: "Norway",
    homeCode: "no",
    awaySecondLeg: "Wales",
    awayCode: "gb-wls",
    firstLegResult: "Wales 1–2 Norway",
    secondLegDate: "Dec 5, 2026",
  },
  {
    id: "isl-por",
    homeSecondLeg: "Iceland",
    homeCode: "is",
    awaySecondLeg: "Portugal",
    awayCode: "pt",
    firstLegResult: "Portugal 1–2 Iceland",
    secondLegDate: "Dec 5, 2026",
  },
  {
    id: "aut-sui",
    homeSecondLeg: "Austria",
    homeCode: "at",
    awaySecondLeg: "Switzerland",
    awayCode: "ch",
    firstLegResult: "Switzerland 0–1 Austria",
    secondLegDate: "Dec 5, 2026",
  },
  {
    id: "irl-pol",
    homeSecondLeg: "Republic of Ireland",
    homeCode: "ie",
    awaySecondLeg: "Poland",
    awayCode: "pl",
    firstLegResult: "Poland 0–1 Rep. of Ireland",
    secondLegDate: "Dec 5, 2026",
  },
];

/**
 * Projected Pot 1 contenders based on late-2026 FIFA Women's World Ranking.
 * Official pots lock ONLY when FIFA publishes the December 7, 2026 ranking.
 */
export const WWC2027_PROJECTED_POT1: WwcProjectedPotEntry[] = [
  { team: "Brazil", code: "br", status: "Host · Locked A1", note: "Automatic Pot 1 top seed in Group A" },
  { team: "Spain", code: "es", status: "Qualified", note: "Defending champions · Top-ranked UEFA side" },
  { team: "United States", code: "us", status: "Qualified", note: "4× champions · Qualified via CONCACAF" },
  { team: "Germany", code: "de", status: "Qualified", note: "2× champions · UEFA League A winner" },
  { team: "Japan", code: "jp", status: "Qualified", note: "2011 champions · Top-ranked Asian side" },
  { team: "France", code: "fr", status: "Qualified", note: "UEFA League A winner" },
  { team: "England", code: "gb-eng", status: "UEFA Dec 5 Play-Off", note: "Lead Ukraine 4–0 entering Wembley 2nd leg" },
  { team: "Sweden", code: "se", status: "UEFA Dec 5 Play-Off", note: "Lead Scotland 2–0 (Canada next in line if upset)" },
];

export const WWC2027_STADIUMS: WwcStadium[] = [
  {
    slug: "maracana-rio-de-janeiro",
    name: "Estádio do Maracanã",
    officialTournamentName: "Maracanã Stadium",
    city: "Rio de Janeiro",
    state: "RJ",
    capacity: 78838,
    keyMatches: "Opening Match (Jun 24), Semi-final, Final (Jul 25)",
    streetAddress: "Av. Pres. Castelo Branco, Portão 3 — Maracanã",
    postalCode: "20271-130",
    description:
      "Rio's cathedral of football sets the stage for Brazil's June 24 tournament opener and the July 25 Women's World Cup Final.",
    womensFootballNote:
      "Hosted the 2016 Olympic Women's Football gold-medal match and Marta's dramatic Rio semi-final in front of over 70,000 fans.",
  },
  {
    slug: "arena-itaquera-sao-paulo",
    name: "Arena Itaquera (Neo Química Arena)",
    officialTournamentName: "São Paulo Stadium",
    city: "São Paulo",
    state: "SP",
    capacity: 49205,
    keyMatches: "Group stage, Semi-final, Third-place Match",
    streetAddress: "Av. Miguel Ignácio Curi, 111 — Artur Alvim",
    postalCode: "08295-005",
    description:
      "São Paulo's modern eastern arena stages a marquee semi-final and the third-place playoff with steep, noisy stands close to the pitch.",
    womensFootballNote:
      "Home of South American powerhouse Corinthians Feminino, regularly setting Brasileirão Feminino attendance records above 40,000.",
  },
  {
    slug: "mane-garrincha-brasilia",
    name: "Estádio Nacional Mané Garrincha",
    officialTournamentName: "Estádio Nacional de Brasília",
    city: "Brasília",
    state: "DF",
    capacity: 72788,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "SRPN — Asa Norte",
    postalCode: "70070-701",
    description:
      "Brazil's second-largest tournament venue brings major group-stage and knockout clashes to the nation's central highlands capital.",
    womensFootballNote:
      "Previously staged 2016 Olympic women's football matches and high-profile Seleção Feminina friendlies.",
  },
  {
    slug: "mineirao-belo-horizonte",
    name: "Estádio Mineirão",
    officialTournamentName: "Estádio Mineirão",
    city: "Belo Horizonte",
    state: "MG",
    capacity: 61927,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "Av. Antônio Abrahão Caram, 1001 — São José",
    postalCode: "31275-000",
    description:
      "Minas Gerais' famous bowl offers crisp sightlines, cool winter evenings, and passionate local support in southeastern Brazil.",
    womensFootballNote:
      "Staged both the 2016 Olympic women's semi-final and unforgettable quarterfinal drama between Brazil and Australia.",
  },
  {
    slug: "arena-castelao-fortaleza",
    name: "Arena Castelão",
    officialTournamentName: "Estádio Castelão",
    city: "Fortaleza",
    state: "CE",
    capacity: 63903,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "Av. Alberto Craveiro, 2901 — Castelão",
    postalCode: "60861-211",
    description:
      "Ceará's coastal fortress pairs tropical warmth with one of the loudest matchday atmospheres in northeastern Brazil.",
    womensFootballNote:
      "Anchors the Northeast football heartland, bringing top-tier international women's football to Fortaleza.",
  },
  {
    slug: "beira-rio-porto-alegre",
    name: "Estádio Beira-Rio",
    officialTournamentName: "Estádio Beira-Rio",
    city: "Porto Alegre",
    state: "RS",
    capacity: 50842,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "Av. Padre Cacique, 891 — Praia de Belas",
    postalCode: "90810-240",
    description:
      "Set along the Guaíba waterfront in southern Brazil, Beira-Rio delivers crisp southern-hemisphere winter conditions for high-tempo matches.",
    womensFootballNote:
      "Home ground of Internacional Feminino and a cornerstone of women's club growth in Rio Grande do Sul.",
  },
  {
    slug: "arena-de-pernambuco-recife",
    name: "Arena de Pernambuco",
    officialTournamentName: "Arena de Pernambuco",
    city: "Recife",
    state: "PE",
    capacity: 44300,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "Av. Deus é Fiel, 1 — Penedo, São Lourenço da Mata",
    postalCode: "54710-010",
    description:
      "Greater Recife's compact, purpose-built football arena brings fans right over the touchline on Brazil's Atlantic coast.",
    womensFootballNote:
      "Previously hosted Seleção Feminina international fixtures in Pernambuco, one of Brazil's most passionate football states.",
  },
  {
    slug: "arena-fonte-nova-salvador",
    name: "Arena Fonte Nova",
    officialTournamentName: "Arena Fonte Nova",
    city: "Salvador",
    state: "BA",
    capacity: 47915,
    keyMatches: "Group stage & Knockout matches",
    streetAddress: "Ladeira da Fonte das Pedras — Nazaré",
    postalCode: "40050-565",
    description:
      "Overlooking the Dique do Tororó in Bahia's historic capital, Fonte Nova offers an open-end horseshoe design and iconic carnival-like support.",
    womensFootballNote:
      "Hosted multiple 2016 Olympic women's football fixtures and sits in the Northeast region that raised Brazilian legend Formiga.",
  },
];

export const WWC2027_MILESTONES: WwcMilestone[] = [
  {
    id: "uefa-rabat-finish",
    dateIso: "2026-12-05",
    displayDate: "December 5, 2026",
    title: "UEFA Play-Offs & Rabat Preliminary Conclude (29 of 32 Teams)",
    location: "Europe, Houston & Rabat",
    summary:
      "Seven more direct European spots are decided across eight UEFA Round 2 second legs (including England at Wembley, Netherlands, Sweden & Italy), while Rabat's preliminary round picks two global play-off finalists and Canada face Jamaica in the CONCACAF W Championship Final.",
    status: "active",
  },
  {
    id: "fifa-ranking-pots",
    dateIso: "2026-12-07",
    displayDate: "December 7, 2026",
    title: "FIFA Women's World Ranking Published (Draw Pots Lock)",
    location: "FIFA",
    summary:
      "The December 7 FIFA/Coca-Cola Women's World Ranking locks Pots 1–4 for the Final Draw, with host Brazil automatically seeded in Pot 1, Group A (Position A1).",
    status: "upcoming",
  },
  {
    id: "playoff-draw",
    dateIso: "2026-12-10",
    timeBrt: "11:00:00",
    displayDate: "Dec 10, 2026 · 11:00 AM BRT (9:00 AM ET / 2:00 PM GMT)",
    title: "Global Play-Off Tournament Draw",
    location: "Rio de Janeiro, Brazil",
    summary:
      "Sets the bracket paths for the February–March 2027 Inter-Confederation Play-Off Tournament deciding the final 3 global qualifiers.",
    status: "upcoming",
  },
  {
    id: "final-draw",
    dateIso: "2026-12-11",
    timeBrt: "13:30:00",
    displayDate: "Dec 11, 2026 · 1:30 PM BRT (11:30 AM ET / 4:30 PM GMT)",
    title: "2027 Women's World Cup Final Group Stage Draw",
    location: "Museum of Modern Art (MAM Rio), Rio de Janeiro",
    summary:
      "Draws all 32 teams (29 confirmed + 3 global play-off placeholders in Pot 4) into Groups A–H live on FIFA+, unlocking the full 64-match schedule and local kickoff times.",
    status: "upcoming",
  },
  {
    id: "playoff-tournament",
    dateIso: "2027-02-23",
    displayDate: "February 23 – March 6, 2027",
    title: "Global Play-Off Final Phase (Final 3 Spots)",
    location: "Host venues announced by FIFA",
    summary:
      "The last 3 places in Brazil are won on the pitch, completing the 32-nation field before June kickoff.",
    status: "upcoming",
  },
  {
    id: "opening-match",
    dateIso: "2027-06-24",
    displayDate: "June 24, 2027",
    title: "Opening Match at Estádio do Maracanã",
    location: "Rio de Janeiro, Brazil",
    summary:
      "Host nation Brazil kick off South America's first FIFA Women's World Cup in Rio de Janeiro.",
    status: "upcoming",
  },
  {
    id: "final-match",
    dateIso: "2027-07-25",
    displayDate: "July 25, 2027",
    title: "2027 FIFA Women's World Cup Final",
    location: "Estádio do Maracanã, Rio de Janeiro",
    summary:
      "Match 64 crowns the 2027 FIFA Women's World Cup champion at the Maracanã.",
    status: "upcoming",
  },
];
