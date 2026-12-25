import type { Lang } from "@/lib/i18n";

/**
 * Full 8-language dictionary for the 2027 FIFA Women's World Cup (Brazil)
 * section and hybrid homepage spotlight.
 *
 * SSR always renders English (`en`) for canonical SEO & crawler parity;
 * switching the header LanguageSwitcher updates all WWC 2027 pages,
 * navigation, country names, countdown formatting, and RTL layout (`ar`)
 * immediately on the client.
 */

export const WWC_COUNTRIES: Record<string, Record<Lang, string>> = {
  brazil: { en: "Brazil", tr: "Brezilya", es: "Brasil", fr: "Brésil", de: "Brasilien", pt: "Brasil", ar: "البرازيل", ja: "ブラジル" },
  "united-states": { en: "United States", tr: "ABD", es: "Estados Unidos", fr: "États-Unis", de: "USA", pt: "Estados Unidos", ar: "الولايات المتحدة", ja: "アメリカ" },
  canada: { en: "Canada", tr: "Kanada", es: "Canadá", fr: "Canada", de: "Kanada", pt: "Canadá", ar: "كندا", ja: "カナダ" },
  jamaica: { en: "Jamaica", tr: "Jamaika", es: "Jamaica", fr: "Jamaïque", de: "Jamaika", pt: "Jamaica", ar: "جامايكا", ja: "ジャマイカ" },
  mexico: { en: "Mexico", tr: "Meksika", es: "México", fr: "Mexique", de: "Mexiko", pt: "México", ar: "المكسيك", ja: "メキシコ" },
  spain: { en: "Spain", tr: "İspanya", es: "España", fr: "Espagne", de: "Spanien", pt: "Espanha", ar: "إسبانيا", ja: "スペイン" },
  germany: { en: "Germany", tr: "Almanya", es: "Alemania", fr: "Allemagne", de: "Deutschland", pt: "Alemanha", ar: "ألمانيا", ja: "ドイツ" },
  france: { en: "France", tr: "Fransa", es: "Francia", fr: "France", de: "Frankreich", pt: "França", ar: "فرنسا", ja: "フランス" },
  denmark: { en: "Denmark", tr: "Danimarka", es: "Dinamarca", fr: "Danemark", de: "Dänemark", pt: "Dinamarca", ar: "الدنمارك", ja: "デンマーク" },
  japan: { en: "Japan", tr: "Japonya", es: "Japón", fr: "Japon", de: "Japan", pt: "Japão", ar: "اليابان", ja: "日本" },
  australia: { en: "Australia", tr: "Avustralya", es: "Australia", fr: "Australie", de: "Australien", pt: "Austrália", ar: "أستراليا", ja: "オーストラリア" },
  china: { en: "China PR", tr: "Çin", es: "China", fr: "Chine", de: "China", pt: "China", ar: "الصين", ja: "中国" },
  "north-korea": { en: "North Korea (Korea DPR)", tr: "Kuzey Kore (Kore DHC)", es: "Corea del Norte", fr: "Corée du Nord", de: "Nordkorea", pt: "Coreia do Norte", ar: "كوريا الشمالية", ja: "北朝鮮" },
  "south-korea": { en: "South Korea (Korea Republic)", tr: "Güney Kore", es: "Corea del Sur", fr: "Corée du Sud", de: "Südkorea", pt: "Coreia do Sul", ar: "كوريا الجنوبية", ja: "韓国" },
  philippines: { en: "Philippines", tr: "Filipinler", es: "Filipinas", fr: "Philippines", de: "Philippinen", pt: "Filipinas", ar: "الفلبين", ja: "フィリピン" },
  algeria: { en: "Algeria", tr: "Cezayir", es: "Argelia", fr: "Algérie", de: "Algerien", pt: "Argélia", ar: "الجزائر", ja: "アルジェリア" },
  cameroon: { en: "Cameroon", tr: "Kamerun", es: "Camerún", fr: "Cameroun", de: "Kamerun", pt: "Camarões", ar: "الكاميرون", ja: "カメルーン" },
  malawi: { en: "Malawi", tr: "Malavi", es: "Malaui", fr: "Malawi", de: "Malawi", pt: "Malawi", ar: "مالاوي", ja: "マラウイ" },
  morocco: { en: "Morocco", tr: "Fas", es: "Marruecos", fr: "Maroc", de: "Marokko", pt: "Marrocos", ar: "المغرب", ja: "モロッコ" },
  argentina: { en: "Argentina", tr: "Arjantin", es: "Argentina", fr: "Argentine", de: "Argentinien", pt: "Argentina", ar: "الأرجنتين", ja: "アルゼンチン" },
  colombia: { en: "Colombia", tr: "Kolombiya", es: "Colombia", fr: "Colombie", de: "Kolumbien", pt: "Colômbia", ar: "كولومبيا", ja: "コロンビア" },
  "new-zealand": { en: "New Zealand", tr: "Yeni Zelanda", es: "Nueva Zelanda", fr: "Nouvelle-Zélande", de: "Neuseeland", pt: "Nova Zelândia", ar: "نيوزيلندا", ja: "ニュージーランド" },
  // UEFA & Play-Off countries
  england: { en: "England", tr: "İngiltere", es: "Inglaterra", fr: "Angleterre", de: "England", pt: "Inglaterra", ar: "إنجلترا", ja: "イングランド" },
  ukraine: { en: "Ukraine", tr: "Ukrayna", es: "Ucrania", fr: "Ukraine", de: "Ukraine", pt: "Ucrânia", ar: "أوكرانيا", ja: "ウクライナ" },
  netherlands: { en: "Netherlands", tr: "Hollanda", es: "Países Bajos", fr: "Pays-Bas", de: "Niederlande", pt: "Países Baixos", ar: "هولندا", ja: "オランダ" },
  slovenia: { en: "Slovenia", tr: "Slovenya", es: "Eslovenia", fr: "Slovénie", de: "Slowenien", pt: "Eslovênia", ar: "سلوفينيا", ja: "スロベニア" },
  sweden: { en: "Sweden", tr: "İsveç", es: "Suecia", fr: "Suède", de: "Schweden", pt: "Suécia", ar: "السويد", ja: "スウェーデン" },
  scotland: { en: "Scotland", tr: "İskoçya", es: "Escocia", fr: "Écosse", de: "Schottland", pt: "Escócia", ar: "اسكتلندا", ja: "スコットランド" },
  italy: { en: "Italy", tr: "İtalya", es: "Italia", fr: "Italie", de: "Italien", pt: "Itália", ar: "إيطاليا", ja: "イタリア" },
  finland: { en: "Finland", tr: "Finlandiya", es: "Finlandia", fr: "Finlande", de: "Finnland", pt: "Finlândia", ar: "فنلندا", ja: "フィンランド" },
  norway: { en: "Norway", tr: "Norveç", es: "Noruega", fr: "Norvège", de: "Norwegen", pt: "Noruega", ar: "النرويج", ja: "ノルウェー" },
  wales: { en: "Wales", tr: "Galler", es: "Gales", fr: "Pays de Galles", de: "Wales", pt: "País de Gales", ar: "ويلز", ja: "ウェールズ" },
  iceland: { en: "Iceland", tr: "İzlanda", es: "Islandia", fr: "Islande", de: "Island", pt: "Islândia", ar: "آيسلندا", ja: "アイスランド" },
  portugal: { en: "Portugal", tr: "Portekiz", es: "Portugal", fr: "Portugal", de: "Portugal", pt: "Portugal", ar: "البرتغال", ja: "ポルトガル" },
  austria: { en: "Austria", tr: "Avusturya", es: "Austria", fr: "Autriche", de: "Österreich", pt: "Áustria", ar: "النمسا", ja: "オーストリア" },
  switzerland: { en: "Switzerland", tr: "İsviçre", es: "Suiza", fr: "Suisse", de: "Schweiz", pt: "Suíça", ar: "سويسرا", ja: "スイス" },
  ireland: { en: "Republic of Ireland", tr: "İrlanda", es: "Irlanda", fr: "Irlande", de: "Irland", pt: "Irlanda", ar: "أيرلندا", ja: "アイルランド" },
  poland: { en: "Poland", tr: "Polonya", es: "Polonia", fr: "Pologne", de: "Polen", pt: "Polônia", ar: "بولندا", ja: "ポーランド" },
};

export function wwcCountryName(key: string, lang: Lang, fallback: string): string {
  return WWC_COUNTRIES[key]?.[lang] ?? WWC_COUNTRIES[key]?.en ?? fallback;
}

export interface WwcCopy {
  // Navigation & subnav
  navLabel: string;
  subOverview: string;
  subSchedule: string;
  subGroups: string;
  subBracket: string;
  subDraw: string;
  subTeams: (confirmed: number, total: number) => string;
  subStadiums: string;
  subTickets: string;
  subWatch: string;
  crumbHome: string;
  crumbHub: string;
  crumbSchedule: string;
  crumbBracket: string;
  crumbWatch: string;
  crumbDraw: string;
  crumbTeams: string;
  crumbStadiums: string;
  crumbTickets: string;

  // Countdown
  cdDays: string;
  cdHours: string;
  cdMin: string;
  cdYourTime: string;
  cdInYourTz: string;
  cdFallbackHint: string;

  // Homepage spotlight
  spotBadge: string;
  spotMeta: string;
  spotTitle: string;
  spotDesc: (confirmed: number, total: number) => string;
  spotProgressLabel: string;
  spotProgressCount: (confirmed: number, total: number, pct: number) => string;
  spotCtaHub: string;
  spotCtaDraw: string;
  spotCtaTeams: (confirmed: number, total: number) => string;
  spotCtaStadiums: string;
  spotCdLabel: string;
  spotCdExpired: string;
  spotVaultDivider: string;

  // Hub page
  hubEyebrow: string;
  hubH1: string;
  hubLead: (confirmed: number) => string;
  statTeams: string;
  statTeamsSub: string;
  statFormat: string;
  statFormatSub: string;
  statMatches: string;
  statMatchesSub: string;
  statVenues: string;
  statVenuesSub: string;
  hubCdDrawLabel: string;
  hubCdDrawExpired: string;
  hubCdOpenerLabel: string;
  hubCdOpenerExpired: string;
  hubFormatHeading: string;
  hubFormatLink: string;
  hubFormatBody: string;
  hubConfirmedHeading: (confirmed: number, total: number) => string;
  hubConfirmedSub: string;
  hubConfirmedLink: string;
  hubMilestonesHeading: string;
  hubStadiumsHeading: string;
  hubStadiumsSub: string;
  hubStadiumsLink: string;
  hubCapacityLabel: string;
  hubRemainingHeading: string;
  hubRemainingLink: string;
  hubSpotsRemaining: (n: number) => string;
  hubMascotEyebrow: string;
  hubMascotHeading: string;
  hubMascotBody: string;
  hubMascotCtaDraw: string;
  hubMascotCtaTickets: string;
  hubMascotFacts: { label: string; value: string }[];
  hubFaqHeading: string;

  // Team note tags
  tagHostGroupA: string;
  tagDefendingChamp: string;
  tagDebut: string;
  tagQualified: string;
  tagFourTime: string;
  tagTwoTime: string;
  tag2011Winners: string;

  // Draw page
  drawEyebrow: string;
  drawH1: string;
  drawLead: string;
  drawCdLabel: string;
  drawCdExpired: string;
  drawWatchHeading: string;
  drawWatchBody: string;
  drawWatchBroadcasts: string;
  drawWatchCeremony: string;
  drawTimesHeading: string;
  drawTimesNote: string;
  drawRulesHeading: string;
  drawRules: { title: string; body: string }[];
  drawPotsHeading: string;
  drawPotsLead: string;
  drawPots: { pot: string; rule: string }[];
  drawProjectedHeading: string;
  drawProjectedBadge: string;
  drawProjectedLead: string;
  drawBoardHeading: string;
  drawBoardLead: string;
  drawGroupLabel: (g: string) => string;
  drawSlotPending: string;
  drawPlayoffHeading: string;
  drawPlayoffBody: string;
  drawCtaTeams: (confirmed: number) => string;
  drawCtaStadiums: string;
  drawCtaTickets: string;
  drawFaqHeading: string;

  // Teams page
  teamsEyebrow: string;
  teamsH1: (confirmed: number, total: number) => string;
  teamsLeadBeforeLink: (confirmed: number, remaining: number) => string;
  teamsLeadLink: string;
  teamsLeadAfterLink: string;
  filterHeading: string;
  filterSub: string;
  filterPlaceholder: string;
  filterQuickCheck: string;
  filterClear: string;
  filterNoMatch: (q: string) => string;
  statusQualified: string;
  statusUefaPlayoff: string;
  statusGlobalPlayoff: string;
  uefaHeading: string;
  uefaLead: string;
  uefaBadge: string;
  uefaFirstLeg: string;
  uefaSecondLeg: string;
  tableCaption: string;
  colConfed: string;
  colRegion: string;
  colSlots: string;
  colConfirmed: string;
  colStatusDate: string;
  confirmedByRegionHeading: string;
  confirmedCountLabel: (c: number, t: number, d: string) => string;
  playoffPathwayLabel: string;
  teamsAzHeading: (confirmed: number, total: number) => string;
  teamsAzSub: string;
  teamsAzPlayoffNote: string;
  teamsCtaTickets: string;
  teamsFaqHeading: string;
  teamsFaqs: { q: string; a: string }[];

  // Stadiums page
  stadiumsEyebrow: string;
  stadiumsH1: string;
  stadiumsLead: (totalCap: string) => string;
  stadiumsTableCaption: string;
  colStadium: string;
  colCity: string;
  colCapacity: string;
  colRole: string;
  pedigreeLabel: string;
  seatsLabel: string;
  stadiumsCtaDraw: string;
  stadiumsCtaTeams: (confirmed: number, total: number) => string;
  stadiumsFaqHeading: string;
  stadiumsFaqs: { q: string; a: string }[];
}

