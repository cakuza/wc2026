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
  subDraw: string;
  subTeams: (confirmed: number, total: number) => string;
  subStadiums: string;
  subTickets: string;
  crumbHome: string;
  crumbHub: string;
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
}

const EN: WwcCopy = {
  navLabel: "2027 Brazil",
  subOverview: "Overview",
  subDraw: "Dec 11 Draw",
  subTeams: (c, t) => `Teams (${c}/${t})`,
  subStadiums: "8 Stadiums",
  subTickets: "Tickets",
  crumbHome: "Home",
  crumbHub: "2027 Women's World Cup",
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
    `The Final Draw is Friday, December 11, 2026 at MAM Rio in Rio de Janeiro (live on FIFA+). ${c} of ${t} teams are now confirmed — including Brazil, Spain, USA, England, Sweden, Germany, France, Netherlands, and Japan — leaving only 3 global play-off spots. FIFA publishes the full 64-match schedule right after the draw.`,
  spotProgressLabel: "Qualified Field",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Teams (${pct}%)`,
  spotCtaHub: "2027 Brazil Hub",
  spotCtaDraw: "Dec 11 Draw Guide",
  spotCtaTeams: (c, t) => `Teams (${c}/${t})`,
  spotCtaStadiums: "8 Host Stadiums →",
  spotCdLabel: "Countdown to Rio Final Draw",
  spotCdExpired: "Draw Day in Rio de Janeiro",
  spotVaultDivider: "2026 Men's World Cup Vault · Final Results & Complete Tournament Archive",

  hubEyebrow: "10th FIFA Women's World Cup · Brazil · June 24 – July 25, 2027",
  hubH1: "2027 FIFA Women's World Cup Brazil: Tournament Guide",
  hubLead: (c) =>
    `South America's first FIFA Women's World Cup brings 32 teams and 64 matches to 8 Brazilian stadiums, opening and finishing at Rio de Janeiro's Estádio do Maracanã. Track the December 11, 2026 Final Draw (live on FIFA+), all ${c} confirmed qualifiers, and the 8 host venues below. FIFA publishes the full 64-match schedule right after the draw.`,
  statTeams: "Teams",
  statTeamsSub: "Confirmed so far",
  statFormat: "Groups & Format",
  statFormatSub: "Top 2 to Round of 16",
  statMatches: "Total Matches",
  statMatchesSub: "Schedule set Dec 11",
  statVenues: "Host Venues",
  statVenuesSub: "Across 8 Brazil cities",
  hubCdDrawLabel: "Final Group Stage Draw · MAM Rio (Dec 11, 2026)",
  hubCdDrawExpired: "Final Draw Completed",
  hubCdOpenerLabel: "Opening Match · Maracanã (Jun 24, 2027)",
  hubCdOpenerExpired: "Tournament Underway in Brazil",
  hubFormatHeading: "Classic 32-Team Format (Unlike 2026's 48-Team Bracket)",
  hubFormatLink: "See Draw Rules & Pots →",
  hubFormatBody:
    "Brazil 2027 stays with the 32-nation format: 8 groups of 4 and 64 total matches. The top two teams from each group go straight to the Round of 16, with no Round of 32 and no third-place cutoff table.",
  hubConfirmedHeading: (c, t) => `Confirmed Teams (${c} of ${t})`,
  hubConfirmedSub: "Updated December 7, 2026: official draw pots set by FIFA Ranking; only 3 global play-off spots remain.",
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
  hubMascotHeading: "Meet Zanara — Brazil 2027 Official Mascot",
  hubMascotBody:
    "Unveiled by Brazilian legend Marta at CCXP in São Paulo on December 6, 2026, Zanara is a colorful macaw native to Brazil's Atlantic Forest. She joins the December 11 Final Draw in Rio de Janeiro alongside official host-city and ticket announcements.",
  hubMascotCtaDraw: "Dec 11 Draw Ceremony →",
  hubMascotCtaTickets: "Tickets & Brazil Travel Guide →",
  hubMascotFacts: [
    { label: "Unveiled", value: "Dec 6, 2026 · CCXP São Paulo (by Marta)" },
    { label: "Inspiration", value: "Macaw native to Brazil's Atlantic Forest" },
    { label: "Next Stage", value: "Dec 11, 2026 · Final Draw at MAM Rio" },
  ],
  hubFaqHeading: "Frequently Asked Questions",

  tagHostGroupA: "Host · Group A",
  tagDefendingChamp: "Defending champions",
  tagDebut: "World Cup debut",
  tagQualified: "Qualified",
  tagFourTime: "4× World Cup winners",
  tagTwoTime: "2× World Cup winners",
  tag2011Winners: "2011 World Cup winners",

  drawEyebrow: "2027 FIFA Women's World Cup · Rio de Janeiro",
  drawH1: "Final Group Stage Draw: December 11, 2026",
  drawLead:
    "All 32 nations for Brazil 2027 will be drawn into 8 groups of 4 (Groups A–H) on Friday, December 11, 2026 at the Museum of Modern Art (MAM Rio) in Rio de Janeiro. FIFA publishes the full 64-match fixture calendar immediately afterward.",
  drawCdLabel: "Time Until Final Draw",
  drawCdExpired: "Draw Ceremony Underway / Complete",
  drawWatchHeading: "How to Watch Live",
  drawWatchBody:
    "Stream the ceremony live and free worldwide on FIFA+ (website and mobile/TV apps). Regional FIFA broadcast partners will also carry live coverage across the Americas, Europe, and Asia-Pacific.",
  drawWatchBroadcasts:
    "Broadcasts: Free worldwide on FIFA+, live in the United States on Netflix (coverage 10:30 AM ET / draw 11:30 AM ET), and in Australia on Network 10 & Paramount+ (3:30 AM AEDT Dec 12).",
  drawWatchCeremony:
    "Ceremony & Mascot: Conducted by Julie Ertz and Dame Sarai Bareman, assisted by Formiga, Kaká, Rebeca Andrade, and Jade Picon, with live music by Ludmilla and Marina Sena plus official mascot Zanara.",
  drawTimesHeading: "Draw Start Times Worldwide",
  drawTimesNote: "BRT = Brasília Time (UTC-3), Rio de Janeiro local time.",
  drawRulesHeading: "Draw Rules & Continent Limits",
  drawRules: [
    { title: "What is a seeding pot?", body: "FIFA splits the 32 teams into 4 strength levels (Pots 1–4, 8 teams each) using the December 7 FIFA Ranking. Each group (A–H) gets one team from each pot so top teams stay apart early." },
    { title: "Host team (Group A, spot A1):", body: "Host Brazil automatically start in Group A (spot A1) and play the opening match at the Maracanã on June 24, 2027." },
    { title: "One team per continent (Europe max 2):", body: "Two teams from the same continent cannot share a group — except Europe (UEFA), which has 11–12 teams and can place up to 2 teams in one group." },
    { title: "Pot 4 global play-off spots:", body: "The 3 winners of the Feb–Mar 2027 global play-offs are drawn from Pot 4 on Dec 11. Each spot avoids groups that would break continent limits (max 1 per region, max 2 from Europe)." },
    { title: "Who advances & tiebreakers:", body: "Only the top 2 teams in each group reach the Round of 16 (no third-place table like 2026). Tied teams are separated by points, goal difference, goals scored, then head-to-head results." },
  ],
  drawPotsHeading: "How the 4 Draw Pots Work",
  drawPotsLead:
    "Set by the official December 7, 2026 FIFA Women's World Ranking (29 of 32 teams confirmed). Top-4 seeds Spain (#1), England (#2), Germany (#3), and USA (#4) are placed on separate knockout paths so they cannot meet before the semi-finals if they win their groups.",
  drawPots: [
    { pot: "Pot 1 (Top 8 Teams)", rule: "Host Brazil (#7, fixed in A1), Spain (#1), England (#2), Germany (#3), USA (#4), Japan (#5), France (#6), and Canada (#8)." },
    { pot: "Pot 2 (8 Teams)", rule: "Netherlands (#9), Sweden (#10), Denmark (#11), North Korea (#12), Norway (#13), Italy (#14), Australia (#15), and Iceland (#16)." },
    { pot: "Pot 3 (8 Teams)", rule: "Republic of Ireland (#17), China PR (#19), South Korea (#20), Colombia (#22), Mexico (#28), Argentina (#29), New Zealand (#33), and Jamaica (#35)." },
    { pot: "Pot 4 (8 Teams)", rule: "Philippines (#39), Cameroon (#60), Morocco (#65), Algeria (#73), Malawi (#99), plus 3 Feb–Mar 2027 global play-off winners." },
  ],
  drawProjectedHeading: "Confirmed Pot 1 Seeds (Dec 7 Ranking)",
  drawProjectedBadge: "Confirmed · Dec 7 FIFA Ranking",
  drawProjectedLead: "Set by FIFA's December 7, 2026 Women's World Ranking: Canada (#8) moved into Pot 1 ahead of Netherlands (#9) and Sweden (#10), while England climbed to #2.",
  drawBoardHeading: "Official Groups A–H Draw Board",
  drawBoardLead: "Host Brazil are assigned to Group A (Position A1). All remaining 31 positions will be filled following the December 11 ceremony.",
  drawGroupLabel: (g) => `Group ${g}`,
  drawSlotPending: "Drawn Dec 11",
  drawPlayoffHeading: "Dec 10 Play-Off Draw Results (Final 3 Pot 4 Paths Confirmed)",
  drawPlayoffBody:
    "Drawn on Thursday, December 10, 2026 in Rio de Janeiro for single-match finals (February 23 – March 6, 2027): Path 1 Austria (#23) vs. El Salvador (#77) · Path 2 Venezuela (#42) vs. South Africa (#49) · Path 3 Haiti (#45) vs. Ghana (#55). In Friday's Final Draw, each Pot 4 placeholder avoids groups containing either of its two teams' confederations (Path 1: UEFA/CONCACAF · Path 2: CONMEBOL/CAF · Path 3: CONCACAF/CAF).",
  drawCtaTeams: (c) => `See All ${c} Confirmed Teams`,
  drawCtaStadiums: "All 8 Host Stadiums",
  drawCtaTickets: "Tickets & Travel Guide",
  drawFaqHeading: "Draw FAQ",

  teamsEyebrow: "2027 FIFA Women's World Cup · Brazil",
  teamsH1: (c, t) => `Qualified Teams (${c} of ${t} Confirmed)`,
  teamsLeadBeforeLink: (c, r) =>
    `Updated December 7, 2026: ${c} nations have qualified for Brazil — including hosts Brazil, defending champions Spain, and all 11 direct European qualifiers after Dec 5 (England, Netherlands, Sweden, Italy, Norway, debutants Iceland, and Republic of Ireland). Official draw pots are now set from the Dec 7 FIFA Ranking, with only ${r} places left before the `,
  teamsLeadLink: "December 11 Final Draw",
  teamsLeadAfterLink: ", decided in the Feb–Mar 2027 global play-offs (Austria, El Salvador, Ghana, Haiti, South Africa, Venezuela).",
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
    "All 8 two-legged ties concluded Saturday, December 5, 2026. England, Netherlands, Sweden, Italy, Norway, debutants Iceland, and Republic of Ireland qualified directly for Brazil; Austria (8th-ranked winner) advanced to the Feb–Mar 2027 global play-offs.",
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
  teamsAzSub: "Alphabetical quick-reference directory of all 29 nations qualified for Brazil 2027, with Dec 7 FIFA seeding pots.",
  teamsAzPlayoffNote:
    "Dec 10 Play-Off Draw pairings (Feb 23 – Mar 6, 2027): Path 1 Austria (#23) vs. El Salvador (#77) · Path 2 Venezuela (#42) vs. South Africa (#49) · Path 3 Haiti (#45) vs. Ghana (#55).",
  teamsCtaTickets: "Tickets & Brazil Travel Guide →",

  stadiumsEyebrow: "2027 FIFA Women's World Cup · June 24 – July 25, 2027",
  stadiumsH1: "8 Official Brazil Host Stadiums",
  stadiumsLead: (cap) =>
    `Brazil's 8 host stadiums hold ${cap} combined seats across four regions (Northeast, Central-West, Southeast, and South), led by Estádio do Maracanã in Rio de Janeiro (Opening Match & Final) and Arena Itaquera in São Paulo (Semi-final & Third-place Match). Exact match assignments per stadium are published right after the December 11 Final Draw.`,
  stadiumsTableCaption: "Brazil 2027 Host Stadium Directory",
  colStadium: "Stadium",
  colCity: "Host City",
  colCapacity: "Capacity",
  colRole: "Key Tournament Role",
  pedigreeLabel: "Women's football history:",
  seatsLabel: "seats",
  stadiumsCtaDraw: "Dec 11 Final Draw Guide",
  stadiumsCtaTeams: (c, t) => `Qualified Teams (${c}/${t})`,
};

