import type { SimGroupLetter } from "@/lib/wwc2027/drawSimulator";

export interface WwcPastFinal {
  year: number;
  hostLabel: string;
  hostCodes: readonly string[];
  teamsCount: number;
  champion: string;
  championKey: string;
  championCode: string;
  score: string;
  runnerUp: string;
  runnerUpKey: string;
  runnerUpCode: string;
  thirdPlace: string;
  thirdPlaceCode: string;
  thirdPlaceDetail: string;
  venue: string;
  attendance: number;
  goldenBall: string;
  goldenBoot: string;
  bestGoalkeeper: string;
  note: string;
}

export interface WwcNationSummary {
  nation: string;
  teamKey: string;
  code: string;
  titles: number;
  titleYears: string;
  runnersUp: number;
  runnerUpYears: string;
  thirdPlaces: number;
  group2027: SimGroupLetter;
  slot2027: string;
}

export interface WwcFlagRef {
  code: string;
  name: string;
}

export interface WwcKitPortrait {
  name: string;
  nation: string;
  flag: WwcFlagRef;
  role: string;
  src: string;
  alt: string;
  objectPos: string;
}

export interface WwcChampionFixtureRow {
  dateTime: string;
  matchup: string;
  venue: string;
  opponentFlags: readonly WwcFlagRef[];
  playoffTag?: string;
}

export interface WwcChampion2027Card {
  id: string;
  teamName: string;
  code: string;
  flags: readonly WwcFlagRef[];
  badge: string;
  titlesLabel: string;
  fifaRankLabel: string;
  groupLabel: string;
  groupAnchor: SimGroupLetter;
  portrait: {
    src: string;
    alt: string;
    objectPos: string;
  };
  groupFixtures: readonly string[];
  fixtures: readonly WwcChampionFixtureRow[];
  r16Path: string;
  storyline: string;
  featuredFullWidth?: boolean;
}

export interface WwcRecordStat {
  label: string;
  value: string;
  detail: string;
  flags: readonly WwcFlagRef[];
}

export interface WwcWinnersFaqItem {
  q: string;
  a: string;
}