const EN: WwcCopy = {
  navLabel: "2027 Brazil",
  subOverview: "Overview",
  subSchedule: "Schedule",
  subGroups: "Groups",
  subBracket: "Bracket",
  subDraw: "Dec 11 Draw",
  subTeams: (c, t) => `Teams (${c}/${t})`,
  subStadiums: "8 Stadiums",
  subTickets: "Tickets",
  subWatch: "TV & Stream",
  crumbHome: "Home",
  crumbHub: "2027 Women's World Cup",
  crumbSchedule: "64-Match Schedule",
  crumbBracket: "Knockout Bracket",
  crumbWatch: "How to Watch",
  crumbDraw: "Final Draw",
  crumbTeams: "Qualified Teams",
  crumbStadiums: "Host Stadiums",
  crumbTickets: "Tickets & Travel",

  cdDays: "Days",
  cdHours: "Hours",
  cdMin: "Min",
  cdYourTime: "Your time:",
  cdInYourTz: "In your timezone:",
  cdFallbackHint: "1:30 PM BRT (Rio) · 11:30 AM ET · 4:30 PM GMT",

  spotBadge: "Next World Cup",
  spotMeta: "Brazil · June 24 – July 25, 2027",
  spotTitle: "2027 FIFA Women's World Cup Brazil",
  spotDesc: (c, t) =>
    `The December 11, 2026 Final Draw at MAM Rio is complete: all 8 official Groups A–H are set. Hosts Brazil open against New Zealand on June 24, 2027 at the Maracanã, defending champions Spain top Group C, England headline Group B, and USA meet Sweden in Group H (July 8, Brasília). ${c} of ${t} teams are confirmed, with 3 final play-off ties in Rabat on Feb 26, 2027 completing the field.`,
  spotProgressLabel: "Qualified Field",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Teams (${pct}%)`,
  spotCtaHub: "2027 Brazil Hub",
  spotCtaDraw: "Official Groups A–H",
  spotCtaTeams: (c, t) => `Teams (${c}/${t})`,
  spotCtaStadiums: "8 Host Stadiums →",
  spotCdLabel: "Countdown to Rio Final Draw",
  spotCdExpired: "Draw Day in Rio de Janeiro",
  spotVaultDivider: "2026 Men's World Cup Vault · Final Results & Complete Tournament Archive",

  hubEyebrow: "10th FIFA Women's World Cup · Brazil · June 24 – July 25, 2027",
  hubH1: "2027 FIFA Women's World Cup Brazil: Tournament Guide",
  hubLead: (c) =>
    `South America's first FIFA Women's World Cup brings 32 teams and 64 matches to 8 Brazilian stadiums, opening on June 24, 2027 with Brazil vs. New Zealand and finishing on July 25 at Rio de Janeiro's Estádio do Maracanã. Explore the official Groups A–H from the December 11 Final Draw, all ${c} confirmed qualifiers, Phase 3 General Sale & PMA tickets (1,097,053 sold), and all 8 host venues below.`,
  statTeams: "Teams",
  statTeamsSub: "Confirmed so far",
  statFormat: "Groups & Format",
  statFormatSub: "Top 2 to Round of 16",
  statMatches: "Total Matches",
  statMatchesSub: "Groups A–H confirmed",
  statVenues: "Host Venues",
  statVenuesSub: "Across 8 Brazil cities",
  hubCdDrawLabel: "Final Group Stage Draw · MAM Rio (Dec 11, 2026)",
  hubCdDrawExpired: "Final Draw Completed · Groups A–H Set",
  hubCdOpenerLabel: "Opening Match · Brazil vs New Zealand (Jun 24, 2027)",
  hubCdOpenerExpired: "Tournament Underway in Brazil",
  hubFormatHeading: "Classic 32-Team Format (Unlike 2026's 48-Team Bracket)",
  hubFormatLink: "Official Groups A–H & Simulator →",
  hubFormatBody:
    "Brazil 2027 stays with the 32-nation format: 8 groups of 4 and 64 total matches. The top two teams from each group go straight to the Round of 16, with no Round of 32 and no third-place cutoff table.",
  hubConfirmedHeading: (c, t) => `Confirmed Teams (${c} of ${t})`,
  hubConfirmedSub: "Updated December 11, 2026: official Groups A–H drawn at MAM Rio; the final 3 spots are decided on Feb 26, 2027 in Rabat, Morocco.",
  hubConfirmedLink: "Search All 29 Teams & Dec 5 Results →",
  hubMilestonesHeading: "Road to Brazil 2027: Key Dates",
  hubStadiumsHeading: "8 Official Host Cities & Stadiums",
  hubStadiumsSub: "Eight venues from Porto Alegre to Fortaleza, led by the Maracanã (Opener & Final) and Arena Itaquera (Semi-final).",
  hubStadiumsLink: "All 8 Host Stadiums →",
  hubCapacityLabel: "Capacity:",
  hubRemainingHeading: "Remaining 3 Spots to Fill",
  hubRemainingLink: "See Dec 5 UEFA Results & Global Play-Offs →",
  hubSpotsRemaining: (n) => `${n} spot${n > 1 ? "s" : ""} remaining`,
  hubMascotEyebrow: "Official Tournament Mascot · Unveiled Dec 6, 2026",
  hubMascotHeading: "Meet Zanara — Official Mascot of the 2027 Women's World Cup Brazil",
  hubMascotBody:
    "Unveiled by six-time World Player of the Year Marta at CCXP in São Paulo on December 6, 2026, Zanara is a vibrant red-and-green Atlantic Forest macaw (arara) celebrating joy, biodiversity, and South America's first Women's World Cup. After welcoming all 32 slots at the December 11 MAM Rio Final Draw, Zanara leads into Phase 3 General Public Sales (1,097,053 seats sold so far) and PMA Supporter Tickets.",
  hubMascotCtaDraw: "Official Groups A–H →",
  hubMascotCtaTickets: "Tickets & Brazil Travel Guide →",
  hubMascotFacts: [
    { label: "Official Name", value: "Zanara · Brazil 2027 Official Mascot" },
    { label: "Unveiled", value: "Dec 6, 2026 · CCXP São Paulo (by Marta)" },
    { label: "Species & Origin", value: "Macaw (arara) of Brazil's Atlantic Forest" },
    { label: "Ticket Sales", value: "Phase 3 Open (Till Mar 23) · 1,097,053 Sold" },
  ],
  hubFaqHeading: "Frequently Asked Questions",

  tagHostGroupA: "Host · Group A",
  tagDefendingChamp: "Defending champions",
  tagDebut: "World Cup debut",
  tagQualified: "Qualified",
  tagFourTime: "4× World Cup winners",
  tagTwoTime: "2× World Cup winners",
  tag2011Winners: "2011 World Cup winners",

  drawEyebrow: "2027 FIFA Women's World Cup · MAM Rio Official Results",
  drawH1: "Official Final Draw Results: Groups A–H",
  drawLead:
    "All 32 slots for Brazil 2027 were drawn into Groups A–H on Friday, December 11, 2026 at the Museum of Modern Art (MAM Rio) in Rio de Janeiro. Hosts Brazil open against New Zealand on June 24, 2027 (16:00 BRT) at the Maracanã, Spain lead Group C, England headline Group B, and the United States face Sweden in Group H on July 8 in Brasília.",
  drawCdLabel: "Final Draw Status (Dec 11, 2026)",
  drawCdExpired: "Completed · Official Groups A–H Confirmed",
  drawWatchHeading: "Ceremony Replay & Broadcast Details",
  drawWatchBody:
    "Watch the full MAM Rio Final Draw replay and group reactions free worldwide on FIFA+ (website and mobile/TV apps), plus regional FIFA broadcast partners.",
  drawWatchBroadcasts:
    "Broadcasts & Replays: Free worldwide on FIFA+, US coverage on Netflix (10:30 AM ET studio / 11:30 AM ET draw), and Australian coverage on Network 10 & Paramount+.",
  drawWatchCeremony:
    "Ceremony & Mascot: Conducted by Julie Ertz and Dame Sarai Bareman, assisted by Formiga, Kaká, Rebeca Andrade, and Jade Picon, with live music by Ludmilla and Marina Sena plus official mascot Zanara.",
  drawTimesHeading: "Draw Start Times Worldwide",
  drawTimesNote: "BRT = Brasília Time (UTC-3), Rio de Janeiro local time.",
  drawRulesHeading: "Draw Rules & Continent Limits",
  drawRules: [
    { title: "What is a seeding pot?", body: "FIFA split the 32 teams into 4 strength levels (Pots 1–4, 8 teams each) using the December 7 FIFA Ranking so each group (A–H) got one team from each pot." },
    { title: "Host team (Group A, spot A1):", body: "Host Brazil were automatically placed in Group A (spot A1) and play the opening match at the Maracanã on June 24, 2027." },
    { title: "One team per continent (Europe max 2):", body: "Two teams from the same continent could not share a group — except Europe (UEFA), which can place up to 2 teams in one group." },
    { title: "Pot 4 global play-off spots:", body: "The 3 global play-off paths (decided Feb 26, 2027 in Rabat) were drawn from Pot 4 on Dec 11 into Groups A, D, and E under continent limits (max 1 per region, max 2 from Europe)." },
    { title: "Who advances & tiebreakers:", body: "Only the top 2 teams in each group reach the Round of 16 (no third-place table like 2026). Tied teams are separated by points, goal difference, goals scored, then head-to-head results." },
  ],
  drawPotsHeading: "How the 4 Draw Pots Work",
  drawPotsLead:
    "Set by the official December 7, 2026 FIFA Women's World Ranking (29 of 32 teams confirmed). Top-4 seeds Spain (#1), England (#2), Germany (#3), and USA (#4) are placed on separate knockout paths so they cannot meet before the semi-finals if they win their groups.",
  drawPots: [
    { pot: "Pot 1 (Top 8 Teams)", rule: "Host Brazil (#7, fixed in A1), Spain (#1), England (#2), Germany (#3), USA (#4), Japan (#5), France (#6), and Canada (#8)." },
    { pot: "Pot 2 (8 Teams)", rule: "Netherlands (#9), Sweden (#10), Denmark (#11), North Korea (#12), Norway (#13), Italy (#14), Australia (#15), and Iceland (#16)." },
    { pot: "Pot 3 (8 Teams)", rule: "Republic of Ireland (#17), China PR (#19), South Korea (#20), Colombia (#22), Mexico (#28), Argentina (#29), New Zealand (#33), and Jamaica (#35)." },
    { pot: "Pot 4 (8 Teams)", rule: "Philippines (#39), Cameroon (#60), Morocco (#65), Algeria (#73), Malawi (#99), plus 3 play-off winners decided Feb 26, 2027 in Rabat." },
  ],
  drawProjectedHeading: "Confirmed Pot 1 Seeds (Dec 7 Ranking)",
  drawProjectedBadge: "Confirmed · Dec 7 FIFA Ranking",
  drawProjectedLead: "Set by FIFA's December 7, 2026 Women's World Ranking: Canada (#8) moved into Pot 1 ahead of Netherlands (#9) and Sweden (#10), while England climbed to #2.",
  drawBoardHeading: "Official Groups A–H Confirmed",
  drawBoardLead:
    "All 32 slots (A1–H4) above reflect the official December 11 MAM Rio draw, including Group A's June 24 Brazil vs. New Zealand opener at the Maracanã and Group H's July 8 Sweden vs. USA clash in Brasília.",
  drawGroupLabel: (g) => `Group ${g}`,
  drawSlotPending: "Play-Off Path",
  drawPlayoffHeading: "Global Play-Off Finals in Rabat (Feb 26, 2027) · Groups A, D & E",
  drawPlayoffBody:
    "FIFA confirmed all three single-match finals as a triple-header on Friday, February 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco (local / UTC): 13:00 (08:00 ET, Pitch 3) Path 2 Venezuela (#42) vs. South Africa (#49) → Group D (D4 with Canada, China PR, and Italy) · 16:30 (11:30 ET, Pitch 2) Path 1 Austria (#23) vs. El Salvador (#77) → Group A (A4, facing Brazil on July 4 in Brasília) · 20:00 (15:00 ET, Pitch 3) Path 3 Haiti (#45) vs. Ghana (#55) → Group E (E2 with Germany, South Korea, and Norway).",
  drawCtaTeams: (c) => `See All ${c} Confirmed Teams`,
  drawCtaStadiums: "All 8 Host Stadiums",
  drawCtaTickets: "Tickets & Travel Guide",
  drawFaqHeading: "Draw FAQ",

  teamsEyebrow: "2027 FIFA Women's World Cup · Brazil",
  teamsH1: (c, t) => `Qualified Teams (${c} of ${t} Confirmed)`,
  teamsLeadBeforeLink: (c, r) =>
    `Updated December 11, 2026: ${c} nations have qualified directly for Brazil — including hosts Brazil (A1), defending champions Spain (C1), and all 11 direct European qualifiers (England, Netherlands, Sweden, Italy, Norway, debutants Iceland, Republic of Ireland, Germany, France, and Denmark) — and every team now has its official group after the `,
  teamsLeadLink: "December 11 Final Draw",
  teamsLeadAfterLink: `. The final 3 places (Group A A4, Group D D4, and Group E E2) are decided in a triple-header on Friday, Feb 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco (Austria, El Salvador, Ghana, Haiti, South Africa, Venezuela).`,
  filterHeading: "Check Your Country's Status",
  filterSub: "Search any of the 29 confirmed nations or the 6 global play-off finalists.",
  filterPlaceholder: "e.g. England, USA, Sweden, Spain...",
  filterQuickCheck: "Quick check:",
  filterClear: "Clear",
  filterNoMatch: (q) => `No active 2027 qualifier or play-off contender matched "${q}".`,
  statusQualified: "Qualified",
  statusUefaPlayoff: "Dec 5 UEFA Play-Off",
  statusGlobalPlayoff: "Global Play-Offs",
  uefaHeading: "Dec 5 UEFA Play-Off Final Results (7 Direct + Austria to Global Play-Offs)",
  uefaLead:
    "All 8 two-legged ties concluded Saturday, December 5, 2026. England, Netherlands, Sweden, Italy, Norway, debutants Iceland, and Republic of Ireland qualified directly for Brazil; Austria (8th-ranked winner) advanced to the Feb 26, 2027 Rabat play-off final.",
  uefaBadge: "Completed · 8 Ties",
  uefaFirstLeg: "Match 1 (Dec 1):",
  uefaSecondLeg: "Match 2 (Dec 5):",
  tableCaption: "2027 Slot Allocation by Region (32 Total)",
  colConfed: "Confederation",
  colRegion: "Region",
  colSlots: "Slots",
  colConfirmed: "Confirmed",
  colStatusDate: "Status / Date",
  confirmedByRegionHeading: "All Confirmed Nations by Region",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmed · ${d}`,
  playoffPathwayLabel: "Teams in play-off pathway:",
  teamsAzHeading: (c, t) => `A–Z Country List (${c} of ${t} Confirmed)`,
  teamsAzSub: "Alphabetical quick-reference directory of all 29 nations qualified for Brazil 2027, with their official Dec 11 group slots and FIFA seeding pots.",
  teamsAzPlayoffNote:
    "Global Play-Off Finals (Fri, Feb 26, 2027 · Mohammed VI Football Complex, Rabat; local / UTC): 13:00 Path 2 Venezuela (#42) vs. South Africa (#49, Pitch 3) → Group D (D4) · 16:30 Path 1 Austria (#23) vs. El Salvador (#77, Pitch 2) → Group A (A4) · 20:00 Path 3 Haiti (#45) vs. Ghana (#55, Pitch 3) → Group E (E2).",
  teamsCtaTickets: "Tickets & Brazil Travel Guide →",
  teamsFaqHeading: "2027 Qualified Teams, Country List & Play-Offs FAQ",
  teamsFaqs: [
    {
      q: "Which 29 countries are on the 2027 FIFA Women's World Cup qualified country list?",
      a: "Following the December 11, 2026 Final Draw in Rio, 29 of 32 nations are confirmed across Groups A–H: host Brazil (A1); Spain, England, Germany, France, Denmark, Netherlands, Sweden, Italy, Norway, Iceland, and Republic of Ireland (UEFA); United States, Canada, Jamaica, and Mexico (CONCACAF); Japan, Australia, China PR, North Korea, South Korea, and Philippines (AFC); Algeria, Cameroon, Malawi, and Morocco (CAF); Argentina and Colombia (CONMEBOL); and New Zealand (OFC).",
    },
    {
      q: "Which 2027 Women's World Cup groups are the USA (USWNT) and England (Lionesses) in?",
      a: "Both qualified directly as Pot 1 seeds: four-time champions United States (USWNT, FIFA #4) headline Group H alongside Sweden, Republic of Ireland, and Philippines (facing Sweden on July 8 in Brasília), while European champions England (FIFA #2) top Group B against Denmark, Colombia, and Morocco.",
    },
    {
      q: "What pot and group are Australia's Matildas in for the 2027 Women's World Cup?",
      a: "Seeded in Pot 2 at FIFA #15 (December 7, 2026 ranking), Australia's Matildas were drawn into Group C (slot C2, opening against defending champions Spain C1), alongside debutants Malawi (C3) and Argentina (C4).",
    },
    {
      q: "How do the 2027 Women's World Cup play-offs decide the final 3 spots?",
      a: "Three single-match Inter-Confederation Play-Off Finals take place back-to-back on Friday, February 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco (local / UTC): 13:00 (08:00 ET, Pitch 3) Path 2 Venezuela vs. South Africa enters Group D (D4), 16:30 (11:30 ET, Pitch 2) Path 1 Austria vs. El Salvador enters Group A (A4, facing Brazil on July 4 in Brasília), and 20:00 (15:00 ET, Pitch 3) Path 3 Haiti vs. Ghana enters Group E (E2).",
    },
    {
      q: "Which nations are making their Women's World Cup debut in Brazil 2027?",
      a: "Three confirmed qualifiers make their first-ever FIFA Women's World Cup appearance in 2027: Iceland (Group F), Algeria (Group G), and Malawi (Group C). A fourth debutant is guaranteed via Play-Off Path 1 (Austria vs. El Salvador — neither has played at a Women's World Cup before), and Venezuela can become a fifth via Path 2.",
    },
  ],

  stadiumsEyebrow: "2027 FIFA Women's World Cup · June 24 – July 25, 2027",
  stadiumsH1: "8 Official Brazil Host Stadiums",
  stadiumsLead: (cap) =>
    `Brazil's 8 host stadiums hold ${cap} combined seats across four regions (Northeast, Central-West, Southeast, and South), led by Estádio do Maracanã in Rio de Janeiro (Brazil vs. New Zealand Jun 24 Opener & Jul 25 Final), Arena Itaquera in São Paulo (Brazil vs. North Korea Jun 29, Semi-final & Third-place Match), Mané Garrincha in Brasília (Path 1 vs. Brazil Jul 4 & Sweden vs. USA Jul 8), and Beira-Rio in Porto Alegre (USA vs. Philippines Jun 28 & Round of 16).`,
  stadiumsTableCaption: "Brazil 2027 Host Stadium Directory",
  colStadium: "Stadium",
  colCity: "Host City",
  colCapacity: "Capacity",
  colRole: "Key Tournament Role",
  pedigreeLabel: "Women's football history:",
  seatsLabel: "seats",
  stadiumsCtaDraw: "Official Groups A–H",
  stadiumsCtaTeams: (c, t) => `Qualified Teams (${c}/${t})`,
  stadiumsFaqHeading: "Brazil 2027 Stadiums, Host Cities & Weather FAQ",
  stadiumsFaqs: [
    {
      q: "Which 8 stadiums and cities host the 2027 FIFA Women's World Cup in Brazil?",
      a: "The eight official Brazil 2027 host venues are Estádio do Maracanã (officially Estádio Jornalista Mário Filho; Rio de Janeiro, 78,838), Estádio Nacional Mané Garrincha (Brasília, 72,788), Arena Castelão (Fortaleza, 63,903), Estádio Mineirão (Belo Horizonte, 61,927), Estádio Beira-Rio (Porto Alegre, 50,842), Arena Itaquera / Neo Química Arena (São Paulo, 49,205), Arena Fonte Nova (Salvador, 47,915), and Arena de Pernambuco (Recife, 44,300).",
    },
    {
      q: "Where does host nation Brazil play its Group A matches in 2027?",
      a: "Locked into Position A1, host nation Brazil plays its three group-stage matches on June 24, 2027 at Estádio do Maracanã in Rio de Janeiro (Opening Match), June 29 at Arena Itaquera in São Paulo, and July 4 at Estádio Nacional Mané Garrincha in Brasília.",
    },
    {
      q: "Which stadiums host the 2027 Women's World Cup Semi-Finals, Third-Place Match, and Final?",
      a: "Estádio do Maracanã in Rio de Janeiro hosts one Semi-Final and the July 25, 2027 Final, while Arena Itaquera (São Paulo Stadium) hosts the other Semi-Final and the Third-Place Bronze Final.",
    },
    {
      q: "What is the June and July weather like across Brazil's 8 World Cup stadiums?",
      a: "June–July is Brazilian winter: Fortaleza (24–31°C), Recife (22–29°C, coastal rainy season), and Salvador (22–28°C, coastal showers) stay tropical; Rio de Janeiro (20–26°C), Brasília (15–26°C, dry 1,120m altitude), Belo Horizonte (15–25°C), and São Paulo (14–23°C) are mild and dry; and Porto Alegre in the south is the coldest venue at 10–19°C.",
    },
    {
      q: "Why is Neo Química Arena called Arena Itaquera — and why is Maracanã listed as Estádio Jornalista Mário Filho?",
      a: "Under FIFA tournament naming rules, corporate stadium sponsors are omitted during World Cup play, so Corinthians' Neo Química Arena in eastern São Paulo appears on official match schedules as Arena Itaquera (or São Paulo Stadium, hosting a tournament-high 10 matches including Brazil vs. North Korea on June 29, USA vs. Republic of Ireland on July 4, and Semi-Final 1 on July 20). Meanwhile, Estádio Jornalista Mário Filho is the official municipal name of Rio de Janeiro's Estádio do Maracanã — named after Brazilian sports journalist Mário Filho — which hosts 9 matches led by the June 24 Opening Match and July 25 Final.",
    },
    {
      q: "Which 2027 Women's World Cup matches are played in Porto Alegre and Belo Horizonte?",
      a: "Estádio Beira-Rio in Porto Alegre (the tournament's coolest winter venue at 10–19°C) hosts 7 matches: Malawi vs. Argentina (Jun 26, #6), United States vs. Philippines (Jun 28, 21:00 BRT, #15), Denmark vs. Morocco (Jun 30, #20), France vs. Cameroon (Jul 3, #28), Australia vs. Malawi (Jul 5, #38), Philippines vs. Republic of Ireland (Jul 8, #48), and Round of 16 Match #53 (1E vs 2F, Jul 12). Estádio Mineirão in Belo Horizonte stages 8 matches: Spain vs. Australia (Jun 26, #5), Japan vs. Mexico (Jun 28, #14), England vs. Colombia (Jun 30, #19), Jamaica vs. Iceland (Jul 2, #27), Argentina vs. Spain (Jul 5, #37), Norway vs. Germany (Jul 7, #42), Round of 16 Match #51 (1B vs 2A, Jul 11), and Quarter-Final Match #57 (Jul 16).",
    },
  ],
};