const TR: WwcCopy = {
  navLabel: "2027 Brezilya",
  subOverview: "Genel Bakış",
  subDraw: "11 Aralık Kurası",
  subTeams: (c, t) => `Takımlar (${c}/${t})`,
  subStadiums: "8 Stadyum",
  subTickets: "Biletler",
  crumbHome: "Ana Sayfa",
  crumbHub: "2027 Kadınlar Dünya Kupası",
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
    `Final Kurası 11 Aralık 2026 Cuma günü Rio de Janeiro'daki MAM Rio'da (FIFA+'ta canlı) çekiliyor. Brezilya, İspanya, ABD, İngiltere, İsveç, Hollanda, Almanya, Fransa ve Japonya dahil ${c}/${t} takım kesinleşti; yalnızca 3 kıtalararası play-off bileti kaldı. 64 maçlık tam fikstür kuradan hemen sonra yayınlanacak.`,
  spotProgressLabel: "Kesinleşen Takımlar",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Takım (%${pct})`,
  spotCtaHub: "2027 Brezilya Rehberi",
  spotCtaDraw: "11 Aralık Kura Rehberi",
  spotCtaTeams: (c, t) => `Takımlar (${c}/${t})`,
  spotCtaStadiums: "8 Stadyum →",
  spotCdLabel: "Rio Final Kurasına Kalan",
  spotCdExpired: "Rio'da Kura Günü",
  spotVaultDivider: "2026 Erkekler Dünya Kupası Arşivi · Tüm Sonuçlar ve İstatistikler",

  hubEyebrow: "10. FIFA Kadınlar Dünya Kupası · Brezilya · 24 Haziran – 25 Temmuz 2027",
  hubH1: "2027 FIFA Kadınlar Dünya Kupası Brezilya",
  hubLead: (c) =>
    `Güney Amerika'da düzenlenecek ilk FIFA Kadınlar Dünya Kupası'nda 32 takım ve 64 maç Brezilya'daki 8 stadyuma yayılıyor; açılış ve final Rio de Janeiro'daki Maracanã'da oynanacak. 11 Aralık 2026 Final Kurası (FIFA+ canlı), kesinleşen ${c} takım ve 8 ev sahibi şehir aşağıda yer alıyor.`,
  statTeams: "Takımlar",
  statTeamsSub: "Şu ana kadar kesinleşen",
  statFormat: "Gruplar & Format",
  statFormatSub: "İlk 2 Son 16'ya çıkar",
  statMatches: "Toplam Maç",
  statMatchesSub: "Fikstür 11 Aralık'ta açıklanır",
  statVenues: "Ev Sahibi Stadyum",
  statVenuesSub: "Brezilya'da 8 şehir",
  hubCdDrawLabel: "Final Grup Kurası · MAM Rio (11 Aralık 2026)",
  hubCdDrawExpired: "Final Kurası Tamamlandı",
  hubCdOpenerLabel: "Açılış Maçı · Maracanã (24 Haziran 2027)",
  hubCdOpenerExpired: "Brezilya'da Turnuva Başladı",
  hubFormatHeading: "Klasik 32 Takımlı Format (2026'daki 48 Takımlı Yapıdan Farklı)",
  hubFormatLink: "Kura Kuralları & Torbalar →",
  hubFormatBody:
    "Brezilya 2027, 8 grupta 4'er takımlı klasik 32 takım ve 64 maç formatını koruyor. Her gruptan ilk iki takım doğrudan Son 16'ya yükselir; Son 32 turu veya en iyi üçüncüler hesaplaması yok.",
  hubConfirmedHeading: (c, t) => `Kesinleşen Takımlar (${c} / ${t})`,
  hubConfirmedSub: "7 Aralık 2026 itibarıyla: FIFA sıralamasıyla 4 kura torbası kesinleşti; yalnızca 3 kıtalararası play-off bileti kaldı.",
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
  hubMascotHeading: "Zanara ile Tanışın — Brezilya 2027 Resmi Maskotu",
  hubMascotBody:
    "6 Aralık 2026'da São Paulo'daki CCXP'de Brezilyalı efsane Marta tarafından tanıtılan Zanara, Brezilya'nın Atlantik Ormanı'na özgü renkli bir ara papağanı. Zanara, 11 Aralık Rio Final Kurası'nda da sahnede yer alacak.",
  hubMascotCtaDraw: "11 Aralık Kura Töreni →",
  hubMascotCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",
  hubMascotFacts: [
    { label: "Tanıtım", value: "6 Aralık 2026 · CCXP São Paulo (Marta)" },
    { label: "İlham", value: "Brezilya Atlantik Ormanı ara papağanı" },
    { label: "Sıradaki Sahne", value: "11 Aralık 2026 · MAM Rio Final Kurası" },
  ],
  hubFaqHeading: "Sık Sorulan Sorular",

  tagHostGroupA: "Ev Sahibi · A Grubu",
  tagDefendingChamp: "Son şampiyon",
  tagDebut: "İlk Dünya Kupası",
  tagQualified: "Katılmaya hak kazandı",
  tagFourTime: "4 kez Dünya Şampiyonu",
  tagTwoTime: "2 kez Dünya Şampiyonu",
  tag2011Winners: "2011 Dünya Şampiyonu",

  drawEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Rio de Janeiro",
  drawH1: "Final Grup Kurası: 11 Aralık 2026",
  drawLead:
    "Brezilya 2027'de mücadele edecek 32 ülke, 11 Aralık 2026 Cuma günü Rio de Janeiro'daki Modern Sanat Müzesi'nde (MAM Rio) 4'erli 8 gruba (A–H) ayrılacak ve 64 maçlık tam fikstür hemen ardından açıklanacak.",
  drawCdLabel: "Final Kurasına Kalan Süre",
  drawCdExpired: "Kura Töreni Başladı / Tamamlandı",
  drawWatchHeading: "Canlı Nasıl İzlenir?",
  drawWatchBody:
    "Kura töreni tüm dünyada FIFA+ (web sitesi, mobil ve TV uygulamaları) üzerinden canlı ve ücretsiz yayınlanacak. Bölgesel resmi FIFA yayıncıları da töreni canlı yayınlayacak.",
  drawWatchBroadcasts:
    "Yayınlar: Küresel ücretsiz FIFA+ yayınının yanı sıra ABD'de Netflix (yayın 10:30 ET / kura 11:30 ET), Avustralya'da Network 10 ve Paramount+ ekranlarında.",
  drawWatchCeremony:
    "Tören ve Maskot: Sunucular Julie Ertz ve Dame Sarai Bareman; yardımcılar Formiga, Kaká, Rebeca Andrade ve Jade Picon; müzikte Ludmilla ve Marina Sena ile resmi maskot Zanara sahnede.",
  drawTimesHeading: "Dünya Geneli Kura Saatleri",
  drawTimesNote: "BRT = Brezilya Saati (UTC-3), Rio de Janeiro yerel saati.",
  drawRulesHeading: "Kura Prosedürü ve Konfederasyon Kuralları",
  drawRules: [
    { title: "Ev sahibi ayrıcalığı:", body: "Brezilya otomatik olarak 1. Torba ve A Grubu A1 pozisyonuna yerleşir; 24 Haziran 2027'de Maracanã'da açılış maçını oynar." },
    { title: "Torba çekim sırası:", body: "Önce 1. Torba çekilir (diğer 7 seri başı B–H gruplarına yerleşir), ardından sırasıyla 2., 3. ve 4. torbalar kura ile dağıtılır." },
    { title: "Aynı konfederasyondan en fazla 1 takım (UEFA hariç):", body: "Aynı grupta aynı kıtadan iki takım bulunamaz; yalnızca Avrupa (UEFA) temsilcilerinden bir grupta en fazla 2 takım yer alabilir." },
    { title: "4. Torba kıtalararası play-off kontenjanları:", body: "Şubat–Mart 2027 kıtalararası play-off'larından gelecek 3 kazanan, 11 Aralık kurasına 4. Torba'dan kıta kısıtlamalarına uygun şekilde dahil edilir." },
  ],
  drawPotsHeading: "4 Seri Başı Torbası Nasıl Oluşuyor?",
  drawPotsLead:
    "7 Aralık 2026 FIFA Kadınlar Dünya Sıralaması yayımlandı ve 4 kura torbası kesinleşti. İlk 4 sıradaki İspanya (#1), İngiltere (#2), Almanya (#3) ve ABD (#4), gruplarını lider bitirmeleri halinde yarı finalden önce karşılaşmayacak şekilde ayrı eleme yollarına dağıtılır.",
  drawPots: [
    { pot: "1. Torba (8 Takım)", rule: "Ev sahibi Brezilya (#7, A1), İspanya (#1), İngiltere (#2), Almanya (#3), ABD (#4), Japonya (#5), Fransa (#6) ve Kanada (#8)." },
    { pot: "2. Torba (8 Takım)", rule: "Hollanda (#9), İsveç (#10), Danimarka (#11), Kuzey Kore (#12), Norveç (#13), İtalya (#14), Avustralya (#15) ve İzlanda (#16)." },
    { pot: "3. Torba (8 Takım)", rule: "İrlanda (#17), Çin (#19), Güney Kore (#20), Kolombiya (#22), Meksika (#28), Arjantin (#29), Yeni Zelanda (#33) ve Jamaika (#35)." },
    { pot: "4. Torba (8 Takım)", rule: "Filipinler (#39), Kamerun (#60), Fas (#65), Cezayir (#73), Malavi (#99) + Şubat–Mart 2027 kıtalararası play-off'larının 3 galibi." },
  ],
  drawProjectedHeading: "Kesinleşen 1. Torba (7 Aralık Sıralaması)",
  drawProjectedBadge: "Kesinleşti · 7 Aralık FIFA Sıralaması",
  drawProjectedLead: "7 Aralık 2026 FIFA sıralamasıyla 1. Torba netleşti: Kanada (#8) 1. Torbaya yükselirken Hollanda (#9) ve İsveç (#10) 2. Torbada kaldı; İngiltere 2. sıraya çıktı.",
  drawBoardHeading: "Resmi A–H Grupları Kura Panosu",
  drawBoardLead: "Ev sahibi Brezilya A Grubu A1 sırasında sabit. Kalan 31 yer 11 Aralık töreninin ardından belli olacak.",
  drawGroupLabel: (g) => `${g} Grubu`,
  drawSlotPending: "11 Aralık'ta Çekilir",
  drawPlayoffHeading: "10 Aralık Play-Off Kurası Sonuçları (4. Torba'daki 3 Yol Kesinleşti)",
  drawPlayoffBody:
    "10 Aralık 2026 Perşembe günü Rio de Janeiro'da çekilen kurayla tek maçlık kıtalararası play-off final eşleşmeleri (23 Şubat – 6 Mart 2027) kesinleşti: Yol 1 Avusturya (#23) – El Salvador (#77) · Yol 2 Venezuela (#42) – Güney Afrika (#49) · Yol 3 Haiti (#45) – Gana (#55). 11 Aralık Final Kurası'nda 4. Torba'daki bu 3 kontenjan, iki adayın da konfederasyon kısıtlamasına uyacak (Yol 1: UEFA/CONCACAF · Yol 2: CONMEBOL/CAF · Yol 3: CONCACAF/CAF).",
  drawCtaTeams: (c) => `Kesinleşen ${c} Takımı Gör`,
  drawCtaStadiums: "8 Stadyumun Tamamı",
  drawCtaTickets: "Bilet ve Seyahat Rehberi",
  drawFaqHeading: "Kura Hakkında Sık Sorulanlar",

  teamsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Brezilya",
  teamsH1: (c, t) => `Katılan Takımlar (${c} / ${t} Kesinleşti)`,
  teamsLeadBeforeLink: (c, r) =>
    `7 Aralık 2026 itibarıyla ev sahibi Brezilya, son şampiyon İspanya ve 5 Aralık play-off'larını kazanan 7 Avrupa takımı (İngiltere, Hollanda, İsveç, İtalya, Norveç, ilk kez katılan İzlanda ve İrlanda) dahil ${c} ülke kesinleşti ve 7 Aralık FIFA sıralamasıyla kura torbaları netleşti. `,
  teamsLeadLink: "11 Aralık Final Kurası",
  teamsLeadAfterLink: "'na 4. Torba'dan yer tutucu olarak girecek son 3 bilet ise 23 Şubat – 6 Mart 2027 kıtalararası play-off'larında (Avusturya, El Salvador, Gana, Haiti, Güney Afrika, Venezuela) sahibini bulacak.",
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
  teamsAzSub: "Brezilya 2027'ye katılmayı garantileyen 29 ülkenin alfabetik hızlı listesi ve 7 Aralık FIFA kura torbaları.",
  teamsAzPlayoffNote:
    "10 Aralık Play-Off Kurası eşleşmeleri (23 Şubat – 6 Mart 2027): Yol 1 Avusturya (#23) – El Salvador (#77) · Yol 2 Venezuela (#42) – Güney Afrika (#49) · Yol 3 Haiti (#45) – Gana (#55).",
  teamsCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",

  stadiumsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · 24 Haziran – 25 Temmuz 2027",
  stadiumsH1: "Brezilya'daki 8 Resmi Turnuva Stadyumu",
  stadiumsLead: (cap) =>
    `Brezilya'nın 8 turnuva stadyumu toplam ${cap} koltuk kapasitesiyle ülkenin dört bölgesine (Kuzeydoğu, Orta-Batı, Güneydoğu ve Güney) yayılıyor; açılış ve final Rio de Janeiro'daki Maracanã'da, yarı final ve üçüncülük maçı São Paulo'daki Arena Itaquera'da oynanacak. Stadyum bazlı kesin maç dağılımları 11 Aralık Kurası sonrası yayınlanacak.`,
  stadiumsTableCaption: "Brezilya 2027 Stadyum Rehberi",
  colStadium: "Stadyum",
  colCity: "Ev Sahibi Şehir",
  colCapacity: "Kapasite",
  colRole: "Turnuva Rolü",
  pedigreeLabel: "Kadın futbolu geçmişi:",
  seatsLabel: "koltuk",
  stadiumsCtaDraw: "11 Aralık Kura Rehberi",
  stadiumsCtaTeams: (c, t) => `Katılan Takımlar (${c}/${t})`,
};