export const WWC_PAST_FINALS: readonly WwcPastFinal[] = [
  {
    year: 1991,
    hostLabel: "China PR",
    hostCodes: ["cn"],
    teamsCount: 12,
    champion: "United States",
    championKey: "united-states",
    championCode: "us",
    score: "2–1",
    runnerUp: "Norway",
    runnerUpKey: "norway",
    runnerUpCode: "no",
    thirdPlace: "Sweden",
    thirdPlaceCode: "se",
    thirdPlaceDetail: "4–0 vs Germany",
    venue: "Tianhe Stadium, Guangzhou",
    attendance: 63000,
    goldenBall: "Carin Jennings (USA)",
    goldenBoot: "Michelle Akers (USA, 10)",
    bestGoalkeeper: "— (awarded from 1999)",
    note: "Michelle Akers scored twice (20', 78') to seal the inaugural title; her 10 goals remain the single-tournament record.",
  },
  {
    year: 1995,
    hostLabel: "Sweden",
    hostCodes: ["se"],
    teamsCount: 12,
    champion: "Norway",
    championKey: "norway",
    championCode: "no",
    score: "2–0",
    runnerUp: "Germany",
    runnerUpKey: "germany",
    runnerUpCode: "de",
    thirdPlace: "United States",
    thirdPlaceCode: "us",
    thirdPlaceDetail: "2–0 vs China PR",
    venue: "Råsunda Stadium, Solna",
    attendance: 17158,
    goldenBall: "Hege Riise (Norway)",
    goldenBoot: "Ann-Kristin Aarønes (Norway, 6)",
    bestGoalkeeper: "— (awarded from 1999)",
    note: "First-half strikes from Hege Riise (37') and Marianne Pettersen (40') crowned Europe's first Women's World Cup champions.",
  },
  {
    year: 1999,
    hostLabel: "United States",
    hostCodes: ["us"],
    teamsCount: 16,
    champion: "United States",
    championKey: "united-states",
    championCode: "us",
    score: "0–0 (a.e.t., 5–4 pens)",
    runnerUp: "China PR",
    runnerUpKey: "china",
    runnerUpCode: "cn",
    thirdPlace: "Brazil",
    thirdPlaceCode: "br",
    thirdPlaceDetail: "0–0, 5–4 pens vs Norway",
    venue: "Rose Bowl, Pasadena",
    attendance: 90185,
    goldenBall: "Sun Wen (China PR)",
    goldenBoot: "Sun Wen (CHN) & Sissi (BRA), 7 (shared)",
    bestGoalkeeper: "Briana Scurry (USA) & Gao Hong (CHN) — All-Star GK",
    note: "Highest single-match crowd in Women's World Cup history (90,185); Brazil claimed their first World Cup podium in third place.",
  },
  {
    year: 2003,
    hostLabel: "United States",
    hostCodes: ["us"],
    teamsCount: 16,
    champion: "Germany",
    championKey: "germany",
    championCode: "de",
    score: "2–1 (a.e.t., golden goal)",
    runnerUp: "Sweden",
    runnerUpKey: "sweden",
    runnerUpCode: "se",
    thirdPlace: "United States",
    thirdPlaceCode: "us",
    thirdPlaceDetail: "3–1 vs Canada",
    venue: "Home Depot Center, Carson",
    attendance: 26137,
    goldenBall: "Birgit Prinz (Germany)",
    goldenBoot: "Birgit Prinz (Germany, 7)",
    bestGoalkeeper: "Silke Rottenberg (Germany)",
    note: "Nia Künzer's 98th-minute headed golden goal decided the only golden-goal final in FIFA World Cup history.",
  },
  {
    year: 2007,
    hostLabel: "China PR",
    hostCodes: ["cn"],
    teamsCount: 16,
    champion: "Germany",
    championKey: "germany",
    championCode: "de",
    score: "2–0",
    runnerUp: "Brazil",
    runnerUpKey: "brazil",
    runnerUpCode: "br",
    thirdPlace: "United States",
    thirdPlaceCode: "us",
    thirdPlaceDetail: "4–1 vs Norway",
    venue: "Hongkou Football Stadium, Shanghai",
    attendance: 31000,
    goldenBall: "Marta (Brazil)",
    goldenBoot: "Marta (Brazil, 7)",
    bestGoalkeeper: "Nadine Angerer (Germany)",
    note: "Germany defended the trophy without conceding a goal all tournament (21–0 across 6 games); Marta swept Golden Ball and Golden Boot in Brazil's first final.",
  },
  {
    year: 2011,
    hostLabel: "Germany",
    hostCodes: ["de"],
    teamsCount: 16,
    champion: "Japan",
    championKey: "japan",
    championCode: "jp",
    score: "2–2 (a.e.t., 3–1 pens)",
    runnerUp: "United States",
    runnerUpKey: "united-states",
    runnerUpCode: "us",
    thirdPlace: "Sweden",
    thirdPlaceCode: "se",
    thirdPlaceDetail: "2–1 vs France",
    venue: "Waldstadion, Frankfurt",
    attendance: 48817,
    goldenBall: "Homare Sawa (Japan)",
    goldenBoot: "Homare Sawa (Japan, 5)",
    bestGoalkeeper: "Hope Solo (USA)",
    note: "Homare Sawa's 117th-minute equalizer forced penalties as Nadeshiko Japan became Asia's first senior FIFA World Cup champions.",
  },
  {
    year: 2015,
    hostLabel: "Canada",
    hostCodes: ["ca"],
    teamsCount: 24,
    champion: "United States",
    championKey: "united-states",
    championCode: "us",
    score: "5–2",
    runnerUp: "Japan",
    runnerUpKey: "japan",
    runnerUpCode: "jp",
    thirdPlace: "England",
    thirdPlaceCode: "gb-eng",
    thirdPlaceDetail: "1–0 a.e.t. vs Germany",
    venue: "BC Place, Vancouver",
    attendance: 53341,
    goldenBall: "Carli Lloyd (USA)",
    goldenBoot: "Célia Šašić (Germany, 6)",
    bestGoalkeeper: "Hope Solo (USA)",
    note: "Expanded to 24 teams; Carli Lloyd struck a 16-minute opening hat-trick, including a halfway-line lob, in the highest-scoring final.",
  },
  {
    year: 2019,
    hostLabel: "France",
    hostCodes: ["fr"],
    teamsCount: 24,
    champion: "United States",
    championKey: "united-states",
    championCode: "us",
    score: "2–0",
    runnerUp: "Netherlands",
    runnerUpKey: "netherlands",
    runnerUpCode: "nl",
    thirdPlace: "Sweden",
    thirdPlaceCode: "se",
    thirdPlaceDetail: "2–1 vs England",
    venue: "Parc Olympique Lyonnais, Lyon",
    attendance: 57900,
    goldenBall: "Megan Rapinoe (USA)",
    goldenBoot: "Megan Rapinoe (USA, 6)",
    bestGoalkeeper: "Sari van Veenendaal (Netherlands)",
    note: "Second-half goals from Megan Rapinoe (61' pen.) and Rose Lavelle (69') delivered a record fourth USWNT title.",
  },
  {
    year: 2023,
    hostLabel: "Australia & New Zealand",
    hostCodes: ["au", "nz"],
    teamsCount: 32,
    champion: "Spain",
    championKey: "spain",
    championCode: "es",
    score: "1–0",
    runnerUp: "England",
    runnerUpKey: "england",
    runnerUpCode: "gb-eng",
    thirdPlace: "Sweden",
    thirdPlaceCode: "se",
    thirdPlaceDetail: "2–0 vs Australia",
    venue: "Stadium Australia, Sydney",
    attendance: 75784,
    goldenBall: "Aitana Bonmatí (Spain)",
    goldenBoot: "Hinata Miyazawa (Japan, 5)",
    bestGoalkeeper: "Mary Earps (England)",
    note: "First 32-team edition; Olga Carmona's 29th-minute left-footed finish crowned first-time champions Spain.",
  },
];