const TR: WwcCopy = {
  navLabel: "2027 Brezilya",
  subOverview: "Genel Bakış",
  subSchedule: "Fikstür",
  subGroups: "Gruplar",
  subBracket: "Eleme Ağacı",
  subDraw: "11 Aralık Kurası",
  subTeams: (c, t) => `Takımlar (${c}/${t})`,
  subStadiums: "8 Stadyum",
  subTickets: "Biletler",
  subWatch: "TV & Yayın",
  crumbHome: "Ana Sayfa",
  crumbHub: "2027 Kadınlar Dünya Kupası",
  crumbSchedule: "64 Maçlık Fikstür",
  crumbBracket: "Eleme Ağacı",
  crumbWatch: "Hangi Kanalda",
  crumbDraw: "Final Kurası",
  crumbTeams: "Katılan Takımlar",
  crumbStadiums: "Ev Sahibi Stadyumlar",
  crumbTickets: "Bilet ve Seyahat",

  cdDays: "Gün",
  cdHours: "Saat",
  cdMin: "Dk",
  cdYourTime: "Yerel saatiniz:",
  cdInYourTz: "Saat diliminizde:",
  cdFallbackHint: "13:30 Rio (BRT) · 19:30 İstanbul (TRT) · 16:30 Londra",

  spotBadge: "Sıradaki Dünya Kupası",
  spotMeta: "Brezilya · 24 Haziran – 25 Temmuz 2027",
  spotTitle: "2027 FIFA Kadınlar Dünya Kupası Brezilya",
  spotDesc: (c, t) =>
    `11 Aralık 2026 MAM Rio Final Kurası tamamlandı ve resmi A–H grupları kesinleşti: Ev sahibi Brezilya 24 Haziran 2027'de Maracanã'da Yeni Zelanda ile açılışı yapıyor; son şampiyon İspanya C, İngiltere B, ABD ve İsveç ise H Grubu'nda (8 Temmuz, Brasília). ${c}/${t} takım kesinleşti; son 3 bilet 26 Şubat 2027'de Rabat'taki play-off finallerinde belli olacak.`,
  spotProgressLabel: "Kesinleşen Takımlar",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Takım (%${pct})`,
  spotCtaHub: "2027 Brezilya Rehberi",
  spotCtaDraw: "Resmi A–H Grupları",
  spotCtaTeams: (c, t) => `Takımlar (${c}/${t})`,
  spotCtaStadiums: "8 Stadyum →",
  spotCdLabel: "Rio Final Kurasına Kalan",
  spotCdExpired: "Rio'da Kura Günü",
  spotVaultDivider: "2026 Erkekler Dünya Kupası Arşivi · Tüm Sonuçlar ve İstatistikler",

  hubEyebrow: "10. FIFA Kadınlar Dünya Kupası · Brezilya · 24 Haziran – 25 Temmuz 2027",
  hubH1: "2027 FIFA Kadınlar Dünya Kupası Brezilya",
  hubLead: (c) =>
    `Güney Amerika'da düzenlenecek ilk FIFA Kadınlar Dünya Kupası'nda 32 takım ve 64 maç Brezilya'daki 8 stadyuma yayılıyor; turnuva 24 Haziran 2027'de Maracanã'daki Brezilya – Yeni Zelanda maçıyla açılıp 25 Temmuz Finaliyle kapanacak. 11 Aralık resmi A–H grupları, kesinleşen ${c} takım, 3. Aşama Genel Satış & PMA biletleri (1.097.053 satıldı) ve 8 ev sahibi şehir aşağıda yer alıyor.`,
  statTeams: "Takımlar",
  statTeamsSub: "Şu ana kadar kesinleşen",
  statFormat: "Gruplar & Format",
  statFormatSub: "İlk 2 Son 16'ya çıkar",
  statMatches: "Toplam Maç",
  statMatchesSub: "A–H grupları kesinleşti",
  statVenues: "Ev Sahibi Stadyum",
  statVenuesSub: "Brezilya'da 8 şehir",
  hubCdDrawLabel: "Final Grup Kurası · MAM Rio (11 Aralık 2026)",
  hubCdDrawExpired: "Final Kurası Tamamlandı · A–H Grupları Belli",
  hubCdOpenerLabel: "Açılış Maçı · Brezilya – Yeni Zelanda (24 Haz 2027)",
  hubCdOpenerExpired: "Brezilya'da Turnuva Başladı",
  hubFormatHeading: "Klasik 32 Takımlı Format (2026'daki 48 Takımlı Yapıdan Farklı)",
  hubFormatLink: "Resmi A–H Grupları ve Simülatör →",
  hubFormatBody:
    "Brezilya 2027, 8 grupta 4'er takımlı klasik 32 takım ve 64 maç formatını koruyor. Her gruptan ilk iki takım doğrudan Son 16'ya yükselir; Son 32 turu veya en iyi üçüncüler hesaplaması yok.",
  hubConfirmedHeading: (c, t) => `Kesinleşen Takımlar (${c} / ${t})`,
  hubConfirmedSub: "11 Aralık 2026 itibarıyla: MAM Rio kurasıyla resmi A–H grupları belirlendi; son 3 bilet 26 Şubat 2027'de Rabat'ta oynanacak.",
  hubConfirmedLink: "29 Takımı & 5 Aralık Sonuçlarını Gör →",
  hubMilestonesHeading: "Brezilya 2027: Kritik Tarihler",
  hubStadiumsHeading: "8 Resmi Ev Sahibi Şehir ve Stadyum",
  hubStadiumsSub: "Porto Alegre'den Fortaleza'ya 8 stadyum; açılış ve final Maracanã'da, bir yarı final Arena Itaquera'da.",
  hubStadiumsLink: "8 Stadyumun Tamamını Gör →",
  hubCapacityLabel: "Kapasite:",
  hubRemainingHeading: "Kalan 3 Kontenjan Nasıl Dolacak?",
  hubRemainingLink: "5 Aralık UEFA Sonuçları & Kıtalararası Play-Off →",
  hubSpotsRemaining: (n) => `${n} kontenjan kaldı`,
  hubMascotEyebrow: "Resmi Turnuva Maskotu · 6 Aralık 2026'da Tanıtıldı",
  hubMascotHeading: "Zanara ile Tanışın — 2027 Kadınlar Dünya Kupası Brezilya Resmi Maskotu",
  hubMascotBody:
    "6 Aralık 2026'da São Paulo'daki CCXP etkinliğinde 6 kez Dünya Yılın Futbolcusu seçilen Marta tarafından tanıtılan Zanara, Brezilya'nın Atlantik Ormanı'na (Mata Atlântica) özgü canlı kırmızı-yeşil tüylü neşeli bir ara papağanı (arara). 11 Aralık MAM Rio kura töreninde sahneye çıkan Zanara'nın ardından toplam 1.097.053 bilet satışıyla 3. Aşama Genel Satış ve PMA Taraftar Biletleri açıldı.",
  hubMascotCtaDraw: "Resmi A–H Grupları →",
  hubMascotCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",
  hubMascotFacts: [
    { label: "Resmi Adı", value: "Zanara · Brezilya 2027 Resmi Maskotu" },
    { label: "Tanıtım", value: "6 Aralık 2026 · CCXP São Paulo (Marta)" },
    { label: "Tür ve Köken", value: "Brezilya Atlantik Ormanı ara papağanı (arara)" },
    { label: "Bilet Satışı", value: "3. Aşama Açık (23 Mar'a dek) · 1.097.053 Satıldı" },
  ],
  hubFaqHeading: "Sık Sorulan Sorular",

  tagHostGroupA: "Ev Sahibi · A Grubu",
  tagDefendingChamp: "Son şampiyon",
  tagDebut: "İlk Dünya Kupası",
  tagQualified: "Katılmaya hak kazandı",
  tagFourTime: "4 kez Dünya Şampiyonu",
  tagTwoTime: "2 kez Dünya Şampiyonu",
  tag2011Winners: "2011 Dünya Şampiyonu",

  drawEyebrow: "2027 FIFA Kadınlar Dünya Kupası · MAM Rio Resmi Sonuçları",
  drawH1: "Resmi Kura Sonuçları: A–H Grupları (11 Aralık 2026)",
  drawLead:
    "Brezilya 2027'de yer alacak 32 takımın grup dağılımı 11 Aralık 2026 Cuma günü Rio de Janeiro'daki Modern Sanat Müzesi'nde (MAM Rio) kesinleşti. Ev sahibi Brezilya 24 Haziran 2027'de (16:00 BRT) Maracanã'da Yeni Zelanda ile açılışı yaparken son şampiyon İspanya C, İngiltere B, ABD ve İsveç ise H Grubu'nda (8 Temmuz, Brasília) eşleşti.",
  drawCdLabel: "Final Kurası Durumu (11 Aralık 2026)",
  drawCdExpired: "Tamamlandı · Resmi A–H Grupları Kesinleşti",
  drawWatchHeading: "Tören Tekrarı ve Yayın Bilgileri",
  drawWatchBody:
    "MAM Rio kura töreninin tekrarını ve grup özetlerini tüm dünyada FIFA+ (web sitesi, mobil ve TV uygulamaları) üzerinden ücretsiz izleyebilirsiniz; bölgesel FIFA yayıncıları da özetleri yayınlıyor.",
  drawWatchBroadcasts:
    "Yayınlar: Küresel ücretsiz FIFA+ yayınının yanı sıra ABD'de Netflix (yayın 10:30 ET / kura 11:30 ET), Avustralya'da Network 10 ve Paramount+ ekranlarında.",
  drawWatchCeremony:
    "Tören ve Maskot: Sunucular Julie Ertz ve Dame Sarai Bareman; yardımcılar Formiga, Kaká, Rebeca Andrade ve Jade Picon; müzikte Ludmilla ve Marina Sena ile resmi maskot Zanara sahnede.",
  drawTimesHeading: "Dünya Geneli Kura Saatleri",
  drawTimesNote: "BRT = Brezilya Saati (UTC-3), Rio de Janeiro yerel saati.",
  drawRulesHeading: "Kura Prosedürü ve Konfederasyon Kuralları",
  drawRules: [
    { title: "Ev sahibi ayrıcalığı:", body: "Brezilya otomatik olarak 1. Torba ve A Grubu A1 pozisyonuna yerleştirildi; 24 Haziran 2027'de Maracanã'da açılış maçını oynayacak." },
    { title: "Torba çekim sırası:", body: "11 Aralık kurasında önce 1. Torba çekildi (diğer 7 seri başı B–H gruplarına yerleşti), ardından sırasıyla 2., 3. ve 4. torbalar dağıtıldı." },
    { title: "Aynı konfederasyondan en fazla 1 takım (UEFA hariç):", body: "Aynı grupta aynı kıtadan iki takım yer alamadı; yalnızca Avrupa (UEFA) temsilcilerinden bir grupta en fazla 2 takım bulunabiliyor." },
    { title: "4. Torba kıtalararası play-off kontenjanları:", body: "26 Şubat 2027'de Rabat'ta oynanacak kıtalararası play-off'ların 3 galibi, 11 Aralık kurasında 4. Torba'dan kıta kısıtlamalarına uygun şekilde A, D ve E gruplarına çekildi." },
  ],
  drawPotsHeading: "4 Seri Başı Torbası Nasıl Oluşuyor?",
  drawPotsLead:
    "7 Aralık 2026 FIFA Kadınlar Dünya Sıralaması yayımlandı ve 4 kura torbası kesinleşti. İlk 4 sıradaki İspanya (#1), İngiltere (#2), Almanya (#3) ve ABD (#4), gruplarını lider bitirmeleri halinde yarı finalden önce karşılaşmayacak şekilde ayrı eleme yollarına dağıtılır.",
  drawPots: [
    { pot: "1. Torba (8 Takım)", rule: "Ev sahibi Brezilya (#7, A1), İspanya (#1), İngiltere (#2), Almanya (#3), ABD (#4), Japonya (#5), Fransa (#6) ve Kanada (#8)." },
    { pot: "2. Torba (8 Takım)", rule: "Hollanda (#9), İsveç (#10), Danimarka (#11), Kuzey Kore (#12), Norveç (#13), İtalya (#14), Avustralya (#15) ve İzlanda (#16)." },
    { pot: "3. Torba (8 Takım)", rule: "İrlanda (#17), Çin (#19), Güney Kore (#20), Kolombiya (#22), Meksika (#28), Arjantin (#29), Yeni Zelanda (#33) ve Jamaika (#35)." },
    { pot: "4. Torba (8 Takım)", rule: "Filipinler (#39), Kamerun (#60), Fas (#65), Cezayir (#73), Malavi (#99) + 26 Şubat 2027 Rabat kıtalararası play-off'larının 3 galibi." },
  ],
  drawProjectedHeading: "Kesinleşen 1. Torba (7 Aralık Sıralaması)",
  drawProjectedBadge: "Kesinleşti · 7 Aralık FIFA Sıralaması",
  drawProjectedLead: "7 Aralık 2026 FIFA sıralamasıyla 1. Torba netleşti: Kanada (#8) 1. Torbaya yükselirken Hollanda (#9) ve İsveç (#10) 2. Torbada kaldı; İngiltere 2. sıraya çıktı.",
  drawBoardHeading: "Resmi A–H Grupları Kesinleşti",
  drawBoardLead:
    "Yukarıdaki 32 sıra (A1–H4), 24 Haziran Brezilya – Yeni Zelanda Maracanã açılışı ve 8 Temmuz İsveç – ABD Brasília maçı dahil 11 Aralık MAM Rio resmi kura sonuçlarını yansıtır.",
  drawGroupLabel: (g) => `${g} Grubu`,
  drawSlotPending: "Play-Off Yolu",
  drawPlayoffHeading: "Rabat Kıtalararası Play-Off Finalleri (26 Şub 2027) · A, D ve E Grupları",
  drawPlayoffBody:
    "FIFA üç tek maçlık finalin 26 Şubat 2027 Cuma günü Rabat'taki Mohammed VI Futbol Kompleksi'nde (Fas; yerel / UTC) arka arkaya oynanacağını duyurdu: 13:00 (16:00 TSİ, Saha 3) Yol 2 Venezuela (#42) – Güney Afrika (#49) → D Grubu (D4; Kanada, Çin ve İtalya ile) · 16:30 (19:30 TSİ, Saha 2) Yol 1 Avusturya (#23) – El Salvador (#77) → A Grubu (A4, 4 Temmuz Brasília'da Brezilya rakibi) · 20:00 (23:00 TSİ, Saha 3) Yol 3 Haiti (#45) – Gana (#55) → E Grubu (E2; Almanya, Güney Kore ve Norveç ile).",
  drawCtaTeams: (c) => `Kesinleşen ${c} Takımı Gör`,
  drawCtaStadiums: "8 Stadyumun Tamamı",
  drawCtaTickets: "Bilet ve Seyahat Rehberi",
  drawFaqHeading: "Kura Hakkında Sık Sorulanlar",

  teamsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Brezilya",
  teamsH1: (c, t) => `Katılan Takımlar (${c} / ${t} Kesinleşti)`,
  teamsLeadBeforeLink: (c, _r) =>
    `11 Aralık 2026 itibarıyla ev sahibi Brezilya (A1), son şampiyon İspanya (C1) ve 11 doğrudan Avrupa temsilcisi (İngiltere, Hollanda, İsveç, İtalya, Norveç, İzlanda, İrlanda, Almanya, Fransa, Danimarka) dahil ${c} ülke kesinleşti ve `,
  teamsLeadLink: "11 Aralık Final Kurası",
  teamsLeadAfterLink: " ile tüm takımların resmi grupları belli oldu. Son 3 bilet (A Grubu A4, D Grubu D4 ve E Grubu E2) 26 Şubat 2027 Cuma günü Fas'ın Rabat kentindeki Mohammed VI Futbol Kompleksi'nde oynanacak play-off finallerinde (Avusturya, El Salvador, Gana, Haiti, Güney Afrika, Venezuela) sahibini bulacak.",
  filterHeading: "Ülke Durumunu Kontrol Et",
  filterSub: "Kesinleşen 29 ülkeyi veya 6 kıtalararası play-off finalistini arayın.",
  filterPlaceholder: "örn. İngiltere, ABD, İsveç, İspanya...",
  filterQuickCheck: "Hızlı kontrol:",
  filterClear: "Temizle",
  filterNoMatch: (q) => `"${q}" ile eşleşen 2027 katılımcısı veya play-off adayı bulunamadı.`,
  statusQualified: "Kesinleşti",
  statusUefaPlayoff: "5 Aralık UEFA Play-Off",
  statusGlobalPlayoff: "Kıtalararası Play-Off",
  uefaHeading: "5 Aralık UEFA Play-Off Sonuçları (7 Doğrudan + Avusturya Kıtalararası Play-Off'ta)",
  uefaLead:
    "8 çift ayaklı eşleşme 5 Aralık 2026 Cumartesi tamamlandı. İngiltere, Hollanda, İsveç, İtalya, Norveç, ilk kez katılan İzlanda ve İrlanda doğrudan Brezilya'ya giderken 8. sıradaki Avusturya kıtalararası play-off'a kaldı.",
  uefaBadge: "Tamamlandı · 8 Eşleşme",
  uefaFirstLeg: "İlk maç (1 Aralık):",
  uefaSecondLeg: "Rövanş (5 Aralık):",
  tableCaption: "Bölgelere Göre 2027 Kontenjan Dağılımı (Toplam 32)",
  colConfed: "Konfederasyon",
  colRegion: "Bölge",
  colSlots: "Kontenjan",
  colConfirmed: "Kesinleşen",
  colStatusDate: "Durum / Tarih",
  confirmedByRegionHeading: "Bölgelere Göre Kesinleşen Tüm Ülkeler",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Kesinleşti · ${d}`,
  playoffPathwayLabel: "Play-off yolundaki takımlar:",
  teamsAzHeading: (c, t) => `A'dan Z'ye Ülke Listesi (${c} / ${t} Kesinleşti)`,
  teamsAzSub: "Brezilya 2027'ye katılmayı garantileyen 29 ülkenin alfabetik hızlı listesi, 11 Aralık resmi grup konumları ve FIFA torbaları.",
  teamsAzPlayoffNote:
    "Kıtalararası Play-Off Finalleri (26 Şub 2027 Cuma · Mohammed VI Futbol Kompleksi, Rabat; yerel / UTC): 13:00 Yol 2 Venezuela (#42) – Güney Afrika (#49, Saha 3) → D Grubu (D4) · 16:30 Yol 1 Avusturya (#23) – El Salvador (#77, Saha 2) → A Grubu (A4) · 20:00 Yol 3 Haiti (#45) – Gana (#55, Saha 3) → E Grubu (E2).",
  teamsCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",
  teamsFaqHeading: "2027 Katılan Takımlar, Ülke Listesi ve Play-Off SSS",
  teamsFaqs: [
    {
      q: "2027 FIFA Kadınlar Dünya Kupası'na katılması kesinleşen 29 ülke hangileri?",
      a: "11 Aralık 2026 Rio kurası sonrasında A–H gruplarına yerleşen 29 ülke: ev sahibi Brezilya (A1); Avrupa'dan İspanya, İngiltere, Almanya, Fransa, Danimarka, Hollanda, İsveç, İtalya, Norveç, İzlanda ve İrlanda; Kuzey/Orta Amerika'dan ABD, Kanada, Jamaika ve Meksika; Asya'dan Japonya, Avustralya, Çin, Kuzey Kore, Güney Kore ve Filipinler; Afrika'dan Cezayir, Kamerun, Malavi ve Fas; Güney Amerika'dan Arjantin ve Kolombiya; Okyanusya'dan Yeni Zelanda.",
    },
    {
      q: "ABD, İngiltere ve Avustralya (Matildas) 2027 Dünya Kupası'nda hangi gruplarda?",
      a: "ABD (1. Torba, FIFA #4) H Grubu'nda İsveç, İrlanda ve Filipinler ile; İngiltere (1. Torba, FIFA #2) B Grubu'nda Danimarka, Kolombiya ve Fas ile; 2. Torba'dan çekilen Avustralya (FIFA #15) ise C Grubu'nda son şampiyon İspanya, Arjantin ve Malavi ile eşleşti.",
    },
    {
      q: "Son 3 kontenjanı belirleyecek 26 Şubat 2027 Rabat play-off finalleri hangi gruplara gidiyor?",
      a: "26 Şubat 2027 Cuma günü Rabat'taki Mohammed VI Futbol Kompleksi'nde (Fas; yerel / UTC) arka arkaya üç tek maçlık final oynanacak: 13:00 (16:00 TSİ, Saha 3) Yol 2 Venezuela – Güney Afrika galibi D Grubu'na (D4), 16:30 (19:30 TSİ, Saha 2) Yol 1 Avusturya – El Salvador galibi A Grubu'na (A4, Brezilya'nın grubu) ve 20:00 (23:00 TSİ, Saha 3) Yol 3 Haiti – Gana galibi E Grubu'na (E2) yerleşecek.",
    },
    {
      q: "Brezilya 2027'de ilk kez Kadınlar Dünya Kupası oynayacak ülkeler hangileri?",
      a: "Doğrudan vize alan üç ülke turnuva tarihinde ilk kez sahne alacak: İzlanda (F Grubu), Cezayir (G Grubu) ve Malavi (C Grubu). Ayrıca Yol 1 finalindeki iki takımın da (Avusturya ve El Salvador) daha önce Kadınlar Dünya Kupası'na katılmamış olması dördüncü yeni katılımcıyı garantilerken, Yol 2'deki Venezuela da beşinci ilk katılımcı olma şansına sahip.",
    },
  ],

  stadiumsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · 24 Haziran – 25 Temmuz 2027",
  stadiumsH1: "Brezilya'daki 8 Resmi Turnuva Stadyumu",
  stadiumsLead: (cap) =>
    `Brezilya'nın 8 turnuva stadyumu toplam ${cap} koltuk kapasitesiyle dört bölgeye yayılıyor: Rio'daki Maracanã (24 Haz Brezilya – Yeni Zelanda Açılışı ve 25 Tem Finali), São Paulo Arena Itaquera (29 Haz Brezilya – Kuzey Kore ve Yarı Final), Brasília Mané Garrincha (4 Tem Yol 1 – Brezilya ve 8 Tem İsveç – ABD) ile Porto Alegre Beira-Rio (28 Haz ABD – Filipinler ve Son 16) öne çıkıyor.`,
  stadiumsTableCaption: "Brezilya 2027 Stadyum Rehberi",
  colStadium: "Stadyum",
  colCity: "Ev Sahibi Şehir",
  colCapacity: "Kapasite",
  colRole: "Turnuva Rolü",
  pedigreeLabel: "Kadın futbolu geçmişi:",
  seatsLabel: "koltuk",
  stadiumsCtaDraw: "Resmi A–H Grupları",
  stadiumsCtaTeams: (c, t) => `Katılan Takımlar (${c}/${t})`,
  stadiumsFaqHeading: "Brezilya 2027 Stadyumları, Ev Sahibi Şehirler ve İklim SSS",
  stadiumsFaqs: [
    {
      q: "2027 Kadınlar Dünya Kupası'na Brezilya'da hangi 8 stadyum ve şehir ev sahipliği yapıyor?",
      a: "Sekiz resmi stadyum şunlardır: Estádio do Maracanã (Rio de Janeiro, 78.838), Estádio Nacional Mané Garrincha (Brasília, 72.788), Arena Castelão (Fortaleza, 63.903), Estádio Mineirão (Belo Horizonte, 61.927), Estádio Beira-Rio (Porto Alegre, 50.842), Arena Itaquera (São Paulo, 49.205), Arena Fonte Nova (Salvador, 47.915) ve Arena de Pernambuco (Recife, 44.300).",
    },
    {
      q: "Ev sahibi Brezilya A Grubu maçlarını hangi stadyumlarda oynayacak?",
      a: "A1 konumundaki Brezilya grup maçlarını 24 Haziran 2027'de Rio Maracanã'da (Yeni Zelanda açılış maçı), 29 Haziran'da São Paulo Arena Itaquera'da (Kuzey Kore) ve 4 Temmuz'da Brasília Mané Garrincha'da (Yol 1 galibi) oynayacak.",
    },
    {
      q: "Yarı finaller, üçüncülük maçı ve 25 Temmuz Finali hangi stadyumlarda?",
      a: "Rio de Janeiro'daki Maracanã bir yarı finale ve 25 Temmuz 2027 Finali'ne; São Paulo'daki Arena Itaquera ise diğer yarı finale ve 24 Temmuz Üçüncülük Maçı'na ev sahipliği yapacak.",
    },
    {
      q: "Haziran ve Temmuz aylarında 8 stadyumda hava durumu nasıl?",
      a: "Haziran–Temmuz Brezilya kışıdır: Fortaleza (24–31°C), Recife (22–29°C, yağışlı kıyı sezonu) ve Salvador (22–28°C) sıcak; Rio (20–26°C), Brasília (15–26°C, 1.120 m kuru yayla), Belo Horizonte (15–25°C) ve São Paulo (14–23°C) ılıman ve kuru; güneydeki Porto Alegre ise 10–19°C ile en serin şehirdir.",
    },
  ],
};

const PT: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Visão Geral",
  subSchedule: "Tabela",
  subGroups: "Grupos",
  subBracket: "Chaveamento",
  subDraw: "Sorteio 11 Dez",
  subTeams: (c, t) => `Seleções (${c}/${t})`,
  subStadiums: "8 Estádios",
  subTickets: "Ingressos",
  subWatch: "Onde Assistir",
  crumbHome: "Início",
  crumbHub: "Copa Feminina 2027",
  crumbSchedule: "Tabela Completa (64 Jogos)",
  crumbBracket: "Chaveamento do Mata-Mata",
  crumbWatch: "Onde Assistir",
  crumbDraw: "Sorteio Final",
  crumbTeams: "Seleções Classificadas",
  crumbStadiums: "Estádios-Sede",
  crumbTickets: "Ingressos e Viagem",
  cdDays: "Dias",
  cdHours: "Horas",
  cdMin: "Min",
  cdYourTime: "Seu horário:",
  cdInYourTz: "No seu fuso horário:",
  cdFallbackHint: "13h30 Brasília (BRT) · 11h30 ET · 16h30 GMT",
  spotBadge: "Próxima Copa do Mundo",
  spotMeta: "Brasil · 24 de junho – 25 de julho de 2027",
  spotTitle: "Copa do Mundo Feminina da FIFA 2027 Brasil",
  spotDesc: (c, t) =>
    `O Sorteio Final de 11 de dezembro no MAM Rio definiu todos os Grupos A–H: o Brasil estreia contra a Nova Zelândia em 24 de junho no Maracanã, a Espanha lidera o Grupo C, a Inglaterra encabeça o B e EUA x Suécia se enfrentam no Grupo H (8 jul, Brasília). ${c} de ${t} seleções já estão garantidas, restando 3 vagas na repescagem de 26 fev 2027 em Rabat.`,
  spotProgressLabel: "Seleções Garantidas",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Seleções (${pct}%)`,
  spotCtaHub: "Guia Brasil 2027",
  spotCtaDraw: "Grupos Oficiais A–H",
  spotCtaTeams: (c, t) => `Seleções (${c}/${t})`,
  spotCtaStadiums: "8 Estádios →",
  spotCdLabel: "Contagem para o Sorteio no Rio",
  spotCdExpired: "Dia do Sorteio no Rio",
  spotVaultDivider: "Arquivo da Copa Masculina 2026 · Resultados Finais e Estatísticas",
  hubEyebrow: "10ª Copa do Mundo Feminina da FIFA · Brasil · 24 jun – 25 jul 2027",
  hubH1: "Copa do Mundo Feminina da FIFA 2027 Brasil",
  hubLead: (c) =>
    `A primeira Copa do Mundo Feminina na América do Sul reúne 32 seleções e 64 jogos em 8 estádios brasileiros, abrindo em 24 de junho com Brasil x Nova Zelândia e encerrando em 25 de julho no Maracanã. Confira os Grupos A–H oficiais do sorteio de 11 de dezembro, as ${c} seleções confirmadas, a Venda Geral Fase 3 e Ingressos PMA (1.097.053 vendidos) e as 8 cidades-sede.`,
  statTeams: "Seleções",
  statTeamsSub: "Confirmadas até agora",
  statFormat: "Grupos e Formato",
  statFormatSub: "Top 2 vão às Oitavas",
  statMatches: "Total de Jogos",
  statMatchesSub: "Grupos A–H confirmados",
  statVenues: "Estádios-Sede",
  statVenuesSub: "Em 8 cidades brasileiras",
  hubCdDrawLabel: "Sorteio Final · MAM Rio (11 dez 2026)",
  hubCdDrawExpired: "Sorteio Concluído · Grupos A–H Definidos",
  hubCdOpenerLabel: "Abertura · Brasil x Nova Zelândia (24 jun 2027)",
  hubCdOpenerExpired: "Torneio em Andamento no Brasil",
  hubFormatHeading: "Formato Clássico de 32 Seleções (Diferente de 2026)",
  hubFormatLink: "Grupos Oficiais A–H e Simulador →",
  hubFormatBody:
    "O Brasil 2027 mantém 32 seleções em 8 grupos de 4 e 64 partidas no total. As duas melhores de cada grupo avançam direto às oitavas de final — sem fase de 32 nem repescagem de terceiros colocados.",
  hubConfirmedHeading: (c, t) => `Seleções Confirmadas (${c} de ${t})`,
  hubConfirmedSub: "Atualizado em 11 de dezembro de 2026: Grupos A–H definidos no MAM Rio; as 3 vagas finais serão decididas em 26 fev 2027 em Rabat.",
  hubConfirmedLink: "Buscar 29 Seleções e Resultados de 5 Dez →",
  hubMilestonesHeading: "Caminho para o Brasil 2027: Datas-Chave",
  hubStadiumsHeading: "8 Cidades-Sede e Estádios Oficiais",
  hubStadiumsSub: "De Porto Alegre a Fortaleza, liderados pelo Maracanã e pela Arena Itaquera.",
  hubStadiumsLink: "Ver Todos os 8 Estádios →",
  hubCapacityLabel: "Capacidade:",
  hubRemainingHeading: "3 Vagas Restantes",
  hubRemainingLink: "Ver Resultados UEFA (5 Dez) e Repescagem →",
  hubSpotsRemaining: (n) => `${n} vaga${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  hubMascotEyebrow: "Mascote Oficial da Copa Feminina 2027 · Revelada em 6 Dez 2026",
  hubMascotHeading: "Zanara — Conheça a Mascote da Copa do Mundo Feminina 2027 no Brasil",
  hubMascotBody:
    "Apresentada pela rainha Marta na CCXP em São Paulo em 6 de dezembro de 2026, Zanara é a mascote oficial da Copa do Mundo Feminina da FIFA 2027: uma vibrante arara vermelha e verde da Mata Atlântica brasileira que simboliza alegria, biodiversidade e a primeira Copa Feminina na América do Sul. Após brilhar no Sorteio de 11 de dezembro no MAM Rio, a venda avançou para a Fase 3 geral e Ingressos PMA (1.097.053 ingressos vendidos).",
  hubMascotCtaDraw: "Grupos Oficiais A–H →",
  hubMascotCtaTickets: "Guia de Ingressos e Viagem →",
  hubMascotFacts: [
    { label: "Nome Oficial", value: "Zanara · Mascote da Copa Feminina 2027" },
    { label: "Revelação", value: "6 dez 2026 · CCXP São Paulo (por Marta)" },
    { label: "Espécie e Origem", value: "Arara nativa da Mata Atlântica brasileira" },
    { label: "Ingressos", value: "Fase 3 Aberta (até 23 mar) · 1.097.053 Vendidos" },
  ],
  hubFaqHeading: "Perguntas Frequentes",
  tagHostGroupA: "Anfitriã · Grupo A",
  tagDefendingChamp: "Atual campeã",
  tagDebut: "Estreia em Copas",
  tagQualified: "Classificada",
  tagFourTime: "4× campeã mundial",
  tagTwoTime: "2× campeã mundial",
  tag2011Winners: "Campeã mundial 2011",
  drawEyebrow: "Copa do Mundo Feminina 2027 · Resultado Oficial MAM Rio",
  drawH1: "Resultado Oficial do Sorteio: Grupos A–H",
  drawLead:
    "As 32 vagas do Brasil 2027 foram distribuídas nos Grupos A–H na sexta-feira, 11 de dezembro de 2026, no Museu de Arte Moderna (MAM Rio). O Brasil estreia contra a Nova Zelândia em 24 de junho (16h00 BRT) no Maracanã, depois enfrenta a Coreia do Norte em São Paulo (29 jun) e a Chave 1 em Brasília (4 jul), enquanto EUA x Suécia duelam no Grupo H em 8 de julho em Brasília.",
  drawCdLabel: "Status do Sorteio Final (11 dez 2026)",
  drawCdExpired: "Concluído · Grupos Oficiais A–H Confirmados",
  drawWatchHeading: "Replay da Cerimônia e Transmissão",
  drawWatchBody:
    "Reveja a cerimônia completa do MAM Rio e os destaques dos grupos gratuitamente pela FIFA+ (site e aplicativos), além das emissoras parceiras.",
  drawWatchBroadcasts:
    "Transmissões: Ao vivo e grátis no mundo todo na FIFA+, nos EUA na Netflix (10h30 ET / sorteio 11h30 ET) e na Austrália na Network 10 e Paramount+.",
  drawWatchCeremony:
    "Cerimônia e Mascote: Condução de Julie Ertz e Dame Sarai Bareman, com Formiga, Kaká, Rebeca Andrade e Jade Picon, shows de Ludmilla e Marina Sena e a mascote oficial Zanara.",
  drawTimesHeading: "Horários do Sorteio pelo Mundo",
  drawTimesNote: "BRT = Horário de Brasília (UTC-3), hora local no Rio de Janeiro.",
  drawRulesHeading: "Procedimento do Sorteio e Separação por Confederação",
  drawRules: [
    { title: "Cabeça de chave anfitriã:", body: "O Brasil ocupa automaticamente o Pote 1, Grupo A (posição A1) para abrir o torneio no Maracanã em 24 de junho de 2027." },
    { title: "Ordem dos potes:", body: "Em 11 de dezembro, a FIFA sorteou primeiro o Pote 1 (colocando as outras 7 cabeças de chave nos Grupos B–H) e depois os Potes 2, 3 e 4 em sequência." },
    { title: "Separação geográfica (máx. 2 da UEFA):", body: "Nenhum grupo pôde ter mais de uma seleção da mesma confederação — exceto a Europa (UEFA), com até duas seleções por grupo." },
    { title: "Vagas da repescagem no Pote 4:", body: "As três rotas da repescagem mundial (26 fev 2027, Rabat) foram sorteadas do Pote 4 em 11 de dezembro para os Grupos A, D e E, respeitando as restrições geográficas." },
  ],
  drawPotsHeading: "Como Funcionam os 4 Potes",
  drawPotsLead: "Definidos pelo Ranking Mundial Feminino da FIFA de 7 de dezembro de 2026 (29/32 seleções confirmadas). As quatro primeiras (Espanha #1, Inglaterra #2, Alemanha #3 e EUA #4) ficam em caminhos separados no mata-mata se vencerem seus grupos.",
  drawPots: [
    { pot: "Pote 1 (8 Seleções)", rule: "Brasil (#7, sede em A1), Espanha (#1), Inglaterra (#2), Alemanha (#3), EUA (#4), Japão (#5), França (#6) e Canadá (#8)." },
    { pot: "Pote 2 (8 Seleções)", rule: "Países Baixos (#9), Suécia (#10), Dinamarca (#11), Coreia do Norte (#12), Noruega (#13), Itália (#14), Austrália (#15) e Islândia (#16)." },
    { pot: "Pote 3 (8 Seleções)", rule: "Irlanda (#17), China (#19), Coreia do Sul (#20), Colômbia (#22), México (#28), Argentina (#29), Nova Zelândia (#33) e Jamaica (#35)." },
    { pot: "Pote 4 (8 Seleções)", rule: "Filipinas (#39), Camarões (#60), Marrocos (#65), Argélia (#73), Malawi (#99) + 3 vencedoras da repescagem mundial (26 fev 2027, Rabat)." },
  ],
  drawProjectedHeading: "Pote 1 Confirmado (Ranking 7 Dez)",
  drawProjectedBadge: "Confirmado · Ranking FIFA 7 Dez",
  drawProjectedLead: "Definido pelo Ranking FIFA de 7 de dezembro: o Canadá (#8) subiu ao Pote 1 à frente de Países Baixos (#9) e Suécia (#10), enquanto a Inglaterra chegou ao 2º lugar.",
  drawBoardHeading: "Grupos Oficiais A–H Confirmados",
  drawBoardLead:
    "Todas as 32 posições (A1–H4) acima refletem o sorteio oficial de 11 de dezembro no MAM Rio, incluindo a abertura Brasil x Nova Zelândia no Maracanã (24 jun) e Suécia x EUA em Brasília (8 jul).",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Chave Repescagem",
  drawPlayoffHeading: "Finais da Repescagem em Rabat (26 fev 2027) · Grupos A, D e E",
  drawPlayoffBody:
    "A FIFA confirmou rodada tripla em jogo único na sexta, 26 de fevereiro de 2027, no Complexo de Futebol Mohammed VI em Rabat, Marrocos (hora local / UTC): 13:00 (10h00 BRT, Campo 3) Chave 2 Venezuela (#42) x África do Sul (#49) → Grupo D (D4, com Canadá, China e Itália) · 16:30 (13h30 BRT, Campo 2) Chave 1 Áustria (#23) x El Salvador (#77) → Grupo A (A4, contra o Brasil em 4 jul em Brasília) · 20:00 (17h00 BRT, Campo 3) Chave 3 Haiti (#45) x Gana (#55) → Grupo E (E2, com Alemanha, Coreia do Sul e Noruega).",
  drawCtaTeams: (c) => `Ver Todas as ${c} Seleções`,
  drawCtaStadiums: "Explorar 8 Estádios",
  drawCtaTickets: "Ingressos e Viagem",
  drawFaqHeading: "Dúvidas sobre o Sorteio",
  teamsEyebrow: "Copa do Mundo Feminina 2027 · Brasil",
  teamsH1: (c, t) => `Seleções Classificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Atualizado em 11 de dezembro de 2026: ${c} seleções garantiram vaga direta e já conhecem seus grupos oficiais após o `,
  teamsLeadLink: "Sorteio Final de 11 de dezembro",
  teamsLeadAfterLink: " no MAM Rio. As últimas 3 vagas (Grupo A A4, Grupo D D4 e Grupo E E2) serão decididas na rodada tripla de sexta, 26 de fevereiro de 2027, no Complexo de Futebol Mohammed VI em Rabat, Marrocos (Áustria, El Salvador, Gana, Haiti, África do Sul e Venezuela).",
  filterHeading: "Consulte a Situação do Seu País",
  filterSub: "Busque entre as 29 seleções classificadas ou as 6 finalistas da repescagem mundial.",
  filterPlaceholder: "ex.: Brasil, Inglaterra, EUA, Espanha...",
  filterQuickCheck: "Busca rápida:",
  filterClear: "Limpar",
  filterNoMatch: (q) => `Nenhuma seleção classificada ou nos playoffs de 2027 correspondeu a "${q}".`,
  statusQualified: "Classificada",
  statusUefaPlayoff: "Playoff UEFA 5 Dez",
  statusGlobalPlayoff: "Repescagem Mundial",
  uefaHeading: "Resultados Finais Playoffs UEFA (5 Dez · 7 Diretas + Áustria na Repescagem)",
  uefaLead: "Todos os 8 confrontos terminaram sábado, 5 de dezembro de 2026. Inglaterra, Países Baixos, Suécia, Itália, Noruega, Islândia (estreia) e Irlanda avançaram direto; a Áustria (8ª) foi à repescagem mundial.",
  uefaBadge: "Concluído · 8 Confrontos",
  uefaFirstLeg: "Ida (1 dez):",
  uefaSecondLeg: "Volta (5 dez):",
  tableCaption: "Distribuição de Vagas por Região (32 no Total)",
  colConfed: "Confederação",
  colRegion: "Região",
  colSlots: "Vagas",
  colConfirmed: "Confirmadas",
  colStatusDate: "Status / Data",
  confirmedByRegionHeading: "Todas as Seleções Confirmadas por Região",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmadas · ${d}`,
  playoffPathwayLabel: "Seleções na rota da repescagem:",
  teamsAzHeading: (c, t) => `Lista de Países de A a Z (${c} de ${t})`,
  teamsAzSub: "Lista alfabética rápida de todas as 29 seleções classificadas para o Brasil 2027 com posições oficiais nos grupos e potes FIFA.",
  teamsAzPlayoffNote:
    "Repescagem mundial (Sex, 26 fev 2027 · Complexo Mohammed VI, Rabat; hora local / UTC): 13:00 Chave 2 Venezuela (#42) x África do Sul (#49, Campo 3) → Grupo D (D4) · 16:30 Chave 1 Áustria (#23) x El Salvador (#77, Campo 2) → Grupo A (A4) · 20:00 Chave 3 Haiti (#45) x Gana (#55, Campo 3) → Grupo E (E2).",
  teamsCtaTickets: "Guia de Ingressos e Viagem →",
  teamsFaqHeading: "Perguntas Frequentes: Seleções Classificadas e Repescagem 2027",
  teamsFaqs: [
    {
      q: "Quais são as 29 seleções já classificadas para a Copa do Mundo Feminina 2027?",
      a: "Após o sorteio de 11 de dezembro no MAM Rio, 29 de 32 países estão confirmados nos Grupos A–H: Brasil (anfitrião, A1); Espanha, Inglaterra, Alemanha, França, Dinamarca, Países Baixos, Suécia, Itália, Noruega, Islândia e Irlanda (UEFA); EUA, Canadá, Jamaica e México (CONCACAF); Japão, Austrália, China, Coreia do Norte, Coreia do Sul e Filipinas (AFC); Argélia, Camarões, Malawi e Marrocos (CAF); Argentina e Colômbia (CONMEBOL); e Nova Zelândia (OFC).",
    },
    {
      q: "Em quais grupos ficaram Brasil, Estados Unidos, Inglaterra, Espanha e Austrália?",
      a: "O Brasil lidera o Grupo A (Nova Zelândia, Coreia do Norte e Chave 1); a Inglaterra encabeça o Grupo B (Dinamarca, Colômbia e Marrocos); a Espanha lidera o Grupo C ao lado de Austrália (Matildas, Pote 2), Argentina e Malawi; e os EUA enfrentam Suécia, Irlanda e Filipinas no Grupo H.",
    },
    {
      q: "Como funcionam as 3 vagas restantes da repescagem mundial em fevereiro de 2027?",
      a: "Três finais em jogo único na sexta, 26 de fevereiro de 2027, no Complexo de Futebol Mohammed VI em Rabat, Marrocos (hora local / UTC), definem as últimas vagas: 13:00 (10h00 BRT, Campo 3) Chave 2 Venezuela x África do Sul entra no Grupo D (D4); 16:30 (13h30 BRT, Campo 2) Chave 1 Áustria x El Salvador no Grupo A (A4, contra o Brasil em 4 jul em Brasília); e 20:00 (17h00 BRT, Campo 3) Chave 3 Haiti x Gana no Grupo E (E2).",
    },
    {
      q: "Quais seleções estreiam na Copa do Mundo Feminina em 2027?",
      a: "Três seleções já classificadas farão sua estreia histórica em 2027: Islândia (Grupo F), Argélia (Grupo G) e Malawi (Grupo C). Uma quarta estreante já está garantida pela Chave 1 da repescagem (Áustria x El Salvador, ambas inéditas), e a Venezuela pode ser a quinta pela Chave 2.",
    },
  ],
  stadiumsEyebrow: "Copa do Mundo Feminina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estádios Oficiais no Brasil",
  stadiumsLead: (cap) =>
    `As 8 arenas brasileiras somam ${cap} lugares em quatro regiões do país, lideradas pelo Estádio do Maracanã no Rio (Abertura Brasil x Nova Zelândia em 24 jun e Final em 25 jul), Arena Itaquera em São Paulo (Brasil x Coreia do Norte em 29 jun e Semifinal), Mané Garrincha em Brasília (Chave 1 x Brasil em 4 jul e Suécia x EUA em 8 jul) e Beira-Rio em Porto Alegre (EUA x Filipinas em 28 jun e Oitavas).`,
  stadiumsTableCaption: "Diretório de Estádios Brasil 2027",
  colStadium: "Estádio",
  colCity: "Cidade-Sede",
  colCapacity: "Capacidade",
  colRole: "Jogos-Chave",
  pedigreeLabel: "História no futebol feminino:",
  seatsLabel: "lugares",
  stadiumsCtaDraw: "Grupos Oficiais A–H",
  stadiumsCtaTeams: (c, t) => `Seleções (${c}/${t})`,
  stadiumsFaqHeading: "Perguntas Frequentes: Estádios, Cidades-Sede e Clima",
  stadiumsFaqs: [
    {
      q: "Quais são os 8 estádios e cidades-sede da Copa do Mundo Feminina 2027?",
      a: "As oito sedes oficiais são Maracanã (Rio de Janeiro, 78.838), Mané Garrincha (Brasília, 72.788), Arena Castelão (Fortaleza, 63.903), Mineirão (Belo Horizonte, 61.927), Beira-Rio (Porto Alegre, 50.842), Arena Itaquera / Neo Química Arena (São Paulo, 49.205), Arena Fonte Nova (Salvador, 47.915) e Arena de Pernambuco (Recife, 44.300).",
    },
    {
      q: "Onde a Seleção Brasileira joga na fase de grupos em 2027?",
      a: "Posicionado em A1, o Brasil joga em 24 de junho no Maracanã no Rio (Abertura contra a Nova Zelândia), em 29 de junho na Arena Itaquera em São Paulo (Coreia do Norte) e em 4 de julho no Mané Garrincha em Brasília (vencedora da Chave 1).",
    },
    {
      q: "Quais estádios recebem as Semifinais, a Disputa de 3º Lugar e a Final?",
      a: "O Maracanã no Rio de Janeiro recebe uma Semifinal e a grande Final em 25 de julho de 2027, enquanto a Arena Itaquera em São Paulo sedia a outra Semifinal e a Disputa de 3º Lugar em 24 de julho.",
    },
    {
      q: "Como é o clima em junho e julho nas 8 cidades-sede do Brasil?",
      a: "Junho e julho são inverno no Brasil: Fortaleza (24–31°C), Recife (22–29°C, época chuvosa) e Salvador (22–28°C) têm calor tropical; Rio (20–26°C), Brasília (15–26°C, ar seco a 1.120 m), Belo Horizonte (15–25°C) e São Paulo (14–23°C) têm tempo ameno e seco; e Porto Alegre é a sede mais fria (10–19°C).",
    },
    {
      q: "Quais são os jogos da Copa do Mundo Feminina 2027 em Porto Alegre (Beira-Rio) e Belo Horizonte (Mineirão)?",
      a: "O Estádio Beira-Rio, em Porto Alegre (sede mais fria do torneio, 10–19°C), recebe 7 jogos: Malawi x Argentina (26 jun), Estados Unidos x Filipinas (28 jun, 21h00 BRT), Dinamarca x Marrocos (30 jun), França x Camarões (3 jul), Austrália x Malawi (5 jul), Filipinas x Irlanda (8 jul) e as Oitavas de Final #53 (1E x 2F, 12 jul). Já o Mineirão, em Belo Horizonte, sedia 8 partidas, incluindo Espanha x Austrália (26 jun), Japão x México (28 jun), Inglaterra x Colômbia (30 jun), Argentina x Espanha (5 jul), Noruega x Alemanha (7 jul), Oitavas #51 (11 jul) e Quartas de Final #57 (16 jul).",
    },
  ],
};