const PT: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Visão Geral",
  subDraw: "Sorteio 11 Dez",
  subTeams: (c, t) => `Seleções (${c}/${t})`,
  subStadiums: "8 Estádios",
  subTickets: "Ingressos",
  crumbHome: "Início",
  crumbHub: "Copa Feminina 2027",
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
    `O Sorteio Final acontece sexta-feira, 11 de dezembro de 2026, no MAM Rio (ao vivo na FIFA+). ${c} de ${t} seleções já estão garantidas — incluindo Brasil, Espanha, EUA, Inglaterra, Suécia, Holanda, Alemanha, França e Japão — restando apenas 3 vagas na repescagem mundial. A tabela completa de 64 jogos abre logo após o sorteio.`,
  spotProgressLabel: "Seleções Garantidas",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Seleções (${pct}%)`,
  spotCtaHub: "Guia Brasil 2027",
  spotCtaDraw: "Sorteio 11 Dez",
  spotCtaTeams: (c, t) => `Seleções (${c}/${t})`,
  spotCtaStadiums: "8 Estádios →",
  spotCdLabel: "Contagem para o Sorteio no Rio",
  spotCdExpired: "Dia do Sorteio no Rio",
  spotVaultDivider: "Arquivo da Copa Masculina 2026 · Resultados Finais e Estatísticas",
  hubEyebrow: "10ª Copa do Mundo Feminina da FIFA · Brasil · 24 jun – 25 jul 2027",
  hubH1: "Copa do Mundo Feminina da FIFA 2027 Brasil",
  hubLead: (c) =>
    `A primeira Copa do Mundo Feminina na América do Sul reúne 32 seleções e 64 jogos em 8 estádios brasileiros, com abertura e final no Maracanã, no Rio de Janeiro. Acompanhe o Sorteio Final de 11 de dezembro (ao vivo na FIFA+), as ${c} seleções confirmadas e as 8 cidades-sede.`,
  statTeams: "Seleções",
  statTeamsSub: "Confirmadas até agora",
  statFormat: "Grupos e Formato",
  statFormatSub: "Top 2 vão às Oitavas",
  statMatches: "Total de Jogos",
  statMatchesSub: "Tabela abre em 11 dez",
  statVenues: "Estádios-Sede",
  statVenuesSub: "Em 8 cidades brasileiras",
  hubCdDrawLabel: "Sorteio Final · MAM Rio (11 dez 2026)",
  hubCdDrawExpired: "Sorteio Concluído",
  hubCdOpenerLabel: "Jogo de Abertura · Maracanã (24 jun 2027)",
  hubCdOpenerExpired: "Torneio em Andamento no Brasil",
  hubFormatHeading: "Formato Clássico de 32 Seleções (Diferente de 2026)",
  hubFormatLink: "Regras do Sorteio e Potes →",
  hubFormatBody:
    "O Brasil 2027 mantém 32 seleções em 8 grupos de 4 e 64 partidas no total. As duas melhores de cada grupo avançam direto às oitavas de final — sem fase de 32 nem repescagem de terceiros colocados.",
  hubConfirmedHeading: (c, t) => `Seleções Confirmadas (${c} de ${t})`,
  hubConfirmedSub: "Atualizado em 7 de dezembro de 2026: potes oficiais definidos pelo Ranking FIFA; restam apenas 3 vagas na repescagem mundial.",
  hubConfirmedLink: "Buscar 29 Seleções e Resultados de 5 Dez →",
  hubMilestonesHeading: "Caminho para o Brasil 2027: Datas-Chave",
  hubStadiumsHeading: "8 Cidades-Sede e Estádios Oficiais",
  hubStadiumsSub: "De Porto Alegre a Fortaleza, liderados pelo Maracanã e pela Arena Itaquera.",
  hubStadiumsLink: "Ver Todos os 8 Estádios →",
  hubCapacityLabel: "Capacidade:",
  hubRemainingHeading: "3 Vagas Restantes",
  hubRemainingLink: "Ver Resultados UEFA (5 Dez) e Repescagem →",
  hubSpotsRemaining: (n) => `${n} vaga${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  hubMascotEyebrow: "Mascote Oficial · Revelada em 6 Dez 2026",
  hubMascotHeading: "Conheça Zanara — Mascote Oficial do Brasil 2027",
  hubMascotBody:
    "Apresentada por Marta na CCXP em São Paulo em 6 de dezembro de 2026, Zanara é uma arara colorida nativa da Mata Atlântica brasileira e presença confirmada no Sorteio Final de 11 de dezembro no Rio de Janeiro.",
  hubMascotCtaDraw: "Cerimônia do Sorteio 11 Dez →",
  hubMascotCtaTickets: "Guia de Ingressos e Viagem →",
  hubMascotFacts: [
    { label: "Revelação", value: "6 dez 2026 · CCXP São Paulo (por Marta)" },
    { label: "Inspiração", value: "Arara nativa da Mata Atlântica brasileira" },
    { label: "Próxima Aparição", value: "11 dez 2026 · Sorteio Final no MAM Rio" },
  ],
  hubFaqHeading: "Perguntas Frequentes",
  tagHostGroupA: "Anfitriã · Grupo A",
  tagDefendingChamp: "Atual campeã",
  tagDebut: "Estreia em Copas",
  tagQualified: "Classificada",
  tagFourTime: "4× campeã mundial",
  tagTwoTime: "2× campeã mundial",
  tag2011Winners: "Campeã mundial 2011",
  drawEyebrow: "Copa do Mundo Feminina 2027 · Rio de Janeiro",
  drawH1: "Sorteio da Fase de Grupos: 11 de Dezembro de 2026",
  drawLead:
    "As 32 seleções do Brasil 2027 serão divididas em 8 grupos de 4 (Grupos A–H) na sexta-feira, 11 de dezembro de 2026, no Museu de Arte Moderna (MAM Rio). A FIFA publica a tabela completa de 64 partidas logo em seguida.",
  drawCdLabel: "Tempo até o Sorteio Final",
  drawCdExpired: "Cerimônia do Sorteio em Andamento / Concluída",
  drawWatchHeading: "Como Assistir ao Vivo",
  drawWatchBody:
    "Assista ao vivo e de graça no mundo todo pela FIFA+ (site e aplicativos). Emissoras parceiras regionais também transmitirão o evento.",
  drawWatchBroadcasts:
    "Transmissões: Ao vivo e grátis no mundo todo na FIFA+, nos EUA na Netflix (10h30 ET / sorteio 11h30 ET) e na Austrália na Network 10 e Paramount+.",
  drawWatchCeremony:
    "Cerimônia e Mascote: Condução de Julie Ertz e Dame Sarai Bareman, com Formiga, Kaká, Rebeca Andrade e Jade Picon, shows de Ludmilla e Marina Sena e a mascote oficial Zanara.",
  drawTimesHeading: "Horários do Sorteio pelo Mundo",
  drawTimesNote: "BRT = Horário de Brasília (UTC-3), hora local no Rio de Janeiro.",
  drawRulesHeading: "Procedimento do Sorteio e Separação por Confederação",
  drawRules: [
    { title: "Cabeça de chave anfitriã:", body: "O Brasil ocupa automaticamente o Pote 1, Grupo A (posição A1) para abrir o torneio no Maracanã em 24 de junho de 2027." },
    { title: "Ordem dos potes:", body: "A FIFA sorteia primeiro o Pote 1 (colocando as outras 7 cabeças de chave nos Grupos B–H) e depois os Potes 2, 3 e 4 em sequência." },
    { title: "Separação geográfica (máx. 2 da UEFA):", body: "Nenhum grupo pode ter mais de uma seleção da mesma confederação — exceto a Europa (UEFA), que pode ter até duas seleções por grupo." },
    { title: "Vagas da repescagem no Pote 4:", body: "As três vencedoras da repescagem mundial (fev–mar 2027) entram no Pote 4 como posições reservadas respeitando as restrições geográficas." },
  ],
  drawPotsHeading: "Como Funcionam os 4 Potes",
  drawPotsLead: "Definidos pelo Ranking Mundial Feminino da FIFA de 7 de dezembro de 2026 (29/32 seleções confirmadas). As quatro primeiras (Espanha #1, Inglaterra #2, Alemanha #3 e EUA #4) ficam em caminhos separados no mata-mata se vencerem seus grupos.",
  drawPots: [
    { pot: "Pote 1 (8 Seleções)", rule: "Brasil (#7, sede em A1), Espanha (#1), Inglaterra (#2), Alemanha (#3), EUA (#4), Japão (#5), França (#6) e Canadá (#8)." },
    { pot: "Pote 2 (8 Seleções)", rule: "Países Baixos (#9), Suécia (#10), Dinamarca (#11), Coreia do Norte (#12), Noruega (#13), Itália (#14), Austrália (#15) e Islândia (#16)." },
    { pot: "Pote 3 (8 Seleções)", rule: "Irlanda (#17), China (#19), Coreia do Sul (#20), Colômbia (#22), México (#28), Argentina (#29), Nova Zelândia (#33) e Jamaica (#35)." },
    { pot: "Pote 4 (8 Seleções)", rule: "Filipinas (#39), Camarões (#60), Marrocos (#65), Argélia (#73), Malawi (#99) + 3 vencedoras da repescagem mundial (fev–mar 2027)." },
  ],
  drawProjectedHeading: "Pote 1 Confirmado (Ranking 7 Dez)",
  drawProjectedBadge: "Confirmado · Ranking FIFA 7 Dez",
  drawProjectedLead: "Definido pelo Ranking FIFA de 7 de dezembro: o Canadá (#8) subiu ao Pote 1 à frente de Países Baixos (#9) e Suécia (#10), enquanto a Inglaterra chegou ao 2º lugar.",
  drawBoardHeading: "Quadro de Grupos A–H",
  drawBoardLead: "O Brasil já ocupa a posição A1 no Grupo A. As demais 31 posições serão definidas no sorteio de 11 de dezembro.",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Sorteio 11 Dez",
  drawPlayoffHeading: "Confrontos da Repescagem Mundial Definidos (Sorteio de 10 Dez)",
  drawPlayoffBody:
    "Sorteados na quinta-feira, 10 de dezembro de 2026, no Rio de Janeiro, os três jogos únicos da fase final da repescagem mundial (23 fev – 6 mar 2027) são: Chave 1 Áustria (#23) x El Salvador (#77) · Chave 2 Venezuela (#42) x África do Sul (#49) · Chave 3 Haiti (#45) x Gana (#55). No Sorteio Final de sexta-feira, cada vaga do Pote 4 respeita as duas confederações da sua chave (Chave 1: UEFA/CONCACAF · Chave 2: CONMEBOL/CAF · Chave 3: CONCACAF/CAF).",
  drawCtaTeams: (c) => `Ver Todas as ${c} Seleções`,
  drawCtaStadiums: "Explorar 8 Estádios",
  drawCtaTickets: "Ingressos e Viagem",
  drawFaqHeading: "Dúvidas sobre o Sorteio",
  teamsEyebrow: "Copa do Mundo Feminina 2027 · Brasil",
  teamsH1: (c, t) => `Seleções Classificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Atualizado em 7 de dezembro de 2026: ${c} seleções garantiram vaga e os potes oficiais fecharam com o Ranking FIFA de 7 dez — incluindo todas as 11 vagas diretas da Europa (Inglaterra, Países Baixos, Suécia, Itália, Noruega, estreante Islândia e Irlanda). Restam apenas ${r} vagas antes do `,
  teamsLeadLink: "Sorteio Final de 11 de dezembro",
  teamsLeadAfterLink: ", decididas na repescagem mundial em fev–mar 2027 (Áustria, El Salvador, Gana, Haiti, África do Sul e Venezuela).",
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
  teamsAzSub: "Lista alfabética rápida de todas as 29 seleções classificadas para o Brasil 2027 com os potes oficiais de 7 dez.",
  teamsAzPlayoffNote:
    "Confrontos da repescagem mundial (sorteados em 10 dez · jogos 23 fev – 6 mar 2027): Chave 1 Áustria (#23) x El Salvador (#77) · Chave 2 Venezuela (#42) x África do Sul (#49) · Chave 3 Haiti (#45) x Gana (#55).",
  teamsCtaTickets: "Guia de Ingressos e Viagem →",
  stadiumsEyebrow: "Copa do Mundo Feminina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estádios Oficiais no Brasil",
  stadiumsLead: (cap) =>
    `As 8 arenas brasileiras somam ${cap} lugares por todas as regiões do país, lideradas pelo Estádio do Maracanã no Rio de Janeiro (Abertura e Final) e pela Arena Itaquera em São Paulo (Semifinal e 3º lugar). Os jogos exatos de cada estádio serão divulgados logo após o sorteio de 11 de dezembro.`,
  stadiumsTableCaption: "Diretório de Estádios Brasil 2027",
  colStadium: "Estádio",
  colCity: "Cidade-Sede",
  colCapacity: "Capacidade",
  colRole: "Jogos-Chave",
  pedigreeLabel: "História no futebol feminino:",
  seatsLabel: "lugares",
  stadiumsCtaDraw: "Guia do Sorteio 11 Dez",
  stadiumsCtaTeams: (c, t) => `Seleções (${c}/${t})`,
};