export const WWC_TITLES_BY_NATION: readonly WwcNationSummary[] = [
  {
    nation: "United States",
    teamKey: "united-states",
    code: "us",
    titles: 4,
    titleYears: "1991, 1999, 2015, 2019",
    runnersUp: 1,
    runnerUpYears: "2011",
    thirdPlaces: 3,
    group2027: "H",
    slot2027: "H1 (Pot 1)",
  },
  {
    nation: "Germany",
    teamKey: "germany",
    code: "de",
    titles: 2,
    titleYears: "2003, 2007",
    runnersUp: 1,
    runnerUpYears: "1995",
    thirdPlaces: 0,
    group2027: "E",
    slot2027: "E1 (Pot 1)",
  },
  {
    nation: "Norway",
    teamKey: "norway",
    code: "no",
    titles: 1,
    titleYears: "1995",
    runnersUp: 1,
    runnerUpYears: "1991",
    thirdPlaces: 0,
    group2027: "E",
    slot2027: "E4 (Pot 2)",
  },
  {
    nation: "Japan",
    teamKey: "japan",
    code: "jp",
    titles: 1,
    titleYears: "2011",
    runnersUp: 1,
    runnerUpYears: "2015",
    thirdPlaces: 0,
    group2027: "G",
    slot2027: "G1 (Pot 1)",
  },
  {
    nation: "Spain",
    teamKey: "spain",
    code: "es",
    titles: 1,
    titleYears: "2023",
    runnersUp: 0,
    runnerUpYears: "—",
    thirdPlaces: 0,
    group2027: "C",
    slot2027: "C1 (Pot 1)",
  },
  {
    nation: "Sweden",
    teamKey: "sweden",
    code: "se",
    titles: 0,
    titleYears: "—",
    runnersUp: 1,
    runnerUpYears: "2003",
    thirdPlaces: 4,
    group2027: "H",
    slot2027: "H4 (Pot 2)",
  },
  {
    nation: "Brazil",
    teamKey: "brazil",
    code: "br",
    titles: 0,
    titleYears: "—",
    runnersUp: 1,
    runnerUpYears: "2007",
    thirdPlaces: 1,
    group2027: "A",
    slot2027: "A1 (Host)",
  },
  {
    nation: "England",
    teamKey: "england",
    code: "gb-eng",
    titles: 0,
    titleYears: "—",
    runnersUp: 1,
    runnerUpYears: "2023",
    thirdPlaces: 1,
    group2027: "B",
    slot2027: "B1 (Pot 1)",
  },
  {
    nation: "China PR",
    teamKey: "china",
    code: "cn",
    titles: 0,
    titleYears: "—",
    runnersUp: 1,
    runnerUpYears: "1999",
    thirdPlaces: 0,
    group2027: "D",
    slot2027: "D2 (Pot 3)",
  },
  {
    nation: "Netherlands",
    teamKey: "netherlands",
    code: "nl",
    titles: 0,
    titleYears: "—",
    runnersUp: 1,
    runnerUpYears: "2019",
    thirdPlaces: 0,
    group2027: "G",
    slot2027: "G3 (Pot 2)",
  },
];

