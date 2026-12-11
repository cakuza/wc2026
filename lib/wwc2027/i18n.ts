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
  subGroups: string;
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
  subGroups: "Groups & Schedule",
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
    `The December 11, 2026 Final Draw at MAM Rio is complete: all 8 official Groups A–H are set. Hosts Brazil open against New Zealand on June 24, 2027 at the Maracanã, defending champions Spain top Group C, England headline Group B, and USA meet Sweden in Group H (July 8, Porto Alegre). ${c} of ${t} teams are confirmed, with 3 Feb–Mar 2027 play-off finals completing the field.`,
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
    `South America's first FIFA Women's World Cup brings 32 teams and 64 matches to 8 Brazilian stadiums, opening on June 24, 2027 with Brazil vs. New Zealand and finishing on July 25 at Rio de Janeiro's Estádio do Maracanã. Explore the official Groups A–H from the December 11 Final Draw, all ${c} confirmed qualifiers, the Dec 14–21 Visa Presale, and all 8 host venues below.`,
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
  hubConfirmedSub: "Updated December 11, 2026: official Groups A–H drawn at MAM Rio; only 3 Feb–Mar 2027 global play-off spots remain.",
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
    "Unveiled by Brazilian legend Marta at CCXP in São Paulo on December 6, 2026, Zanara is a colorful macaw native to Brazil's Atlantic Forest. Following her appearance at the December 11 MAM Rio Final Draw, ticket sales resume with the Dec 14–21 Exclusive Visa Presale.",
  hubMascotCtaDraw: "Official Groups A–H →",
  hubMascotCtaTickets: "Tickets & Brazil Travel Guide →",
  hubMascotFacts: [
    { label: "Unveiled", value: "Dec 6, 2026 · CCXP São Paulo (by Marta)" },
    { label: "Inspiration", value: "Macaw native to Brazil's Atlantic Forest" },
    { label: "Next Milestone", value: "Dec 14–21, 2026 · Visa Presale (from BRL 30)" },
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
    "All 32 slots for Brazil 2027 were drawn into Groups A–H on Friday, December 11, 2026 at the Museum of Modern Art (MAM Rio) in Rio de Janeiro. Hosts Brazil open against New Zealand on June 24, 2027 at the Maracanã, Spain lead Group C, England headline Group B, and the United States face Sweden in Group H on July 8 in Porto Alegre.",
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
  drawBoardHeading: "Official Groups A–H Confirmed",
  drawBoardLead:
    "All 32 slots (A1–H4) above reflect the official December 11 MAM Rio draw, including Group A's June 24 Brazil vs. New Zealand opener at the Maracanã and Group H's July 8 Sweden vs. USA clash in Porto Alegre.",
  drawGroupLabel: (g) => `Group ${g}`,
  drawSlotPending: "Play-Off Path",
  drawPlayoffHeading: "Global Play-Off Paths Placed Into Groups A, D & E",
  drawPlayoffBody:
    "The three single-match global play-off finals (February 23 – March 6, 2027, drawn Dec 10 in Rio) now know their exact World Cup groups: Path 1 Austria (#23) vs. El Salvador (#77) enters Group A (A4, facing Brazil on July 4 in Brasília) · Path 2 Venezuela (#42) vs. South Africa (#49) enters Group D (D4 with Canada, China PR, and Italy) · Path 3 Haiti (#45) vs. Ghana (#55) enters Group E (E2 with Germany, South Korea, and Norway).",
  drawCtaTeams: (c) => `See All ${c} Confirmed Teams`,
  drawCtaStadiums: "All 8 Host Stadiums",
  drawCtaTickets: "Tickets & Travel Guide",
  drawFaqHeading: "Draw FAQ",

  teamsEyebrow: "2027 FIFA Women's World Cup · Brazil",
  teamsH1: (c, t) => `Qualified Teams (${c} of ${t} Confirmed)`,
  teamsLeadBeforeLink: (c, r) =>
    `Updated December 11, 2026: ${c} nations have qualified directly for Brazil — including hosts Brazil (A1), defending champions Spain (C1), and all 11 direct European qualifiers (England, Netherlands, Sweden, Italy, Norway, debutants Iceland, Republic of Ireland, Germany, France, and Denmark) — and every team now has its official group after the `,
  teamsLeadLink: "December 11 Final Draw",
  teamsLeadAfterLink: `. The final 3 places (Group A A4, Group D D4, and Group E E2) are decided in the Feb 23 – Mar 6, 2027 global play-offs (Austria, El Salvador, Ghana, Haiti, South Africa, Venezuela).`,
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
  teamsAzSub: "Alphabetical quick-reference directory of all 29 nations qualified for Brazil 2027, with their official Dec 11 group slots and FIFA seeding pots.",
  teamsAzPlayoffNote:
    "Global Play-Off Finals (Feb 23 – Mar 6, 2027) placed on Dec 11: Path 1 Austria (#23) vs. El Salvador (#77) → Group A (A4) · Path 2 Venezuela (#42) vs. South Africa (#49) → Group D (D4) · Path 3 Haiti (#45) vs. Ghana (#55) → Group E (E2).",
  teamsCtaTickets: "Tickets & Brazil Travel Guide →",

  stadiumsEyebrow: "2027 FIFA Women's World Cup · June 24 – July 25, 2027",
  stadiumsH1: "8 Official Brazil Host Stadiums",
  stadiumsLead: (cap) =>
    `Brazil's 8 host stadiums hold ${cap} combined seats across four regions (Northeast, Central-West, Southeast, and South), led by Estádio do Maracanã in Rio de Janeiro (Brazil vs. New Zealand Jun 24 Opener & Jul 25 Final), Arena Itaquera in São Paulo (Brazil vs. North Korea Jun 29, Semi-final & Third-place Match), Mané Garrincha in Brasília (Path 1 vs. Brazil Jul 4), and Beira-Rio in Porto Alegre (Sweden vs. USA Jul 8).`,
  stadiumsTableCaption: "Brazil 2027 Host Stadium Directory",
  colStadium: "Stadium",
  colCity: "Host City",
  colCapacity: "Capacity",
  colRole: "Key Tournament Role",
  pedigreeLabel: "Women's football history:",
  seatsLabel: "seats",
  stadiumsCtaDraw: "Official Groups A–H",
  stadiumsCtaTeams: (c, t) => `Qualified Teams (${c}/${t})`,
};