const ES: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Resumen",
  subDraw: "Sorteo 11 Dic",
  subTeams: (c, t) => `Selecciones (${c}/${t})`,
  subStadiums: "8 Estadios",
  subTickets: "Entradas",
  crumbHome: "Inicio",
  crumbHub: "Mundial Femenino 2027",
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
    `El Sorteo Final es el viernes 11 de diciembre de 2026 en el MAM Río (en vivo en FIFA+). Ya hay ${c} de ${t} selecciones confirmadas — incluidas Brasil, España, EE. UU., Inglaterra, Suecia, Países Bajos, Alemania, Francia y Japón — y solo quedan 3 boletos en el repechaje mundial. El calendario de 64 partidos se publica tras el sorteo.`,
  spotProgressLabel: "Selecciones Clasificadas",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Selecciones (${pct}%)`,
  spotCtaHub: "Guía Brasil 2027",
  spotCtaDraw: "Sorteo 11 Dic",
  spotCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
  spotCtaStadiums: "8 Estadios →",
  spotCdLabel: "Cuenta regresiva al Sorteo en Río",
  spotCdExpired: "Día del Sorteo en Río de Janeiro",
  spotVaultDivider: "Archivo Mundial Masculino 2026 · Resultados Finales y Estadísticas",
  hubEyebrow: "10ª Copa Mundial Femenina FIFA · Brasil · 24 jun – 25 jul 2027",
  hubH1: "Copa Mundial Femenina de la FIFA 2027 Brasil",
  hubLead: (c) =>
    `El primer Mundial Femenino en Sudamérica reúne a 32 selecciones y 64 partidos en 8 estadios de Brasil, con inauguración y final en el Maracaná de Río de Janeiro. Sigue el Sorteo Final del 11 de diciembre (en vivo en FIFA+), las ${c} clasificadas y las 8 sedes oficiales.`,
  statTeams: "Selecciones",
  statTeamsSub: "Confirmadas hasta hoy",
  statFormat: "Grupos y Formato",
  statFormatSub: "Top 2 a Octavos",
  statMatches: "Total Partidos",
  statMatchesSub: "Calendario tras 11 dic",
  statVenues: "Estadios Sede",
  statVenuesSub: "En 8 ciudades de Brasil",
  hubCdDrawLabel: "Sorteo Final · MAM Río (11 dic 2026)",
  hubCdDrawExpired: "Sorteo Final Completado",
  hubCdOpenerLabel: "Partido Inaugural · Maracaná (24 jun 2027)",
  hubCdOpenerExpired: "Torneo en Marcha en Brasil",
  hubFormatHeading: "Formato Clásico de 32 Equipos (A Diferencia de 2026)",
  hubFormatLink: "Ver Reglas y Bombos →",
  hubFormatBody:
    "Brasil 2027 mantiene 32 selecciones en 8 grupos de 4 y 64 partidos. Las dos primeras de cada grupo pasan directo a octavos de final — sin ronda de 32 ni tabla de mejores terceros.",
  hubConfirmedHeading: (c, t) => `Selecciones Confirmadas (${c} de ${t})`,
  hubConfirmedSub: "Actualizado el 7 de diciembre de 2026: bombos oficiales fijados por el Ranking FIFA; solo quedan 3 plazas del repechaje.",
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
  hubMascotHeading: "Conoce a Zanara — Mascota Oficial de Brasil 2027",
  hubMascotBody:
    "Presentada por Marta el 6 de diciembre de 2026 en la CCXP de São Paulo, Zanara es una guacamaya de la Mata Atlántica brasileña y estará presente en el Sorteo Final del 11 de diciembre en Río.",
  hubMascotCtaDraw: "Ceremonia del Sorteo 11 Dic →",
  hubMascotCtaTickets: "Guía de Entradas y Viaje →",
  hubMascotFacts: [
    { label: "Presentación", value: "6 dic 2026 · CCXP São Paulo (por Marta)" },
    { label: "Inspiración", value: "Guacamaya de la Mata Atlántica de Brasil" },
    { label: "Próximo Evento", value: "11 dic 2026 · Sorteo Final en MAM Río" },
  ],
  hubFaqHeading: "Preguntas Frecuentes",
  tagHostGroupA: "Anfitriona · Grupo A",
  tagDefendingChamp: "Campeona vigente",
  tagDebut: "Debut mundialista",
  tagQualified: "Clasificada",
  tagFourTime: "4× campeona mundial",
  tagTwoTime: "2× campeona mundial",
  tag2011Winners: "Campeona mundial 2011",
  drawEyebrow: "Copa Mundial Femenina 2027 · Río de Janeiro",
  drawH1: "Sorteo de Fase de Grupos: 11 de Diciembre de 2026",
  drawLead:
    "Las 32 selecciones de Brasil 2027 se repartirán en 8 grupos de 4 (Grupos A–H) el viernes 11 de diciembre de 2026 en el MAM Río, y la FIFA publicará de inmediato el calendario completo de 64 partidos.",
  drawCdLabel: "Tiempo hasta el Sorteo Final",
  drawCdExpired: "Ceremonia del Sorteo en Vivo / Completada",
  drawWatchHeading: "Cómo Verlo en Vivo",
  drawWatchBody: "Transmisión gratuita y en directo para todo el mundo en FIFA+ (web y apps), junto con los canales oficiales de cada región.",
  drawWatchBroadcasts:
    "Emisión: Gratis en todo el mundo por FIFA+, en directo en EE. UU. en Netflix (cobertura 10:30 ET / sorteo 11:30 ET) y en Australia en Network 10 y Paramount+.",
  drawWatchCeremony:
    "Ceremonia y Mascota: Conducen Julie Ertz y Dame Sarai Bareman junto a Formiga, Kaká, Rebeca Andrade y Jade Picon; música de Ludmilla y Marina Sena y la mascota oficial Zanara.",
  drawTimesHeading: "Horarios del Sorteo en el Mundo",
  drawTimesNote: "BRT = Hora de Brasilia (UTC-3), hora local en Río de Janeiro.",
  drawRulesHeading: "Procedimiento y Reglas de Confederaciones",
  drawRules: [
    { title: "Cabeza de serie anfitriona:", body: "Brasil ocupa automáticamente el Bombo 1, Grupo A (posición A1) para inaugurar el torneo en el Maracaná el 24 de junio de 2027." },
    { title: "Orden de los bombos:", body: "La FIFA vacía primero el Bombo 1 (ubicando a las otras 7 cabezas de serie en los Grupos B–H) y luego los Bombos 2, 3 y 4 en orden." },
    { title: "Separación por confederación (máx. 2 UEFA):", body: "Ningún grupo puede tener dos selecciones de la misma confederación — salvo Europa (UEFA), con hasta dos equipos por grupo." },
    { title: "Plazas del repechaje en el Bombo 4:", body: "Las tres ganadoras del repechaje mundial (feb–mar 2027) entran en el Bombo 4 respetando las reglas geográficas." },
  ],
  drawPotsHeading: "Cómo Funcionan los 4 Bombos",
  drawPotsLead: "Definidos con el Ranking Femenino FIFA del 7 de diciembre de 2026 (29/32 selecciones confirmadas). España (#1), Inglaterra (#2), Alemania (#3) y EE. UU. (#4) irán por cuadros separados hasta semifinales si ganan sus grupos.",
  drawPots: [
    { pot: "Bombo 1 (8 Equipos)", rule: "Brasil (#7, anfitriona A1), España (#1), Inglaterra (#2), Alemania (#3), EE. UU. (#4), Japón (#5), Francia (#6) y Canadá (#8)." },
    { pot: "Bombo 2 (8 Equipos)", rule: "Países Bajos (#9), Suecia (#10), Dinamarca (#11), Corea del Norte (#12), Noruega (#13), Italia (#14), Australia (#15) e Islandia (#16)." },
    { pot: "Bombo 3 (8 Equipos)", rule: "Irlanda (#17), China (#19), Corea del Sur (#20), Colombia (#22), México (#28), Argentina (#29), Nueva Zelanda (#33) y Jamaica (#35)." },
    { pot: "Bombo 4 (8 Equipos)", rule: "Filipinas (#39), Camerún (#60), Marruecos (#65), Argelia (#73), Malaui (#99) + 3 ganadoras del repechaje mundial (feb–mar 2027)." },
  ],
  drawProjectedHeading: "Bombo 1 Confirmado (Ranking 7 Dic)",
  drawProjectedBadge: "Confirmado · Ranking FIFA 7 Dic",
  drawProjectedLead: "Fijado por el Ranking FIFA del 7 de diciembre: Canadá (#8) entra al Bombo 1 por delante de Países Bajos (#9) y Suecia (#10), mientras Inglaterra sube al #2.",
  drawBoardHeading: "Cuadro de Grupos A–H",
  drawBoardLead: "Brasil ya está ubicada en la posición A1 del Grupo A. Las otras 31 posiciones se llenan el 11 de diciembre.",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Sorteo 11 Dic",
  drawPlayoffHeading: "Cruces del Repechaje Mundial Confirmados (Sorteo del 10 Dic)",
  drawPlayoffBody:
    "Sorteados el jueves 10 de diciembre de 2026 en Río de Janeiro para los partidos únicos del 23 feb – 6 mar 2027: Ruta 1 Austria (#23) vs. El Salvador (#77) · Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) · Ruta 3 Haití (#45) vs. Ghana (#55). En el Sorteo Final del viernes, cada plaza del Bombo 4 respeta las dos confederaciones de su ruta (Ruta 1: UEFA/CONCACAF · Ruta 2: CONMEBOL/CAF · Ruta 3: CONCACAF/CAF).",
  drawCtaTeams: (c) => `Ver las ${c} Clasificadas`,
  drawCtaStadiums: "Explorar los 8 Estadios",
  drawCtaTickets: "Entradas y Viaje",
  drawFaqHeading: "Preguntas sobre el Sorteo",
  teamsH1: (c, t) => `Selecciones Clasificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Actualizado el 7 de diciembre de 2026: ${c} selecciones clasificadas y bombos oficiales cerrados con el Ranking FIFA del 7 dic — incluidos los 11 cupos directos de Europa (Inglaterra, Países Bajos, Suecia, Italia, Noruega, debutante Islandia e Irlanda). Solo quedan ${r} plazas antes del `,
  teamsLeadLink: "Sorteo Final del 11 de diciembre",
  teamsLeadAfterLink: ", en el repechaje mundial de feb–mar 2027 (Austria, El Salvador, Ghana, Haití, Sudáfrica y Venezuela).",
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
  teamsAzSub: "Directorio alfabético rápido de las 29 selecciones clasificadas a Brasil 2027 con sus bombos oficiales del 7 dic.",
  teamsAzPlayoffNote:
    "Cruces del repechaje mundial (sorteo 10 dic · 23 feb – 6 mar 2027): Ruta 1 Austria (#23) vs. El Salvador (#77) · Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) · Ruta 3 Haití (#45) vs. Ghana (#55).",
  teamsCtaTickets: "Guía de Entradas y Viaje →",
  stadiumsEyebrow: "Copa Mundial Femenina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estadios Oficiales en Brasil",
  stadiumsLead: (cap) =>
    `Los 8 estadios brasileños suman ${cap} asientos en cuatro regiones del país, encabezados por el Estadio Maracaná en Río (Inauguración y Final) y Arena Itaquera en São Paulo (Semifinal y 3er puesto). Los partidos exactos por estadio se publican tras el sorteo del 11 de diciembre.`,
  stadiumsTableCaption: "Directorio de Estadios Brasil 2027",
  colStadium: "Estadio",
  colCity: "Ciudad Sede",
  colCapacity: "Capacidad",
  colRole: "Papel en el Torneo",
  pedigreeLabel: "Historia en el fútbol femenino:",
  seatsLabel: "asientos",
  stadiumsCtaDraw: "Guía del Sorteo 11 Dic",
  stadiumsCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
};

const FR: WwcCopy = {
  ...EN,
  navLabel: "Brésil 2027",
  subOverview: "Aperçu",
  subDraw: "Tirage 11 Déc",
  subTeams: (c, t) => `Équipes (${c}/${t})`,
  subStadiums: "8 Stades",
  subTickets: "Billets",
  crumbHome: "Accueil",
  crumbHub: "Mondial Féminin 2027",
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
    `Le tirage au sort final a lieu vendredi 11 décembre 2026 au MAM Rio (en direct sur FIFA+). ${c} équipes sur ${t} sont désormais qualifiées — dont le Brésil, l'Espagne, les États-Unis, l'Angleterre, la Suède, les Pays-Bas, l'Allemagne, la France et le Japon — il ne reste que 3 places via les barrages mondiaux. Le calendrier des 64 matchs est publié juste après le tirage.`,
  spotProgressLabel: "Équipes Qualifiées",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Équipes (${pct}%)`,
  spotCtaHub: "Guide Brésil 2027",
  spotCtaDraw: "Tirage 11 Déc",
  spotCtaTeams: (c, t) => `Équipes (${c}/${t})`,
  spotCtaStadiums: "8 Stades →",
  spotCdLabel: "Compte à rebours — Tirage à Rio",
  spotCdExpired: "Jour du Tirage à Rio de Janeiro",
  spotVaultDivider: "Archives Coupe du Monde Masculine 2026 · Résultats & Stats",
  hubEyebrow: "10e Coupe du Monde Féminine FIFA · Brésil · 24 juin – 25 juil 2027",
  hubH1: "Coupe du Monde Féminine de la FIFA 2027 Brésil",
  hubLead: (c) =>
    `La première Coupe du Monde Féminine en Amérique du Sud réunit 32 équipes et 64 matchs dans 8 stades brésiliens, avec l'ouverture et la finale au Maracanã de Rio. Suivez le tirage du 11 décembre (en direct sur FIFA+), les ${c} qualifiées et les 8 villes hôtes.`,
  statTeams: "Équipes",
  statTeamsSub: "Qualifiées à ce jour",
  statFormat: "Groupes & Format",
  statFormatSub: "Top 2 en Huitièmes",
  statMatches: "Total Matchs",
  statMatchesSub: "Calendrier le 11 déc",
  statVenues: "Stades Hôtes",
  statVenuesSub: "Dans 8 villes du Brésil",
  hubCdDrawLabel: "Tirage Final · MAM Rio (11 déc 2026)",
  hubCdDrawExpired: "Tirage Final Terminé",
  hubCdOpenerLabel: "Match d'Ouverture · Maracanã (24 juin 2027)",
  hubCdOpenerExpired: "Tournoi en Cours au Brésil",
  hubFormatHeading: "Format Classique à 32 Équipes (Différent de 2026)",
  hubFormatLink: "Voir Règles et Chapeaux →",
  hubFormatBody: "Brésil 2027 conserve 32 nations en 8 groupes de 4 et 64 matchs. Les deux premières de chaque groupe accèdent directement aux huitièmes de finale.",
  hubConfirmedHeading: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  hubConfirmedSub: "Mis à jour le 7 décembre 2026 : chapeaux officiels fixés par le classement FIFA ; il ne reste que 3 billets de barrages.",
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
  hubMascotHeading: "Découvrez Zanara — Mascotte Officielle de Brésil 2027",
  hubMascotBody:
    "Dévoilée par Marta le 6 décembre 2026 à la CCXP de São Paulo, Zanara est un ara coloré de la forêt atlantique brésilienne, présente au tirage du 11 décembre à Rio.",
  hubMascotCtaDraw: "Cérémonie du Tirage 11 Déc →",
  hubMascotCtaTickets: "Billets & Guide Voyage Brésil →",
  hubMascotFacts: [
    { label: "Révélation", value: "6 déc. 2026 · CCXP São Paulo (par Marta)" },
    { label: "Inspiration", value: "Ara de la forêt atlantique brésilienne" },
    { label: "Prochaine Étape", value: "11 déc. 2026 · Tirage Final au MAM Rio" },
  ],
  hubFaqHeading: "Questions Fréquentes",
  tagHostGroupA: "Pays hôte · Groupe A",
  tagDefendingChamp: "Tenante du titre",
  tagDebut: "Première participation",
  tagQualified: "Qualifiée",
  tagFourTime: "4× championne du monde",
  tagTwoTime: "2× championne du monde",
  tag2011Winners: "Championne du monde 2011",
  drawEyebrow: "Coupe du Monde Féminine 2027 · Rio de Janeiro",
  drawH1: "Tirage au Sort Final : 11 Décembre 2026",
  drawLead:
    "Les 32 nations de Brésil 2027 seront réparties en 8 groupes de 4 (Groupes A–H) vendredi 11 décembre 2026 au MAM Rio, suivi immédiatement de la publication du calendrier complet des 64 matchs.",
  drawCdLabel: "Compte à rebours avant le Tirage",
  drawCdExpired: "Cérémonie du Tirage en Direct / Terminée",
  drawWatchHeading: "Comment Regarder en Direct",
  drawWatchBody: "Suivez la cérémonie en direct et gratuitement dans le monde entier sur FIFA+ (web et applications), ainsi que chez les diffuseurs régionaux.",
  drawWatchBroadcasts:
    "Diffusion : Gratuit dans le monde entier sur FIFA+, en direct aux États-Unis sur Netflix (10h30 ET / tirage 11h30 ET) et en Australie sur Network 10 & Paramount+.",
  drawWatchCeremony:
    "Cérémonie & Mascotte : Animée par Julie Ertz et Dame Sarai Bareman avec Formiga, Kaká, Rebeca Andrade et Jade Picon ; concerts de Ludmilla et Marina Sena et la mascotte Zanara.",
  drawTimesHeading: "Horaires du Tirage dans le Monde",
  drawTimesNote: "BRT = Heure de Brasília (UTC-3), heure locale à Rio de Janeiro.",
  drawRulesHeading: "Procédure et Règles par Confédération",
  drawRules: [
    { title: "Pays hôte en A1 :", body: "Le Brésil est automatiquement placé dans le Chapeau 1, Groupe A (position A1) pour ouvrir le tournoi au Maracanã le 24 juin 2027." },
    { title: "Tirage chapeau par chapeau :", body: "La FIFA vide d'abord le Chapeau 1 (Groupes B–H), puis les Chapeaux 2, 3 et 4 dans l'ordre." },
    { title: "Séparation géographique (max. 2 UEFA) :", body: "Un groupe ne peut pas compter deux équipes de la même confédération, sauf l'Europe (UEFA) jusqu'à deux équipes par groupe." },
    { title: "Barragistes dans le Chapeau 4 :", body: "Les trois vainqueurs des barrages intercontinentaux (fév–mars 2027) occupent trois places réservées dans le Chapeau 4." },
  ],
  drawPotsHeading: "Fonctionnement des 4 Chapeaux",
  drawPotsLead: "Fixés par le classement mondial féminin FIFA du 7 décembre 2026 (29/32 équipes qualifiées). Le top 4 (Espagne #1, Angleterre #2, Allemagne #3, États-Unis #4) est réparti sur des voies distinctes jusqu'en demi-finales.",
  drawPots: [
    { pot: "Chapeau 1 (8 Équipes)", rule: "Brésil (#7, hôte A1), Espagne (#1), Angleterre (#2), Allemagne (#3), États-Unis (#4), Japon (#5), France (#6) et Canada (#8)." },
    { pot: "Chapeau 2 (8 Équipes)", rule: "Pays-Bas (#9), Suède (#10), Danemark (#11), Corée du Nord (#12), Norvège (#13), Italie (#14), Australie (#15) et Islande (#16)." },
    { pot: "Chapeau 3 (8 Équipes)", rule: "Irlande (#17), Chine (#19), Corée du Sud (#20), Colombie (#22), Mexique (#28), Argentine (#29), Nouvelle-Zélande (#33) et Jamaïque (#35)." },
    { pot: "Chapeau 4 (8 Équipes)", rule: "Philippines (#39), Cameroun (#60), Maroc (#65), Algérie (#73), Malawi (#99) + 3 vainqueurs des barrages mondiaux (fév–mars 2027)." },
  ],
  drawProjectedHeading: "Chapeau 1 Confirmé (Classement 7 Déc.)",
  drawProjectedBadge: "Confirmé · Classement FIFA 7 Déc.",
  drawProjectedLead: "Fixé par le classement FIFA du 7 décembre : le Canada (#8) intègre le Chapeau 1 devant les Pays-Bas (#9) et la Suède (#10), et l'Angleterre grimpe au 2e rang.",
  drawBoardHeading: "Tableau des Groupes A–H",
  drawBoardLead: "Le Brésil est placé d'office en A1. Les 31 autres places seront remplies lors de la cérémonie du 11 décembre.",
  drawGroupLabel: (g) => `Groupe ${g}`,
  drawSlotPending: "Tirage 11 Déc",
  drawPlayoffHeading: "Affiches des Barrages Mondiaux Confirmées (Tirage du 10 Déc)",
  drawPlayoffBody:
    "Tirées au sort jeudi 10 décembre 2026 à Rio de Janeiro pour les finales à match unique (23 fév – 6 mars 2027) : Voie 1 Autriche (#23) – Salvador (#77) · Voie 2 Venezuela (#42) – Afrique du Sud (#49) · Voie 3 Haïti (#45) – Ghana (#55). Lors du Tirage Final de vendredi, chaque place du Chapeau 4 respecte les deux confédérations de sa voie (Voie 1 : UEFA/CONCACAF · Voie 2 : CONMEBOL/CAF · Voie 3 : CONCACAF/CAF).",
  drawCtaTeams: (c) => `Voir les ${c} Qualifiées`,
  drawCtaStadiums: "Explorer les 8 Stades",
  drawCtaTickets: "Billets & Voyage",
  drawFaqHeading: "Questions sur le Tirage",
  teamsEyebrow: "Coupe du Monde Féminine 2027 · Brésil",
  teamsH1: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Mis à jour le 7 décembre 2026 : ${c} nations qualifiées et chapeaux officiels validés au classement FIFA du 7 déc. — dont les 11 billets directs européens (Angleterre, Pays-Bas, Suède, Italie, Norvège, Islande pour sa 1re participation et Irlande). Il ne reste que ${r} places avant le `,
  teamsLeadLink: "Tirage Final du 11 décembre",
  teamsLeadAfterLink: ", décidées aux barrages mondiaux en fév–mars 2027 (Autriche, Salvador, Ghana, Haïti, Afrique du Sud, Venezuela).",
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
  teamsAzSub: "Liste alphabétique complète des 29 nations qualifiées pour Brésil 2027 avec leurs chapeaux officiels du 7 déc.",
  teamsAzPlayoffNote:
    "Affiches des barrages mondiaux (tirées le 10 déc. · 23 fév – 6 mars 2027) : Voie 1 Autriche (#23) – Salvador (#77) · Voie 2 Venezuela (#42) – Afrique du Sud (#49) · Voie 3 Haïti (#45) – Ghana (#55).",
  teamsCtaTickets: "Billets & Guide Voyage →",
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
  stadiumsCtaDraw: "Guide du Tirage 11 Déc",
  stadiumsCtaTeams: (c, t) => `Équipes (${c}/${t})`,
};

const DE: WwcCopy = {
  ...EN,
  navLabel: "Brasilien 2027",
  subOverview: "Übersicht",
  subDraw: "Auslosung 11. Dez",
  subTeams: (c, t) => `Teams (${c}/${t})`,
  subStadiums: "8 Stadien",
  subTickets: "Tickets",
  crumbHome: "Startseite",
  crumbHub: "Frauen-WM 2027",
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
    `Die Gruppenauslosung findet am Freitag, 11. Dezember 2026 im MAM Rio statt (live auf FIFA+). ${c} von ${t} Teams stehen nun fest — darunter Brasilien, Spanien, USA, England, Schweden, Niederlande, Deutschland, Frankreich und Japan — nur noch 3 Plätze fallen in den globalen Playoffs. Der komplette 64-Spiele-Plan erscheint direkt nach der Auslosung.`,
  spotProgressLabel: "Qualifiziertes Teilnehmerfeld",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Teams (${pct}%)`,
  spotCtaHub: "Brasilien 2027 Hub",
  spotCtaDraw: "Auslosung 11. Dez",
  spotCtaTeams: (c, t) => `Teams (${c}/${t})`,
  spotCtaStadiums: "8 Stadien →",
  spotCdLabel: "Countdown zur Auslosung in Rio",
  spotCdExpired: "Auslosungstag in Rio de Janeiro",
  spotVaultDivider: "Männer-WM 2026 Archiv · Alle Ergebnisse & Statistiken",
  hubEyebrow: "10. FIFA Frauen-WM · Brasilien · 24. Jun – 25. Jul 2027",
  hubH1: "FIFA Frauen-Weltmeisterschaft 2027 Brasilien",
  hubLead: (c) =>
    `Die erste Frauen-WM in Südamerika bringt 32 Teams und 64 Spiele in 8 brasilianische Stadien — mit Eröffnung und Finale im Maracanã von Rio. Verfolge die Auslosung am 11. Dezember (live auf FIFA+), alle ${c} qualifizierten Teams und die 8 Spielorte.`,
  statTeams: "Teams",
  statTeamsSub: "Bisher qualifiziert",
  statFormat: "Gruppen & Format",
  statFormatSub: "Top 2 ins Achtelfinale",
  statMatches: "Spiele gesamt",
  statMatchesSub: "Plan ab 11. Dez",
  statVenues: "Spielorte",
  statVenuesSub: "In 8 Städten Brasiliens",
  hubCdDrawLabel: "Endrunden-Auslosung · MAM Rio (11. Dez 2026)",
  hubCdDrawExpired: "Auslosung abgeschlossen",
  hubCdOpenerLabel: "Eröffnungsspiel · Maracanã (24. Jun 2027)",
  hubCdOpenerExpired: "Turnier läuft in Brasilien",
  hubFormatHeading: "Klassisches 32-Teams-Format (Anders als 2026)",
  hubFormatLink: "Auslosungsregeln & Töpfe →",
  hubFormatBody: "Brasilien 2027 bleibt bei 32 Nationen in 8 Vierergruppen und 64 Spielen. Die besten zwei jeder Gruppe erreichen direkt das Achtelfinale.",
  hubConfirmedHeading: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  hubConfirmedSub: "Stand 7. Dezember 2026: Offizielle Lostöpfe nach FIFA-Weltrangliste fix; nur noch 3 globale Playoff-Plätze offen.",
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
  hubMascotHeading: "Zanara — Das offizielle Maskottchen für Brasilien 2027",
  hubMascotBody:
    "Am 6. Dezember 2026 von Marta auf der CCXP in São Paulo vorgestellt: Zanara ist ein farbenfroher Ara aus Brasiliens Atlantischem Regenwald und Gast bei der Auslosung am 11. Dezember in Rio.",
  hubMascotCtaDraw: "Auslosungs-Zeremonie 11. Dez →",
  hubMascotCtaTickets: "Tickets & Brasilien-Guide →",
  hubMascotFacts: [
    { label: "Vorstellung", value: "6. Dez. 2026 · CCXP São Paulo (durch Marta)" },
    { label: "Vorbild", value: "Ara aus Brasiliens Atlantischem Regenwald" },
    { label: "Nächster Auftritt", value: "11. Dez. 2026 · Auslosung im MAM Rio" },
  ],
  hubFaqHeading: "Häufige Fragen",
  tagHostGroupA: "Gastgeber · Gruppe A",
  tagDefendingChamp: "Titelverteidiger",
  tagDebut: "WM-Debüt",
  tagQualified: "Qualifiziert",
  tagFourTime: "4× Weltmeister",
  tagTwoTime: "2× Weltmeister",
  tag2011Winners: "Weltmeister 2011",
  drawEyebrow: "FIFA Frauen-WM 2027 · Rio de Janeiro",
  drawH1: "Gruppenauslosung: 11. Dezember 2026",
  drawLead:
    "Alle 32 Nationen für Brasilien 2027 werden am Freitag, 11. Dezember 2026 im MAM Rio in 8 Vierergruppen (Gruppen A–H) gelost; direkt danach erscheint der komplette 64-Spiele-Spielplan.",
  drawCdLabel: "Zeit bis zur Auslosung",
  drawCdExpired: "Auslosung läuft / beendet",
  drawWatchHeading: "Live verfolgen",
  drawWatchBody: "Die Auslosung läuft weltweit kostenlos im Livestream auf FIFA+ (Web und App) sowie bei regionalen TV-Partnern.",
  drawWatchBroadcasts:
    "Übertragung: Weltweit kostenlos auf FIFA+, in den USA live bei Netflix (Vorbericht 10:30 ET / Auslosung 11:30 ET) und in Australien bei Network 10 & Paramount+.",
  drawWatchCeremony:
    "Zeremonie & Maskottchen: Moderiert von Julie Ertz und Dame Sarai Bareman mit Formiga, Kaká, Rebeca Andrade und Jade Picon; Live-Musik von Ludmilla und Marina Sena sowie Maskottchen Zanara.",
  drawTimesHeading: "Startzeiten weltweit",
  drawTimesNote: "BRT = Brasília-Zeit (UTC-3), Ortszeit in Rio de Janeiro.",
  drawRulesHeading: "Auslosungsregeln & Konföderationstrennung",
  drawRules: [
    { title: "Gastgeber gesetzt:", body: "Brasilien ist automatisch in Topf 1, Gruppe A (Position A1) gesetzt und bestreitet am 24. Juni 2027 das Eröffnungsspiel im Maracanã." },
    { title: "Topf-Reihenfolge:", body: "Zuerst wird Topf 1 geleert (Gruppen B–H), danach folgen nacheinander die Töpfe 2, 3 und 4." },
    { title: "Maximal 1 Team pro Kontinent (UEFA max. 2):", body: "Keine Gruppe darf zwei Teams derselben Konföderation enthalten — Ausnahme ist Europa (UEFA) mit maximal zwei Teams pro Gruppe." },
    { title: "Playoff-Platzhalter in Topf 4:", body: "Die drei Gewinner der interkontinentalen Playoffs (Feb–März 2027) werden als Platzhalter aus Topf 4 gelost." },
  ],
  drawPotsHeading: "So funktionieren die 4 Lostöpfe",
  drawPotsLead: "Festgelegt durch die FIFA-Frauen-Weltrangliste vom 7. Dezember 2026 (29/32 Teams qualifiziert). Die Top 4 (Spanien #1, England #2, Deutschland #3, USA #4) landen auf getrennten Turnierbaum-Pfaden bis ins Halbfinale.",
  drawPots: [
    { pot: "Topf 1 (8 Teams)", rule: "Gastgeber Brasilien (#7, A1), Spanien (#1), England (#2), Deutschland (#3), USA (#4), Japan (#5), Frankreich (#6) und Kanada (#8)." },
    { pot: "Topf 2 (8 Teams)", rule: "Niederlande (#9), Schweden (#10), Dänemark (#11), Nordkorea (#12), Norwegen (#13), Italien (#14), Australien (#15) und Island (#16)." },
    { pot: "Topf 3 (8 Teams)", rule: "Irland (#17), China (#19), Südkorea (#20), Kolumbien (#22), Mexiko (#28), Argentinien (#29), Neuseeland (#33) und Jamaika (#35)." },
    { pot: "Topf 4 (8 Teams)", rule: "Philippinen (#39), Kamerun (#60), Marokko (#65), Algerien (#73), Malawi (#99) + 3 Gewinner der globalen Playoffs (Feb–März 2027)." },
  ],
  drawProjectedHeading: "Bestätigter Topf 1 (Rangliste 7. Dez.)",
  drawProjectedBadge: "Bestätigt · FIFA-Rangliste 7. Dez.",
  drawProjectedLead: "Laut FIFA-Weltrangliste vom 7. Dezember: Kanada (#8) rückt vor Niederlande (#9) und Schweden (#10) in Topf 1; England klettert auf Platz 2.",
  drawBoardHeading: "Gruppen-Übersicht A–H",
  drawBoardLead: "Gastgeber Brasilien steht in Gruppe A (A1). Alle übrigen 31 Plätze werden am 11. Dezember live gelost.",
  drawGroupLabel: (g) => `Gruppe ${g}`,
  drawSlotPending: "Auslosung 11. Dez",
  drawPlayoffHeading: "Ergebnisse der Playoff-Auslosung (10. Dez · 3 Pfade für Topf 4 Fix)",
  drawPlayoffBody:
    "Am Donnerstag, 10. Dezember 2026 in Rio de Janeiro für die K.-o.-Endspiele (23. Feb – 6. März 2027) ausgelost: Pfad 1 Österreich (#23) – El Salvador (#77) · Pfad 2 Venezuela (#42) – Südafrika (#49) · Pfad 3 Haiti (#45) – Ghana (#55). Bei der Gruppenauslosung am Freitag beachtet jeder Topf-4-Platzhalter beide Konföderationen seines Pfads (Pfad 1: UEFA/CONCACAF · Pfad 2: CONMEBOL/CAF · Pfad 3: CONCACAF/CAF).",
  drawCtaTeams: (c) => `Alle ${c} Qualifizierten ansehen`,
  drawCtaStadiums: "8 WM-Stadien entdecken",
  drawCtaTickets: "Tickets & Reise",
  drawFaqHeading: "Häufige Fragen zur Auslosung",
  teamsEyebrow: "FIFA Frauen-WM 2027 · Brasilien",
  teamsH1: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Stand 7. Dezember 2026: ${c} Nationen sind qualifiziert und die Lostöpfe stehen nach der FIFA-Rangliste vom 7. Dez. fest — darunter alle 11 direkten Europa-Starter (England, Niederlande, Schweden, Italien, Norwegen, Debütant Island und Irland). Nur noch ${r} Plätze sind vor der `,
  teamsLeadLink: "Gruppenauslosung am 11. Dezember",
  teamsLeadAfterLink: " offen (globale Playoffs im Feb–März 2027: Österreich, El Salvador, Ghana, Haiti, Südafrika, Venezuela).",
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
  teamsAzSub: "Alphabetische Übersicht aller 29 für Brasilien 2027 qualifizierten Nationen inklusive Lostopf (Stand 7. Dez.).",
  teamsAzPlayoffNote:
    "Paarungen der globalen Playoffs (gelost am 10. Dez. · 23. Feb – 6. März 2027): Pfad 1 Österreich (#23) – El Salvador (#77) · Pfad 2 Venezuela (#42) – Südafrika (#49) · Pfad 3 Haiti (#45) – Ghana (#55).",
  teamsCtaTickets: "Tickets & Brasilien-Guide →",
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
  stadiumsCtaDraw: "Auslosungs-Guide 11. Dez",
  stadiumsCtaTeams: (c, t) => `Qualifizierte Teams (${c}/${t})`,
};

const AR: WwcCopy = {
  ...EN,
  navLabel: "البرازيل 2027",
  subOverview: "نظرة عامة",
  subDraw: "قرعة 11 ديسمبر",
  subTeams: (c, t) => `المنتخبات (${c}/${t})`,
  subStadiums: "8 ملاعب",
  subTickets: "التذاكر",
  crumbHome: "الرئيسية",
  crumbHub: "كأس العالم للسيدات 2027",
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
    `تُقام القرعة النهائية يوم الجمعة 11 ديسمبر 2026 في ريو دي جانيرو (مباشر على \u2066FIFA+\u2069). تأهل ${c} من أصل ${t} منتخباً رسمياً — بينها البرازيل وإسبانيا وأمريكا وإنجلترا والسويد وهولندا وألمانيا وفرنسا واليابان — ولم يتبقَّ سوى 3 مقاعد عبر الملحق العالمي، ويُنشر جدول الـ64 مباراة فور انتهاء القرعة.`,
  spotProgressLabel: "المنتخبات المتأهلة",
  spotProgressCount: (c, t, pct) => `${c} / ${t} منتخباً (${pct}%)`,
  spotCtaHub: "دليل البرازيل 2027",
  spotCtaDraw: "دليل قرعة 11 ديسمبر",
  spotCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
  spotCtaStadiums: "8 ملاعب ←",
  spotCdLabel: "العد التنازلي لقرعة ريو",
  spotCdExpired: "يوم القرعة في ريو دي جانيرو",
  spotVaultDivider: "أرشيف كأس العالم 2026 للرجال · النتائج النهائية والإحصائيات",
  hubEyebrow: "كأس العالم للسيدات FIFA النسخة العاشرة · البرازيل · 24 يونيو – 25 يوليو 2027",
  hubH1: "كأس العالم للسيدات FIFA 2027 البرازيل",
  hubLead: (c) =>
    `تستضيف البرازيل أول كأس عالم للسيدات في أمريكا الجنوبية بمشاركة 32 منتخباً و64 مباراة عبر 8 ملاعب، مع الافتتاح والنهائي على ملعب ماراكانا في ريو دي جانيرو. تابع قرعة 11 ديسمبر (مباشر على \u2066FIFA+\u2069) وجميع المنتخبات الـ ${c} المتأهلة حتى الآن.`,
  statTeams: "المنتخبات",
  statTeamsSub: "المتأهلة حتى الآن",
  statFormat: "المجموعات والنظام",
  statFormatSub: "الأول والثاني لدور الـ16",
  statMatches: "إجمالي المباريات",
  statMatchesSub: "الجدول بعد 11 ديسمبر",
  statVenues: "الملاعب المستضيفة",
  statVenuesSub: "في 8 مدن برازيلية",
  hubCdDrawLabel: "القرعة النهائية · MAM Rio (11 ديسمبر 2026)",
  hubCdDrawExpired: "اكتملت القرعة النهائية",
  hubCdOpenerLabel: "مباراة الافتتاح · ماراكانا (24 يونيو 2027)",
  hubCdOpenerExpired: "البطولة جارية في البرازيل",
  hubFormatHeading: "نظام كلاسيكي من 32 منتخباً (بخلاف نسخة 2026)",
  hubFormatLink: "قواعد القرعة والأوعية ←",
  hubFormatBody:
    "تحتفظ البرازيل 2027 بنظام 32 منتخباً في 8 مجموعات من 4 فرق و64 مباراة؛ يتأهل الأول والثاني مباشرة إلى دور الـ16 دون دور الـ32 أو حسابات أفضل ثوالث.",
  hubConfirmedHeading: (c, t) => `المنتخبات المؤكدة (${c} من ${t})`,
  hubConfirmedSub: "تحديث 7 ديسمبر 2026: صدور تصنيف الفيفا واعتماد الأوعية الأربعة الرسمية؛ تتبقى 3 مقاعد فقط عبر الملحق العالمي.",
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
  hubMascotHeading: "تعرّف على زانارا (Zanara) — تميمة البرازيل 2027",
  hubMascotBody:
    "كشفت الأسطورة البرازيلية مارتا في 6 ديسمبر 2026 بساو باولو عن التميمة الرسمية زانارا، ببغاء مكاو ملون من غابات البرازيل الأطلسية، وتشارك في حفل قرعة 11 ديسمبر في ريو دي جانيرو.",
  hubMascotCtaDraw: "حفل قرعة 11 ديسمبر ←",
  hubMascotCtaTickets: "دليل التذاكر والسفر للبرازيل ←",
  hubMascotFacts: [
    { label: "الكشف الرسمي", value: "6 ديسمبر 2026 · ساو باولو (بمشاركة مارتا)" },
    { label: "الإلهام", value: "ببغاء مكاو من غابات البرازيل الأطلسية" },
    { label: "الظهور القادم", value: "11 ديسمبر 2026 · حفل القرعة في ريو" },
  ],
  hubFaqHeading: "الأسئلة الشائعة",
  tagHostGroupA: "المستضيف · المجموعة A",
  tagDefendingChamp: "حاملة اللقب",
  tagDebut: "أول مشاركة",
  tagQualified: "متأهل",
  tagFourTime: "بطلة العالم 4 مرات",
  tagTwoTime: "بطلة العالم مرتين",
  tag2011Winners: "بطلة العالم 2011",
  drawEyebrow: "كأس العالم للسيدات 2027 · ريو دي جانيرو",
  drawH1: "قرعة دور المجموعات: 11 ديسمبر 2026",
  drawLead:
    "تتوزع المنتخبات الـ32 في البرازيل 2027 على 8 مجموعات (A–H) يوم الجمعة 11 ديسمبر 2026 في متحف الفن الحديث (MAM Rio) بريو دي جانيرو، يليها إعلان جدول الـ64 مباراة مباشرة.",
  drawCdLabel: "الوقت المتبقي على القرعة النهائية",
  drawCdExpired: "بدء / اكتمال حفل القرعة",
  drawWatchHeading: "كيف تشاهد البث المباشر",
  drawWatchBody: "شاهد حفل القرعة مجاناً ومباشرة حول العالم عبر منصة \u2066FIFA+\u2069 بالإضافة إلى القنوات الناقلة الإقليمية المعتمدة.",
  drawWatchBroadcasts:
    "القنوات الناقلة: مجاناً حول العالم عبر FIFA+، ومباشرة في الولايات المتحدة على Netflix (10:30 ET / القرعة 11:30 ET)، وفي أستراليا على Network 10 وParamount+.",
  drawWatchCeremony:
    "الحفل والتميمة: بتقديم جولي إيرتز وساراي باريمان ومشاركة فورميغا وكاكا وريبيكا أندرادي وجيد بيكون، وعروض لودميلا ومارينا سينا مع التميمة الرسمية زانارا (Zanara).",
  drawTimesHeading: "مواعيد القرعة حول العالم",
  drawTimesNote: "BRT = توقيت برازيليا (UTC-3)، التوقيت المحلي لريو دي جانيرو.",
  drawRulesHeading: "إجراءات القرعة وقواعد فصل القارات",
  drawRules: [
    { title: "تثبيت الدولة المستضيفة:", body: "توضع البرازيل تلقائياً في الوعاء الأول، المجموعة A (المركز A1) لخوض مباراة الافتتاح في ماراكانا يوم 24 يونيو 2027." },
    { title: "السحب المتسلسل للأوعية:", body: "تُفرغ الفيفا الوعاء 1 أولاً (المجموعات B–H)، ثم الأوعية 2 و3 و4 بالترتيب." },
    { title: "منتخب واحد لكل قارة (بحد أقصى 2 لأوروبا):", body: "لا يجوز وجود منتخبين من نفس الاتحاد القاري في مجموعة واحدة باستثناء أوروبا (UEFA) بحد أقصى منتخبين." },
    { title: "مقاعد الملحق في الوعاء الرابع:", body: "تُدرج المقاعد الثلاثة للفائزين في الملحق العالمي (فبراير–مارس 2027) ضمن الوعاء الرابع." },
  ],
  drawPotsHeading: "كيف تتوزع الأوعية الأربعة",
  drawPotsLead: "حُدِّدت الأوعية الأربعة رسمياً وفق تصنيف الفيفا للسيدات الصادر في 7 ديسمبر 2026 (29 من 32 منتخباً). وتُوزَّع المنتخبات الأربعة الأولى (إسبانيا #1، إنجلترا #2، ألمانيا #3، أمريكا #4) على مسارات منفصلة حتى نصف النهائي عند تصدّر مجموعاتها.",
  drawPots: [
    { pot: "الوعاء 1 (8 منتخبات)", rule: "البرازيل المستضيفة (#7، A1)، إسبانيا (#1)، إنجلترا (#2)، ألمانيا (#3)، الولايات المتحدة (#4)، اليابان (#5)، فرنسا (#6) وكندا (#8)." },
    { pot: "الوعاء 2 (8 منتخبات)", rule: "هولندا (#9)، السويد (#10)، الدنمارك (#11)، كوريا الشمالية (#12)، النرويج (#13)، إيطاليا (#14)، أستراليا (#15) وآيسلندا (#16)." },
    { pot: "الوعاء 3 (8 منتخبات)", rule: "أيرلندا (#17)، الصين (#19)، كوريا الجنوبية (#20)، كولومبيا (#22)، المكسيك (#28)، الأرجنتين (#29)، نيوزيلندا (#33) وجامايكا (#35)." },
    { pot: "الوعاء 4 (8 منتخبات)", rule: "الفلبين (#39)، الكاميرون (#60)، المغرب (#65)، الجزائر (#73)، مالاوي (#99) + 3 مقاعد للفائزين بالملحق العالمي (فبراير–مارس 2027)." },
  ],
  drawProjectedHeading: "منتخبات الوعاء الأول المعتمدة (تصنيف 7 ديسمبر)",
  drawProjectedBadge: "معتمد · تصنيف الفيفا 7 ديسمبر",
  drawProjectedLead: "وفق تصنيف الفيفا الصادر في 7 ديسمبر 2026: صعدت كندا (#8) إلى الوعاء الأول أمام هولندا (#9) والسويد (#10)، وتقدمت إنجلترا للمركز الثاني عالمياً.",
  drawBoardHeading: "لوحة المجموعات A–H",
  drawBoardLead: "البرازيل المستضيفة ثابتة في المجموعة A (المركز A1)، وتُحسم بقية المراكز الـ31 خلال حفل 11 ديسمبر.",
  drawGroupLabel: (g) => `المجموعة ${g}`,
  drawSlotPending: "قرعة 11 ديسمبر",
  drawPlayoffHeading: "نتائج قرعة الملحق العالمي (10 ديسمبر · اعتماد المسارات الثلاثة)",
  drawPlayoffBody:
    "أُجريت قرعة المرحلة النهائية للملحق العالمي يوم الخميس 10 ديسمبر 2026 في ريو دي جانيرو لمباريات الحسم الفردية (23 فبراير – 6 مارس 2027): المسار 1 النمسا (#23) ضد السلفادور (#77) · المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49) · المسار 3 هايتي (#45) ضد غانا (#55). وفي قرعة الجمعة يراعي كل مقعد في الوعاء الرابع قيد القارتين معاً (UEFA/CONCACAF · CONMEBOL/CAF · CONCACAF/CAF).",
  drawCtaTeams: (c) => `عرض المنتخبات الـ ${c} المتأهلة`,
  drawCtaStadiums: "استكشف الملاعب الثمانية",
  drawCtaTickets: "التذاكر والسفر",
  drawFaqHeading: "أسئلة حول القرعة",
  teamsEyebrow: "كأس العالم للسيدات 2027 · البرازيل",
  teamsH1: (c, t) => `المنتخبات المتأهلة (${c} من ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `تحديث 7 ديسمبر 2026: تأهل ${c} منتخباً رسمياً واكتملت الأوعية الأربعة بتصنيف الفيفا في 7 ديسمبر — بينها جميع مقاعد أوروبا الـ11 المباشرة (إنجلترا وهولندا والسويد وإيطاليا والنرويج وأيسلندا وأيرلندا). تتبقى ${r} مقاعد فقط قبل `,
  teamsLeadLink: "قرعة 11 ديسمبر النهائية",
  teamsLeadAfterLink: "، تُحسم عبر الملحق العالمي في فبراير–مارس 2027 (النمسا، السلفادور، غانا، هايتي، جنوب أفريقيا، فنزويلا).",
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
  teamsAzSub: "قائمة سريعة مرتبة أبجدياً لجميع المنتخبات الـ29 المتأهلة إلى البرازيل 2027 مع أوعية 7 ديسمبر الرسمية.",
  teamsAzPlayoffNote:
    "مواجهات الملحق العالمي (قرعة 10 ديسمبر · 23 فبراير – 6 مارس 2027): المسار 1 النمسا (#23) ضد السلفادور (#77) · المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49) · المسار 3 هايتي (#45) ضد غانا (#55).",
  teamsCtaTickets: "دليل التذاكر والسفر ←",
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
  stadiumsCtaDraw: "دليل قرعة 11 ديسمبر",
  stadiumsCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
};