export const WWC_HERO_KIT_PORTRAITS: readonly WwcKitPortrait[] = [
  {
    name: "Alexia Putellas",
    nation: "Spain",
    flag: { code: "es", name: "Spain" },
    role: "2023 Holders",
    src: "/images/culture/alexia-putellas.jpg",
    alt: "Alexia Putellas in Spain red national team jersey",
    objectPos: "object-top",
  },
  {
    name: "Sophia Wilson",
    nation: "United States",
    flag: { code: "us", name: "United States" },
    role: "4× Winners",
    src: "/images/culture/sophia-wilson.jpg",
    alt: "Sophia Wilson in United States four-star national team jersey",
    objectPos: "object-center",
  },
  {
    name: "Ada Hegerberg",
    nation: "Norway",
    flag: { code: "no", name: "Norway" },
    role: "1995 Winners",
    src: "/images/culture/ada-hegerberg.jpg",
    alt: "Ada Hegerberg in Norway red match jersey",
    objectPos: "object-center",
  },
  {
    name: "Hinata Miyazawa",
    nation: "Japan",
    flag: { code: "jp", name: "Japan" },
    role: "2011 · '23 Boot",
    src: "/images/culture/hinata-miyazawa.jpg",
    alt: "Hinata Miyazawa in Japan match jersey, 2023 Golden Boot winner",
    objectPos: "object-center",
  },
  {
    name: "Marta",
    nation: "Brazil",
    flag: { code: "br", name: "Brazil" },
    role: "17 Goals · Host",
    src: "/images/culture/marta.jpg",
    alt: "Marta in Brazil match jersey, all-time 17-goal Women's World Cup top scorer",
    objectPos: "object-[50%_18%]",
  },
];

export const WWC_BRAZIL_QUEST_PORTRAITS: readonly WwcKitPortrait[] = [
  WWC_HERO_KIT_PORTRAITS[4],
  {
    name: "Gabi Portilho",
    nation: "Brazil",
    flag: { code: "br", name: "Brazil" },
    role: "2024 Olympic Silver",
    src: "/images/culture/gabi-portilho.jpg",
    alt: "Gabi Portilho in Brazil national team jersey",
    objectPos: "object-center",
  },
];