const ES: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Resumen",
  subSchedule: "Calendario",
  subGroups: "Grupos",
  subBracket: "Cuadro",
  subDraw: "Sorteo 11 Dic",
  subTeams: (c, t) => `Selecciones (${c}/${t})`,
  subStadiums: "8 Estadios",
  subTickets: "Entradas",
  subWatch: "Dónde Ver",
  crumbHome: "Inicio",
  crumbHub: "Mundial Femenino 2027",
  crumbSchedule: "Calendario (64 Partidos)",
  crumbBracket: "Cuadro Eliminatorio",
  crumbWatch: "Dónde Ver (TV)",
  crumbDraw: "Sorteo Final",
  crumbTeams: "Clasificadas",
  crumbStadiums: "Estadios Sede",
  crumbTickets: "Entradas y Viaje",
  cdDays: "Días",
  cdHours: "Horas",
  cdMin: "Min",
  cdYourTime: "Tu hora:",
  cdInYourTz: "En tu zona horaria:",
  cdFallbackHint: "13:30 BRT (Río) · 11:30 ET · 16:30 GMT",
  spotBadge: "Próximo Mundial",
  spotMeta: "Brasil · 24 junio – 25 julio 2027",
  spotTitle: "Copa Mundial Femenina de la FIFA 2027 Brasil",
  spotDesc: (c, t) =>
    `El Sorteo Final del 11 de diciembre en el MAM Río definió los Grupos A–H del Mundial Femenino 2027 (Mundial Femenil Brasil 2027): Brasil abre ante Nueva Zelanda el 24 de junio en el Maracaná, México juega en el Grupo G (Japón, Países Bajos y Argelia), España y Argentina comparten el C, Colombia choca con Inglaterra en el B y EE. UU. con Suecia en el H. Hay ${c} de ${t} selecciones confirmadas.`,
  spotProgressLabel: "Selecciones Clasificadas",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Selecciones (${pct}%)`,
  spotCtaHub: "Guía Brasil 2027",
  spotCtaDraw: "Grupos Oficiales A–H",
  spotCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
  spotCtaStadiums: "8 Estadios →",
  spotCdLabel: "Cuenta regresiva al Sorteo en Río",
  spotCdExpired: "Día del Sorteo en Río de Janeiro",
  spotVaultDivider: "Archivo Mundial Masculino 2026 · Resultados Finales y Estadísticas",
  hubEyebrow: "10ª Copa Mundial Femenina FIFA · Brasil · 24 jun – 25 jul 2027",
  hubH1: "Copa Mundial Femenina de la FIFA 2027 Brasil",
  hubLead: (c) =>
    `El primer Mundial Femenino (Mundial Femenil 2027) en Sudamérica reúne a 32 selecciones y 64 partidos en 8 estadios de Brasil, abriendo el 24 de junio con Brasil vs. Nueva Zelanda y cerrando el 25 de julio en el Maracaná. Explora los Grupos A–H y el calendario completo tras el sorteo del 11 de diciembre, las ${c} clasificadas, la Venta General Fase 3 y Entradas PMA (1.097.053 vendidas) y las 8 sedes.`,
  statTeams: "Selecciones",
  statTeamsSub: "Confirmadas hasta hoy",
  statFormat: "Grupos y Formato",
  statFormatSub: "Top 2 a Octavos",
  statMatches: "Total Partidos",
  statMatchesSub: "Grupos A–H confirmados",
  statVenues: "Estadios Sede",
  statVenuesSub: "En 8 ciudades de Brasil",
  hubCdDrawLabel: "Sorteo Final · MAM Río (11 dic 2026)",
  hubCdDrawExpired: "Sorteo Completado · Grupos A–H Definidos",
  hubCdOpenerLabel: "Inauguración · Brasil vs Nueva Zelanda (24 jun 2027)",
  hubCdOpenerExpired: "Torneo en Marcha en Brasil",
  hubFormatHeading: "Formato Clásico de 32 Equipos (A Diferencia de 2026)",
  hubFormatLink: "Grupos Oficiales A–H y Simulador →",
  hubFormatBody:
    "Brasil 2027 mantiene 32 selecciones en 8 grupos de 4 y 64 partidos. Las dos primeras de cada grupo pasan directo a octavos de final — sin ronda de 32 ni tabla de mejores terceros.",
  hubConfirmedHeading: (c, t) => `Selecciones Confirmadas (${c} de ${t})`,
  hubConfirmedSub: "Actualizado el 11 de diciembre de 2026: Grupos A–H sorteados en el MAM Río; las 3 plazas finales se deciden el 26 feb 2027 en Rabat.",
  hubConfirmedLink: "Ver 29 Selecciones y Resultados 5 Dic →",
  hubMilestonesHeading: "Camino a Brasil 2027: Fechas Clave",
  hubStadiumsHeading: "8 Ciudades y Estadios Oficiales",
  hubStadiumsSub: "De Porto Alegre a Fortaleza, liderados por el Maracaná y Arena Itaquera.",
  hubStadiumsLink: "Ver los 8 Estadios →",
  hubCapacityLabel: "Capacidad:",
  hubRemainingHeading: "3 Plazas Restantes",
  hubRemainingLink: "Ver Resultados UEFA (5 Dic) y Repechaje →",
  hubSpotsRemaining: (n) => `${n} plaza${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  hubMascotEyebrow: "Mascota Oficial · Presentada el 6 Dic 2026",
  hubMascotHeading: "Conoce a Zanara — Mascota Oficial del Mundial Femenino Brasil 2027",
  hubMascotBody:
    "Presentada por la leyenda brasileña Marta el 6 de diciembre de 2026 en la CCXP de São Paulo, Zanara es una colorida guacamaya (arara) de la Mata Atlántica de Brasil que celebra la biodiversidad y el primer Mundial Femenino (Mundial Femenil 2027) en Sudamérica. Tras brillar en el sorteo del 11 de diciembre en el MAM Río, la venta avanza en la Fase 3 General y Entradas PMA (1.097.053 vendidas).",
  hubMascotCtaDraw: "Grupos Oficiales A–H →",
  hubMascotCtaTickets: "Guía de Entradas y Viaje →",
  hubMascotFacts: [
    { label: "Nombre Oficial", value: "Zanara · Mascota Oficial de Brasil 2027" },
    { label: "Presentación", value: "6 dic 2026 · CCXP São Paulo (por Marta)" },
    { label: "Especie y Origen", value: "Guacamaya (arara) de la Mata Atlántica de Brasil" },
    { label: "Entradas", value: "Fase 3 Abierta (hasta 23 mar) · 1.097.053 Vendidas" },
  ],
  hubFaqHeading: "Preguntas Frecuentes",
  tagHostGroupA: "Anfitriona · Grupo A",
  tagDefendingChamp: "Campeona vigente",
  tagDebut: "Debut mundialista",
  tagQualified: "Clasificada",
  tagFourTime: "4× campeona mundial",
  tagTwoTime: "2× campeona mundial",
  tag2011Winners: "Campeona mundial 2011",
  drawEyebrow: "Copa Mundial Femenina 2027 · Resultados Oficiales MAM Río",
  drawH1: "Resultados Oficiales del Sorteo: Grupos A–H",
  drawLead:
    "Las 32 plazas de Brasil 2027 quedaron repartidas en los Grupos A–H el viernes 11 de diciembre de 2026 en el MAM Río. Brasil inaugura el torneo frente a Nueva Zelanda el 24 de junio (16:00 BRT) en el Maracaná, España encabeza el Grupo C junto a Argentina, Colombia choca con Inglaterra en el B y EE. UU. se enfrenta a Suecia en el H (8 jul, Brasilia).",
  drawCdLabel: "Estado del Sorteo Final (11 dic 2026)",
  drawCdExpired: "Completado · Grupos Oficiales A–H Confirmados",
  drawWatchHeading: "Repetición y Transmisión Oficial",
  drawWatchBody: "Revive la ceremonia completa del MAM Río gratis en todo el mundo por FIFA+ (web y apps), junto con los canales oficiales de cada región.",
  drawWatchBroadcasts:
    "Emisión: Gratis en todo el mundo por FIFA+, en directo en EE. UU. en Netflix (cobertura 10:30 ET / sorteo 11:30 ET) y en Australia en Network 10 y Paramount+.",
  drawWatchCeremony:
    "Ceremonia y Mascota: Conducen Julie Ertz y Dame Sarai Bareman junto a Formiga, Kaká, Rebeca Andrade y Jade Picon; música de Ludmilla y Marina Sena y la mascota oficial Zanara.",
  drawTimesHeading: "Horarios del Sorteo en el Mundo",
  drawTimesNote: "BRT = Hora de Brasilia (UTC-3), hora local en Río de Janeiro.",
  drawRulesHeading: "Procedimiento y Reglas de Confederaciones",
  drawRules: [
    { title: "Cabeza de serie anfitriona:", body: "Brasil ocupa automáticamente el Bombo 1, Grupo A (posición A1) para inaugurar el torneo en el Maracaná el 24 de junio de 2027." },
    { title: "Orden de los bombos:", body: "El 11 de diciembre, la FIFA vació primero el Bombo 1 (Grupos B–H) y luego los Bombos 2, 3 y 4 en orden." },
    { title: "Separación por confederación (máx. 2 UEFA):", body: "Ningún grupo pudo reunir dos selecciones de la misma confederación — salvo Europa (UEFA), con hasta dos equipos por grupo." },
    { title: "Plazas del repechaje en el Bombo 4:", body: "Las tres rutas del repechaje mundial (26 feb 2027 en Rabat) fueron sorteadas desde el Bombo 4 el 11 de diciembre hacia los Grupos A, D y E respetando las reglas geográficas." },
  ],
  drawPotsHeading: "Cómo Funcionan los 4 Bombos",
  drawPotsLead: "Definidos con el Ranking Femenino FIFA del 7 de diciembre de 2026 (29/32 selecciones confirmadas). España (#1), Inglaterra (#2), Alemania (#3) y EE. UU. (#4) irán por cuadros separados hasta semifinales si ganan sus grupos.",
  drawPots: [
    { pot: "Bombo 1 (8 Equipos)", rule: "Brasil (#7, anfitriona A1), España (#1), Inglaterra (#2), Alemania (#3), EE. UU. (#4), Japón (#5), Francia (#6) y Canadá (#8)." },
    { pot: "Bombo 2 (8 Equipos)", rule: "Países Bajos (#9), Suecia (#10), Dinamarca (#11), Corea del Norte (#12), Noruega (#13), Italia (#14), Australia (#15) e Islandia (#16)." },
    { pot: "Bombo 3 (8 Equipos)", rule: "Irlanda (#17), China (#19), Corea del Sur (#20), Colombia (#22), México (#28), Argentina (#29), Nueva Zelanda (#33) y Jamaica (#35)." },
    { pot: "Bombo 4 (8 Equipos)", rule: "Filipinas (#39), Camerún (#60), Marruecos (#65), Argelia (#73), Malaui (#99) + 3 ganadoras del repechaje mundial (26 feb 2027, Rabat)." },
  ],
  drawProjectedHeading: "Bombo 1 Confirmado (Ranking 7 Dic)",
  drawProjectedBadge: "Confirmado · Ranking FIFA 7 Dic",
  drawProjectedLead: "Fijado por el Ranking FIFA del 7 de diciembre: Canadá (#8) entra al Bombo 1 por delante de Países Bajos (#9) y Suecia (#10), mientras Inglaterra sube al #2.",
  drawBoardHeading: "Grupos Oficiales A–H Confirmados",
  drawBoardLead:
    "Las 32 posiciones (A1–H4) reflejan el sorteo oficial del 11 de diciembre en el MAM Río, incluido el debut Brasil vs. Nueva Zelanda en el Maracaná (24 jun) y Suecia vs. EE. UU. en Brasilia (8 jul).",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Ruta Repechaje",
  drawPlayoffHeading: "Repechaje Mundial en Rabat (26 feb 2027): Grupos A, D y E",
  drawPlayoffBody:
    "La FIFA confirmó triple jornada a partido único el viernes 26 de febrero de 2027 en el Complejo de Fútbol Mohammed VI de Rabat, Marruecos (hora local / UTC): 13:00 (08:00 ET, Cancha 3) Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) → Grupo D (D4 con Canadá, China e Italia) · 16:30 (11:30 ET, Cancha 2) Ruta 1 Austria (#23) vs. El Salvador (#77) → Grupo A (A4, contra Brasil el 4 jul en Brasilia) · 20:00 (15:00 ET, Cancha 3) Ruta 3 Haití (#45) vs. Ghana (#55) → Grupo E (E2 con Alemania, Corea del Sur y Noruega).",
  drawCtaTeams: (c) => `Ver las ${c} Clasificadas`,
  drawCtaStadiums: "Explorar los 8 Estadios",
  drawCtaTickets: "Entradas y Viaje",
  drawFaqHeading: "Preguntas sobre el Sorteo",
  teamsH1: (c, t) => `Selecciones Clasificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Actualizado el 11 de diciembre de 2026: ${c} selecciones clasificadas de forma directa ya conocen sus grupos oficiales tras el `,
  teamsLeadLink: "Sorteo Final del 11 de diciembre",
  teamsLeadAfterLink: " en el MAM Río. Las últimas 3 plazas (Grupo A A4, Grupo D D4 y Grupo E E2) se definen en la triple jornada del viernes 26 de febrero de 2027 en el Complejo de Fútbol Mohammed VI de Rabat, Marruecos (Austria, El Salvador, Ghana, Haití, Sudáfrica y Venezuela).",
  filterHeading: "Consulta el Estado de tu País",
  filterSub: "Busca entre las 29 selecciones confirmadas o las 6 finalistas del repechaje mundial.",
  filterPlaceholder: "ej. España, EE. UU., Inglaterra, Brasil...",
  filterQuickCheck: "Búsqueda rápida:",
  filterClear: "Limpiar",
  filterNoMatch: (q) => `No se encontró ninguna selección clasificada o en repechaje 2027 para "${q}".`,
  statusQualified: "Clasificada",
  statusUefaPlayoff: "Playoff UEFA 5 Dic",
  statusGlobalPlayoff: "Repechaje Global",
  uefaHeading: "Resultados Playoffs UEFA (5 Dic · 7 Directas + Austria al Repechaje)",
  uefaLead: "Las 8 eliminatorias terminaron el sábado 5 de diciembre de 2026. Inglaterra, Países Bajos, Suecia, Italia, Noruega, Islandia (debut) e Irlanda clasificaron directo; Austria (8.ª) pasó al repechaje mundial.",
  uefaBadge: "Completado · 8 Cruces",
  uefaFirstLeg: "Ida (1 dic):",
  uefaSecondLeg: "Vuelta (5 dic):",
  tableCaption: "Reparto de Plazas por Región (32 en Total)",
  colConfed: "Confederación",
  colRegion: "Región",
  colSlots: "Plazas",
  colConfirmed: "Confirmadas",
  colStatusDate: "Estado / Fecha",
  confirmedByRegionHeading: "Todas las Selecciones Confirmadas por Región",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmadas · ${d}`,
  playoffPathwayLabel: "Selecciones en ruta de repechaje:",
  teamsAzHeading: (c, t) => `Lista de Países A–Z (${c} de ${t})`,
  teamsAzSub: "Directorio alfabético rápido de las 29 selecciones clasificadas a Brasil 2027 con su grupo oficial del 11 dic y bombo FIFA.",
  teamsAzPlayoffNote:
    "Repechaje mundial (Vie 26 feb 2027 · Complejo Mohammed VI, Rabat; hora local / UTC): 13:00 Ruta 2 Venezuela (#42) vs. Sudáfrica (#49, Cancha 3) → Grupo D (D4) · 16:30 Ruta 1 Austria (#23) vs. El Salvador (#77, Cancha 2) → Grupo A (A4) · 20:00 Ruta 3 Haití (#45) vs. Ghana (#55, Cancha 3) → Grupo E (E2).",
  teamsCtaTickets: "Guía de Entradas y Viaje →",
  teamsFaqHeading: "Preguntas Frecuentes: Clasificadas y Repechaje Mundial Femenino 2027",
  teamsFaqs: [
    {
      q: "¿Cuáles son los 29 países clasificados al Mundial Femenino (Mundial Femenil) 2027?",
      a: "Tras el sorteo del 11 de diciembre en Río, 29 de 32 selecciones están confirmadas en los Grupos A–H: Brasil (anfitriona, A1); España, Inglaterra, Alemania, Francia, Dinamarca, Países Bajos, Suecia, Italia, Noruega, Islandia e Irlanda (UEFA); EE. UU., Canadá, Jamaica y México (CONCACAF); Japón, Australia, China, Corea del Norte, Corea del Sur y Filipinas (AFC); Argelia, Camerún, Malaui y Marruecos (CAF); Argentina y Colombia (CONMEBOL); y Nueva Zelanda (OFC).",
    },
    {
      q: "¿En qué grupos quedaron España, México, Colombia, Argentina, EE. UU. e Inglaterra?",
      a: "España lidera el Grupo C junto a Australia, Argentina y Malaui; México comparte el Grupo G con Japón, Países Bajos y Argelia; Colombia juega en el Grupo B frente a Inglaterra, Dinamarca y Marruecos; y EE. UU. encabeza el Grupo H ante Suecia, Irlanda y Filipinas.",
    },
    {
      q: "¿Cuándo se juega el Repechaje Mundial Femenino 2027 y cómo se definen las últimas 3 plazas?",
      a: "El Repechaje Mundial Femenino 2027 (Torneo de Repechaje Intercontinental de la FIFA) se disputa el viernes 26 de febrero de 2027 en el Complejo de Fútbol Mohammed VI de Rabat, Marruecos (hora local / UTC), con tres finales consecutivas a partido único: 13:00 (08:00 ET, Cancha 3) Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) entra al Grupo D (D4, con Canadá, China e Italia); 16:30 (11:30 ET, Cancha 2) Ruta 1 El Salvador (#77) vs. Austria (#23) va al Grupo A (A4, ante Brasil el 4 de julio en Brasilia); y 20:00 (15:00 ET, Cancha 3) Ruta 3 Haití (#45) vs. Ghana (#55) entra al Grupo E (E2, con Alemania, Corea del Sur y Noruega).",
    },
    {
      q: "¿Qué selecciones debutan en la Copa Mundial Femenina en Brasil 2027?",
      a: "Tres selecciones clasificadas debutarán en un Mundial Femenino en 2027: Islandia (Grupo F), Argelia (Grupo G) y Malaui (Grupo C). Además, la Ruta 1 del repechaje (Austria vs. El Salvador, ambas inéditas) garantiza una cuarta debutante, y Venezuela busca su estreno en la Ruta 2.",
    },
  ],
  stadiumsEyebrow: "Copa Mundial Femenina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estadios Oficiales en Brasil",
  stadiumsLead: (cap) =>
    `Los 8 estadios brasileños suman ${cap} asientos en cuatro regiones del país, encabezados por el Estadio Maracaná en Río (Inauguración Brasil vs. Nueva Zelanda el 24 jun y Final el 25 jul), Arena Itaquera en São Paulo (Brasil vs. Corea del Norte el 29 jun y Semifinal), Mané Garrincha en Brasilia (Brasil el 4 jul y Suecia vs. EE. UU. el 8 jul) y Beira-Rio en Porto Alegre (EE. UU. vs. Filipinas el 28 jun y Octavos).`,
  stadiumsTableCaption: "Directorio de Estadios Brasil 2027",
  colStadium: "Estadio",
  colCity: "Ciudad Sede",
  colCapacity: "Capacidad",
  colRole: "Papel en el Torneo",
  pedigreeLabel: "Historia en el fútbol femenino:",
  seatsLabel: "asientos",
  stadiumsCtaDraw: "Grupos Oficiales A–H",
  stadiumsCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
  stadiumsFaqHeading: "Preguntas Frecuentes: Estadios, Sedes y Clima en Brasil",
  stadiumsFaqs: [
    {
      q: "¿Cuáles son los 8 estadios y ciudades sede del Mundial Femenino 2027 en Brasil?",
      a: "Las ocho sedes oficiales son Estadio Maracaná (Río de Janeiro, 78.838), Mané Garrincha (Brasilia, 72.788), Arena Castelão (Fortaleza, 63.903), Mineirão (Belo Horizonte, 61.927), Beira-Rio (Porto Alegre, 50.842), Arena Itaquera (São Paulo, 49.205), Arena Fonte Nova (Salvador, 47.915) y Arena de Pernambuco (Recife, 44.300).",
    },
    {
      q: "¿Dónde juega Brasil sus partidos del Grupo A en 2027?",
      a: "Ubicada en A1, la anfitriona Brasil juega el 24 de junio en el Maracaná de Río (inauguración ante Nueva Zelanda), el 29 de junio en Arena Itaquera de São Paulo (Corea del Norte) y el 4 de julio en el Mané Garrincha de Brasilia (ganadora de la Ruta 1).",
    },
    {
      q: "¿Qué estadios albergan las Semifinales, el Tercer Puesto y la Final?",
      a: "El Maracaná de Río de Janeiro alberga una Semifinal y la Final del 25 de julio de 2027, mientras que Arena Itaquera en São Paulo recibe la otra Semifinal y el partido por el Tercer Puesto el 24 de julio.",
    },
    {
      q: "¿Cómo es el clima de junio y julio en los 8 estadios de Brasil?",
      a: "Junio y julio son invierno austral: Fortaleza (24–31°C), Recife (22–29°C, lluvias costeras) y Salvador (22–28°C) son cálidas; Río (20–26°C), Brasilia (15–26°C, seca a 1.120 m), Belo Horizonte (15–25°C) y São Paulo (14–23°C) son templadas y secas; y Porto Alegre es la sede más fría (10–19°C).",
    },
  ],
};

const FR: WwcCopy = {
  ...EN,
  navLabel: "Brésil 2027",
  subOverview: "Aperçu",
  subSchedule: "Calendrier",
  subGroups: "Groupes",
  subBracket: "Tableau",
  subDraw: "Tirage 11 Déc",
  subTeams: (c, t) => `Équipes (${c}/${t})`,
  subStadiums: "8 Stades",
  subTickets: "Billets",
  subWatch: "TV & Diffusion",
  crumbHome: "Accueil",
  crumbHub: "Mondial Féminin 2027",
  crumbSchedule: "Calendrier (64 Matchs)",
  crumbBracket: "Tableau Final",
  crumbWatch: "Où Voir (TV)",
  crumbDraw: "Tirage au Sort",
  crumbTeams: "Équipes Qualifiées",
  crumbStadiums: "Stades Hôtes",
  crumbTickets: "Billets & Voyage",
  cdDays: "Jours",
  cdHours: "Heures",
  cdMin: "Min",
  cdYourTime: "Votre heure :",
  cdInYourTz: "Dans votre fuseau horaire :",
  cdFallbackHint: "13h30 BRT (Rio) · 11h30 ET · 16h30 GMT",
  spotBadge: "Prochaine Coupe du Monde",
  spotMeta: "Brésil · 24 juin – 25 juillet 2027",
  spotTitle: "Coupe du Monde Féminine de la FIFA 2027 Brésil",
  spotDesc: (c, t) =>
    `Le tirage au sort du 11 décembre au MAM Rio a fixé les Groupes A–H officiels : le Brésil ouvre face à la Nouvelle-Zélande le 24 juin au Maracanã, la France hérite du Groupe F (Islande, Cameroun, Jamaïque), l'Espagne mène le Groupe C et États-Unis – Suède s'affrontent dans le Groupe H (8 juil., Brasília). ${c} équipes sur ${t} sont qualifiées avant les 3 barrages du 26 fév. 2027 à Rabat.`,
  spotProgressLabel: "Équipes Qualifiées",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Équipes (${pct}%)`,
  spotCtaHub: "Guide Brésil 2027",
  spotCtaDraw: "Groupes Officiels A–H",
  spotCtaTeams: (c, t) => `Équipes (${c}/${t})`,
  spotCtaStadiums: "8 Stades →",
  spotCdLabel: "Compte à rebours — Tirage à Rio",
  spotCdExpired: "Jour du Tirage à Rio de Janeiro",
  spotVaultDivider: "Archives Coupe du Monde Masculine 2026 · Résultats & Stats",
  hubEyebrow: "10e Coupe du Monde Féminine FIFA · Brésil · 24 juin – 25 juil 2027",
  hubH1: "Coupe du Monde Féminine de la FIFA 2027 Brésil",
  hubLead: (c) =>
    `La première Coupe du Monde Féminine en Amérique du Sud réunit 32 équipes et 64 matchs dans 8 stades brésiliens, du match d'ouverture Brésil – Nouvelle-Zélande le 24 juin jusqu'à la Finale du 25 juillet au Maracanã. Découvrez les Groupes A–H officiels du 11 décembre, les ${c} qualifiées, la Phase 3 grand public & billets PMA (1 097 053 vendus) et les 8 villes hôtes.`,
  statTeams: "Équipes",
  statTeamsSub: "Qualifiées à ce jour",
  statFormat: "Groupes & Format",
  statFormatSub: "Top 2 en Huitièmes",
  statMatches: "Total Matchs",
  statMatchesSub: "Groupes A–H confirmés",
  statVenues: "Stades Hôtes",
  statVenuesSub: "Dans 8 villes du Brésil",
  hubCdDrawLabel: "Tirage Final · MAM Rio (11 déc 2026)",
  hubCdDrawExpired: "Tirage Terminé · Groupes A–H Confirmés",
  hubCdOpenerLabel: "Ouverture · Brésil – Nouvelle-Zélande (24 juin 2027)",
  hubCdOpenerExpired: "Tournoi en Cours au Brésil",
  hubFormatHeading: "Format Classique à 32 Équipes (Différent de 2026)",
  hubFormatLink: "Groupes Officiels A–H & Simulateur →",
  hubFormatBody: "Brésil 2027 conserve 32 nations en 8 groupes de 4 et 64 matchs. Les deux premières de chaque groupe accèdent directement aux huitièmes de finale.",
  hubConfirmedHeading: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  hubConfirmedSub: "Mis à jour le 11 décembre 2026 : Groupes A–H tirés au MAM Rio ; les 3 derniers billets se jouent le 26 fév. 2027 à Rabat.",
  hubConfirmedLink: "Voir les 29 Qualifiées & Résultats 5 Déc →",
  hubMilestonesHeading: "En Route vers Brésil 2027 : Dates Clés",
  hubStadiumsHeading: "8 Villes Hôtes et Stades Officiels",
  hubStadiumsSub: "De Porto Alegre à Fortaleza, emmenés par le Maracanã et l'Arena Itaquera.",
  hubStadiumsLink: "Voir les 8 Stades →",
  hubCapacityLabel: "Capacité :",
  hubRemainingHeading: "3 Places Restantes",
  hubRemainingLink: "Résultats UEFA (5 Déc) & Barrages Mondiaux →",
  hubSpotsRemaining: (n) => `${n} place${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  hubMascotEyebrow: "Mascotte Officielle · Dévoilée le 6 Déc. 2026",
  hubMascotHeading: "Découvrez Zanara — Mascotte Officielle de la Coupe du Monde Féminine 2027",
  hubMascotBody:
    "Dévoilée par la légende brésilienne Marta le 6 décembre 2026 à la CCXP de São Paulo, Zanara est un ara flamboyant (arara) de la forêt atlantique brésilienne incarnant la biodiversité et la première Coupe du Monde Féminine en Amérique du Sud. Après le tirage du 11 décembre au MAM Rio, la billetterie est ouverte en Phase 3 grand public et billets PMA (1 097 053 vendus).",
  hubMascotCtaDraw: "Groupes Officiels A–H →",
  hubMascotCtaTickets: "Billets & Guide Voyage Brésil →",
  hubMascotFacts: [
    { label: "Nom Officiel", value: "Zanara · Mascotte Officielle de Brésil 2027" },
    { label: "Révélation", value: "6 déc. 2026 · CCXP São Paulo (par Marta)" },
    { label: "Espèce & Origine", value: "Ara (arara) de la forêt atlantique brésilienne" },
    { label: "Billetterie", value: "Phase 3 Ouverte (23 mars) · 1 097 053 Vendus" },
  ],
  hubFaqHeading: "Questions Fréquentes",
  tagHostGroupA: "Pays hôte · Groupe A",
  tagDefendingChamp: "Tenante du titre",
  tagDebut: "Première participation",
  tagQualified: "Qualifiée",
  tagFourTime: "4× championne du monde",
  tagTwoTime: "2× championne du monde",
  tag2011Winners: "Championne du monde 2011",
  drawEyebrow: "Coupe du Monde Féminine 2027 · Résultat Officiel MAM Rio",
  drawH1: "Résultat Officiel du Tirage : Groupes A–H",
  drawLead:
    "Les 32 places de Brésil 2027 ont été réparties dans les Groupes A–H vendredi 11 décembre 2026 au MAM Rio. Le Brésil ouvrira face à la Nouvelle-Zélande le 24 juin (16h00 BRT) au Maracanã, la France hérite du Groupe F (Islande, Cameroun, Jamaïque) et Suède – États-Unis aura lieu le 8 juillet à Brasília.",
  drawCdLabel: "Statut du Tirage (11 déc. 2026)",
  drawCdExpired: "Terminé · Groupes Officiels A–H Confirmés",
  drawWatchHeading: "Replay et Diffusion Officielle",
  drawWatchBody: "Revivez la cérémonie complète du MAM Rio gratuitement sur FIFA+ (web et applications) ainsi que chez les diffuseurs partenaires.",
  drawWatchBroadcasts:
    "Diffusion : Gratuit dans le monde entier sur FIFA+, en direct aux États-Unis sur Netflix (10h30 ET / tirage 11h30 ET) et en Australie sur Network 10 & Paramount+.",
  drawWatchCeremony:
    "Cérémonie & Mascotte : Animée par Julie Ertz et Dame Sarai Bareman avec Formiga, Kaká, Rebeca Andrade et Jade Picon ; concerts de Ludmilla et Marina Sena et la mascotte Zanara.",
  drawTimesHeading: "Horaires du Tirage dans le Monde",
  drawTimesNote: "BRT = Heure de Brasília (UTC-3), heure locale à Rio de Janeiro.",
  drawRulesHeading: "Procédure et Règles par Confédération",
  drawRules: [
    { title: "Pays hôte en A1 :", body: "Le Brésil est automatiquement placé dans le Chapeau 1, Groupe A (position A1) pour ouvrir le tournoi au Maracanã le 24 juin 2027." },
    { title: "Tirage chapeau par chapeau :", body: "Le 11 décembre, la FIFA a d'abord tiré le Chapeau 1 (Groupes B–H), puis les Chapeaux 2, 3 et 4 dans l'ordre." },
    { title: "Séparation géographique (max. 2 UEFA) :", body: "Aucun groupe ne pouvait compter deux équipes de la même confédération, sauf l'Europe (UEFA) jusqu'à deux équipes par groupe." },
    { title: "Barragistes dans le Chapeau 4 :", body: "Les trois voies des barrages intercontinentaux (26 fév. 2027 à Rabat) ont été tirées au sort depuis le Chapeau 4 le 11 décembre dans les Groupes A, D et E." },
  ],
  drawPotsHeading: "Fonctionnement des 4 Chapeaux",
  drawPotsLead: "Fixés par le classement mondial féminin FIFA du 7 décembre 2026 (29/32 équipes qualifiées). Le top 4 (Espagne #1, Angleterre #2, Allemagne #3, États-Unis #4) est réparti sur des voies distinctes jusqu'en demi-finales.",
  drawPots: [
    { pot: "Chapeau 1 (8 Équipes)", rule: "Brésil (#7, hôte A1), Espagne (#1), Angleterre (#2), Allemagne (#3), États-Unis (#4), Japon (#5), France (#6) et Canada (#8)." },
    { pot: "Chapeau 2 (8 Équipes)", rule: "Pays-Bas (#9), Suède (#10), Danemark (#11), Corée du Nord (#12), Norvège (#13), Italie (#14), Australie (#15) et Islande (#16)." },
    { pot: "Chapeau 3 (8 Équipes)", rule: "Irlande (#17), Chine (#19), Corée du Sud (#20), Colombie (#22), Mexique (#28), Argentine (#29), Nouvelle-Zélande (#33) et Jamaïque (#35)." },
    { pot: "Chapeau 4 (8 Équipes)", rule: "Philippines (#39), Cameroun (#60), Maroc (#65), Algérie (#73), Malawi (#99) + 3 vainqueurs des barrages mondiaux (26 fév. 2027, Rabat)." },
  ],
  drawProjectedHeading: "Chapeau 1 Confirmé (Classement 7 Déc.)",
  drawProjectedBadge: "Confirmé · Classement FIFA 7 Déc.",
  drawProjectedLead: "Fixé par le classement FIFA du 7 décembre : le Canada (#8) intègre le Chapeau 1 devant les Pays-Bas (#9) et la Suède (#10), et l'Angleterre grimpe au 2e rang.",
  drawBoardHeading: "Groupes Officiels A–H Confirmés",
  drawBoardLead: "Les 32 positions (A1–H4) reflètent le tirage officiel du 11 décembre au MAM Rio, dont le match d'ouverture Brésil – Nouvelle-Zélande au Maracanã (24 juin) et Suède – États-Unis à Brasília (8 juil.).",
  drawGroupLabel: (g) => `Groupe ${g}`,
  drawSlotPending: "Voie Barrage",
  drawPlayoffHeading: "Barrages Mondiaux à Rabat (26 fév. 2027) · Groupes A, D et E",
  drawPlayoffBody:
    "La FIFA a confirmé trois finales consécutives à match unique le vendredi 26 février 2027 au Complexe Mohammed VI de Football à Rabat, Maroc (heure locale / UTC) : 13:00 (14h00 CET, Terrain 3) Voie 2 Venezuela (#42) – Afrique du Sud (#49) → Groupe D (D4 avec Canada, Chine, Italie) · 16:30 (17h30 CET, Terrain 2) Voie 1 Autriche (#23) – Salvador (#77) → Groupe A (A4, face au Brésil le 4 juil. à Brasília) · 20:00 (21h00 CET, Terrain 3) Voie 3 Haïti (#45) – Ghana (#55) → Groupe E (E2 avec Allemagne, Corée du Sud, Norvège).",
  drawCtaTeams: (c) => `Voir les ${c} Qualifiées`,
  drawCtaStadiums: "Explorer les 8 Stades",
  drawCtaTickets: "Billets & Voyage",
  drawFaqHeading: "Questions sur le Tirage",
  teamsEyebrow: "Coupe du Monde Féminine 2027 · Brésil",
  teamsH1: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Mis à jour le 11 décembre 2026 : ${c} nations directement qualifiées connaissent désormais leur groupe officiel après le `,
  teamsLeadLink: "Tirage Final du 11 décembre",
  teamsLeadAfterLink: " au MAM Rio. Les 3 dernières places (Groupe A A4, Groupe D D4 et Groupe E E2) seront attribuées lors des barrages mondiaux le vendredi 26 février 2027 au Complexe Mohammed VI de Football à Rabat, Maroc (Autriche, Salvador, Ghana, Haïti, Afrique du Sud, Venezuela).",
  filterHeading: "Vérifier le Statut de Votre Pays",
  filterSub: "Recherchez parmi les 29 équipes qualifiées ou les 6 finalistes des barrages mondiaux.",
  filterPlaceholder: "ex. France, Angleterre, États-Unis, Brésil...",
  filterQuickCheck: "Accès rapide :",
  filterClear: "Effacer",
  filterNoMatch: (q) => `Aucune équipe qualifiée ou barragiste 2027 ne correspond à « ${q} ».`,
  statusQualified: "Qualifiée",
  statusUefaPlayoff: "Barrage UEFA 5 Déc",
  statusGlobalPlayoff: "Barrages Mondiaux",
  uefaHeading: "Résultats Barrages UEFA (5 Déc · 7 Qualifiées + Autriche en Barrages Mondiaux)",
  uefaLead: "Les 8 confrontations se sont achevées samedi 5 décembre 2026. Angleterre, Pays-Bas, Suède, Italie, Norvège, Islande (première) et Irlande vont au Brésil ; l'Autriche (8e) passe aux barrages mondiaux.",
  uefaBadge: "Terminé · 8 Affiches",
  uefaFirstLeg: "Aller (1 déc) :",
  uefaSecondLeg: "Retour (5 déc) :",
  tableCaption: "Répartition des Places par Région (32 au Total)",
  colConfed: "Confédération",
  colRegion: "Région",
  colSlots: "Places",
  colConfirmed: "Qualifiées",
  colStatusDate: "Statut / Date",
  confirmedByRegionHeading: "Toutes les Nations Qualifiées par Région",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Qualifiées · ${d}`,
  playoffPathwayLabel: "Équipes en route pour les barrages :",
  teamsAzHeading: (c, t) => `Liste des Pays A–Z (${c} sur ${t})`,
  teamsAzSub: "Liste alphabétique complète des 29 nations qualifiées pour Brésil 2027 avec leur groupe officiel du 11 déc. et chapeau FIFA.",
  teamsAzPlayoffNote:
    "Barrages mondiaux (Ven. 26 fév. 2027 · Complexe Mohammed VI, Rabat ; heure locale / UTC) : 13:00 Voie 2 Venezuela (#42) – Afrique du Sud (#49, Terrain 3) → Groupe D (D4) · 16:30 Voie 1 Autriche (#23) – Salvador (#77, Terrain 2) → Groupe A (A4) · 20:00 Voie 3 Haïti (#45) – Ghana (#55, Terrain 3) → Groupe E (E2).",
  teamsCtaTickets: "Billets & Guide Voyage →",
  teamsFaqHeading: "FAQ Équipes Qualifiées, Liste des Pays & Barrages 2027",
  teamsFaqs: [
    {
      q: "Quels sont les 29 pays qualifiés pour la Coupe du Monde Féminine 2027 ?",
      a: "Après le tirage du 11 décembre à Rio, 29 nations sur 32 sont confirmées dans les Groupes A–H : Brésil (hôte, A1) ; Espagne, Angleterre, Allemagne, France, Danemark, Pays-Bas, Suède, Italie, Norvège, Islande et Irlande (UEFA) ; États-Unis, Canada, Jamaïque et Mexique (CONCACAF) ; Japon, Australie, Chine, Corée du Nord, Corée du Sud et Philippines (AFC) ; Algérie, Cameroun, Malawi et Maroc (CAF) ; Argentine et Colombie (CONMEBOL) ; et Nouvelle-Zélande (OFC).",
    },
    {
      q: "Dans quels groupes figurent la France, l'Angleterre, l'Espagne et les États-Unis ?",
      a: "La France est tête de série du Groupe F avec l'Islande, le Cameroun et la Jamaïque ; l'Angleterre mène le Groupe B (Danemark, Colombie, Maroc) ; l'Espagne domine le Groupe C (Australie, Argentine, Malawi) ; et les États-Unis affrontent la Suède, l'Irlande et les Philippines dans le Groupe H.",
    },
    {
      q: "Comment sont attribuées les 3 dernières places lors des barrages du 26 février 2027 à Rabat ?",
      a: "Trois finales consécutives à match unique le vendredi 26 février 2027 au Complexe Mohammed VI de Football à Rabat, Maroc (heure locale / UTC), complètent les groupes : 13:00 (14h00 CET, Terrain 3) Voie 2 Venezuela – Afrique du Sud dans le Groupe D (D4), 16:30 (17h30 CET, Terrain 2) Voie 1 Autriche – Salvador dans le Groupe A (A4, face au Brésil le 4 juil. à Brasília) et 20:00 (21h00 CET, Terrain 3) Voie 3 Haïti – Ghana dans le Groupe E (E2).",
    },
    {
      q: "Quelles nations disputent leur toute première Coupe du Monde Féminine en 2027 ?",
      a: "Trois équipes qualifiées feront leurs débuts en 2027 : l'Islande (Groupe F), l'Algérie (Groupe G) et le Malawi (Groupe C). Un quatrième néophyte est garanti via la Voie 1 des barrages (Autriche – Salvador, deux nations inédites), et le Venezuela peut s'y ajouter via la Voie 2.",
    },
  ],
  stadiumsEyebrow: "Coupe du Monde Féminine 2027 · 24 juin – 25 juil 2027",
  stadiumsH1: "8 Stades Officiels au Brésil",
  stadiumsLead: (cap) =>
    `Les 8 enceintes brésiliennes totalisent ${cap} places dans quatre régions du pays, emmenées par le Maracanã à Rio (Ouverture et Finale) et l'Arena Itaquera à São Paulo (Demi-finale et 3e place).`,
  stadiumsTableCaption: "Annuaire des Stades Brésil 2027",
  colStadium: "Stade",
  colCity: "Ville Hôte",
  colCapacity: "Capacité",
  colRole: "Rôle dans le Tournoi",
  pedigreeLabel: "Histoire du football féminin :",
  seatsLabel: "places",
  stadiumsCtaDraw: "Groupes Officiels A–H",
  stadiumsCtaTeams: (c, t) => `Équipes (${c}/${t})`,
  stadiumsFaqHeading: "FAQ Stades Brésil 2027, Villes Hôtes & Climat",
  stadiumsFaqs: [
    {
      q: "Quels sont les 8 stades et villes hôtes de la Coupe du Monde Féminine 2027 au Brésil ?",
      a: "Les huit enceintes officielles sont le Maracanã (Rio de Janeiro, 78 838), le Mané Garrincha (Brasília, 72 788), l'Arena Castelão (Fortaleza, 63 903), le Mineirão (Belo Horizonte, 61 927), le Beira-Rio (Porto Alegre, 50 842), l'Arena Itaquera (São Paulo, 49 205), l'Arena Fonte Nova (Salvador, 47 915) et l'Arena de Pernambuco (Recife, 44 300).",
    },
    {
      q: "Où le Brésil joue-t-il ses matchs du Groupe A en 2027 ?",
      a: "Placé en A1, le Brésil dispute ses trois matchs de poule le 24 juin au Maracanã de Rio (ouverture face à la Nouvelle-Zélande), le 29 juin à l'Arena Itaquera de São Paulo (Corée du Nord) et le 4 juillet au Mané Garrincha de Brasília (vainqueur Voie 1).",
    },
    {
      q: "Quels stades accueillent les demi-finales, le match pour la 3e place et la Finale ?",
      a: "Le Maracanã de Rio accueille une demi-finale et la Finale du 25 juillet 2027, tandis que l'Arena Itaquera de São Paulo reçoit l'autre demi-finale et le match pour la 3e place le 24 juillet.",
    },
    {
      q: "Quelle météo prévoir en juin et juillet dans les 8 villes hôtes ?",
      a: "Juin–juillet correspond à l'hiver austral : Fortaleza (24–31 °C), Recife (22–29 °C, pluies côtières) et Salvador (22–28 °C) restent chaudes ; Rio (20–26 °C), Brasília (15–26 °C, air sec à 1 120 m), Belo Horizonte (15–25 °C) et São Paulo (14–23 °C) sont doux et secs ; Porto Alegre au sud descend à 10–19 °C.",
    },
  ],
};