const TR: WwcCopy = {
  navLabel: "2027 Brezilya",
  subOverview: "Genel Bakış",
  subGroups: "Gruplar & Fikstür",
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
    `11 Aralık 2026 MAM Rio Final Kurası tamamlandı ve resmi A–H grupları kesinleşti: Ev sahibi Brezilya 24 Haziran 2027'de Maracanã'da Yeni Zelanda ile açılışı yapıyor; son şampiyon İspanya C, İngiltere B, ABD ve İsveç ise H Grubu'nda (8 Temmuz, Porto Alegre). ${c}/${t} takım kesinleşti; son 3 bilet Şubat–Mart 2027 play-off finallerinde belli olacak.`,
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
    `Güney Amerika'da düzenlenecek ilk FIFA Kadınlar Dünya Kupası'nda 32 takım ve 64 maç Brezilya'daki 8 stadyuma yayılıyor; turnuva 24 Haziran 2027'de Maracanã'daki Brezilya – Yeni Zelanda maçıyla açılıp 25 Temmuz Finaliyle kapanacak. 11 Aralık resmi A–H grupları, kesinleşen ${c} takım, 14–21 Aralık Visa Ön Satışı ve 8 ev sahibi şehir aşağıda yer alıyor.`,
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
  hubConfirmedSub: "11 Aralık 2026 itibarıyla: MAM Rio kurasıyla resmi A–H grupları belirlendi; yalnızca 3 kıtalararası play-off bileti kaldı.",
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
    "6 Aralık 2026'da São Paulo'daki CCXP'de Brezilyalı efsane Marta tarafından tanıtılan Zanara, Brezilya'nın Atlantik Ormanı'na özgü renkli bir ara papağanı. 11 Aralık MAM Rio kura töreninin ardından bilet satışları 14–21 Aralık Özel Visa Ön Satışı ile devam ediyor.",
  hubMascotCtaDraw: "Resmi A–H Grupları →",
  hubMascotCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",
  hubMascotFacts: [
    { label: "Tanıtım", value: "6 Aralık 2026 · CCXP São Paulo (Marta)" },
    { label: "İlham", value: "Brezilya Atlantik Ormanı ara papağanı" },
    { label: "Sıradaki Adım", value: "14–21 Aralık 2026 · Visa Ön Satışı (30 BRL'den)" },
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
    "Brezilya 2027'de yer alacak 32 takımın grup dağılımı 11 Aralık 2026 Cuma günü Rio de Janeiro'daki Modern Sanat Müzesi'nde (MAM Rio) kesinleşti. Ev sahibi Brezilya 24 Haziran 2027'de Maracanã'da Yeni Zelanda ile açılışı yaparken son şampiyon İspanya C, İngiltere B, ABD ve İsveç ise H Grubu'nda (8 Temmuz, Porto Alegre) eşleşti.",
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
  drawBoardHeading: "Resmi A–H Grupları Kesinleşti",
  drawBoardLead:
    "Yukarıdaki 32 sıra (A1–H4), 24 Haziran Brezilya – Yeni Zelanda Maracanã açılışı ve 8 Temmuz İsveç – ABD Porto Alegre maçı dahil 11 Aralık MAM Rio resmi kura sonuçlarını yansıtır.",
  drawGroupLabel: (g) => `${g} Grubu`,
  drawSlotPending: "Play-Off Yolu",
  drawPlayoffHeading: "Kıtalararası Play-Off Yollarının Grupları Belli Oldu (A, D ve E)",
  drawPlayoffBody:
    "23 Şubat – 6 Mart 2027 tek maçlık kıtalararası play-off finallerinin Dünya Kupası grupları 11 Aralık kurasıyla netleşti: Yol 1 Avusturya (#23) – El Salvador (#77) galibi A Grubu'na (A4, 4 Temmuz Brasília'da Brezilya rakibi) · Yol 2 Venezuela (#42) – Güney Afrika (#49) galibi D Grubu'na (D4; Kanada, Çin ve İtalya ile) · Yol 3 Haiti (#45) – Gana (#55) galibi E Grubu'na (E2; Almanya, Güney Kore ve Norveç ile) yerleşti.",
  drawCtaTeams: (c) => `Kesinleşen ${c} Takımı Gör`,
  drawCtaStadiums: "8 Stadyumun Tamamı",
  drawCtaTickets: "Bilet ve Seyahat Rehberi",
  drawFaqHeading: "Kura Hakkında Sık Sorulanlar",

  teamsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Brezilya",
  teamsH1: (c, t) => `Katılan Takımlar (${c} / ${t} Kesinleşti)`,
  teamsLeadBeforeLink: (c, _r) =>
    `11 Aralık 2026 itibarıyla ev sahibi Brezilya (A1), son şampiyon İspanya (C1) ve 11 doğrudan Avrupa temsilcisi (İngiltere, Hollanda, İsveç, İtalya, Norveç, İzlanda, İrlanda, Almanya, Fransa, Danimarka) dahil ${c} ülke kesinleşti ve `,
  teamsLeadLink: "11 Aralık Final Kurası",
  teamsLeadAfterLink: " ile tüm takımların resmi grupları belli oldu. Son 3 bilet (A Grubu A4, D Grubu D4 ve E Grubu E2) 23 Şubat – 6 Mart 2027 kıtalararası play-off finallerinde (Avusturya, El Salvador, Gana, Haiti, Güney Afrika, Venezuela) sahibini bulacak.",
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
    "Kıtalararası Play-Off Finalleri (23 Şubat – 6 Mart 2027) grup yerleşimleri: Yol 1 Avusturya (#23) – El Salvador (#77) → A Grubu (A4) · Yol 2 Venezuela (#42) – Güney Afrika (#49) → D Grubu (D4) · Yol 3 Haiti (#45) – Gana (#55) → E Grubu (E2).",
  teamsCtaTickets: "Bilet ve Brezilya Seyahat Rehberi →",

  stadiumsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · 24 Haziran – 25 Temmuz 2027",
  stadiumsH1: "Brezilya'daki 8 Resmi Turnuva Stadyumu",
  stadiumsLead: (cap) =>
    `Brezilya'nın 8 turnuva stadyumu toplam ${cap} koltuk kapasitesiyle dört bölgeye yayılıyor: Rio'daki Maracanã (24 Haz Brezilya – Yeni Zelanda Açılışı ve 25 Tem Finali), São Paulo Arena Itaquera (29 Haz Brezilya – Kuzey Kore ve Yarı Final), Brasília Mané Garrincha (4 Tem Yol 1 – Brezilya) ve Porto Alegre Beira-Rio (8 Tem İsveç – ABD) öne çıkıyor.`,
  stadiumsTableCaption: "Brezilya 2027 Stadyum Rehberi",
  colStadium: "Stadyum",
  colCity: "Ev Sahibi Şehir",
  colCapacity: "Kapasite",
  colRole: "Turnuva Rolü",
  pedigreeLabel: "Kadın futbolu geçmişi:",
  seatsLabel: "koltuk",
  stadiumsCtaDraw: "Resmi A–H Grupları",
  stadiumsCtaTeams: (c, t) => `Katılan Takımlar (${c}/${t})`,
};

const PT: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Visão Geral",
  subGroups: "Grupos e Tabela",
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
    `O Sorteio Final de 11 de dezembro no MAM Rio definiu todos os Grupos A–H: o Brasil estreia contra a Nova Zelândia em 24 de junho no Maracanã, a Espanha lidera o Grupo C, a Inglaterra encabeça o B e EUA x Suécia se enfrentam no Grupo H (8 jul, Porto Alegre). ${c} de ${t} seleções já estão garantidas, restando 3 vagas na repescagem de fev–mar 2027.`,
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
    `A primeira Copa do Mundo Feminina na América do Sul reúne 32 seleções e 64 jogos em 8 estádios brasileiros, abrindo em 24 de junho com Brasil x Nova Zelândia e encerrando em 25 de julho no Maracanã. Confira os Grupos A–H oficiais do sorteio de 11 de dezembro, as ${c} seleções confirmadas, a Pré-venda Visa (14–21 dez) e as 8 cidades-sede.`,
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
  hubConfirmedSub: "Atualizado em 11 de dezembro de 2026: Grupos A–H definidos no MAM Rio; restam apenas 3 vagas na repescagem mundial (fev–mar 2027).",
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
    "Apresentada por Marta na CCXP em São Paulo em 6 de dezembro de 2026, Zanara é uma arara colorida nativa da Mata Atlântica brasileira. Após o Sorteio Final de 11 de dezembro no MAM Rio, a venda de ingressos retorna com a Pré-venda Exclusiva Visa (14 a 21 dez).",
  hubMascotCtaDraw: "Grupos Oficiais A–H →",
  hubMascotCtaTickets: "Guia de Ingressos e Viagem →",
  hubMascotFacts: [
    { label: "Revelação", value: "6 dez 2026 · CCXP São Paulo (por Marta)" },
    { label: "Inspiração", value: "Arara nativa da Mata Atlântica brasileira" },
    { label: "Próxima Etapa", value: "14–21 dez 2026 · Pré-venda Visa (a partir de R$ 30)" },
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
    "As 32 vagas do Brasil 2027 foram distribuídas nos Grupos A–H na sexta-feira, 11 de dezembro de 2026, no Museu de Arte Moderna (MAM Rio). O Brasil estreia contra a Nova Zelândia em 24 de junho no Maracanã, depois enfrenta a Coreia do Norte em São Paulo (29 jun) e a Chave 1 em Brasília (4 jul), enquanto EUA x Suécia duelam no Grupo H em 8 de julho em Porto Alegre.",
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
  drawBoardHeading: "Grupos Oficiais A–H Confirmados",
  drawBoardLead:
    "Todas as 32 posições (A1–H4) acima refletem o sorteio oficial de 11 de dezembro no MAM Rio, incluindo a abertura Brasil x Nova Zelândia no Maracanã (24 jun) e Suécia x EUA em Porto Alegre (8 jul).",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Chave Repescagem",
  drawPlayoffHeading: "Chaves da Repescagem Mundial Sorteados nos Grupos A, D e E",
  drawPlayoffBody:
    "Os três confrontos únicos da repescagem mundial (23 fev – 6 mar 2027) já têm seus grupos definidos pelo sorteio de 11 dez: Chave 1 Áustria (#23) x El Salvador (#77) entra no Grupo A (A4, contra o Brasil em 4 jul em Brasília) · Chave 2 Venezuela (#42) x África do Sul (#49) entra no Grupo D (D4, com Canadá, China e Itália) · Chave 3 Haiti (#45) x Gana (#55) entra no Grupo E (E2, com Alemanha, Coreia do Sul e Noruega).",
  drawCtaTeams: (c) => `Ver Todas as ${c} Seleções`,
  drawCtaStadiums: "Explorar 8 Estádios",
  drawCtaTickets: "Ingressos e Viagem",
  drawFaqHeading: "Dúvidas sobre o Sorteio",
  teamsEyebrow: "Copa do Mundo Feminina 2027 · Brasil",
  teamsH1: (c, t) => `Seleções Classificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Atualizado em 11 de dezembro de 2026: ${c} seleções garantiram vaga direta e já conhecem seus grupos oficiais após o `,
  teamsLeadLink: "Sorteio Final de 11 de dezembro",
  teamsLeadAfterLink: " no MAM Rio. As últimas 3 vagas (Grupo A A4, Grupo D D4 e Grupo E E2) serão decididas na repescagem mundial em 23 fev – 6 mar 2027 (Áustria, El Salvador, Gana, Haiti, África do Sul e Venezuela).",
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
    "Repescagem mundial (23 fev – 6 mar 2027) posicionada em 11 dez: Chave 1 Áustria (#23) x El Salvador (#77) → Grupo A (A4) · Chave 2 Venezuela (#42) x África do Sul (#49) → Grupo D (D4) · Chave 3 Haiti (#45) x Gana (#55) → Grupo E (E2).",
  teamsCtaTickets: "Guia de Ingressos e Viagem →",
  stadiumsEyebrow: "Copa do Mundo Feminina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estádios Oficiais no Brasil",
  stadiumsLead: (cap) =>
    `As 8 arenas brasileiras somam ${cap} lugares em quatro regiões do país, lideradas pelo Estádio do Maracanã no Rio (Abertura Brasil x Nova Zelândia em 24 jun e Final em 25 jul), Arena Itaquera em São Paulo (Brasil x Coreia do Norte em 29 jun e Semifinal), Mané Garrincha em Brasília (Chave 1 x Brasil em 4 jul) e Beira-Rio em Porto Alegre (Suécia x EUA em 8 jul).`,
  stadiumsTableCaption: "Diretório de Estádios Brasil 2027",
  colStadium: "Estádio",
  colCity: "Cidade-Sede",
  colCapacity: "Capacidade",
  colRole: "Jogos-Chave",
  pedigreeLabel: "História no futebol feminino:",
  seatsLabel: "lugares",
  stadiumsCtaDraw: "Grupos Oficiais A–H",
  stadiumsCtaTeams: (c, t) => `Seleções (${c}/${t})`,
};

const ES: WwcCopy = {
  ...EN,
  navLabel: "Brasil 2027",
  subOverview: "Resumen",
  subGroups: "Grupos y Partidos",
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
    `El primer Mundial Femenino (Mundial Femenil 2027) en Sudamérica reúne a 32 selecciones y 64 partidos en 8 estadios de Brasil, abriendo el 24 de junio con Brasil vs. Nueva Zelanda y cerrando el 25 de julio en el Maracaná. Explora los Grupos A–H y el calendario completo tras el sorteo del 11 de diciembre, las ${c} clasificadas, la Preventa Visa (14–21 dic) y las 8 sedes.`,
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
  hubConfirmedSub: "Actualizado el 11 de diciembre de 2026: Grupos A–H sorteados en el MAM Río; solo quedan 3 plazas del repechaje (feb–mar 2027).",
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
    "Presentada por Marta el 6 de diciembre de 2026 en la CCXP de São Paulo, Zanara es una guacamaya de la Mata Atlántica brasileña. Tras participar en el Sorteo Final del 11 de diciembre en Río, la venta de boletos continúa con la Preventa Visa (14 al 21 dic).",
  hubMascotCtaDraw: "Grupos Oficiales A–H →",
  hubMascotCtaTickets: "Guía de Entradas y Viaje →",
  hubMascotFacts: [
    { label: "Presentación", value: "6 dic 2026 · CCXP São Paulo (por Marta)" },
    { label: "Inspiración", value: "Guacamaya de la Mata Atlántica de Brasil" },
    { label: "Próximo Hito", value: "14–21 dic 2026 · Preventa Visa (desde R$ 30)" },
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
    "Las 32 plazas de Brasil 2027 quedaron repartidas en los Grupos A–H el viernes 11 de diciembre de 2026 en el MAM Río. Brasil inaugura el torneo frente a Nueva Zelanda el 24 de junio en el Maracaná, España encabeza el Grupo C junto a Argentina, Colombia choca con Inglaterra en el B y EE. UU. se enfrenta a Suecia en el H (8 jul, Porto Alegre).",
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
  drawBoardHeading: "Grupos Oficiales A–H Confirmados",
  drawBoardLead:
    "Las 32 posiciones (A1–H4) reflejan el sorteo oficial del 11 de diciembre en el MAM Río, incluido el debut Brasil vs. Nueva Zelanda en el Maracaná (24 jun) y Suecia vs. EE. UU. en Porto Alegre (8 jul).",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Ruta Repechaje",
  drawPlayoffHeading: "Rutas del Repechaje Mundial Ubicadas en los Grupos A, D y E",
  drawPlayoffBody:
    "Las tres finales a partido único del repechaje mundial (23 feb – 6 mar 2027) ya conocen su grupo tras el sorteo del 11 dic: Ruta 1 Austria (#23) vs. El Salvador (#77) va al Grupo A (A4, contra Brasil el 4 jul en Brasilia) · Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) va al Grupo D (D4 con Canadá, China e Italia) · Ruta 3 Haití (#45) vs. Ghana (#55) va al Grupo E (E2 con Alemania, Corea del Sur y Noruega).",
  drawCtaTeams: (c) => `Ver las ${c} Clasificadas`,
  drawCtaStadiums: "Explorar los 8 Estadios",
  drawCtaTickets: "Entradas y Viaje",
  drawFaqHeading: "Preguntas sobre el Sorteo",
  teamsH1: (c, t) => `Selecciones Clasificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Actualizado el 11 de diciembre de 2026: ${c} selecciones clasificadas de forma directa ya conocen sus grupos oficiales tras el `,
  teamsLeadLink: "Sorteo Final del 11 de diciembre",
  teamsLeadAfterLink: " en el MAM Río. Las últimas 3 plazas (Grupo A A4, Grupo D D4 y Grupo E E2) se definen en el repechaje mundial del 23 feb – 6 mar 2027 (Austria, El Salvador, Ghana, Haití, Sudáfrica y Venezuela).",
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
    "Repechaje mundial (23 feb – 6 mar 2027) ubicado el 11 dic: Ruta 1 Austria (#23) vs. El Salvador (#77) → Grupo A (A4) · Ruta 2 Venezuela (#42) vs. Sudáfrica (#49) → Grupo D (D4) · Ruta 3 Haití (#45) vs. Ghana (#55) → Grupo E (E2).",
  teamsCtaTickets: "Guía de Entradas y Viaje →",
  stadiumsEyebrow: "Copa Mundial Femenina 2027 · 24 jun – 25 jul 2027",
  stadiumsH1: "8 Estadios Oficiales en Brasil",
  stadiumsLead: (cap) =>
    `Los 8 estadios brasileños suman ${cap} asientos en cuatro regiones del país, encabezados por el Estadio Maracaná en Río (Inauguración Brasil vs. Nueva Zelanda el 24 jun y Final el 25 jul), Arena Itaquera en São Paulo (Brasil vs. Corea del Norte el 29 jun y Semifinal), Mané Garrincha en Brasilia (4 jul) y Beira-Rio en Porto Alegre (Suecia vs. EE. UU. el 8 jul).`,
  stadiumsTableCaption: "Directorio de Estadios Brasil 2027",
  colStadium: "Estadio",
  colCity: "Ciudad Sede",
  colCapacity: "Capacidad",
  colRole: "Papel en el Torneo",
  pedigreeLabel: "Historia en el fútbol femenino:",
  seatsLabel: "asientos",
  stadiumsCtaDraw: "Grupos Oficiales A–H",
  stadiumsCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
};

const FR: WwcCopy = {
  ...EN,
  navLabel: "Brésil 2027",
  subOverview: "Aperçu",
  subGroups: "Groupes & Matchs",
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
    `Le tirage au sort du 11 décembre au MAM Rio a fixé les Groupes A–H officiels : le Brésil ouvre face à la Nouvelle-Zélande le 24 juin au Maracanã, la France hérite du Groupe F (Islande, Cameroun, Jamaïque), l'Espagne mène le Groupe C et États-Unis – Suède s'affrontent dans le Groupe H (8 juil., Porto Alegre). ${c} équipes sur ${t} sont qualifiées avant les 3 barrages de fév–mars 2027.`,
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
    `La première Coupe du Monde Féminine en Amérique du Sud réunit 32 équipes et 64 matchs dans 8 stades brésiliens, du match d'ouverture Brésil – Nouvelle-Zélande le 24 juin jusqu'à la Finale du 25 juillet au Maracanã. Découvrez les Groupes A–H officiels du 11 décembre, les ${c} qualifiées, la prévente Visa (14–21 déc.) et les 8 villes hôtes.`,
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
  hubConfirmedSub: "Mis à jour le 11 décembre 2026 : Groupes A–H tirés au MAM Rio ; il ne reste que 3 billets de barrages mondiaux (fév–mars 2027).",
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
    "Dévoilée par Marta le 6 décembre 2026 à la CCXP de São Paulo, Zanara est un ara coloré de la forêt atlantique brésilienne. Après le tirage du 11 décembre au MAM Rio, la billetterie reprend avec la prévente Visa (14 au 21 déc.).",
  hubMascotCtaDraw: "Groupes Officiels A–H →",
  hubMascotCtaTickets: "Billets & Guide Voyage Brésil →",
  hubMascotFacts: [
    { label: "Révélation", value: "6 déc. 2026 · CCXP São Paulo (par Marta)" },
    { label: "Inspiration", value: "Ara de la forêt atlantique brésilienne" },
    { label: "Prochaine Étape", value: "14–21 déc. 2026 · Prévente Visa (dès 30 BRL)" },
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
    "Les 32 places de Brésil 2027 ont été réparties dans les Groupes A–H vendredi 11 décembre 2026 au MAM Rio. Le Brésil ouvrira face à la Nouvelle-Zélande le 24 juin au Maracanã, la France hérite du Groupe F (Islande, Cameroun, Jamaïque) et Suède – États-Unis aura lieu le 8 juillet à Porto Alegre.",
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
  drawBoardHeading: "Groupes Officiels A–H Confirmés",
  drawBoardLead: "Les 32 positions (A1–H4) reflètent le tirage officiel du 11 décembre au MAM Rio, dont le match d'ouverture Brésil – Nouvelle-Zélande au Maracanã (24 juin) et Suède – États-Unis à Porto Alegre (8 juil.).",
  drawGroupLabel: (g) => `Groupe ${g}`,
  drawSlotPending: "Voie Barrage",
  drawPlayoffHeading: "Voies des Barrages Mondiaux Placées dans les Groupes A, D et E",
  drawPlayoffBody:
    "Les trois finales à match unique des barrages mondiaux (23 fév – 6 mars 2027) connaissent désormais leur groupe : Voie 1 Autriche (#23) – Salvador (#77) dans le Groupe A (A4, face au Brésil le 4 juil. à Brasília) · Voie 2 Venezuela (#42) – Afrique du Sud (#49) dans le Groupe D (D4 avec Canada, Chine, Italie) · Voie 3 Haïti (#45) – Ghana (#55) dans le Groupe E (E2 avec Allemagne, Corée du Sud, Norvège).",
  drawCtaTeams: (c) => `Voir les ${c} Qualifiées`,
  drawCtaStadiums: "Explorer les 8 Stades",
  drawCtaTickets: "Billets & Voyage",
  drawFaqHeading: "Questions sur le Tirage",
  teamsEyebrow: "Coupe du Monde Féminine 2027 · Brésil",
  teamsH1: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Mis à jour le 11 décembre 2026 : ${c} nations directement qualifiées connaissent désormais leur groupe officiel après le `,
  teamsLeadLink: "Tirage Final du 11 décembre",
  teamsLeadAfterLink: " au MAM Rio. Les 3 dernières places (Groupe A A4, Groupe D D4 et Groupe E E2) seront attribuées aux barrages mondiaux du 23 fév – 6 mars 2027 (Autriche, Salvador, Ghana, Haïti, Afrique du Sud, Venezuela).",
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
    "Barrages mondiaux (23 fév – 6 mars 2027) placés le 11 déc. : Voie 1 Autriche (#23) – Salvador (#77) → Groupe A (A4) · Voie 2 Venezuela (#42) – Afrique du Sud (#49) → Groupe D (D4) · Voie 3 Haïti (#45) – Ghana (#55) → Groupe E (E2).",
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
  stadiumsCtaDraw: "Groupes Officiels A–H",
  stadiumsCtaTeams: (c, t) => `Équipes (${c}/${t})`,
};

const DE: WwcCopy = {
  ...EN,
  navLabel: "Brasilien 2027",
  subOverview: "Übersicht",
  subGroups: "Gruppen & Spiele",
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
    `Die Auslosung am 11. Dezember im MAM Rio hat alle Gruppen A–H festgelegt: Brasilien eröffnet am 24. Juni im Maracanã gegen Neuseeland, Deutschland trifft in Gruppe E auf Norwegen, Südkorea & Pfad 3, Spanien führt Gruppe C an und die USA spielen in Gruppe H gegen Schweden (8. Juli, Porto Alegre). ${c} von ${t} Teams stehen fest; 3 Plätze folgen in den Playoffs (Feb–März 2027).`,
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
    `Die erste Frauen-WM in Südamerika bringt 32 Teams und 64 Spiele in 8 brasilianische Stadien — vom Eröffnungsspiel Brasilien – Neuseeland am 24. Juni bis zum Finale am 25. Juli im Maracanã. Entdecke die offiziellen Gruppen A–H vom 11. Dezember, alle ${c} qualifizierten Teams, den Visa-Vorverkauf (14.–21. Dez.) und die 8 Spielorte.`,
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
  hubConfirmedSub: "Stand 11. Dezember 2026: Offizielle Gruppen A–H im MAM Rio gelost; nur noch 3 globale Playoff-Plätze (Feb–März 2027) offen.",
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
    "Am 6. Dezember 2026 von Marta auf der CCXP in São Paulo vorgestellt: Zanara ist ein farbenfroher Ara aus Brasiliens Atlantischem Regenwald. Nach der Auslosung am 11. Dezember im MAM Rio startet vom 14.–21. Dezember der exklusive Visa-Vorverkauf.",
  hubMascotCtaDraw: "Offizielle Gruppen A–H →",
  hubMascotCtaTickets: "Tickets & Brasilien-Guide →",
  hubMascotFacts: [
    { label: "Vorstellung", value: "6. Dez. 2026 · CCXP São Paulo (durch Marta)" },
    { label: "Vorbild", value: "Ara aus Brasiliens Atlantischem Regenwald" },
    { label: "Nächste Phase", value: "14.–21. Dez. 2026 · Visa-Vorverkauf (ab 30 BRL)" },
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
    "Alle 32 Startplätze für Brasilien 2027 wurden am Freitag, 11. Dezember 2026 im MAM Rio in die Gruppen A–H gelost. Brasilien eröffnet am 24. Juni im Maracanã gegen Neuseeland, Deutschland spielt in Gruppe E gegen Norwegen, Südkorea & Pfad 3, und Schweden trifft am 8. Juli in Porto Alegre auf die USA.",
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
  drawBoardHeading: "Offizielle Gruppen A–H bestätigt",
  drawBoardLead: "Alle 32 Positionen (A1–H4) oben zeigen das offizielle Ergebnis vom 11. Dezember im MAM Rio, inkl. Eröffnung Brasilien – Neuseeland (24. Juni, Maracanã) und Schweden – USA (8. Juli, Porto Alegre).",
  drawGroupLabel: (g) => `Gruppe ${g}`,
  drawSlotPending: "Playoff-Pfad",
  drawPlayoffHeading: "Globale Playoff-Pfade in die Gruppen A, D & E gelost",
  drawPlayoffBody:
    "Die drei Einzel-Endspiele der globalen Playoffs (23. Feb – 6. März 2027) wurden am 11. Dez. festen WM-Gruppen zugeteilt: Pfad 1 Österreich (#23) – El Salvador (#77) geht in Gruppe A (A4, am 4. Juli in Brasília gegen Brasilien) · Pfad 2 Venezuela (#42) – Südafrika (#49) in Gruppe D (D4 mit Kanada, China, Italien) · Pfad 3 Haiti (#45) – Ghana (#55) in Gruppe E (E2 mit Deutschland, Südkorea, Norwegen).",
  drawCtaTeams: (c) => `Alle ${c} Qualifizierten ansehen`,
  drawCtaStadiums: "8 WM-Stadien entdecken",
  drawCtaTickets: "Tickets & Reise",
  drawFaqHeading: "Häufige Fragen zur Auslosung",
  teamsEyebrow: "FIFA Frauen-WM 2027 · Brasilien",
  teamsH1: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `Stand 11. Dezember 2026: ${c} direkt qualifizierte Nationen kennen nach der `,
  teamsLeadLink: "Gruppenauslosung am 11. Dezember",
  teamsLeadAfterLink: " im MAM Rio ihre offiziellen WM-Gruppen. Die letzten 3 Plätze (Gruppe A A4, Gruppe D D4, Gruppe E E2) fallen in den globalen Playoffs vom 23. Feb – 6. März 2027 (Österreich, El Salvador, Ghana, Haiti, Südafrika, Venezuela).",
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
    "Globale Playoffs (23. Feb – 6. März 2027) am 11. Dez. zugelost: Pfad 1 Österreich (#23) – El Salvador (#77) → Gruppe A (A4) · Pfad 2 Venezuela (#42) – Südafrika (#49) → Gruppe D (D4) · Pfad 3 Haiti (#45) – Ghana (#55) → Gruppe E (E2).",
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
  stadiumsCtaDraw: "Offizielle Gruppen A–H",
  stadiumsCtaTeams: (c, t) => `Qualifizierte Teams (${c}/${t})`,
};

const AR: WwcCopy = {
  ...EN,
  navLabel: "البرازيل 2027",
  subOverview: "نظرة عامة",
  subGroups: "المجموعات والجدول",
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
    `اكتملت قرعة 11 ديسمبر 2026 في ريو دي جانيرو واعُتمدت المجموعات الرسمية A–H: تفتتح البرازيل البطولة أمام نيوزيلندا يوم 24 يونيو في ماراكانا، وجاء المغرب مع إنجلترا في B، والجزائر مع اليابان وهولندا في G، وأمريكا مع السويد في H (8 يوليو، بورتو أليغري). تأهل ${c} من ${t} منتخباً وتُحسم المقاعد الـ3 الأخيرة في ملحق فبراير–مارس 2027.`,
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
    `تستضيف البرازيل أول كأس عالم للسيدات في أمريكا الجنوبية بمشاركة 32 منتخباً و64 مباراة عبر 8 ملاعب، بدءاً من افتتاح البرازيل ونيوزيلندا يوم 24 يونيو وحتى النهائي يوم 25 يوليو في ماراكانا. استعرض المجموعات الرسمية A–H لقرعة 11 ديسمبر، والمنتخبات الـ ${c} المتأهلة، والبيع المسبق لحاملي Visa (14–21 ديسمبر).`,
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
  hubConfirmedSub: "تحديث 11 ديسمبر 2026: اكتملت قرعة المجموعات الرسمية A–H في ريو؛ تتبقى 3 مقاعد فقط عبر ملحق فبراير–مارس 2027.",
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
    "كشفت الأسطورة البرازيلية مارتا في 6 ديسمبر 2026 بساو باولو عن التميمة الرسمية زانارا، ببغاء مكاو ملون من غابات البرازيل الأطلسية. وبعد حفل قرعة 11 ديسمبر في ريو، ينطلق البيع المسبق لحاملي Visa من 14 إلى 21 ديسمبر.",
  hubMascotCtaDraw: "المجموعات الرسمية A–H ←",
  hubMascotCtaTickets: "دليل التذاكر والسفر للبرازيل ←",
  hubMascotFacts: [
    { label: "الكشف الرسمي", value: "6 ديسمبر 2026 · ساو باولو (بمشاركة مارتا)" },
    { label: "الإلهام", value: "ببغاء مكاو من غابات البرازيل الأطلسية" },
    { label: "المرحلة التالية", value: "14–21 ديسمبر 2026 · بيع Visa المسبق (من 30 ريالاً)" },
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
    "توزعت المنتخبات الـ32 في البرازيل 2027 على المجموعات الرسمية A–H يوم الجمعة 11 ديسمبر 2026 في متحف الفن الحديث (MAM Rio): تفتتح البرازيل البطولة ضد نيوزيلندا يوم 24 يونيو في ماراكانا، وجاء المغرب مع إنجلترا في B، والجزائر مع اليابان وهولندا في G، وتلتقي السويد وأمريكا يوم 8 يوليو في بورتو أليغري.",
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
  drawBoardHeading: "اعتماد المجموعات الرسمية A–H",
  drawBoardLead: "تعكس جميع المراكز الـ32 (A1–H4) أعلاه نتائج قرعة 11 ديسمبر الرسمية في ريو، بما فيها افتتاح البرازيل ونيوزيلندا في ماراكانا (24 يونيو) وقمة السويد وأمريكا في بورتو أليغري (8 يوليو).",
  drawGroupLabel: (g) => `المجموعة ${g}`,
  drawSlotPending: "مسار الملحق",
  drawPlayoffHeading: "توزيع مسارات الملحق العالمي على المجموعات A وD وE",
  drawPlayoffBody:
    "تحددت مجموعات المباريات الفاصلة للملحق العالمي (23 فبراير – 6 مارس 2027) في قرعة 11 ديسمبر: المسار 1 النمسا (#23) ضد السلفادور (#77) يدخل المجموعة A (A4، أمام البرازيل يوم 4 يوليو في برازيليا) · المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49) في المجموعة D (D4 مع كندا والصين وإيطاليا) · المسار 3 هايتي (#45) ضد غانا (#55) في المجموعة E (E2 مع ألمانيا وكوريا الجنوبية والنرويج).",
  drawCtaTeams: (c) => `عرض المنتخبات الـ ${c} المتأهلة`,
  drawCtaStadiums: "استكشف الملاعب الثمانية",
  drawCtaTickets: "التذاكر والسفر",
  drawFaqHeading: "أسئلة حول القرعة",
  teamsEyebrow: "كأس العالم للسيدات 2027 · البرازيل",
  teamsH1: (c, t) => `المنتخبات المتأهلة (${c} من ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `تحديث 11 ديسمبر 2026: تأهل ${c} منتخباً بشكل مباشر وتحددت مجموعاتها الرسمية بعد `,
  teamsLeadLink: "قرعة 11 ديسمبر النهائية",
  teamsLeadAfterLink: " في ريو دي جانيرو. وتُحسم المقاعد الثلاثة الأخيرة (المجموعة A المركز A4، والمجموعة D المركز D4، والمجموعة E المركز E2) عبر الملحق العالمي في 23 فبراير – 6 مارس 2027 (النمسا، السلفادور، غانا، هايتي، جنوب أفريقيا، فنزويلا).",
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
    "توزيع الملحق العالمي (23 فبراير – 6 مارس 2027) في قرعة 11 ديسمبر: المسار 1 النمسا (#23) ضد السلفادور (#77) ← المجموعة A (A4) · المسار 2 فنزويلا (#42) ضد جنوب أفريقيا (#49) ← المجموعة D (D4) · المسار 3 هايتي (#45) ضد غانا (#55) ← المجموعة E (E2).",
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
  stadiumsCtaDraw: "المجموعات الرسمية A–H",
  stadiumsCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
};

const JA: WwcCopy = {
  ...EN,
  navLabel: "2027 ブラジル",
  subOverview: "概要",
  subGroups: "グループ＆日程",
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
    `2026年12月11日にリオのMAM Rioで公式グループA〜Hが決定：開幕戦は6月24日マラカナンでブラジル対ニュージーランド、日本（なでしこジャパン）はG組（メキシコ・オランダ・アルジェリア）、H組ではアメリカ対スウェーデン（7月8日ポルト・アレグレ）が実現。${t}枠中${c}カ国が確定し、残り3枠は2〜3月の大陸間POで決まります。`,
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
    `南米初開催のFIFA女子ワールドカップは32カ国・全64試合をブラジル8スタジアムで開催（6月24日の開幕戦ブラジル対ニュージーランドと7月25日の決勝はマラカナン）。12月11日確定の公式グループA〜H、決定済み${c}カ国、12月14〜21日Visa先行販売情報を網羅。`,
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
  hubConfirmedSub: "2026年12月11日更新：MAM Rioで公式グループA〜Hが確定。残り3枠は2027年2〜3月の大陸間プレーオフで決定。",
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
    "2026年12月6日にサンパウロCCXPでマルタによってお披露目されたザナラ（Zanara）は、ブラジル大西洋岸森林の鮮やかなコンゴウインコ。12月11日リオ抽選会を経て、12月14日〜21日にVisa先行販売が実施されます。",
  hubMascotCtaDraw: "公式グループA–H →",
  hubMascotCtaTickets: "チケット＆ブラジル旅行ガイド →",
  hubMascotFacts: [
    { label: "発表日", value: "2026年12月6日 · サンパウロCCXP（マルタ登壇）" },
    { label: "モチーフ", value: "ブラジル大西洋岸森林のコンゴウインコ" },
    { label: "次のステップ", value: "2026年12月14〜21日 · Visa先行販売（30レアル〜）" },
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
    "2026年12月11日(金)、リオの現代美術館（MAM Rio）で全32枠のグループA〜Hが確定しました。開催国ブラジルは6月24日にマラカナンでニュージーランドと開幕戦、なでしこジャパンはグループG（メキシコ・オランダ・アルジェリア）、グループHではスウェーデン対アメリカ（7月8日ポルト・アレグレ）が行われます。",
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
  drawBoardHeading: "公式グループ A–H 確定",
  drawBoardLead: "上記32枠（A1〜H4）は12月11日MAM Rio抽選会の公式結果（6/24マラカナン開幕戦ブラジル対NZ、7/8ポルト・アレグレのスウェーデン対アメリカ含む）を反映しています。",
  drawGroupLabel: (g) => `グループ ${g}`,
  drawSlotPending: "大陸間PO枠",
  drawPlayoffHeading: "大陸間プレーオフ3枠はグループA・D・Eに配置",
  drawPlayoffBody:
    "一発勝負の大陸間プレーオフ決勝（2027年2月23日〜3月6日）の本大会グループが12月11日抽選で決定：パス1 オーストリア（23位）vs エルサルバドル（77位）はグループA（A4、7/4ブラジリアでブラジル戦）・パス2 ベネズエラ（42位）vs 南アフリカ（49位）はグループD（D4、カナダ・中国・イタリアと同組）・パス3 ハイチ（45位）vs ガーナ（55位）はグループE（E2、ドイツ・韓国・ノルウェーと同組）。",
  drawCtaTeams: (c) => `決定済み${c}カ国を見る`,
  drawCtaStadiums: "8スタジアムを見る",
  drawCtaTickets: "チケット＆旅行ガイド",
  drawFaqHeading: "抽選会に関するFAQ",
  teamsEyebrow: "2027 FIFA 女子ワールドカップ · ブラジル",
  teamsH1: (c, t) => `出場決定チーム (${c} / ${t})`,
  teamsLeadBeforeLink: (c, _r) =>
    `2026年12月11日更新：直接出場確定${c}カ国の全グループが`,
  teamsLeadLink: "12月11日の組み合わせ抽選会",
  teamsLeadAfterLink: "（MAM Rio）で確定しました。残り3枠（A組A4・D組D4・E組E2）は2027年2月23日〜3月6日の大陸間PO（オーストリア、エルサルバドル、ガーナ、ハイチ、南アフリカ、ベネズエラ）で決定します。",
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
    "大陸間PO最終ラウンド（2027年2月23日〜3月6日）配置先：パス1 オーストリア（23位）vs エルサルバドル（77位）→ A組（A4）・パス2 ベネズエラ（42位）vs 南アフリカ（49位）→ D組（D4）・パス3 ハイチ（45位）vs ガーナ（55位）→ E組（E2）。",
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
  stadiumsCtaDraw: "公式グループA–H",
  stadiumsCtaTeams: (c, t) => `出場国 (${c}/${t})`,
};

const DICT: Record<Lang, WwcCopy> = { en: EN, tr: TR, pt: PT, es: ES, fr: FR, de: DE, ar: AR, ja: JA };

export function getWwcCopy(lang: Lang): WwcCopy {
  return DICT[lang] ?? EN;
}