export const WWC_CHAMPIONS_2027_OUTLOOK: readonly WwcChampion2027Card[] = [
  {
    id: "spain-2027",
    teamName: "Spain",
    code: "es",
    flags: [{ code: "es", name: "Spain" }],
    badge: "Defending Champions",
    titlesLabel: "1 Title (2023)",
    fifaRankLabel: "FIFA #1 · Group C (C1)",
    groupLabel: "Group C vs. Australia, Malawi, Argentina",
    groupAnchor: "C",
    portrait: {
      src: "/images/culture/alexia-putellas.jpg",
      alt: "Alexia Putellas in Spain red national team jersey",
      objectPos: "object-top",
    },
    groupFixtures: [
      "Jun 26 · 15:00 BRT — vs. Australia (Belo Horizonte, #5)",
      "Jul 1 · 14:00 BRT — vs. Malawi (Brasília, #22)",
      "Jul 5 · 19:00 BRT — vs. Argentina (Belo Horizonte, #37)",
    ],
    fixtures: [
      {
        dateTime: "Jun 26 · 15:00 BRT",
        matchup: "Spain vs. Australia",
        venue: "Belo Horizonte · #5",
        opponentFlags: [{ code: "au", name: "Australia" }],
      },
      {
        dateTime: "Jul 1 · 14:00 BRT",
        matchup: "Spain vs. Malawi",
        venue: "Brasília · #22",
        opponentFlags: [{ code: "mw", name: "Malawi" }],
      },
      {
        dateTime: "Jul 5 · 19:00 BRT",
        matchup: "Spain vs. Argentina",
        venue: "Belo Horizonte · #37",
        opponentFlags: [{ code: "ar", name: "Argentina" }],
      },
    ],
    r16Path: "Group C winners (1C) meet 2D in Recife on Jul 10 (#50); runners-up (2C) meet 1D in São Paulo on Jul 11 (#52).",
    storyline: "Top-ranked holders open directly against 2023 co-hosts Australia in Belo Horizonte and close Group C with a Spanish-language clash against Argentina.",
  },
  {
    id: "usa-2027",
    teamName: "United States",
    code: "us",
    flags: [{ code: "us", name: "United States" }],
    badge: "Record 4× Winners",
    titlesLabel: "4 Titles (1991, 1999, 2015, 2019)",
    fifaRankLabel: "FIFA #4 · Group H (H1)",
    groupLabel: "Group H vs. Philippines, Rep. of Ireland, Sweden",
    groupAnchor: "H",
    portrait: {
      src: "/images/culture/sophia-wilson.jpg",
      alt: "Sophia Wilson in United States four-star national team jersey",
      objectPos: "object-center",
    },
    groupFixtures: [
      "Jun 28 · 21:00 BRT — vs. Philippines (Porto Alegre, #15)",
      "Jul 4 · 16:00 BRT — vs. Rep. of Ireland (São Paulo, #32)",
      "Jul 8 · 21:00 BRT — vs. Sweden (Brasília, #47)",
    ],
    fixtures: [
      {
        dateTime: "Jun 28 · 21:00 BRT",
        matchup: "USA vs. Philippines",
        venue: "Porto Alegre · #15",
        opponentFlags: [{ code: "ph", name: "Philippines" }],
      },
      {
        dateTime: "Jul 4 · 16:00 BRT",
        matchup: "USA vs. Rep. of Ireland",
        venue: "São Paulo · #32",
        opponentFlags: [{ code: "ie", name: "Republic of Ireland" }],
      },
      {
        dateTime: "Jul 8 · 21:00 BRT",
        matchup: "USA vs. Sweden",
        venue: "Brasília · #47",
        opponentFlags: [{ code: "se", name: "Sweden" }],
      },
    ],
    r16Path: "Group H winners (1H) meet 2G in Brasília on Jul 13 (#56); runners-up (2H) meet 1G in Salvador on Jul 12 (#54).",
    storyline: "A record 8th World Cup meeting with Sweden on Jul 8 highlights the tightest group by average FIFA rank (17.5), with all four confirmed qualifiers ranked inside the top 40 (ahead of Group A's pending Play-Off Path 1).",
  },
  {
    id: "germany-norway-2027",
    teamName: "Germany & Norway",
    code: "de",
    flags: [
      { code: "de", name: "Germany" },
      { code: "no", name: "Norway" },
    ],
    badge: "Two Champions in Group E",
    titlesLabel: "Germany 2 (2003, 2007) · Norway 1 (1995)",
    fifaRankLabel: "FIFA #3 & #13 · Group E (E1 & E4)",
    groupLabel: "Group E with South Korea & Play-Off Path 3 (HAI/GHA)",
    groupAnchor: "E",
    portrait: {
      src: "/images/culture/ada-hegerberg.jpg",
      alt: "Ada Hegerberg in Norway red match jersey",
      objectPos: "object-center",
    },
    groupFixtures: [
      "Jun 27 — GER vs. Path 3 (Recife #9) · NOR vs. S. Korea (Brasília #10)",
      "Jul 2 — GER vs. S. Korea (Fortaleza #25) · NOR vs. Path 3 (Salvador #26)",
      "Jul 7 · 14:00 BRT — Norway vs. Germany (Belo Horizonte, #42)",
    ],
    fixtures: [
      {
        dateTime: "Jun 27",
        matchup: "GER vs. Path 3 (#9) · NOR vs. South Korea (#10)",
        venue: "Recife & Brasília",
        opponentFlags: [
          { code: "de", name: "Germany" },
          { code: "no", name: "Norway" },
          { code: "kr", name: "South Korea" },
        ],
        playoffTag: "PO Path 3",
      },
      {
        dateTime: "Jul 2",
        matchup: "GER vs. South Korea (#25) · NOR vs. Path 3 (#26)",
        venue: "Fortaleza & Salvador",
        opponentFlags: [
          { code: "de", name: "Germany" },
          { code: "kr", name: "South Korea" },
          { code: "no", name: "Norway" },
        ],
        playoffTag: "PO Path 3",
      },
      {
        dateTime: "Jul 7 · 14:00 BRT",
        matchup: "Norway vs. Germany",
        venue: "Belo Horizonte · #42",
        opponentFlags: [
          { code: "no", name: "Norway" },
          { code: "de", name: "Germany" },
        ],
      },
    ],
    r16Path: "1E meets 2F in Porto Alegre on Jul 12 (#53); 2E meets 1F in Fortaleza on Jul 13 (#55).",
    storyline: "The only 2027 group containing two past Women's World Cup winners meets in Belo Horizonte on Matchday 3, remaking the 1995 Final won 2–0 by Norway.",
  },
  {
    id: "japan-2027",
    teamName: "Japan",
    code: "jp",
    flags: [{ code: "jp", name: "Japan" }],
    badge: "2011 Champions",
    titlesLabel: "1 Title (2011)",
    fifaRankLabel: "FIFA #5 · Group G (G1)",
    groupLabel: "Group G vs. Mexico, Netherlands, Algeria",
    groupAnchor: "G",
    portrait: {
      src: "/images/culture/hinata-miyazawa.jpg",
      alt: "Hinata Miyazawa in Japan match jersey, 2023 Golden Boot winner",
      objectPos: "object-center",
    },
    groupFixtures: [
      "Jun 28 · 18:00 BRT — vs. Mexico (Belo Horizonte, #14)",
      "Jul 3 · 20:00 BRT — vs. Netherlands (Maracanã, #30)",
      "Jul 8 · 16:00 BRT — vs. Algeria (São Paulo, #46)",
    ],
    fixtures: [
      {
        dateTime: "Jun 28 · 18:00 BRT",
        matchup: "Japan vs. Mexico",
        venue: "Belo Horizonte · #14",
        opponentFlags: [{ code: "mx", name: "Mexico" }],
      },
      {
        dateTime: "Jul 3 · 20:00 BRT",
        matchup: "Japan vs. Netherlands",
        venue: "Maracanã · #30",
        opponentFlags: [{ code: "nl", name: "Netherlands" }],
      },
      {
        dateTime: "Jul 8 · 16:00 BRT",
        matchup: "Japan vs. Algeria",
        venue: "São Paulo · #46",
        opponentFlags: [{ code: "dz", name: "Algeria" }],
      },
    ],
    r16Path: "1G meets 2H in Salvador on Jul 12 (#54); 2G meets 1H in Brasília on Jul 13 (#56).",
    storyline: "2011 champions Japan face 2019 runners-up Netherlands at the Maracanã on Jul 3 before a likely Round-of-16 crossover with USA or Sweden.",
  },
  {
    id: "brazil-2027",
    teamName: "Brazil (Host)",
    code: "br",
    flags: [{ code: "br", name: "Brazil" }],
    badge: "2007 Runners-Up · Hosts",
    titlesLabel: "0 Titles (1× Runner-Up 2007)",
    fifaRankLabel: "FIFA #7 · Group A (A1)",
    groupLabel: "Group A vs. New Zealand, North Korea, Path 1 (AUT/SLV)",
    groupAnchor: "A",
    portrait: {
      src: "/images/culture/gabi-portilho.jpg",
      alt: "Gabi Portilho in Brazil national team jersey",
      objectPos: "object-center",
    },
    groupFixtures: [
      "Jun 24 · 16:00 BRT — vs. New Zealand (Maracanã Opener, #1)",
      "Jun 29 · 20:00 BRT — vs. North Korea (Arena Itaquera, #18)",
      "Jul 4 · 19:00 BRT — vs. Path 1 AUT/SLV (Brasília, #34)",
    ],
    fixtures: [
      {
        dateTime: "Jun 24 · 16:00 BRT",
        matchup: "Brazil vs. New Zealand",
        venue: "Maracanã Opener · #1",
        opponentFlags: [{ code: "nz", name: "New Zealand" }],
      },
      {
        dateTime: "Jun 29 · 20:00 BRT",
        matchup: "Brazil vs. North Korea",
        venue: "Arena Itaquera · #18",
        opponentFlags: [{ code: "kp", name: "North Korea" }],
      },
      {
        dateTime: "Jul 4 · 19:00 BRT",
        matchup: "Brazil vs. Play-Off Path 1 (AUT/SLV)",
        venue: "Brasília · #34",
        opponentFlags: [
          { code: "at", name: "Austria" },
          { code: "sv", name: "El Salvador" },
        ],
        playoffTag: "PO Path 1",
      },
    ],
    r16Path: "1A meets 2B in Fortaleza on Jul 10 (#49); 2A meets 1B in Belo Horizonte on Jul 11 (#51).",
    storyline: "Seeking South America's first senior Women's World Cup trophy on home soil, Brazil open at the Maracanã — venue of the July 25 Final.",
    featuredFullWidth: true,
  },
];