const DE: WwcCopy = {
  ...EN,
  navLabel: "Brasilien 2027",
  subOverview: "Übersicht",
  subSchedule: "Spielplan",
  subGroups: "Gruppen",
  subBracket: "Turnierbaum",
  subDraw: "Auslosung 11. Dez",
  subTeams: (c, t) => `Teams (${c}/${t})`,
  subStadiums: "8 Stadien",
  subTickets: "Tickets",
  subWatch: "TV & Stream",
  crumbHome: "Startseite",
  crumbHub: "Frauen-WM 2027",
  crumbSchedule: "Spielplan (64 Spiele)",
  crumbBracket: "K.-o.-Turnierbaum",
  crumbWatch: "TV-Übertragung",
  crumbDraw: "Auslosung",
  crumbTeams: "Qualifizierte Teams",
  crumbStadiums: "Stadien",
  crumbTickets: "Tickets & Reise",
  cdDays: "Tage",
  cdHours: "Std",
  cdMin: "Min",
  cdYourTime: "Deine Zeit:",
  cdInYourTz: "In deiner Zeitzone:",
  cdFallbackHint: "13:30 BRT (Rio) · 11:30 ET · 16:30 GMT",
  spotBadge: "Nächste Weltmeisterschaft",
  spotMeta: "Brasilien · 24. Juni – 25. Juli 2027",
  spotTitle: "FIFA Frauen-Weltmeisterschaft 2027 Brasilien",
  spotDesc: (c, t) =>
    `Die Auslosung am 11. Dezember im MAM Rio hat alle Gruppen A–H festgelegt: Brasilien eröffnet am 24. Juni im Maracanã gegen Neuseeland, Deutschland trifft in Gruppe E auf Norwegen, Südkorea & Pfad 3, Spanien führt Gruppe C an und die USA spielen in Gruppe H gegen Schweden (8. Juli, Brasília). ${c} von ${t} Teams stehen fest; 3 Plätze folgen am 26. Feb. 2027 in Rabat.`,
  spotProgressLabel: "Qualifiziertes Teilnehmerfeld",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Teams (${pct}%)`,
  spotCtaHub: "Brasilien 2027 Hub",
  spotCtaDraw: "Offizielle Gruppen A–H",
  spotCtaTeams: (c, t) => `Teams (${c}/${t})`,
  spotCtaStadiums: "8 Stadien →",
  spotCdLabel: "Countdown zur Auslosung in Rio",
  spotCdExpired: "Auslosungstag in Rio de Janeiro",
  spotVaultDivider: "Männer-WM 2026 Archiv · Alle Ergebnisse & Statistiken",
  hubEyebrow: "10. FIFA Frauen-WM · Brasilien · 24. Jun – 25. Jul 2027",
  hubH1: "FIFA Frauen-Weltmeisterschaft 2027 Brasilien",
  hubLead: (c) =>
    `Die erste Frauen-WM in Südamerika bringt 32 Teams und 64 Spiele in 8 brasilianische Stadien — vom Eröffnungsspiel Brasilien – Neuseeland am 24. Juni bis zum Finale am 25. Juli im Maracanã. Entdecke die offiziellen Gruppen A–H vom 11. Dezember, alle ${c} qualifizierten Teams, Phase 3 & PMA-Fan-Tickets (1.097.053 verkauft) und die 8 Spielorte.`,
  statTeams: "Teams",
  statTeamsSub: "Bisher qualifiziert",
  statFormat: "Gruppen & Format",
  statFormatSub: "Top 2 ins Achtelfinale",
  statMatches: "Spiele gesamt",
  statMatchesSub: "Gruppen A–H bestätigt",
  statVenues: "Spielorte",
  statVenuesSub: "In 8 Städten Brasiliens",
  hubCdDrawLabel: "Endrunden-Auslosung · MAM Rio (11. Dez 2026)",
  hubCdDrawExpired: "Auslosung beendet · Gruppen A–H fix",
  hubCdOpenerLabel: "Eröffnung · Brasilien – Neuseeland (24. Jun 2027)",
  hubCdOpenerExpired: "Turnier läuft in Brasilien",
  hubFormatHeading: "Klassisches 32-Teams-Format (Anders als 2026)",
  hubFormatLink: "Offizielle Gruppen A–H & Simulator →",
  hubFormatBody: "Brasilien 2027 bleibt bei 32 Nationen in 8 Vierergruppen und 64 Spielen. Die besten zwei jeder Gruppe erreichen direkt das Achtelfinale.",
  hubConfirmedHeading: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  hubConfirmedSub: "Stand 11. Dezember 2026: Offizielle Gruppen A–H im MAM Rio gelost; die letzten 3 Plätze fallen am 26. Feb. 2027 in Rabat.",
  hubConfirmedLink: "Alle 29 Teams & 5.-Dez-Ergebnisse →",
  hubMilestonesHeading: "Weg nach Brasilien 2027: Wichtige Termine",
  hubStadiumsHeading: "8 Offizielle Spielorte & Stadien",
  hubStadiumsSub: "Von Porto Alegre bis Fortaleza, angeführt vom Maracanã und der Arena Itaquera.",
  hubStadiumsLink: "Alle 8 Stadien ansehen →",
  hubCapacityLabel: "Kapazität:",
  hubRemainingHeading: "3 Offene Plätze",
  hubRemainingLink: "UEFA-Ergebnisse (5. Dez) & Globale Playoffs →",
  hubSpotsRemaining: (n) => `${n} ${n === 1 ? "Platz" : "Plätze"} offen`,
  hubMascotEyebrow: "Offizielles Maskottchen · Vorgestellt am 6. Dez. 2026",
  hubMascotHeading: "Zanara — Offizielles Maskottchen der Frauen-WM 2027 in Brasilien",
  hubMascotBody:
    "Am 6. Dezember 2026 von Weltfußballerin Marta auf der CCXP in São Paulo enthüllt: Zanara ist ein leuchtend rot-grüner Ara (Arara) aus Brasiliens Atlantischem Regenwald. Nach der Gruppenauslosung am 11. Dezember im MAM Rio läuft nun Phase 3 im freien Verkauf samt PMA-Fan-Tickets (1.097.053 Tickets verkauft).",
  hubMascotCtaDraw: "Offizielle Gruppen A–H →",
  hubMascotCtaTickets: "Tickets & Brasilien-Guide →",
  hubMascotFacts: [
    { label: "Offizieller Name", value: "Zanara · Offizielles WM-Maskottchen 2027" },
    { label: "Vorstellung", value: "6. Dez. 2026 · CCXP São Paulo (durch Marta)" },
    { label: "Art & Herkunft", value: "Ara (Arara) aus Brasiliens Atlantischem Regenwald" },
    { label: "Ticketverkauf", value: "Phase 3 Offen (bis 23. Mär) · 1.097.053 Verkauft" },
  ],
  hubFaqHeading: "Häufige Fragen",
  tagHostGroupA: "Gastgeber · Gruppe A",
  tagDefendingChamp: "Titelverteidiger",
  tagDebut: "WM-Debüt",
  tagQualified: "Qualifiziert",
  tagFourTime: "4× Weltmeister",
  tagTwoTime: "2× Weltmeister",
  tag2011Winners: "Weltmeister 2011",
  drawEyebrow: "FIFA Frauen-WM 2027 · Offizielles Ergebnis MAM Rio",
  drawH1: "Offizielles Auslosungsergebnis: Gruppen A–H",
  drawLead:
    "Alle 32 Startplätze für Brasilien 2027 wurden am Freitag, 11. Dezember 2026 im MAM Rio in die Gruppen A–H gelost. Brasilien eröffnet am 24. Juni (16:00 BRT) im Maracanã gegen Neuseeland, Deutschland spielt in Gruppe E gegen Norwegen, Südkorea & Pfad 3, und Schweden trifft am 8. Juli in Brasília auf die USA.",
  drawCdLabel: "Status der Auslosung (11. Dez. 2026)",
  drawCdExpired: "Abgeschlossen · Offizielle Gruppen A–H bestätigt",
  drawWatchHeading: "Replay & Übertragungsdetails",
  drawWatchBody: "Die komplette Aufzeichnung der Auslosung aus dem MAM Rio steht weltweit kostenlos auf FIFA+ (Web und App) bereit.",
  drawWatchBroadcasts:
    "Übertragung: Weltweit kostenlos auf FIFA+, in den USA live bei Netflix (Vorbericht 10:30 ET / Auslosung 11:30 ET) und in Australien bei Network 10 & Paramount+.",
  drawWatchCeremony:
    "Zeremonie & Maskottchen: Moderiert von Julie Ertz und Dame Sarai Bareman mit Formiga, Kaká, Rebeca Andrade und Jade Picon; Live-Musik von Ludmilla und Marina Sena sowie Maskottchen Zanara.",
  drawTimesHeading: "Startzeiten weltweit",
  drawTimesNote: "BRT = Brasília-Zeit (UTC-3), Ortszeit in Rio de Janeiro.",
  drawRulesHeading: "Auslosungsregeln & Konföderationstrennung",
  drawRules: [
    { title: "Gastgeber gesetzt:", body: "Brasilien ist automatisch in Topf 1, Gruppe A (Position A1) gesetzt und bestreitet am 24. Juni 2027 das Eröffnungsspiel im Maracanã." },
    { title: "Topf-Reihenfolge:", body: "Am 11. Dezember wurde zuerst Topf 1 geleert (Gruppen B–H), danach folgten nacheinander die Töpfe 2, 3 und 4." },
    { title: "Maximal 1 Team pro Kontinent (UEFA max. 2):", body: "Keine Gruppe durfte zwei Teams derselben Konföderation enthalten — Ausnahme ist Europa (UEFA) mit maximal zwei Teams pro Gruppe." },
    { title: "Playoff-Platzhalter in Topf 4:", body: "Die drei Wege der interkontinentalen Playoffs (26. Feb. 2027 in Rabat) wurden am 11. Dezember aus Topf 4 in die Gruppen A, D und E gelost." },
  ],
  drawPotsHeading: "So funktionieren die 4 Lostöpfe",
  drawPotsLead: "Festgelegt durch die FIFA-Frauen-Weltrangliste vom 7. Dezember 2026 (29/32 Teams qualifiziert). Die Top 4 (Spanien #1, England #2, Deutschland #3, USA #4) landen auf getrennten Turnierbaum-Pfaden bis ins Halbfinale.",
  drawPots: [
    { pot: "Topf 1 (8 Teams)", rule: "Gastgeber Brasilien (#7, A1), Spanien (#1), England (#2), Deutschland (#3), USA (#4), Japan (#5), Frankreich (#6) und Kanada (#8)." },
    { pot: "Topf 2 (8 Teams)", rule: "Niederlande (#9), Schweden (#10), Dänemark (#11), Nordkorea (#12), Norwegen (#13), Italien (#14), Australien (#15) und Island (#16)." },
    { pot: "Topf 3 (8 Teams)", rule: "Irland (#17), China (#19), Südkorea (#20), Kolumbien (#22), Mexiko (#28), Argentinien (#29), Neuseeland (#33) und Jamaika (#35)." },
    { pot: "Topf 4 (8 Teams)", rule: "Philippinen (#39), Kamerun (#60), Marokko (#65), Algerien (#73), Malawi (#99) + 3 Gewinner der globalen Playoffs (26. Feb. 2027, Rabat)." },
  ],
  drawProjectedHeading: "Bestätigter Topf 1 (Rangliste 7. Dez.)",
  drawProjectedBadge: "Bestätigt · FIFA-Rangliste 7. Dez.",
  drawProjectedLead: "Laut FIFA-Weltrangliste vom 7. Dezember: Kanada (#8) rückt vor Niederlande (#9) und Schweden (#10) in Topf 1; England klettert auf Platz 2.",
  drawBoardHeading: "Offizielle Gruppen A–H bestätigt",
  drawBoardLead: "Alle 32 Positionen (A1–H4) oben zeigen das offizielle Ergebnis vom 11. Dezember im MAM Rio, inkl. Eröffnung Brasilien – Neuseeland (24. Juni, Maracanã) und Schweden – USA (8. Juli, Brasília).",
  drawGroupLabel: (g) => `Gruppe ${g}`,
  drawSlotPending: "Playoff-Pfad",
  drawPlayoffHeading: "Globale Playoff-Endspiele in Rabat (26. Feb. 2027) · Gruppen A, D & E",
  drawPlayoffBody:
    "Die FIFA bestätigte alle drei Einzel-Endspiele für Freitag, 26. Februar 2027, im Mohammed-VI.-Fußballkomplex in Rabat, Marokko (Ortszeit / UTC): 13:00 (14:00 MEZ, Platz 3) Pfad 2 Venezuela (#42) – Südafrika (#49) → Gruppe D (D4 mit Kanada, China, Italien) · 16:30 (17:30 MEZ, Platz 2) Pfad 1 Österreich (#23) – El Salvador (#77) → Gruppe A (A4, am 4. Juli in Brasília gegen Brasilien) · 20:00 (21:00 MEZ, Platz 3) Pfad 3 Haiti (#45) – Ghana (#55) → Gruppe E (E2 mit Deutschland, Südkorea, Norwegen).",
  drawCtaTeams: (c) => `Alle ${c} Qualifizierten ansehen`,
  drawCtaStadiums: "8 WM-Stadien entdecken",
  drawCtaTickets: "Tickets & Reise",
  drawFaqHeading: "Häufige Fragen zur Auslosung",
  teamsEyebrow: "FIFA Frauen-WM 2027 · Brasilien",
  teamsH1: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Stand 11. Dezember 2026: ${c} direkt qualifizierte Nationen kennen nach der `,
  teamsLeadLink: "Gruppenauslosung am 11. Dezember",
  teamsLeadAfterLink: " im MAM Rio ihre offiziellen WM-Gruppen. Die letzten 3 Plätze (Gruppe A A4, Gruppe D D4, Gruppe E E2) fallen am Freitag, 26. Februar 2027 im Mohammed-VI.-Fußballkomplex in Rabat, Marokko (Österreich, El Salvador, Ghana, Haiti, Südafrika, Venezuela).",
  filterHeading: "Status deines Landes prüfen",
  filterSub: "Suche unter allen 29 qualifizierten Teams oder den 6 globalen Playoff-Finalisten.",
  filterPlaceholder: "z. B. Deutschland, England, USA, Spanien...",
  filterQuickCheck: "Schnellwahl:",
  filterClear: "Leeren",
  filterNoMatch: (q) => `Kein aktives WM-2027-Team oder Playoff-Kandidat für „${q}“ gefunden.`,
  statusQualified: "Qualifiziert",
  statusUefaPlayoff: "UEFA-Playoff 5. Dez",
  statusGlobalPlayoff: "Interkontinental-Playoff",
  uefaHeading: "UEFA-Playoff-Ergebnisse (5. Dez · 7 Direkt + Österreich ins Globale Playoff)",
  uefaLead: "Alle 8 Rückspiele endeten am Samstag, 5. Dezember 2026. England, Niederlande, Schweden, Italien, Norwegen, Island (Debüt) und Irland fahren direkt nach Brasilien; Österreich (8.) spielt im globalen Playoff.",
  uefaBadge: "Beendet · 8 Duelle",
  uefaFirstLeg: "Hinspiel (1. Dez):",
  uefaSecondLeg: "Rückspiel (5. Dez):",
  tableCaption: "Startplätze nach Konföderation (32 Gesamt)",
  colConfed: "Konföderation",
  colRegion: "Region",
  colSlots: "Plätze",
  colConfirmed: "Qualifiziert",
  colStatusDate: "Status / Datum",
  confirmedByRegionHeading: "Alle Qualifizierten Nationen nach Region",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Qualifiziert · ${d}`,
  playoffPathwayLabel: "Teams im Playoff-Weg:",
  teamsAzHeading: (c, t) => `Länderliste A–Z (${c} von ${t} Fix)`,
  teamsAzSub: "Alphabetische Übersicht aller 29 für Brasilien 2027 qualifizierten Nationen inklusive offizieller Gruppe vom 11. Dez. und Lostopf.",
  teamsAzPlayoffNote:
    "Globale Playoffs (Fr., 26. Feb. 2027 · Mohammed-VI.-Fußballkomplex, Rabat; Ortszeit / UTC): 13:00 Pfad 2 Venezuela (#42) – Südafrika (#49, Platz 3) → Gruppe D (D4) · 16:30 Pfad 1 Österreich (#23) – El Salvador (#77, Platz 2) → Gruppe A (A4) · 20:00 Pfad 3 Haiti (#45) – Ghana (#55, Platz 3) → Gruppe E (E2).",
  teamsCtaTickets: "Tickets & Brasilien-Guide →",
  teamsFaqHeading: "FAQ: Qualifizierte Teams, Länderliste & WM-Playoffs 2027",
  teamsFaqs: [
    {
      q: "Welche 29 Länder stehen auf der Teilnehmerliste der Frauen-WM 2027?",
      a: "Nach der Auslosung am 11. Dezember in Rio stehen 29 von 32 Nationen in den Gruppen A–H fest: Gastgeber Brasilien (A1); Spanien, England, Deutschland, Frankreich, Dänemark, Niederlande, Schweden, Italien, Norwegen, Island und Irland (UEFA); USA, Kanada, Jamaika und Mexiko (CONCACAF); Japan, Australien, China, Nordkorea, Südkorea und Philippinen (AFC); Algerien, Kamerun, Malawi und Marokko (CAF); Argentinien und Kolumbien (CONMEBOL); sowie Neuseeland (OFC).",
    },
    {
      q: "In welchen Gruppen spielen Deutschland, Österreich, England, Spanien und die USA?",
      a: "Deutschland führt Gruppe E gegen Norwegen, Südkorea und Playoff-Pfad 3 an; Österreich trifft bei einem Sieg in Pfad 1 (gegen El Salvador) in Gruppe A auf Gastgeber Brasilien; England steht in Gruppe B, Spanien mit Australien in Gruppe C und die USA mit Schweden in Gruppe H.",
    },
    {
      q: "Wie werden die letzten 3 WM-Plätze am 26. Februar 2027 in Rabat vergeben?",
      a: "Drei aufeinanderfolgende Einzel-Endspiele am Freitag, 26. Februar 2027 im Mohammed-VI.-Fußballkomplex in Rabat, Marokko (Ortszeit / UTC): 13:00 (14:00 MEZ, Platz 3) Pfad 2 Venezuela – Südafrika geht in Gruppe D (D4), 16:30 (17:30 MEZ, Platz 2) Pfad 1 Österreich – El Salvador in Gruppe A (A4) und 20:00 (21:00 MEZ, Platz 3) Pfad 3 Haiti – Ghana in Gruppe E (E2).",
    },
    {
      q: "Welche Nationen feiern 2027 in Brasilien ihr Frauen-WM-Debüt?",
      a: "Drei direkt qualifizierte Teams sind erstmals bei einer Frauen-WM dabei: Island (Gruppe F), Algerien (Gruppe G) und Malawi (Gruppe C). Über Playoff-Pfad 1 (Österreich gegen El Salvador – beide noch ohne WM-Teilnahme) steht zudem ein vierter Debütant sicher fest, und Venezuela kann über Pfad 2 als fünfter folgen.",
    },
  ],
  stadiumsEyebrow: "FIFA Frauen-WM 2027 · 24. Jun – 25. Jul 2027",
  stadiumsH1: "8 Offizielle WM-Stadien in Brasilien",
  stadiumsLead: (cap) =>
    `Brasiliens 8 WM-Arenen bieten zusammen ${cap} Plätze in vier Regionen des Landes, angeführt vom Maracanã in Rio (Eröffnung & Finale) und der Arena Itaquera in São Paulo (Halbfinale & Spiel um Platz 3).`,
  stadiumsTableCaption: "Brasilien 2027 Stadien-Übersicht",
  colStadium: "Stadion",
  colCity: "Spielort",
  colCapacity: "Kapazität",
  colRole: "Turnier-Rolle",
  pedigreeLabel: "Frauenfußball-Tradition:",
  seatsLabel: "Plätze",
  stadiumsCtaDraw: "Offizielle Gruppen A–H",
  stadiumsCtaTeams: (c, t) => `Qualifizierte Teams (${c}/${t})`,
  stadiumsFaqHeading: "FAQ: WM-Stadien, Spielorte & Klima in Brasilien 2027",
  stadiumsFaqs: [
    {
      q: "Welche 8 Stadien und Städte richten die Frauen-WM 2027 in Brasilien aus?",
      a: "Die acht offiziellen Arenen sind das Maracanã (Rio de Janeiro, 78.838), Mané Garrincha (Brasília, 72.788), Arena Castelão (Fortaleza, 63.903), Mineirão (Belo Horizonte, 61.927), Beira-Rio (Porto Alegre, 50.842), Arena Itaquera (São Paulo, 49.205), Arena Fonte Nova (Salvador, 47.915) und Arena de Pernambuco (Recife, 44.300).",
    },
    {
      q: "Wo bestreitet Gastgeber Brasilien seine Vorrundenspiele in Gruppe A?",
      a: "Gesetzt auf A1 spielt Brasilien am 24. Juni im Maracanã in Rio (Eröffnung gegen Neuseeland), am 29. Juni in der Arena Itaquera in São Paulo (Nordkorea) und am 4. Juli im Mané Garrincha in Brasília (Sieger Pfad 1).",
    },
    {
      q: "In welchen Stadien finden Halbfinale, Spiel um Platz 3 und das Finale statt?",
      a: "Das Maracanã in Rio de Janeiro ist Schauplatz eines Halbfinales und des WM-Finales am 25. Juli 2027; die Arena Itaquera in São Paulo richtet das andere Halbfinale und das Spiel um Platz 3 am 24. Juli aus.",
    },
    {
      q: "Wie ist das Wetter im Juni und Juli an den 8 WM-Standorten?",
      a: "Juni und Juli sind brasilianischer Winter: Fortaleza (24–31 °C), Recife (22–29 °C, Regenzeit) und Salvador (22–28 °C) bleiben tropisch; Rio (20–26 °C), Brasília (15–26 °C, trocken auf 1.120 m), Belo Horizonte (15–25 °C) und São Paulo (14–23 °C) sind mild und trocken; Porto Alegre im Süden ist mit 10–19 °C der kühlste Spielort.",
    },
  ],
};

const AR: WwcCopy = {
  ...EN,
  navLabel: "البرازيل 2027",
  subOverview: "نظرة عامة",
  subSchedule: "الجدول",
  subGroups: "المجموعات",
  subBracket: "الشجرة",
  subDraw: "قرعة 11 ديسمبر",
  subTeams: (c, t) => `المنتخبات (${c}/${t})`,
  subStadiums: "8 ملاعب",
  subTickets: "التذاكر",
  subWatch: "القنوات والبث",
  crumbHome: "الرئيسية",
  crumbHub: "كأس العالم للسيدات 2027",
  crumbSchedule: "جدول المباريات الـ64",
  crumbBracket: "شجرة الإقصائيات",
  crumbWatch: "القنوات الناقلة",
  crumbDraw: "القرعة النهائية",
  crumbTeams: "المنتخبات المتأهلة",
  crumbStadiums: "الملاعب المستضيفة",
  crumbTickets: "التذاكر والسفر",
  cdDays: "يوم",
  cdHours: "ساعة",
  cdMin: "دقيقة",
  cdYourTime: "بتوقيتك:",
  cdInYourTz: "في منطقتك الزمنية:",
  cdFallbackHint: "13:30 بتوقيت برازيليا (BRT) · 16:30 بتوقيت غرينتش",
  spotBadge: "المونديال القادم",
  spotMeta: "البرازيل · 24 يونيو – 25 يوليو 2027",
  spotTitle: "كأس العالم للسيدات 2027 في البرازيل",
  spotDesc: (c, t) =>
    `اكتملت قرعة 11 ديسمبر 2026 في ريو دي جانيرو واعُتمدت المجموعات الرسمية A–H: تفتتح البرازيل البطولة أمام نيوزيلندا يوم 24 يونيو في ماراكانا، وجاء المغرب مع إنجلترا في B، والجزائر مع اليابان وهولندا في G، وأمريكا مع السويد في H (8 يوليو، برازيليا). تأهل ${c} من ${t} منتخباً وتُحسم المقاعد الـ3 الأخيرة في الرباط يوم 26 فبراير 2027.`,
  spotProgressLabel: "المنتخبات المتأهلة",
  spotProgressCount: (c, t, pct) => `${c} / ${t} منتخباً (${pct}%)`,
  spotCtaHub: "دليل البرازيل 2027",
  spotCtaDraw: "المجموعات الرسمية A–H",
  spotCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
  spotCtaStadiums: "8 ملاعب ←",
  spotCdLabel: "العد التنازلي لقرعة ريو",
  spotCdExpired: "يوم القرعة في ريو دي جانيرو",
  spotVaultDivider: "أرشيف كأس العالم 2026 للرجال · النتائج النهائية والإحصائيات",
  hubEyebrow: "كأس العالم للسيدات FIFA النسخة العاشرة · البرازيل · 24 يونيو – 25 يوليو 2027",
  hubH1: "كأس العالم للسيدات FIFA 2027 البرازيل",
  hubLead: (c) =>
    `تستضيف البرازيل أول كأس عالم للسيدات في أمريكا الجنوبية بمشاركة 32 منتخباً و64 مباراة عبر 8 ملاعب، بدءاً من افتتاح البرازيل ونيوزيلندا يوم 24 يونيو وحتى النهائي يوم 25 يوليو في ماراكانا. استعرض المجموعات الرسمية A–H لقرعة 11 ديسمبر، والمنتخبات الـ ${c} المتأهلة، والمرحلة 3 العامة وتذاكر PMA (1,097,053 تذكرة مباعة).`,
  statTeams: "المنتخبات",
  statTeamsSub: "المتأهلة حتى الآن",
  statFormat: "المجموعات والنظام",
  statFormatSub: "الأول والثاني لدور الـ16",
  statMatches: "إجمالي المباريات",
  statMatchesSub: "اعتماد المجموعات A–H",
  statVenues: "الملاعب المستضيفة",
  statVenuesSub: "في 8 مدن برازيلية",
  hubCdDrawLabel: "القرعة النهائية · MAM Rio (11 ديسمبر 2026)",
  hubCdDrawExpired: "اكتملت القرعة · اعتماد المجموعات A–H",
  hubCdOpenerLabel: "الافتتاح · البرازيل ضد نيوزيلندا (24 يونيو 2027)",
  hubCdOpenerExpired: "البطولة جارية في البرازيل",
  hubFormatHeading: "نظام كلاسيكي من 32 منتخباً (بخلاف نسخة 2026)",
  hubFormatLink: "المجموعات الرسمية A–H والمحاكي ←",
  hubFormatBody:
    "تحتفظ البرازيل 2027 بنظام 32 منتخباً في 8 مجموعات من 4 فرق و64 مباراة؛ يتأهل الأول والثاني مباشرة إلى دور الـ16 دون دور الـ32 أو حسابات أفضل ثوالث.",
  hubConfirmedHeading: (c, t) => `المنتخبات المؤكدة (${c} من ${t})`,
  hubConfirmedSub: "تحديث 11 ديسمبر 2026: اكتملت قرعة المجموعات الرسمية A–H في ريو؛ وتُحسم المقاعد الـ3 الأخيرة يوم 26 فبراير 2027 في الرباط.",
  hubConfirmedLink: "عرض 29 منتخباً ونتائج 5 ديسمبر ←",
  hubMilestonesHeading: "الطريق إلى البرازيل 2027: المواعيد الرئيسية",
  hubStadiumsHeading: "8 مدن وملاعب رسمية في البرازيل",
  hubStadiumsSub: "من بورتو أليغري إلى فورتاليزا بقيادة ماراكانا وإيتاكيرا.",
  hubStadiumsLink: "استعرض الملاعب الثمانية ←",
  hubCapacityLabel: "السعة:",
  hubRemainingHeading: "3 مقاعد متبقية",
  hubRemainingLink: "نتائج ملحق أوروبا (5 ديسمبر) والملحق العالمي ←",
  hubSpotsRemaining: (n) => `${n} مقاعد متبقية`,
  hubMascotEyebrow: "التميمة الرسمية · كُشف عنها في 6 ديسمبر 2026",
  hubMascotHeading: "تعرّف على زانارا (Zanara) — التميمة الرسمية لكأس العالم للسيدات 2027",
  hubMascotBody:
    "كشفت الأسطورة البرازيلية مارتا في 6 ديسمبر 2026 بمعرض CCXP في ساو باولو عن التميمة الرسمية زانارا (Zanara)، وهي ببغاء مكاو (أرارا) ملون من غابات البرازيل الأطلسية يجسد البهجة والتنوع البيولوجي وأول مونديال للسيدات في أمريكا الجنوبية. وبعد قرعة 11 ديسمبر في ريو، فُتحت المرحلة 3 العامة وتذاكر مشجعي PMA بعد بيع 1,097,053 تذكرة.",
  hubMascotCtaDraw: "المجموعات الرسمية A–H ←",
  hubMascotCtaTickets: "دليل التذاكر والسفر للبرازيل ←",
  hubMascotFacts: [
    { label: "الاسم الرسمي", value: "زانارا (Zanara) · تميمة البرازيل 2027" },
    { label: "الكشف الرسمي", value: "6 ديسمبر 2026 · CCXP ساو باولو (بمشاركة مارتا)" },
    { label: "الفصيلة والموطن", value: "ببغاء مكاو (أرارا) من الغابة الأطلسية البرازيلية" },
    { label: "التذاكر", value: "المرحلة 3 مفتوحة (حتى 23 مارس) · 1,097,053 تذكرة" },
  ],
  hubFaqHeading: "الأسئلة الشائعة",
  tagHostGroupA: "المستضيف · المجموعة A",
  tagDefendingChamp: "حاملة اللقب",
  tagDebut: "أول مشاركة",
  tagQualified: "متأهل",
  tagFourTime: "بطلة العالم 4 مرات",
  tagTwoTime: "بطلة العالم مرتين",
  tag2011Winners: "بطلة العالم 2011",
  drawEyebrow: "كأس العالم للسيدات 2027 · النتائج الرسمية MAM ريو",
  drawH1: "نتائج القرعة الرسمية: المجموعات A–H",
  drawLead:
    "توزعت المنتخبات الـ32 في البرازيل 2027 على المجموعات الرسمية A–H يوم الجمعة 11 ديسمبر 2026 في متحف الفن الحديث (MAM Rio): تفتتح البرازيل البطولة ضد نيوزيلندا يوم 24 يونيو (16:00 بتوقيت البرازيل) في ماراكانا، وجاء المغرب مع إنجلترا في B، والجزائر مع اليابان وهولندا في G، وتلتقي السويد وأمريكا يوم 8 يوليو في برازيليا.",
  drawCdLabel: "حالة القرعة النهائية (11 ديسمبر 2026)",
  drawCdExpired: "مكتملة · اعتماد المجموعات الرسمية A–H",
  drawWatchHeading: "إعادة الحفل والقنوات الناقلة",
  drawWatchBody: "شاهد إعادة حفل قرعة ريو الكاملة مجاناً حول العالم عبر منصة \u2066FIFA+\u2069 بالإضافة إلى القنوات الناقلة المعتمدة.",
  drawWatchBroadcasts:
    "القنوات الناقلة: مجاناً حول العالم عبر FIFA+، ومباشرة في الولايات المتحدة على Netflix (10:30 ET / القرعة 11:30 ET)، وفي أستراليا على Network 10 وParamount+.",
  drawWatchCeremony:
    "الحفل والتميمة: بتقديم جولي إيرتز وساراي باريمان ومشاركة فورميغا وكاكا وريبيكا أندرادي وجيد بيكون، وعروض لودميلا ومارينا سينا مع التميمة الرسمية زانارا (Zanara).",
  drawTimesHeading: "مواعيد القرعة حول العالم",
  drawTimesNote: "BRT = توقيت برازيليا (UTC-3)، التوقيت المحلي لريو دي جانيرو.",
  drawRulesHeading: "إجراءات القرعة وقواعد فصل القارات",
  drawRules: [
    { title: "تثبيت الدولة المستضيفة:", body: "توضع البرازيل تلقائياً في الوعاء الأول، المجموعة A (المركز A1) لخوض مباراة الافتتاح في ماراكانا يوم 24 يونيو 2027." },
    { title: "السحب المتسلسل للأوعية:", body: "في 11 ديسمبر أفرغت الفيفا الوعاء 1 أولاً (المجموعات B–H)، ثم الأوعية 2 و3 و4 بالترتيب." },
    { title: "منتخب واحد لكل قارة (بحد أقصى 2 لأوروبا):", body: "لم يُسمح بوجود منتخبين من نفس الاتحاد القاري في مجموعة واحدة باستثناء أوروبا (UEFA) بحد أقصى منتخبين." },
    { title: "مقاعد الملحق في الوعاء الرابع:", body: "سُحبت مسارات الملحق العالمي الثلاثة (26 فبراير 2027 في الرباط) من الوعاء الرابع يوم 11 ديسمبر إلى المجموعات A وD وE." },
  ],
  drawPotsHeading: "كيف تتوزع الأوعية الأربعة",
  drawPotsLead: "حُدِّدت الأوعية الأربعة رسمياً وفق تصنيف الفيفا للسيدات الصادر في 7 ديسمبر 2026 (29 من 32 منتخباً). وتُوزَّع المنتخبات الأربعة الأولى (إسبانيا #1، إنجلترا #2، ألمانيا #3، أمريكا #4) على مسارات منفصلة حتى نصف النهائي عند تصدّر مجموعاتها.",
  drawPots: [
    { pot: "الوعاء 1 (8 منتخبات)", rule: "البرازيل المستضيفة (#7، A1)، إسبانيا (#1)، إنجلترا (#2)، ألمانيا (#3)، الولايات المتحدة (#4)، اليابان (#5)، فرنسا (#6) وكندا (#8)." },
    { pot: "الوعاء 2 (8 منتخبات)", rule: "هولندا (#9)، السويد (#10)، الدنمارك (#11)، كوريا الشمالية (#12)، النرويج (#13)، إيطاليا (#14)، أستراليا (#15) وآيسلندا (#16)." },
    { pot: "الوعاء 3 (8 منتخبات)", rule: "أيرلندا (#17)، الصين (#19)، كوريا الجنوبية (#20)، كولومبيا (#22)، المكسيك (#28)، الأرجنتين (#29)، نيوزيلندا (#33) وجامايكا (#35)." },
    { pot: "الوعاء 4 (8 منتخبات)", rule: "الفلبين (#39)، الكاميرون (#60)، المغرب (#65)، الجزائر (#73)، مالاوي (#99) + 3 مقاعد للفائزين بملحق الرباط يوم 26 فبراير 2027." },
  ],
  drawProjectedHeading: "منتخبات الوعاء الأول المعتمدة (تصنيف 7 ديسمبر)",
  drawProjectedBadge: "معتمد · تصنيف الفيفا 7 ديسمبر",
  drawProjectedLead: "وفق تصنيف الفيفا الصادر في 7 ديسمبر 2026: صعدت كندا (#8) إلى الوعاء الأول أمام هولندا (#9) والسويد (#10)، وتقدمت إنجلترا للمركز الثاني عالمياً.",
  drawBoardHeading: "اعتماد المجموعات الرسمية A–H",
  drawBoardLead: "تعكس جميع المراكز الـ32 (A1–H4) أعلاه نتائج قرعة 11 ديسمبر الرسمية في ريو، بما فيها افتتاح البرازيل ونيوزيلندا في ماراكانا (24 يونيو) وقمة السويد وأمريكا في برازيليا (8 يوليو).",
  drawGroupLabel: (g) => `المجموعة ${g}`,
  drawSlotPending: "مسار الملحق",
  drawPlayoffHeading: "نهائيات الملحق العالمي في الرباط (26 فبراير 2027) · المجموعات A وD وE",
  drawPlayoffBody:
    "أكد الفيفا إقامة النهائيات الثلاثة الفاصلة في يوم واحد الجمعة 26 فبراير 2027 بمركب محمد السادس لكرة القدم في الرباط، المغرب (التوقيت المحلي / UTC): \u206613:00\u2069 (الملعب 3) المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49) ← المجموعة D (D4 مع كندا والصين وإيطاليا) · \u206616:30\u2069 (الملعب 2) المسار 1 النمسا (#23) ضد السلفادور (#77) ← المجموعة A (A4، أمام البرازيل يوم 4 يوليو في برازيليا) · \u206620:00\u2069 (الملعب 3) المسار 3 هايتي (#45) ضد غانا (#55) ← المجموعة E (E2 مع ألمانيا وكوريا الجنوبية والنرويج).",
  drawCtaTeams: (c) => `عرض المنتخبات الـ ${c} المتأهلة`,
  drawCtaStadiums: "استكشف الملاعب الثمانية",
  drawCtaTickets: "التذاكر والسفر",
  drawFaqHeading: "أسئلة حول القرعة",
  teamsEyebrow: "كأس العالم للسيدات 2027 · البرازيل",
  teamsH1: (c, t) => `المنتخبات المتأهلة (${c} من ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `تحديث 11 ديسمبر 2026: تأهل ${c} منتخباً بشكل مباشر وتحددت مجموعاتها الرسمية بعد `,
  teamsLeadLink: "قرعة 11 ديسمبر النهائية",
  teamsLeadAfterLink: " في ريو دي جانيرو. وتُحسم المقاعد الثلاثة الأخيرة (المجموعة A المركز A4، والمجموعة D المركز D4، والمجموعة E المركز E2) يوم الجمعة 26 فبراير 2027 في مركب محمد السادس لكرة القدم بالرباط، المغرب (النمسا، السلفادور، غانا، هايتي، جنوب أفريقيا، فنزويلا).",
  filterHeading: "تحقق من حالة منتخبك",
  filterSub: "ابحث بين المنتخبات الـ29 المتأهلة أو المنتخبات الـ6 في نهائيات الملحق العالمي.",
  filterPlaceholder: "مثل: المغرب، البرازيل، إسبانيا، أمريكا...",
  filterQuickCheck: "بحث سريع:",
  filterClear: "مسح",
  filterNoMatch: (q) => `لم يتم العثور على منتخب مطابق لـ "${q}" في تصفيات 2027.`,
  statusQualified: "متأهل",
  statusUefaPlayoff: "ملحق أوروبا 5 ديسمبر",
  statusGlobalPlayoff: "الملحق العالمي",
  uefaHeading: "نتائج ملحق أوروبا (5 ديسمبر · 7 متأهلين + النمسا للملحق العالمي)",
  uefaLead: "اختتمت المواجهات الـ8 يوم السبت 5 ديسمبر 2026: تأهلت إنجلترا وهولندا والسويد وإيطاليا والنرويج وأيسلندا (لأول مرة) وأيرلندا مباشرة، بينما انتقلت النمسا (الثامنة) إلى الملحق العالمي.",
  uefaBadge: "مكتمل · 8 مواجهات",
  uefaFirstLeg: "الذهاب (1 ديسمبر):",
  uefaSecondLeg: "الإياب (5 ديسمبر):",
  tableCaption: "توزيع المقاعد حسب القارة (الإجمالي 32)",
  colConfed: "الاتحاد القاري",
  colRegion: "المنطقة",
  colSlots: "المقاعد",
  colConfirmed: "المتأهلة",
  colStatusDate: "الحالة / التاريخ",
  confirmedByRegionHeading: "جميع المنتخبات المؤكدة حسب القارة",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} متأهل · ${d}`,
  playoffPathwayLabel: "منتخبات مسار الملحق:",
  teamsAzHeading: (c, t) => `القائمة الأبجدية للمنتخبات (${c} من ${t})`,
  teamsAzSub: "قائمة سريعة مرتبة أبجدياً لجميع المنتخبات الـ29 المتأهلة إلى البرازيل 2027 مع مجموعتها الرسمية وأوعية التصنيف.",
  teamsAzPlayoffNote:
    "نهائيات الملحق العالمي (الجمعة 26 فبراير 2027 · مركب محمد السادس، الرباط؛ التوقيت المحلي / UTC): \u206613:00\u2069 المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49، الملعب 3) ← المجموعة D (D4) · \u206616:30\u2069 المسار 1 النمسا (#23) ضد السلفادور (#77، الملعب 2) ← المجموعة A (A4) · \u206620:00\u2069 المسار 3 هايتي (#45) ضد غانا (#55، الملعب 3) ← المجموعة E (E2).",
  teamsCtaTickets: "دليل التذاكر والسفر ←",
  teamsFaqHeading: "الأسئلة الشائعة: المنتخبات المتأهلة والملحق العالمي 2027",
  teamsFaqs: [
    {
      q: "ما هي المنتخبات الـ29 المتأهلة رسمياً إلى كأس العالم للسيدات 2027؟",
      a: "عقب قرعة 11 ديسمبر في ريو، تأكدت مشاركة 29 منتخباً في المجموعات A–H: البرازيل المستضيفة (A1)؛ إسبانيا، إنجلترا، ألمانيا، فرنسا، الدنمارك، هولندا، السويد، إيطاليا، النرويج، آيسلندا وأيرلندا (أوروبا)؛ أمريكا، كندا، جامايكا والمكسيك (كونكاكاف)؛ اليابان، أستراليا، الصين، كوريا الشمالية، كوريا الجنوبية والفلبين (آسيا)؛ الجزائر، الكاميرون، مالاوي والمغرب (أفريقيا)؛ الأرجنتين وكولومبيا (أمريكا الجنوبية)؛ ونيوزيلندا (أوقيانوسيا).",
    },
    {
      q: "في أي مجموعات وقع المغرب والجزائر وإنجلترا وإسبانيا والولايات المتحدة؟",
      a: "جاء المغرب في المجموعة B مع إنجلترا والدنمارك وكولومبيا؛ والجزائر في المجموعة G مع اليابان وهولندا والمكسيك؛ وتتصدر إسبانيا المجموعة C مع أستراليا والأرجنتين ومالاوي؛ بينما تقود الولايات المتحدة المجموعة H مع السويد وأيرلندا والفلبين.",
    },
    {
      q: "كيف تُحسم المقاعد الثلاثة المتبقية في ملحق الرباط يوم 26 فبراير 2027؟",
      a: "تُقام ثلاث مباريات نهائية فاصلة متتالية يوم الجمعة 26 فبراير 2027 في مركب محمد السادس لكرة القدم بالرباط، المغرب (التوقيت المحلي / UTC): \u206613:00\u2069 (الملعب 3) المسار 2 فنزويلا ضد جنوب أفريقيا إلى المجموعة D (D4)، و\u206616:30\u2069 (الملعب 2) المسار 1 النمسا ضد السلفادور إلى المجموعة A (A4)، و\u206620:00\u2069 (الملعب 3) المسار 3 هايتي ضد غانا إلى المجموعة E (E2).",
    },
    {
      q: "ما المنتخبات التي تشارك لأول مرة في تاريخها بكأس العالم للسيدات 2027؟",
      a: "تُسجل ثلاثة منتخبات ظهورها التاريخي الأول في 2027: الجزائر (المجموعة G) وآيسلندا (المجموعة F) ومالاوي (المجموعة C)، كما يضمن المسار الأول للملحق (النمسا ضد السلفادور) وافداً جديداً رابعاً، مع فرصة لفنزويلا عبر المسار الثاني.",
    },
  ],
  stadiumsEyebrow: "كأس العالم للسيدات 2027 · 24 يونيو – 25 يوليو 2027",
  stadiumsH1: "8 ملاعب رسمية في البرازيل",
  stadiumsLead: (cap) =>
    `تمتد ملاعب البرازيل الـ8 بسعة إجمالية تبلغ ${cap} مقعداً عبر أربعة أقاليم في البلاد، يتقدمها ملعب ماراكانا في ريو دي جانيرو (الافتتاح والنهائي) وملعب إيتاكيرا في ساو باولو (نصف النهائي والمركز الثالث).`,
  stadiumsTableCaption: "دليل ملاعب البرازيل 2027",
  colStadium: "الملعب",
  colCity: "المدينة",
  colCapacity: "السعة",
  colRole: "الدور في البطولة",
  pedigreeLabel: "إرث كرة القدم النسائية:",
  seatsLabel: "مقعد",
  stadiumsCtaDraw: "المجموعات الرسمية A–H",
  stadiumsCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
  stadiumsFaqHeading: "الأسئلة الشائعة: ملاعب البرازيل 2027 والمدن والطقس",
  stadiumsFaqs: [
    {
      q: "ما هي الملاعب والمدن الثماني المستضيفة لكأس العالم للسيدات 2027؟",
      a: "الملاعب الثمانية المعتمدة هي: ماراكانا (ريو دي جانيرو، 78,838)، ماني غارينشا (برازيليا، 72,788)، أرينا كاستيلاو (فورتاليزا، 63,903)، مينيراو (بيلو هوريزونتي، 61,927)، بيرا-ريو (بورتو أليغري، 50,842)، أرينا إيتاكيرا (ساو باولو، 49,205)، أرينا فونتي نوفا (سلفادور، 47,915) وأرينا دي بيرنامبوكو (ريسيفي، 44,300).",
    },
    {
      q: "أين تخوض البرازيل المستضيفة مبارياتها الثلاث في المجموعة الأولى؟",
      a: "تخوض البرازيل (A1) مباراة الافتتاح يوم 24 يونيو 2027 في ملعب ماراكانا بريو ضد نيوزيلندا، والثانية يوم 29 يونيو في أرينا إيتاكيرا بساو باولو ضد كوريا الشمالية، والثالثة يوم 4 يوليو في ماني غارينشا ببرازيليا ضد الفائز من المسار 1.",
    },
    {
      q: "أي ملعبين يستضيفان نصف النهائي ومباراة المركز الثالث والنهائي؟",
      a: "يستضيف ملعب ماراكانا في ريو دي جانيرو إحدى مباراتي نصف النهائي والمباراة النهائية يوم 25 يوليو 2027، بينما تستضيف أرينا إيتاكيرا في ساو باولو نصف النهائي الآخر ومباراة المركز الثالث يوم 24 يوليو.",
    },
    {
      q: "كيف يبدو الطقس خلال يونيو ويوليو في الملاعب الثمانية؟",
      a: "يونيو ويوليو هما شتاء البرازيل: فورتاليزا (24–31°م) وريسيفي (22–29°م، موسم ممطر) وسلفادور (22–28°م) دافئة؛ وريو (20–26°م) وبرازيليا (15–26°م، جافة على ارتفاع 1,120 م) وبيلو هوريزونتي (15–25°م) وساو باولو (14–23°م) معتدلة وجافة؛ وتعد بورتو أليغري جنوباً الأبرد عند 10–19°م.",
    },
  ],
};

const JA: WwcCopy = {
  ...EN,
  navLabel: "2027 ブラジル",
  subOverview: "概要",
  subSchedule: "日程表",
  subGroups: "グループ",
  subBracket: "トーナメント表",
  subDraw: "12/11 抽選会",
  subTeams: (c, t) => `出場国 (${c}/${t})`,
  subStadiums: "8スタジアム",
  subTickets: "チケット",
  subWatch: "放送・配信",
  crumbHome: "ホーム",
  crumbHub: "2027女子ワールドカップ",
  crumbSchedule: "全64試合日程表",
  crumbBracket: "決勝トーナメント表",
  crumbWatch: "放送予定・配信",
  crumbDraw: "組み合わせ抽選会",
  crumbTeams: "出場決定国",
  crumbStadiums: "開催スタジアム",
  crumbTickets: "チケット＆旅行",
  cdDays: "日",
  cdHours: "時間",
  cdMin: "分",
  cdYourTime: "現地時間:",
  cdInYourTz: "あなたのタイムゾーン:",
  cdFallbackHint: "13:30 BRT (リオ) · 日本時間 翌1:30 JST",
  spotBadge: "次回ワールドカップ",
  spotMeta: "ブラジル · 2027年6月24日 – 7月25日",
  spotTitle: "2027 FIFA 女子ワールドカップ ブラジル",
  spotDesc: (c, t) =>
    `2026年12月11日にリオのMAM Rioで公式グループA〜Hが決定：開幕戦は6月24日マラカナンでブラジル対ニュージーランド、日本（なでしこジャパン）はG組（メキシコ・オランダ・アルジェリア）、H組ではアメリカ対スウェーデン（7月8日ブラジリア）が実現。${t}枠中${c}カ国が確定し、残り3枠は2027年2月26日ラバトの大陸間POで決まります。`,
  spotProgressLabel: "出場決定状況",
  spotProgressCount: (c, t, pct) => `${c} / ${t} チーム (${pct}%)`,
  spotCtaHub: "2027 ブラジル特集",
  spotCtaDraw: "公式グループA–H",
  spotCtaTeams: (c, t) => `出場国 (${c}/${t})`,
  spotCtaStadiums: "8スタジアム →",
  spotCdLabel: "リオ組み合わせ抽選会まで",
  spotCdExpired: "リオ抽選会 当日",
  spotVaultDivider: "2026 男子ワールドカップ公式アーカイブ · 全結果と記録",
  hubEyebrow: "第10回 FIFA 女子ワールドカップ · ブラジル · 2027年6月24日 – 7月25日",
  hubH1: "2027 FIFA 女子ワールドカップ ブラジル",
  hubLead: (c) =>
    `南米初開催のFIFA女子ワールドカップは32カ国・全64試合をブラジル8スタジアムで開催（6月24日の開幕戦ブラジル対ニュージーランドと7月25日の決勝はマラカナン）。12月11日確定の公式グループA〜H、決定済み${c}カ国、第3期一般販売＆PMA枠（累計1,097,053枚販売）を網羅。`,
  statTeams: "出場チーム",
  statTeamsSub: "現在決定済み",
  statFormat: "グループ＆形式",
  statFormatSub: "各組上位2カ国がR16へ",
  statMatches: "総試合数",
  statMatchesSub: "グループA–H確定",
  statVenues: "開催会場",
  statVenuesSub: "ブラジル4地域8都市",
  hubCdDrawLabel: "組み合わせ抽選会 · MAM Rio (2026/12/11)",
  hubCdDrawExpired: "抽選完了 · グループA–H確定",
  hubCdOpenerLabel: "開幕戦 · ブラジル対NZ (2027/6/24)",
  hubCdOpenerExpired: "ブラジル大会 開催中",
  hubFormatHeading: "クラシック32チーム制（2026年48チーム制とは異なる）",
  hubFormatLink: "公式グループA–H＆予測ツール →",
  hubFormatBody: "ブラジル2027は4チーム×8組の計32カ国・全64試合。各組上位2チームが直接ラウンド16へ進出し、複雑な3位突破計算はありません。",
  hubConfirmedHeading: (c, t) => `出場決定チーム (${c} / ${t})`,
  hubConfirmedSub: "2026年12月11日更新：MAM Rioで公式グループA〜Hが確定。残り3枠は2027年2月26日にモロッコ・ラバトの大陸間プレーオフで決定。",
  hubConfirmedLink: "確定29カ国＆12/5結果を見る →",
  hubMilestonesHeading: "ブラジル2027への道：重要日程",
  hubStadiumsHeading: "8つの公式開催都市・スタジアム",
  hubStadiumsSub: "ポルトアレグレからフォルタレザまで、マラカナンを中心に全8会場。",
  hubStadiumsLink: "全8スタジアムを見る →",
  hubCapacityLabel: "収容人数:",
  hubRemainingHeading: "残り3枠の行方",
  hubRemainingLink: "12/5 欧州PO結果＆大陸間PO →",
  hubSpotsRemaining: (n) => `残り ${n} 枠`,
  hubMascotEyebrow: "大会公式マスコット · 2026年12月6日発表",
  hubMascotHeading: "公式マスコット「ザナラ（Zanara）」— 2027女子W杯ブラジル大会",
  hubMascotBody:
    "2026年12月6日にサンパウロCCXPで女王マルタによってお披露目された公式マスコット「ザナラ（Zanara）」は、ブラジル大西洋岸森林（マタ・アトランティカ）の鮮やかなコンゴウインコ（アララ）。南米初の女子W杯と豊かな生物多様性を象徴し、12月11日リオ抽選会を経て累計1,097,053枚販売の第3期一般販売＆PMA枠へと大会を盛り上げます。",
  hubMascotCtaDraw: "公式グループA–H →",
  hubMascotCtaTickets: "チケット＆ブラジル旅行ガイド →",
  hubMascotFacts: [
    { label: "公式名称", value: "ザナラ（Zanara） · 2027ブラジル大会公式マスコット" },
    { label: "発表日", value: "2026年12月6日 · サンパウロCCXP（マルタ登壇）" },
    { label: "モチーフ・由来", value: "ブラジル大西洋岸森林のコンゴウインコ（arara）" },
    { label: "チケット販売", value: "第3期販売中（〜3/23）· 累計1,097,053枚" },
  ],
  hubFaqHeading: "よくある質問",
  tagHostGroupA: "開催国 · グループA",
  tagDefendingChamp: "前回王者",
  tagDebut: "初出場",
  tagQualified: "出場決定",
  tagFourTime: "W杯4回優勝",
  tagTwoTime: "W杯2回優勝",
  tag2011Winners: "2011年大会王者",
  drawEyebrow: "2027 FIFA 女子ワールドカップ · MAM Rio 公式抽選結果",
  drawH1: "グループステージ公式抽選結果：グループA〜H",
  drawLead:
    "2026年12月11日(金)、リオの現代美術館（MAM Rio）で全32枠のグループA〜Hが確定しました。開催国ブラジルは6月24日（16:00 BRT）にマラカナンでニュージーランドと開幕戦、なでしこジャパンはグループG（メキシコ・オランダ・アルジェリア）、グループHではスウェーデン対アメリカ（7月8日ブラジリア）が行われます。",
  drawCdLabel: "抽選会ステータス（2026年12月11日）",
  drawCdExpired: "完了 · 公式グループA–H確定",
  drawWatchHeading: "アーカイブ配信＆放送情報",
  drawWatchBody: "MAM Rio抽選会のフル映像とハイライトはFIFA+（ウェブサイトおよびアプリ）で世界中から無料視聴できます。",
  drawWatchBroadcasts:
    "放送・配信：世界向けFIFA+無料配信のほか、米国ではNetflix（事前番組10:30 ET／抽選11:30 ET）、豪州ではNetwork 10・Paramount+でライブ放送。",
  drawWatchCeremony:
    "司会＆マスコット：進行はジュリー・アーツ＆サライ・ベアマン、アシスタントにフォルミガ、カカ、レベッカ・アンドラーデ、ジェイド・ピコン、音楽はルドミラ＆マリーナ・セナ、公式マスコット「ザナラ（Zanara）」も登場。",
  drawTimesHeading: "世界の抽選会開始時間",
  drawTimesNote: "BRT = ブラジリア時間 (UTC-3)、リオデジャネイロ現地時間。",
  drawRulesHeading: "抽選手順と大陸連盟の制約ルール",
  drawRules: [
    { title: "開催国枠の固定:", body: "開催国ブラジルはポット1・グループA（A1）に自動配置され、2027年6月24日にマラカナンで開幕戦を戦います。" },
    { title: "ポット順の抽選:", body: "12月11日の抽選ではまずポット1（グループB〜H）をすべて引き終え、続いてポット2・3・4を順に抽選しました。" },
    { title: "同大陸の回避（UEFAのみ最大2）:", body: "欧州（UEFA、同組最大2カ国）を除き、同じ大陸連盟の国は同じグループに入らないルールで組み分けされました。" },
    { title: "ポット4の大陸間PO枠:", body: "2027年2月26日にラバトで決まる大陸間プレーオフ勝者3枠は12月11日の抽選でポット4からグループA・D・Eへ振り分けられました。" },
  ],
  drawPotsHeading: "4つのシードポットの仕組み",
  drawPotsLead: "2026年12月7日発表のFIFA女子世界ランキングにより公式ポット1〜4が確定しました（29/32カ国決定）。上位4カ国（スペイン1位、イングランド2位、ドイツ3位、アメリカ4位）は各組首位通過時に準決勝まで当たらない別山に配置されます。",
  drawPots: [
    { pot: "ポット1（8チーム）", rule: "ブラジル（開催国・7位・A1固定）、スペイン（1位）、イングランド（2位）、ドイツ（3位）、アメリカ（4位）、日本（5位）、フランス（6位）、カナダ（8位）。" },
    { pot: "ポット2（8チーム）", rule: "オランダ（9位）、スウェーデン（10位）、デンマーク（11位）、北朝鮮（12位）、ノルウェー（13位）、イタリア（14位）、オーストラリア（15位）、アイスランド（16位）。" },
    { pot: "ポット3（8チーム）", rule: "アイルランド（17位）、中国（19位）、韓国（20位）、コロンビア（22位）、メキシコ（28位）、アルゼンチン（29位）、ニュージーランド（33位）、ジャマイカ（35位）。" },
    { pot: "ポット4（8チーム）", rule: "フィリピン（39位）、カメルーン（60位）、モロッコ（65位）、アルジェリア（73位）、マラウイ（99位）＋大陸間PO勝者3枠（2027年2月26日・ラバト）。" },
  ],
  drawProjectedHeading: "確定ポット1シード国（12月7日ランキング）",
  drawProjectedBadge: "確定 · 12月7日FIFAランキング",
  drawProjectedLead: "12月7日のFIFAランキングでポット1が確定：カナダ（8位）がオランダ（9位）・スウェーデン（10位）を上回りポット1入り、イングランドは2位へ浮上しました。",
  drawBoardHeading: "公式グループ A–H 確定",
  drawBoardLead: "上記32枠（A1〜H4）は12月11日MAM Rio抽選会の公式結果（6/24マラカナン開幕戦ブラジル対NZ、7/8ブラジリアのスウェーデン対アメリカ含む）を反映しています。",
  drawGroupLabel: (g) => `グループ ${g}`,
  drawSlotPending: "大陸間PO枠",
  drawPlayoffHeading: "ラバト大陸間プレーオフ決勝（2027年2月26日）・グループA/D/E配置",
  drawPlayoffBody:
    "FIFAは2027年2月26日（金）にモロッコ・ラバトのモハメド6世フットボールコンプレックスで3試合連続の一発勝負決勝を開催すると発表（現地 / UTC）：13:00（22:00 JST・ピッチ3）パス2 ベネズエラ（42位）vs 南アフリカ（49位）→ グループD（D4）・16:30（翌01:30 JST・ピッチ2）パス1 オーストリア（23位）vs エルサルバドル（77位）→ グループA（A4、7/4ブラジリアでブラジル戦）・20:00（翌05:00 JST・ピッチ3）パス3 ハイチ（45位）vs ガーナ（55位）→ グループE（E2）。",
  drawCtaTeams: (c) => `決定済み${c}カ国を見る`,
  drawCtaStadiums: "8スタジアムを見る",
  drawCtaTickets: "チケット＆旅行ガイド",
  drawFaqHeading: "抽選会に関するFAQ",
  teamsEyebrow: "2027 FIFA 女子ワールドカップ · ブラジル",
  teamsH1: (c, t) => `出場決定チーム (${c} / ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `2026年12月11日更新：直接出場確定${c}カ国の全グループが`,
  teamsLeadLink: "12月11日の組み合わせ抽選会",
  teamsLeadAfterLink: "（MAM Rio）で確定しました。残り3枠（A組A4・D組D4・E組E2）は2027年2月26日（金）モロッコ・ラバト（モハメド6世フットボールコンプレックス）の大陸間PO3連戦で決定します。",
  filterHeading: "国の出場状況をチェック",
  filterSub: "出場確定29カ国および大陸間プレーオフ最終6カ国を検索できます。",
  filterPlaceholder: "例: 日本、アメリカ、イングランド、ブラジル...",
  filterQuickCheck: "クイック検索:",
  filterClear: "クリア",
  filterNoMatch: (q) => `「${q}」に一致する2027年出場国・プレーオフ候補は見つかりませんでした。`,
  statusQualified: "出場決定",
  statusUefaPlayoff: "12/5 欧州プレーオフ",
  statusGlobalPlayoff: "大陸間プレーオフ",
  uefaHeading: "12月5日 UEFA 2次プレーオフ最終結果（7カ国直接出場＋オーストリア大陸間PO）",
  uefaLead: "全8カードが12月5日(土)に決着。イングランド、オランダ、スウェーデン、イタリア、ノルウェー、初出場アイスランド、アイルランドが本大会出場を決め、8位のオーストリアは大陸間POへ進みました。",
  uefaBadge: "完了 · 全8カード",
  uefaFirstLeg: "第1戦 (12/1):",
  uefaSecondLeg: "第2戦 (12/5):",
  tableCaption: "地域別 出場枠配分（全32枠）",
  colConfed: "大陸連盟",
  colRegion: "地域",
  colSlots: "出場枠",
  colConfirmed: "決定済み",
  colStatusDate: "状況 / 日程",
  confirmedByRegionHeading: "地域別の出場確定国",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} 決定 · ${d}`,
  playoffPathwayLabel: "プレーオフ進出候補:",
  teamsAzHeading: (c, t) => `出場決定国一覧リスト（${c} / ${t} 確定）`,
  teamsAzSub: "ブラジル2027出場が確定した全29カ国のクイック一覧（12月11日確定の公式グループ枠＆シードポット付き）。",
  teamsAzPlayoffNote:
    "大陸間PO最終ラウンド（2027年2月26日（金）・モハメド6世フットボールコンプレックス／ラバト；現地 / UTC）：13:00 パス2 ベネズエラ（42位）vs 南アフリカ（49位・ピッチ3）→ D組（D4）・16:30 パス1 オーストリア（23位）vs エルサルバドル（77位・ピッチ2）→ A組（A4）・20:00 パス3 ハイチ（45位）vs ガーナ（55位・ピッチ3）→ E組（E2）。",
  teamsCtaTickets: "チケット＆ブラジル旅行ガイド →",
  teamsFaqHeading: "2027年 出場決定国リスト＆大陸間プレーオフ FAQ",
  teamsFaqs: [
    {
      q: "2027 FIFA女子ワールドカップの出場決定29カ国はどこですか？",
      a: "12月11日のリオ抽選会時点でグループA〜Hに入った確定29カ国は、開催国ブラジル（A1）、欧州のスペイン・イングランド・ドイツ・フランス・デンマーク・オランダ・スウェーデン・イタリア・ノルウェー・アイスランド・アイルランド、北中米のアメリカ・カナダ・ジャマイカ・メキシコ、アジアの日本・オーストラリア・中国・北朝鮮・韓国・フィリピン、アフリカのアルジェリア・カメルーン・マラウイ・モロッコ、南米のアルゼンチン・コロンビア、オセアニアのニュージーランドです。",
    },
    {
      q: "なでしこジャパン（日本）、アメリカ、イングランド、オーストラリアは何組ですか？",
      a: "ポット1の日本はグループG（メキシコ・オランダ・アルジェリア）、アメリカはグループH（スウェーデン・アイルランド・フィリピン）、イングランドはグループB（デンマーク・コロンビア・モロッコ）、ポット2のオーストラリアはグループC（スペイン・マラウイ・アルゼンチン）に入りました。",
    },
    {
      q: "残り3枠を決める2027年2月26日ラバトの大陸間プレーオフ日程は？",
      a: "2027年2月26日（金）にモロッコ・ラバトのモハメド6世フットボールコンプレックスで3試合連続開催されます（現地 / UTC）：13:00（22:00 JST・ピッチ3）パス2 ベネズエラ対南アフリカ勝者はD組（D4）、16:30（翌01:30 JST・ピッチ2）パス1 オーストリア対エルサルバドル勝者はA組（A4）、20:00（翌05:00 JST・ピッチ3）パス3 ハイチ対ガーナ勝者はE組（E2）に入ります。",
    },
    {
      q: "2027年ブラジル大会で女子W杯に初出場する国はどこですか？",
      a: "確定国ではアイスランド（F組）、アルジェリア（G組）、マラウイ（C組）の3カ国が初出場を果たします。さらに大陸間POパス1（オーストリア対エルサルバドル・両国とも未出場）から4カ国目の初出場が確定しており、パス2のベネズエラも勝てば初出場となります。",
    },
  ],
  stadiumsEyebrow: "2027 FIFA 女子ワールドカップ · 2027年6月24日 – 7月25日",
  stadiumsH1: "ブラジル公式8スタジアム",
  stadiumsLead: (cap) =>
    `ブラジル4地域・全8会場の総収容人数は${cap}人。開幕戦と決勝のマラカナン（リオ）、準決勝と3位決定戦のアレーナ・イタケーラ（サンパウロ）を中心に全64試合が行われます。`,
  stadiumsTableCaption: "ブラジル2027 スタジアム一覧",
  colStadium: "スタジアム",
  colCity: "開催都市",
  colCapacity: "収容人数",
  colRole: "主要開催試合",
  pedigreeLabel: "女子サッカーの実績:",
  seatsLabel: "席",
  stadiumsCtaDraw: "公式グループA–H",
  stadiumsCtaTeams: (c, t) => `出場国 (${c}/${t})`,
  stadiumsFaqHeading: "ブラジル2027 開催スタジアム・都市・気候 FAQ",
  stadiumsFaqs: [
    {
      q: "2027年女子ワールドカップを開催するブラジルの8スタジアムと都市は？",
      a: "公式8会場はマラカナン（リオデジャネイロ、78,838席）、マネ・ガヒンシャ（ブラジリア、72,788席）、アレーナ・カステロン（フォルタレザ、63,903席）、ミネイロン（ベロオリゾンテ、61,927席）、ベイラ＝リオ（ポルトアレグレ、50,842席）、アレーナ・イタケーラ（サンパウロ、49,205席）、アレーナ・フォンチ・ノヴァ（サルバドール、47,915席）、アレーナ・ペルナンブーコ（レシフェ、44,300席）です。",
    },
    {
      q: "開催国ブラジル代表はグループAの3試合をどのスタジアムで戦いますか？",
      a: "A1固定のブラジルは6月24日にリオのマラカナン（開幕戦ニュージーランド戦）、6月29日にサンパウロのアレーナ・イタケーラ（北朝鮮戦）、7月4日にブラジリアのマネ・ガヒンシャ（パス1勝者戦）でプレーします。",
    },
    {
      q: "準決勝・3位決定戦・決勝はどのスタジアムで開催されますか？",
      a: "リオのマラカナンが準決勝1試合と7月25日の決勝を開催し、サンパウロのアレーナ・イタケーラがもう1つの準決勝と7月24日の3位決定戦を開催します。",
    },
    {
      q: "6月〜7月のブラジル8会場の気候・気温はどうなっていますか？",
      a: "6〜7月は南半球の冬にあたり、フォルタレザ（24〜31°C）、雨季のレシフェ（22〜29°C）・サルバドール（22〜28°C）は温暖、リオ（20〜26°C）・高地ブラジリア（15〜26°C、乾燥）・ベロオリゾンテ（15〜25°C）・サンパウロ（14〜23°C）は穏やかな乾季、最南端ポルトアレグレは10〜19°Cと最も冷え込みます。",
    },
  ],
};

const DICT: Record<Lang, WwcCopy> = { en: EN, tr: TR, pt: PT, es: ES, fr: FR, de: DE, ar: AR, ja: JA };

export function getWwcCopy(lang: Lang): WwcCopy {
  return DICT[lang] ?? EN;
}