const JA: WwcCopy = {
  ...EN,
  navLabel: "2027 ブラジル",
  subOverview: "概要",
  subDraw: "12/11 抽選会",
  subTeams: (c, t) => `出場国 (${c}/${t})`,
  subStadiums: "8スタジアム",
  subTickets: "チケット",
  crumbHome: "ホーム",
  crumbHub: "2027女子ワールドカップ",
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
    `組み合わせ抽選会は2026年12月11日(金)にリオのMAM Rioで開催（FIFA+ライブ配信）。ブラジル、日本、スペイン、アメリカ、イングランド、スウェーデン、オランダ、ドイツ、フランスなど${t}枠中${c}カ国が決定済み。残り3枠は大陸間POで決まり、全64試合の日程は抽選直後に公開されます。`,
  spotProgressLabel: "出場決定状況",
  spotProgressCount: (c, t, pct) => `${c} / ${t} チーム (${pct}%)`,
  spotCtaHub: "2027 ブラジル特集",
  spotCtaDraw: "12/11 抽選会ガイド",
  spotCtaTeams: (c, t) => `出場国 (${c}/${t})`,
  spotCtaStadiums: "8スタジアム →",
  spotCdLabel: "リオ組み合わせ抽選会まで",
  spotCdExpired: "リオ抽選会 当日",
  spotVaultDivider: "2026 男子ワールドカップ公式アーカイブ · 全結果と記録",
  hubEyebrow: "第10回 FIFA 女子ワールドカップ · ブラジル · 2027年6月24日 – 7月25日",
  hubH1: "2027 FIFA 女子ワールドカップ ブラジル",
  hubLead: (c) =>
    `南米初開催のFIFA女子ワールドカップは32カ国・全64試合をブラジル8スタジアムで開催（開幕戦・決勝はリオのマラカナン）。12月11日の組み合わせ抽選会（FIFA+無料配信）と確定済み${c}カ国をチェック。`,
  statTeams: "出場チーム",
  statTeamsSub: "現在決定済み",
  statFormat: "グループ＆形式",
  statFormatSub: "各組上位2カ国がR16へ",
  statMatches: "総試合数",
  statMatchesSub: "12/11に日程確定",
  statVenues: "開催会場",
  statVenuesSub: "ブラジル4地域8都市",
  hubCdDrawLabel: "組み合わせ抽選会 · MAM Rio (2026/12/11)",
  hubCdDrawExpired: "組み合わせ抽選会 完了",
  hubCdOpenerLabel: "開幕戦 · マラカナン (2027/6/24)",
  hubCdOpenerExpired: "ブラジル大会 開催中",
  hubFormatHeading: "クラシック32チーム制（2026年48チーム制とは異なる）",
  hubFormatLink: "抽選ルールとポットを見る →",
  hubFormatBody: "ブラジル2027は4チーム×8組の計32カ国・全64試合。各組上位2チームが直接ラウンド16へ進出し、複雑な3位突破計算はありません。",
  hubConfirmedHeading: (c, t) => `出場決定チーム (${c} / ${t})`,
  hubConfirmedSub: "2026年12月7日更新：12月7日FIFAランキングで公式4ポット確定。残り3枠は大陸間プレーオフで決定。",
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
  hubMascotHeading: "公式マスコット「ザナラ（Zanara）」誕生",
  hubMascotBody:
    "2026年12月6日にサンパウロCCXPでマルタによってお披露目されたザナラ（Zanara）は、ブラジルの大西洋岸森林に生息する鮮やかなコンゴウインコ。12月11日のリオ抽選会にも登場します。",
  hubMascotCtaDraw: "12/11 抽選会セレモニー →",
  hubMascotCtaTickets: "チケット＆ブラジル旅行ガイド →",
  hubMascotFacts: [
    { label: "発表日", value: "2026年12月6日 · サンパウロCCXP（マルタ登壇）" },
    { label: "モチーフ", value: "ブラジル大西洋岸森林のコンゴウインコ" },
    { label: "次の登場", value: "2026年12月11日 · リオ組み合わせ抽選会" },
  ],
  hubFaqHeading: "よくある質問",
  tagHostGroupA: "開催国 · グループA",
  tagDefendingChamp: "前回王者",
  tagDebut: "初出場",
  tagQualified: "出場決定",
  tagFourTime: "W杯4回優勝",
  tagTwoTime: "W杯2回優勝",
  tag2011Winners: "2011年大会王者",
  drawEyebrow: "2027 FIFA 女子ワールドカップ · リオデジャネイロ",
  drawH1: "グループステージ組み合わせ抽選会：2026年12月11日",
  drawLead:
    "2026年12月11日(金)、リオの現代美術館（MAM Rio）で全32カ国が8組（グループA〜H）に振り分けられ、全64試合の公式日程も確定します。",
  drawCdLabel: "抽選会開始まで",
  drawCdExpired: "抽選会 ライブ配信中 / 終了",
  drawWatchHeading: "ライブ視聴方法",
  drawWatchBody: "世界中のファンがFIFA+（ウェブサイトおよびアプリ）で無料ライブ配信を視聴できます。各地域の公式放送局でも中継されます。",
  drawWatchBroadcasts:
    "放送・配信：世界向けFIFA+無料配信のほか、米国ではNetflix（事前番組10:30 ET／抽選11:30 ET）、豪州ではNetwork 10・Paramount+でライブ放送。",
  drawWatchCeremony:
    "司会＆マスコット：進行はジュリー・アーツ＆サライ・ベアマン、アシスタントにフォルミガ、カカ、レベッカ・アンドラーデ、ジェイド・ピコン、音楽はルドミラ＆マリーナ・セナ、公式マスコット「ザナラ（Zanara）」も登場。",
  drawTimesHeading: "世界の抽選会開始時間",
  drawTimesNote: "BRT = ブラジリア時間 (UTC-3)、リオデジャネイロ現地時間。",
  drawRulesHeading: "抽選手順と大陸連盟の制約ルール",
  drawRules: [
    { title: "開催国枠の固定:", body: "開催国ブラジルはポット1・グループA（A1）に自動配置され、2027年6月24日にマラカナンで開幕戦を戦います。" },
    { title: "ポット順の抽選:", body: "まずポット1（グループB〜H）をすべて引き終え、続いてポット2・3・4を順に抽選します。" },
    { title: "同大陸の回避（UEFAのみ最大2）:", body: "欧州（UEFA、同組最大2カ国）を除き、同じ大陸連盟の国は同じグループに入りません。" },
    { title: "ポット4の大陸間PO枠:", body: "2027年2〜3月の大陸間プレーオフ勝者3枠はポット4の仮枠として抽選されます。" },
  ],
  drawPotsHeading: "4つのシードポットの仕組み",
  drawPotsLead: "2026年12月7日発表のFIFA女子世界ランキングにより公式ポット1〜4が確定しました（29/32カ国決定）。上位4カ国（スペイン1位、イングランド2位、ドイツ3位、アメリカ4位）は各組首位通過時に準決勝まで当たらない別山に配置されます。",
  drawPots: [
    { pot: "ポット1（8チーム）", rule: "ブラジル（開催国・7位・A1固定）、スペイン（1位）、イングランド（2位）、ドイツ（3位）、アメリカ（4位）、日本（5位）、フランス（6位）、カナダ（8位）。" },
    { pot: "ポット2（8チーム）", rule: "オランダ（9位）、スウェーデン（10位）、デンマーク（11位）、北朝鮮（12位）、ノルウェー（13位）、イタリア（14位）、オーストラリア（15位）、アイスランド（16位）。" },
    { pot: "ポット3（8チーム）", rule: "アイルランド（17位）、中国（19位）、韓国（20位）、コロンビア（22位）、メキシコ（28位）、アルゼンチン（29位）、ニュージーランド（33位）、ジャマイカ（35位）。" },
    { pot: "ポット4（8チーム）", rule: "フィリピン（39位）、カメルーン（60位）、モロッコ（65位）、アルジェリア（73位）、マラウイ（99位）＋大陸間PO勝者3枠（2027年2〜3月）。" },
  ],
  drawProjectedHeading: "確定ポット1シード国（12月7日ランキング）",
  drawProjectedBadge: "確定 · 12月7日FIFAランキング",
  drawProjectedLead: "12月7日のFIFAランキングでポット1が確定：カナダ（8位）がオランダ（9位）・スウェーデン（10位）を上回りポット1入り、イングランドは2位へ浮上しました。",
  drawBoardHeading: "グループ A–H 抽選ボード",
  drawBoardLead: "開催国ブラジルはA1固定。残り31枠は12月11日の抽選会で確定します。",
  drawGroupLabel: (g) => `グループ ${g}`,
  drawSlotPending: "12月11日抽選",
  drawPlayoffHeading: "大陸間プレーオフ組み合わせ確定（12月10日抽選結果）",
  drawPlayoffBody:
    "2026年12月10日(木)にリオデジャネイロで抽選が行われ、一発勝負の決勝ラウンド（2027年2月23日〜3月6日）の3カードが確定しました：パス1 オーストリア（23位）vs エルサルバドル（77位）・パス2 ベネズエラ（42位）vs 南アフリカ（49位）・パス3 ハイチ（45位）vs ガーナ（55位）。金曜の本大会抽選ではポット4の各枠に両チームの大陸連盟制約が適用されます。",
  drawCtaTeams: (c) => `決定済み${c}カ国を見る`,
  drawCtaStadiums: "8スタジアムを見る",
  drawCtaTickets: "チケット＆旅行ガイド",
  drawFaqHeading: "抽選会に関するFAQ",
  teamsEyebrow: "2027 FIFA 女子ワールドカップ · ブラジル",
  teamsH1: (c, t) => `出場決定チーム (${c} / ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `2026年12月7日更新：${c}カ国が出場確定し、12月7日のFIFAランキングで公式ポットも確定しました。残り${r}枠のみを残して`,
  teamsLeadLink: "12月11日の組み合わせ抽選会",
  teamsLeadAfterLink: "を迎えます（最終3枠は2027年2〜3月の大陸間PO：オーストリア、エルサルバドル、ガーナ、ハイチ、南アフリカ、ベネズエラ）。",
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
  teamsAzSub: "ブラジル2027出場が確定した全29カ国のクイック一覧と12月7日公式シードポット。",
  teamsAzPlayoffNote:
    "12月10日大陸間PO抽選結果（2027年2月23日〜3月6日）：パス1 オーストリア（23位）vs エルサルバドル（77位）・パス2 ベネズエラ（42位）vs 南アフリカ（49位）・パス3 ハイチ（45位）vs ガーナ（55位）。",
  teamsCtaTickets: "チケット＆ブラジル旅行ガイド →",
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
  stadiumsCtaDraw: "12/11 抽選会ガイド",
  stadiumsCtaTeams: (c, t) => `出場国 (${c}/${t})`,
};

const DICT: Record<Lang, WwcCopy> = { en: EN, tr: TR, pt: PT, es: ES, fr: FR, de: DE, ar: AR, ja: JA };

export function getWwcCopy(lang: Lang): WwcCopy {
  return DICT[lang] ?? EN;
}