export const WWC_ALL_TIME_RECORDS: readonly WwcRecordStat[] = [
  {
    label: "Most Titles",
    value: "4 · United States",
    detail: "Won 1991, 1999, 2015, and 2019 across five final appearances.",
    flags: [{ code: "us", name: "United States" }],
  },
  {
    label: "All-Time Top Scorer",
    value: "17 Goals · Marta",
    detail: "Brazil's Marta scored in 5 straight World Cups (2003–2019) across 6 appearances.",
    flags: [{ code: "br", name: "Brazil" }],
  },
  {
    label: "Single-Tournament Goals",
    value: "10 · Michelle Akers",
    detail: "Set during the 1991 inaugural finals in China, including two in the final.",
    flags: [{ code: "us", name: "United States" }],
  },
  {
    label: "10-for-10 Ever-Presents",
    value: "6 Nations (1991–2027)",
    detail: "Brazil, Germany, Japan, Norway, Sweden, and the United States qualified for all 10 editions.",
    flags: [
      { code: "br", name: "Brazil" },
      { code: "de", name: "Germany" },
      { code: "jp", name: "Japan" },
      { code: "no", name: "Norway" },
      { code: "se", name: "Sweden" },
      { code: "us", name: "United States" },
    ],
  },
  {
    label: "Most Tournaments Played",
    value: "7 · Formiga",
    detail: "Brazil midfielder played every Women's World Cup from 1995 through 2019.",
    flags: [{ code: "br", name: "Brazil" }],
  },
  {
    label: "Consecutive Titles",
    value: "Germany ('03–'07) & USA ('15–'19)",
    detail: "Only two nations have successfully defended the trophy.",
    flags: [
      { code: "de", name: "Germany" },
      { code: "us", name: "United States" },
    ],
  },
  {
    label: "Unconceded Title Run",
    value: "0 Conceded · Germany 2007",
    detail: "Scored 21 goals across 6 matches without allowing one, capped by Nadine Angerer's final penalty save.",
    flags: [{ code: "de", name: "Germany" }],
  },
  {
    label: "Largest Final Crowd",
    value: "90,185 · Pasadena 1999",
    detail: "Rose Bowl attendance for United States vs. China PR remains the all-time benchmark.",
    flags: [
      { code: "us", name: "United States" },
      { code: "cn", name: "China PR" },
    ],
  },
];

export const WWC_WINNERS_FAQS: readonly WwcWinnersFaqItem[] = [
  {
    q: "Who has won the most FIFA Women's World Cup titles?",
    a: "The United States lead all nations with four FIFA Women's World Cup titles (1991, 1999, 2015, and 2019), followed by Germany with two (2003 and 2007). Norway (1995), Japan (2011), and defending champions Spain (2023) have each won once.",
  },
  {
    q: "Has Brazil ever won the FIFA Women's World Cup?",
    a: "No — Brazil has never won the senior FIFA Women's World Cup, making Brazil 2027 the country's home opportunity for a first star. Brazil's best finish was runner-up in 2007 (0–2 against Germany in Shanghai, where Marta won both the Golden Ball and Golden Boot), alongside third place in 1999.",
  },
  {
    q: "Who won the last Women's World Cup in 2023?",
    a: "Spain won the 2023 FIFA Women's World Cup in Australia and New Zealand, beating England 1–0 on August 20, 2023 at Stadium Australia in Sydney through Olga Carmona's 29th-minute goal. Aitana Bonmatí won the Golden Ball and Japan's Hinata Miyazawa won the Golden Boot with 5 goals.",
  },
  {
    q: "Where are all 5 past Women's World Cup champions drawn for Brazil 2027?",
    a: "Following the December 11, 2026 Final Draw at MAM Rio: defending champions Spain headline Group C (C1), four-time winners USA headline Group H alongside Sweden (H1/H4), two-time winners Germany and 1995 winners Norway share Group E (E1/E4), and 2011 winners Japan lead Group G alongside 2019 runners-up Netherlands (G1/G3). Host Brazil (2007 runners-up) occupy Position A1.",
  },
  {
    q: "Who is the all-time top goalscorer in Women's World Cup history?",
    a: "Brazil icon Marta holds the all-time Women's World Cup scoring record with 17 goals across six tournaments (2003–2023), scoring in five consecutive editions from 2003 to 2019.",
  },
  {
    q: "Which countries have qualified for every Women's World Cup from 1991 to 2027?",
    a: "Six nations are ever-present across all ten FIFA Women's World Cups from 1991 through Brazil 2027: Brazil, Germany, Japan, Norway, Sweden, and the United States (Nigeria featured in the first nine editions 1991–2023 before missing 2027 qualification).",
  },
];
