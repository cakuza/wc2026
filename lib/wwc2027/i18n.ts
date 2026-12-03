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
  crumbHome: string;
  crumbHub: string;
  crumbDraw: string;
  crumbTeams: string;
  crumbStadiums: string;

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
  crumbHome: "Home",
  crumbHub: "2027 Women's World Cup",
  crumbDraw: "Final Draw",
  crumbTeams: "Qualified Teams",
  crumbStadiums: "Host Stadiums",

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
    `The Final Draw is Friday, December 11, 2026 at MAM Rio in Rio de Janeiro (live on FIFA+). ${c} of ${t} teams are already locked in — including Brazil, Spain, USA, Canada, Germany, France, and Japan — with 7 European spots decided December 5. The full 64-match schedule and local kickoff times unlock right after the draw.`,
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
  hubH1: "2027 FIFA Women's World Cup Brazil",
  hubLead: (c) =>
    `South America's first FIFA Women's World Cup brings 32 teams and 64 matches to 8 Brazilian stadiums, opening and concluding at Rio de Janeiro's Estádio do Maracanã. Track the December 11, 2026 Final Draw (live on FIFA+), all ${c} confirmed qualifiers, and the 8 host cities below — with the full 64-match schedule unlocking immediately after the draw.`,
  statTeams: "Teams",
  statTeamsSub: "Confirmed so far",
  statFormat: "Groups & Format",
  statFormatSub: "Top 2 to Round of 16",
  statMatches: "Total Matches",
  statMatchesSub: "Schedule unlocks Dec 11",
  statVenues: "Host Venues",
  statVenuesSub: "Across 8 Brazil cities",
  hubCdDrawLabel: "Final Group Stage Draw · MAM Rio (Dec 11, 2026)",
  hubCdDrawExpired: "Final Draw Completed",
  hubCdOpenerLabel: "Opening Match · Maracanã (Jun 24, 2027)",
  hubCdOpenerExpired: "Tournament Underway in Brazil",
  hubFormatHeading: "Clean 32-Team Format (Unlike 2026's 48-Team Bracket)",
  hubFormatLink: "See Draw Rules & Pots →",
  hubFormatBody:
    "Brazil 2027 stays with 32 nations in 8 groups of 4 and 64 total matches. The top two teams from each group advance directly to the Round of 16 — no Round of 32 and no third-place cutoff table to decode.",
  hubConfirmedHeading: (c, t) => `Confirmed Teams (${c} of ${t})`,
  hubConfirmedSub: "Updated December 3, 2026. Seven European play-off spots lock December 5, 2026.",
  hubConfirmedLink: "Search Teams & Dec 5 Play-Offs →",
  hubMilestonesHeading: "Road to Brazil 2027 — Key Dates",
  hubStadiumsHeading: "8 Official Host Cities & Stadiums",
  hubStadiumsSub: "Spanning Brazil from Porto Alegre to Fortaleza — anchored by the Maracanã and Arena Itaquera.",
  hubStadiumsLink: "Explore All 8 Stadiums →",
  hubCapacityLabel: "Capacity:",
  hubRemainingHeading: "Remaining 10 Spots to Fill",
  hubRemainingLink: "See All 8 UEFA Dec 5 Ties →",
  hubSpotsRemaining: (n) => `${n} spot${n > 1 ? "s" : ""} remaining`,
  hubFaqHeading: "Frequently Asked Questions",

  tagHostGroupA: "Host · Group A",
  tagDefendingChamp: "Defending champions",
  tagDebut: "World Cup debut",
  tagQualified: "Qualified",
  tagFourTime: "4× World Cup winners",
  tagTwoTime: "2× World Cup winners",
  tag2011Winners: "2011 World Cup winners",

  drawEyebrow: "2027 FIFA Women's World Cup · Rio de Janeiro",
  drawH1: "Final Group Stage Draw — December 11, 2026",
  drawLead:
    "All 32 nations for Brazil 2027 will be placed into 8 groups of 4 (Groups A–H) on Friday, December 11, 2026 at the Museum of Modern Art (MAM Rio), Rio de Janeiro, unlocking the full 64-match fixture calendar immediately afterward.",
  drawCdLabel: "Time Until Final Draw",
  drawCdExpired: "Draw Ceremony Underway / Complete",
  drawWatchHeading: "How to Watch Live",
  drawWatchBody:
    "Stream the ceremony live and free worldwide on FIFA+ (website and mobile/TV apps). Regional FIFA broadcast partners will also carry live coverage across the Americas, Europe, and Asia-Pacific.",
  drawTimesHeading: "Draw Start Times Worldwide",
  drawTimesNote: "BRT = Brasília Time (UTC-3), Rio de Janeiro local time.",
  drawRulesHeading: "Draw Procedure & Confederation Separation Rules",
  drawRules: [
    { title: "Host pre-assignment:", body: "Brazil are automatically placed in Pot 1, Group A (Position A1) so they kick off the tournament at the Maracanã on June 24, 2027." },
    { title: "Sequential pot emptying:", body: "FIFA empties Pot 1 first (placing the other seven top seeds into Groups B–H), then empties Pots 2, 3, and 4 in order." },
    { title: "One team per confederation (UEFA max 2):", body: "No group may contain more than one nation from the same regional confederation — except Europe (UEFA), which can place up to two teams in the same group." },
    { title: "Pot 4 global play-off placeholders:", body: "The three February–March 2027 play-off winners are drawn as Pot 4 placeholders, respecting regional separation rules for the confederations represented in each play-off path." },
  ],
  drawPotsHeading: "How the 4 Seeding Pots Work",
  drawPotsLead:
    "Official pots lock on Monday, December 7, 2026 using the FIFA/Coca-Cola Women's World Ranking — two days after UEFA Round 2 play-offs finish and lock 29 of 32 nations.",
  drawPots: [
    { pot: "Pot 1 (8 Teams)", rule: "Host Brazil (locked in Group A, Position A1) plus the 7 highest-ranked qualified teams on the December 7 FIFA Women's World Ranking." },
    { pot: "Pot 2 (8 Teams)", rule: "The next 8 highest-ranked confirmed qualifiers on the December 7 ranking." },
    { pot: "Pot 3 (8 Teams)", rule: "Ranks 16–23 among the non-host qualified teams on the December 7 ranking." },
    { pot: "Pot 4 (8 Teams)", rule: "The 5 lowest-ranked confirmed qualifiers plus 3 placeholders for the winners of the Feb 23 – Mar 6, 2027 global play-off tournament." },
  ],
  drawProjectedHeading: "Projected Pot 1 Watchlist",
  drawProjectedBadge: "Projected · Locks Dec 7",
  drawProjectedLead: "Based on late-2026 FIFA Women's World Rankings ahead of the December 5 UEFA second legs and official December 7 ranking publication.",
  drawBoardHeading: "Groups A–H Draw Board",
  drawBoardLead: "Host Brazil are pre-placed in Group A (Position A1). All remaining 31 positions will populate live following the December 11 ceremony.",
  drawGroupLabel: (g) => `Group ${g}`,
  drawSlotPending: "Drawn Dec 11",
  drawPlayoffHeading: "One Day Earlier: Global Play-Off Draw (Dec 10)",
  drawPlayoffBody:
    "On Thursday, December 10, 2026 at 11:00 AM BRT (9:00 AM ET / 2:00 PM GMT), FIFA conducts the draw for the final phase of the global Play-Off Tournament (February 23 – March 6, 2027). The 3 winners fill the three Pot 4 play-off placeholders drawn into Groups A–H on December 11.",
  drawCtaTeams: (c) => `See All ${c} Confirmed Teams`,
  drawCtaStadiums: "Explore 8 Host Stadiums",
  drawFaqHeading: "Draw FAQ",

  teamsEyebrow: "2027 FIFA Women's World Cup · Brazil",
  teamsH1: (c, t) => `Qualified Teams (${c} of ${t} Confirmed)`,
  teamsLeadBeforeLink: (c, r) =>
    `Updated December 3, 2026: ${c} nations have booked their ticket to Brazil — including hosts Brazil, defending champions Spain, and all four CONCACAF qualifiers (USA, Canada, Jamaica, Mexico). ${r} places remain: 7 direct European spots finish on December 5, 2026 ahead of the `,
  teamsLeadLink: "December 11 Final Draw",
  teamsLeadAfterLink: ", and the final 3 spots are won in the February–March 2027 global play-offs.",
  filterHeading: "Check Your Country's Status",
  filterSub: "Search any confirmed nation, Dec 5 UEFA play-off team, or global play-off contender.",
  filterPlaceholder: "e.g. England, USA, Sweden, Spain...",
  filterQuickCheck: "Quick check:",
  filterClear: "Clear",
  filterNoMatch: (q) => `No active 2027 qualifier or play-off contender matched "${q}".`,
  statusQualified: "Qualified",
  statusUefaPlayoff: "Dec 5 UEFA Play-Off",
  statusGlobalPlayoff: "Global Play-Offs",
  uefaHeading: "Dec 5 UEFA Round 2 Play-Offs (7 Direct Spots)",
  uefaLead:
    "First legs were played December 1; decisive second legs kick off Saturday, December 5, 2026. The 7 highest-ranked aggregate winners qualify directly for Brazil 2027; the 8th winner enters the global play-offs.",
  uefaBadge: "8 Two-Legged Ties",
  uefaFirstLeg: "1st leg (Dec 1):",
  uefaSecondLeg: "2nd leg:",
  tableCaption: "2027 Slot Allocation by Region (32 Total)",
  colConfed: "Confederation",
  colRegion: "Region",
  colSlots: "Slots",
  colConfirmed: "Confirmed",
  colStatusDate: "Status / Date",
  confirmedByRegionHeading: "All Confirmed Nations by Region",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmed · ${d}`,
  playoffPathwayLabel: "Teams in play-off pathway:",

  stadiumsEyebrow: "2027 FIFA Women's World Cup · June 24 – July 25, 2027",
  stadiumsH1: "8 Official Brazil Host Stadiums",
  stadiumsLead: (cap) =>
    `Brazil's 8 host arenas span ${cap} combined seats across every region of the country, anchored by Estádio do Maracanã in Rio de Janeiro (Opening Match & Final) and Arena Itaquera in São Paulo (Semi-final & Third-place Match). Exact match assignments per stadium unlock right after the December 11 Final Draw.`,
  stadiumsTableCaption: "Brazil 2027 Host Stadium Directory",
  colStadium: "Stadium",
  colCity: "Host City",
  colCapacity: "Capacity",
  colRole: "Key Tournament Role",
  pedigreeLabel: "Women's football pedigree:",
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
  crumbHome: "Ana Sayfa",
  crumbHub: "2027 Kadınlar Dünya Kupası",
  crumbDraw: "Final Kurası",
  crumbTeams: "Katılan Takımlar",
  crumbStadiums: "Ev Sahibi Stadyumlar",

  cdDays: "Gün",
  cdHours: "Saat",
  cdMin: "Dk",
  cdYourTime: "Senin saatinle:",
  cdInYourTz: "Senin saat diliminde:",
  cdFallbackHint: "13:30 Rio (BRT) · 19:30 İstanbul (TRT) · 16:30 Londra",

  spotBadge: "Sıradaki Dünya Kupası",
  spotMeta: "Brezilya · 24 Haziran – 25 Temmuz 2027",
  spotTitle: "2027 FIFA Kadınlar Dünya Kupası Brezilya",
  spotDesc: (c, t) =>
    `Final Kurası 11 Aralık 2026 Cuma günü Rio de Janeiro'daki MAM Rio'da (FIFA+ canlı yayınıyla) çekiliyor. Brezilya, İspanya, ABD, Kanada, Almanya, Fransa ve Japonya dahil ${c}/${t} takım kesinleşti; 7 Avrupa bileti 5 Aralık'ta belli oluyor. 64 maçlık tam fikstür ve yerel saatler kuradan hemen sonra açılacak.`,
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
    `Güney Amerika'daki ilk FIFA Kadınlar Dünya Kupası, 32 takımı ve 64 maçı Brezilya'nın 8 ikonik stadyumuna taşıyor; açılış ve final maçları Rio de Janeiro'daki Maracanã'da oynanacak. 11 Aralık 2026 Final Kurası'nı (FIFA+ canlı), kesinleşen ${c} takımı ve 8 ev sahibi şehri aşağıdan takip edebilirsin.`,
  statTeams: "Takımlar",
  statTeamsSub: "Şu ana kadar kesinleşen",
  statFormat: "Gruplar & Format",
  statFormatSub: "İlk 2 Son 16'ya çıkar",
  statMatches: "Toplam Maç",
  statMatchesSub: "Fikstür 11 Aralık'ta açılır",
  statVenues: "Ev Sahibi Stat",
  statVenuesSub: "Brezilya'da 8 şehir",
  hubCdDrawLabel: "Final Grup Kurası · MAM Rio (11 Aralık 2026)",
  hubCdDrawExpired: "Final Kurası Tamamlandı",
  hubCdOpenerLabel: "Açılış Maçı · Maracanã (24 Haziran 2027)",
  hubCdOpenerExpired: "Brezilya'da Turnuva Başladı",
  hubFormatHeading: "Sade 32 Takımlı Format (2026'daki 48 Takımlı Yapıdan Farklı)",
  hubFormatLink: "Kura Kuralları & Torbalar →",
  hubFormatBody:
    "Brezilya 2027, 8 grupta 4'er takımlı klasik 32 takım ve 64 maç formatını koruyor. Her gruptan ilk iki takım doğrudan Son 16'ya yükselir — Son 32 turu veya en iyi üçüncüler hesaplaması yok.",
  hubConfirmedHeading: (c, t) => `Kesinleşen Takımlar (${c} / ${t})`,
  hubConfirmedSub: "3 Aralık 2026 güncel. 7 Avrupa play-off bileti 5 Aralık 2026'da kesinleşiyor.",
  hubConfirmedLink: "Ülke Ara & 5 Aralık Play-Off Maçları →",
  hubMilestonesHeading: "Brezilya 2027 Yolculuğu — Kritik Tarihler",
  hubStadiumsHeading: "8 Resmi Ev Sahibi Şehir ve Stadyum",
  hubStadiumsSub: "Porto Alegre'den Fortaleza'ya tüm Brezilya — merkezinde Maracanã ve Arena Itaquera var.",
  hubStadiumsLink: "8 Stadyumun Tamamını Gör →",
  hubCapacityLabel: "Kapasite:",
  hubRemainingHeading: "Kalan 10 Kontenjan Nasıl Dolacak?",
  hubRemainingLink: "5 Aralık UEFA Play-Off Eşleşmeleri →",
  hubSpotsRemaining: (n) => `${n} kontenjan kaldı`,
  hubFaqHeading: "Sık Sorulan Sorular",

  tagHostGroupA: "Ev Sahibi · A Grubu",
  tagDefendingChamp: "Son şampiyon",
  tagDebut: "İlk Dünya Kupası",
  tagQualified: "Katılmaya hak kazandı",
  tagFourTime: "4 kez Dünya Şampiyonu",
  tagTwoTime: "2 kez Dünya Şampiyonu",
  tag2011Winners: "2011 Dünya Şampiyonu",

  drawEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Rio de Janeiro",
  drawH1: "Final Grup Kurası — 11 Aralık 2026",
  drawLead:
    "Brezilya 2027'de mücadele edecek 32 ülke, 11 Aralık 2026 Cuma günü Rio de Janeiro'daki Modern Sanat Müzesi'nde (MAM Rio) 4'erli 8 gruba (A–H) ayrılacak ve 64 maçlık tam fikstür hemen ardından açıklanacak.",
  drawCdLabel: "Final Kurasına Kalan Süre",
  drawCdExpired: "Kura Töreni Başladı / Tamamlandı",
  drawWatchHeading: "Canlı Nasıl İzlenir?",
  drawWatchBody:
    "Kura töreni tüm dünyada FIFA+ (web sitesi, mobil ve TV uygulamaları) üzerinden canlı ve ücretsiz yayınlanacak. Bölgesel resmi FIFA yayıncıları da canlı ekran getirecek.",
  drawTimesHeading: "Dünya Geneli Kura Saatleri",
  drawTimesNote: "BRT = Brezilya Saati (UTC-3), Rio de Janeiro yerel saati.",
  drawRulesHeading: "Kura Prosedürü ve Konfederasyon Kuralları",
  drawRules: [
    { title: "Ev sahibi ayrıcalığı:", body: "Brezilya otomatik olarak 1. Torba ve A Grubu A1 pozisyonuna yerleşir; 24 Haziran 2027'de Maracanã'da açılış maçını oynar." },
    { title: "Sıralı torba çekimi:", body: "FIFA önce 1. Torba'yı boşaltır (diğer 7 seri başı B–H gruplarına yerleşir), ardından sırasıyla 2., 3. ve 4. torbalar çekilir." },
    { title: "Aynı konfederasyondan en fazla 1 takım (UEFA hariç):", body: "Aynı grupta aynı kıtadan iki takım bulunamaz; yalnızca Avrupa (UEFA) temsilcilerinden bir grupta en fazla 2 takım yer alabilir." },
    { title: "4. Torba global play-off yer tutucuları:", body: "Şubat–Mart 2027 global play-off'larından gelecek 3 kazanan, 11 Aralık kurasında 4. Torba'da yer tutucu olarak çekilir." },
  ],
  drawPotsHeading: "4 Seri Başı Torbası Nasıl Oluşuyor?",
  drawPotsLead:
    "Resmi torbalar 7 Aralık 2026 Pazartesi günü yayınlanacak FIFA Kadınlar Dünya Sıralaması ile kesinleşir (5 Aralık UEFA play-off finallerinden iki gün sonra).",
  drawPots: [
    { pot: "1. Torba (8 Takım)", rule: "Ev sahibi Brezilya (A1 sabit) ve 7 Aralık FIFA sıralamasındaki en yüksek 7 takım." },
    { pot: "2. Torba (8 Takım)", rule: "7 Aralık sıralamasında takip eden sonraki 8 takım." },
    { pot: "3. Torba (8 Takım)", rule: "Ev sahibi hariç 16–23. sıralardaki 8 takım." },
    { pot: "4. Torba (8 Takım)", rule: "En düşük sıralamalı 5 kesinleşen takım + 23 Şubat – 6 Mart 2027 global play-off'larının 3 kazanan yer tutucusu." },
  ],
  drawProjectedHeading: "Tahmini 1. Torba İzleme Listesi",
  drawProjectedBadge: "Tahmini · 7 Aralık'ta Kesinleşir",
  drawProjectedLead: "5 Aralık UEFA rövanş maçları ve 7 Aralık resmi FIFA sıralaması öncesi son 2026 sıralamasına göre projeksiyon.",
  drawBoardHeading: "A–H Grupları Kura Panosu",
  drawBoardLead: "Ev sahibi Brezilya A Grubu A1 sırasında sabit. Kalan 31 slot 11 Aralık töreninin ardından canlı dolacak.",
  drawGroupLabel: (g) => `${g} Grubu`,
  drawSlotPending: "11 Aralık'ta Çekilir",
  drawPlayoffHeading: "Bir Gün Önce: Global Play-Off Kurası (10 Aralık)",
  drawPlayoffBody:
    "10 Aralık 2026 Perşembe günü 11:00 BRT (17:00 TSİ), FIFA Şubat–Mart 2027 global play-off final aşaması eşleşmelerini çekecek. Bu turnuvanın 3 galibi 11 Aralık'ta 4. Torba'dan A–H gruplarına dağıtılan son 3 bileti dolduracak.",
  drawCtaTeams: (c) => `Kesinleşen ${c} Takımı Gör`,
  drawCtaStadiums: "8 Ev Sahibi Stadyumu İncele",
  drawFaqHeading: "Kura Hakkında Sık Sorulanlar",

  teamsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · Brezilya",
  teamsH1: (c, t) => `Katılan Takımlar (${c} / ${t} Kesinleşti)`,
  teamsLeadBeforeLink: (c, r) =>
    `3 Aralık 2026 güncel: Ev sahibi Brezilya, son şampiyon İspanya ve tüm CONCACAF temsilcileri (ABD, Kanada, Jamaika, Meksika) dahil ${c} ülke biletini aldı. Kalan ${r} kontenjanın 7'si 5 Aralık 2026 Avrupa rövanşlarında `,
  teamsLeadLink: "11 Aralık Final Kurası",
  teamsLeadAfterLink: " öncesi kesinleşecek; son 3 bilet Şubat–Mart 2027 global play-off'larında kazanılacak.",
  filterHeading: "Ülkenin Durumunu Hızlı Kontrol Et",
  filterSub: "Kesinleşen ülkeleri, 5 Aralık UEFA play-off takımlarını veya global play-off adaylarını ara.",
  filterPlaceholder: "örn. İngiltere, ABD, İsveç, İspanya...",
  filterQuickCheck: "Hızlı kontrol:",
  filterClear: "Temizle",
  filterNoMatch: (q) => `"${q}" ile eşleşen aktif 2027 takımı veya play-off adayı bulunamadı.`,
  statusQualified: "Kesinleşti",
  statusUefaPlayoff: "5 Aralık UEFA Play-Off",
  statusGlobalPlayoff: "Global Play-Off",
  uefaHeading: "5 Aralık UEFA 2. Tur Play-Off Maçları (7 Doğrudan Bilet)",
  uefaLead:
    "İlk maçlar 1 Aralık'ta oynandı; rövanşlar 5 Aralık 2026 Cumartesi günü. En yüksek sıralamalı 7 galip doğrudan Brezilya'ya gider, 8. galip global play-off'a kalır.",
  uefaBadge: "8 Çift Ayaklı Eşleşme",
  uefaFirstLeg: "İlk maç (1 Aralık):",
  uefaSecondLeg: "Rövanş:",
  tableCaption: "Bölgelere Göre 2027 Kontenjan Dağılımı (Toplam 32)",
  colConfed: "Konfederasyon",
  colRegion: "Bölge",
  colSlots: "Kontenjan",
  colConfirmed: "Kesinleşen",
  colStatusDate: "Durum / Tarih",
  confirmedByRegionHeading: "Bölgelere Göre Kesinleşen Tüm Ülkeler",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Kesinleşti · ${d}`,
  playoffPathwayLabel: "Play-off yolundaki takımlar:",

  stadiumsEyebrow: "2027 FIFA Kadınlar Dünya Kupası · 24 Haziran – 25 Temmuz 2027",
  stadiumsH1: "8 Resmi Brezilya Ev Sahibi Stadyumu",
  stadiumsLead: (cap) =>
    `Brezilya'nın 8 turnuva stadyumu toplam ${cap} koltuk kapasitesiyle ülkenin dört bir yanına yayılıyor; merkezde Rio de Janeiro'daki Maracanã (Açılış & Final) ve São Paulo'daki Arena Itaquera (Yarı Final & Üçüncülük) yer alıyor. Stadyum bazlı kesin maç dağılımları 11 Aralık Kurası sonrası açılacak.`,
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
  crumbHome: "Início",
  crumbHub: "Copa Feminina 2027",
  crumbDraw: "Sorteio Final",
  crumbTeams: "Seleções Classificadas",
  crumbStadiums: "Estádios-Sede",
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
    `O Sorteio Final acontece sexta-feira, 11 de dezembro de 2026, no MAM Rio (ao vivo na FIFA+). ${c} de ${t} seleções já estão garantidas — incluindo Brasil, Espanha, EUA, Canadá, Alemanha, França e Japão — com 7 vagas europeias definidas em 5 de dezembro. A tabela completa de 64 jogos abre logo após o sorteio.`,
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
  hubConfirmedSub: "Atualizado em 3 de dezembro de 2026. Mais 7 vagas europeias fecham em 5 de dezembro.",
  hubConfirmedLink: "Buscar Seleções e Playoffs de 5 Dez →",
  hubMilestonesHeading: "Caminho para o Brasil 2027 — Datas-Chave",
  hubStadiumsHeading: "8 Cidades-Sede e Estádios Oficiais",
  hubStadiumsSub: "De Porto Alegre a Fortaleza — com destaque para o Maracanã e a Arena Itaquera.",
  hubStadiumsLink: "Ver Todos os 8 Estádios →",
  hubCapacityLabel: "Capacidade:",
  hubRemainingHeading: "10 Vagas Restantes",
  hubRemainingLink: "Ver os 8 Jogos da UEFA (5 Dez) →",
  hubSpotsRemaining: (n) => `${n} vaga${n > 1 ? "s" : ""} restante${n > 1 ? "s" : ""}`,
  hubFaqHeading: "Perguntas Frequentes",
  tagHostGroupA: "Anfitriã · Grupo A",
  tagDefendingChamp: "Atual campeã",
  tagDebut: "Estreia em Copas",
  tagQualified: "Classificada",
  tagFourTime: "4× campeã mundial",
  tagTwoTime: "2× campeã mundial",
  tag2011Winners: "Campeã mundial 2011",
  drawEyebrow: "Copa do Mundo Feminina 2027 · Rio de Janeiro",
  drawH1: "Sorteio da Fase de Grupos — 11 de Dezembro de 2026",
  drawLead:
    "As 32 seleções do Brasil 2027 serão divididas em 8 grupos de 4 (Grupos A–H) na sexta-feira, 11 de dezembro de 2026, no Museu de Arte Moderna (MAM Rio), liberando a tabela completa de 64 partidas logo em seguida.",
  drawCdLabel: "Tempo até o Sorteio Final",
  drawCdExpired: "Cerimônia do Sorteio em Andamento / Concluída",
  drawWatchHeading: "Como Assistir ao Vivo",
  drawWatchBody:
    "Assista ao vivo e de graça no mundo todo pela FIFA+ (site e aplicativos). Emissoras parceiras regionais também transmitirão o evento.",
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
  drawPotsLead: "Os potes oficiais fecham na segunda-feira, 7 de dezembro de 2026, com base no Ranking Mundial Feminino da FIFA.",
  drawPots: [
    { pot: "Pote 1 (8 Seleções)", rule: "Brasil (anfitrião, fixo em A1) mais as 7 seleções classificadas mais bem colocadas no ranking FIFA de 7 de dezembro." },
    { pot: "Pote 2 (8 Seleções)", rule: "As 8 seleções classificadas seguintes no ranking de 7 de dezembro." },
    { pot: "Pote 3 (8 Seleções)", rule: "As posições 16 a 23 entre as classificadas no ranking de 7 de dezembro." },
    { pot: "Pote 4 (8 Seleções)", rule: "As 5 classificadas de ranking mais baixo mais 3 vagas da repescagem mundial (23 fev – 6 mar 2027)." },
  ],
  drawProjectedHeading: "Projeção do Pote 1",
  drawProjectedBadge: "Projeção · Fecha em 7 Dez",
  drawProjectedLead: "Com base no ranking feminino da FIFA do fim de 2026 antes da volta dos playoffs da UEFA em 5 de dezembro.",
  drawBoardHeading: "Quadro de Grupos A–H",
  drawBoardLead: "O Brasil já ocupa a posição A1 no Grupo A. As demais 31 posições serão definidas no sorteio de 11 de dezembro.",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Sorteio 11 Dez",
  drawPlayoffHeading: "Um Dia Antes: Sorteio da Repescagem Mundial (10 Dez)",
  drawPlayoffBody: "Na quinta-feira, 10 de dezembro de 2026 às 11h00 BRT, a FIFA sorteia os confrontos da fase final da repescagem mundial (23 fev – 6 mar 2027), que definirá as 3 últimas vagas do Pote 4.",
  drawCtaTeams: (c) => `Ver Todas as ${c} Seleções`,
  drawCtaStadiums: "Explorar 8 Estádios",
  drawFaqHeading: "Dúvidas sobre o Sorteio",
  teamsEyebrow: "Copa do Mundo Feminina 2027 · Brasil",
  teamsH1: (c, t) => `Seleções Classificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Atualizado em 3 de dezembro de 2026: ${c} seleções garantiram vaga no Brasil — incluindo Brasil, Espanha e todas as 4 da CONCACAF (EUA, Canadá, Jamaica e México). Restam ${r} vagas: 7 europeias fecham em 5 de dezembro antes do `,
  teamsLeadLink: "Sorteio Final de 11 de dezembro",
  teamsLeadAfterLink: ", e as últimas 3 na repescagem mundial em fev–mar 2027.",
  filterHeading: "Consulte a Situação do Seu País",
  filterSub: "Busque seleções confirmadas, playoffs europeus de 5 dez ou repescagem mundial.",
  filterPlaceholder: "ex.: Brasil, Inglaterra, EUA, Espanha...",
  filterQuickCheck: "Busca rápida:",
  filterClear: "Limpar",
  filterNoMatch: (q) => `Nenhuma seleção classificada ou nos playoffs de 2027 correspondeu a "${q}".`,
  statusQualified: "Classificada",
  statusUefaPlayoff: "Playoff UEFA 5 Dez",
  statusGlobalPlayoff: "Repescagem Mundial",
  uefaHeading: "Playoffs da UEFA — 2ª Rodada (5 Dez · 7 Vagas Diretas)",
  uefaLead: "Os jogos de ida foram em 1º de dezembro; a volta acontece sábado, 5 de dezembro de 2026. As 7 vencedoras mais bem ranqueadas vão direto ao Brasil; a 8ª vai à repescagem mundial.",
  uefaBadge: "8 Confrontos Ida e Volta",
  uefaFirstLeg: "Ida (1 dez):",
  uefaSecondLeg: "Volta:",
  tableCaption: "Distribuição de Vagas por Região (32 no Total)",
  colConfed: "Confederação",
  colRegion: "Região",
  colSlots: "Vagas",
  colConfirmed: "Confirmadas",
  colStatusDate: "Status / Data",
  confirmedByRegionHeading: "Todas as Seleções Confirmadas por Região",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmadas · ${d}`,
  playoffPathwayLabel: "Seleções na rota da repescagem:",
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
  crumbHome: "Inicio",
  crumbHub: "Mundial Femenino 2027",
  crumbDraw: "Sorteo Final",
  crumbTeams: "Clasificadas",
  crumbStadiums: "Estadios Sede",
  cdDays: "Días",
  cdHours: "Horas",
  cdMin: "Min",
  cdYourTime: "Tu hora:",
  cdInYourTz: "En tu zona horaria:",
  spotBadge: "Próximo Mundial",
  spotMeta: "Brasil · 24 junio – 25 julio 2027",
  spotTitle: "Copa Mundial Femenina de la FIFA 2027 Brasil",
  spotDesc: (c, t) =>
    `El Sorteo Final es el viernes 11 de diciembre de 2026 en el MAM Río (en vivo en FIFA+). Ya hay ${c} de ${t} selecciones confirmadas — incluidas Brasil, España, EE. UU., Canadá, Alemania, Francia y Japón — y 7 plazas europeas se deciden el 5 de diciembre. El calendario completo de 64 partidos se publica justo tras el sorteo.`,
  spotProgressLabel: "Selecciones Clasificadas",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Selecciones (${pct}%)`,
  spotCtaHub: "Guía Brasil 2027",
  spotCtaDraw: "Sorteo 11 Dic",
  spotCtaTeams: (c, t) => `Selecciones (${c}/${t})`,
  spotCtaStadiums: "8 Estadios →",
  spotCdLabel: "Cuenta regresiva al Sorteo en Río",
  spotVaultDivider: "Archivo Mundial Masculino 2026 · Resultados Finales y Estadísticas",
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
  hubFormatHeading: "Formato Claro de 32 Equipos (A Diferencia de 2026)",
  hubFormatBody:
    "Brasil 2027 mantiene 32 selecciones en 8 grupos de 4 y 64 partidos. Las dos primeras de cada grupo pasan directo a octavos de final — sin ronda de 32 ni tabla de mejores terceros.",
  hubConfirmedHeading: (c, t) => `Selecciones Confirmadas (${c} de ${t})`,
  hubConfirmedSub: "Actualizado el 3 de diciembre de 2026. 7 plazas europeas se deciden el 5 de diciembre.",
  hubMilestonesHeading: "Camino a Brasil 2027 — Fechas Clave",
  hubStadiumsHeading: "8 Ciudades y Estadios Oficiales",
  hubFaqHeading: "Preguntas Frecuentes",
  tagHostGroupA: "Anfitriona · Grupo A",
  tagDefendingChamp: "Campeona vigente",
  tagDebut: "Debut mundialista",
  tagQualified: "Clasificada",
  drawEyebrow: "Copa Mundial Femenina 2027 · Río de Janeiro",
  drawH1: "Sorteo de Fase de Grupos — 11 de Diciembre de 2026",
  drawLead:
    "Las 32 selecciones de Brasil 2027 se repartirán en 8 grupos de 4 (Grupos A–H) el viernes 11 de diciembre de 2026 en el MAM Río, desbloqueando inmediatamente el calendario completo de 64 partidos.",
  drawCdLabel: "Tiempo hasta el Sorteo Final",
  drawWatchHeading: "Cómo Verlo en Vivo",
  drawWatchBody: "Transmisión gratuita y en directo para todo el mundo en FIFA+ (web y apps), junto con los canales oficiales de cada región.",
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
  drawPotsLead: "Los bombos oficiales se cierran el lunes 7 de diciembre de 2026 según el Ranking Mundial Femenino de la FIFA.",
  drawPots: [
    { pot: "Bombo 1 (8 Equipos)", rule: "Brasil (anfitriona en A1) más las 7 selecciones clasificadas mejor ubicadas en el ranking FIFA del 7 de diciembre." },
    { pot: "Bombo 2 (8 Equipos)", rule: "Las siguientes 8 selecciones clasificadas en el ranking del 7 de diciembre." },
    { pot: "Bombo 3 (8 Equipos)", rule: "Puestos 16 al 23 entre las clasificadas en el ranking del 7 de diciembre." },
    { pot: "Bombo 4 (8 Equipos)", rule: "Las 5 clasificadas de menor ranking más 3 plazas para las ganadoras del repechaje mundial (23 feb – 6 mar 2027)." },
  ],
  drawProjectedHeading: "Proyección del Bombo 1",
  drawProjectedBadge: "Proyección · Se cierra el 7 Dic",
  drawProjectedLead: "Basado en el ranking femenino FIFA de finales de 2026 antes de la vuelta de playoffs UEFA del 5 de diciembre.",
  drawBoardHeading: "Cuadro de Grupos A–H",
  drawBoardLead: "Brasil ya está ubicada en la posición A1 del Grupo A. Las otras 31 posiciones se llenan el 11 de diciembre.",
  drawGroupLabel: (g) => `Grupo ${g}`,
  drawSlotPending: "Sorteo 11 Dic",
  drawPlayoffHeading: "Un Día Antes: Sorteo del Repechaje Mundial (10 Dic)",
  drawPlayoffBody: "El jueves 10 de diciembre de 2026 a las 11:00 BRT, la FIFA sortea las llaves finales del repechaje mundial (23 feb – 6 mar 2027) que definirán los últimos 3 boletos.",
  drawCtaTeams: (c) => `Ver las ${c} Clasificadas`,
  drawCtaStadiums: "Explorar los 8 Estadios",
  drawFaqHeading: "Preguntas sobre el Sorteo",
  teamsH1: (c, t) => `Selecciones Clasificadas (${c} de ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Actualizado el 3 de diciembre de 2026: ${c} selecciones ya tienen billete a Brasil — incluidas Brasil, España y las 4 de CONCACAF (EE. UU., Canadá, Jamaica y México). Quedan ${r} plazas: 7 europeas el 5 de diciembre antes del `,
  teamsLeadLink: "Sorteo Final del 11 de diciembre",
  teamsLeadAfterLink: ", y las 3 últimas en el repechaje mundial en feb–mar 2027.",
  filterHeading: "Consulta el Estado de tu País",
  filterSub: "Busca cualquier selección confirmada, equipo en playoff UEFA del 5 dic o candidato al repechaje mundial.",
  filterPlaceholder: "ej. España, EE. UU., Inglaterra, Brasil...",
  filterQuickCheck: "Búsqueda rápida:",
  filterClear: "Limpiar",
  filterNoMatch: (q) => `No se encontró ninguna selección clasificada o en repechaje 2027 para "${q}".`,
  statusQualified: "Clasificada",
  statusUefaPlayoff: "Playoff UEFA 5 Dic",
  statusGlobalPlayoff: "Repechaje Global",
  uefaHeading: "Playoffs UEFA Ronda 2 — 5 Dic (7 Plazas Directas)",
  uefaLead: "La ida se jugó el 1 de diciembre y la vuelta el sábado 5 de diciembre de 2026. Las 7 ganadoras mejor ubicadas clasifican directo a Brasil; la 8ª pasa al repechaje mundial.",
  uefaBadge: "8 Eliminatorias Ida y Vuelta",
  uefaFirstLeg: "Ida (1 dic):",
  uefaSecondLeg: "Vuelta:",
  tableCaption: "Reparto de Plazas por Región (32 en Total)",
  colConfed: "Confederación",
  colRegion: "Región",
  colSlots: "Plazas",
  colConfirmed: "Confirmadas",
  colStatusDate: "Estado / Fecha",
  confirmedByRegionHeading: "Todas las Selecciones Confirmadas por Región",
  confirmedCountLabel: (c, t, d) => `${c} / ${t} Confirmadas · ${d}`,
  playoffPathwayLabel: "Selecciones en ruta de repechaje:",
  stadiumsH1: "8 Estadios Oficiales en Brasil",
  stadiumsLead: (cap) =>
    `Los 8 estadios brasileños suman ${cap} asientos en todo el país, encabezados por el Estadio Maracaná en Río (Inauguración y Final) y Arena Itaquera en São Paulo (Semifinal y 3er puesto). Los partidos exactos por estadio se publican tras el sorteo del 11 de diciembre.`,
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
  crumbHome: "Accueil",
  crumbHub: "Mondial Féminin 2027",
  crumbDraw: "Tirage au Sort",
  crumbTeams: "Équipes Qualifiées",
  crumbStadiums: "Stades Hôtes",
  cdDays: "Jours",
  cdHours: "Heures",
  cdMin: "Min",
  cdYourTime: "Votre heure :",
  cdInYourTz: "Dans votre fuseau horaire :",
  spotBadge: "Prochaine Coupe du Monde",
  spotMeta: "Brésil · 24 juin – 25 juillet 2027",
  spotTitle: "Coupe du Monde Féminine de la FIFA 2027 Brésil",
  spotDesc: (c, t) =>
    `Le tirage au sort final a lieu vendredi 11 décembre 2026 au MAM Rio (en direct sur FIFA+). ${c} équipes sur ${t} sont déjà qualifiées — dont le Brésil, l'Espagne, les États-Unis, le Canada, l'Allemagne, la France et le Japon — et 7 places européennes se jouent le 5 décembre. Le calendrier complet des 64 matchs ouvrira juste après le tirage.`,
  spotProgressLabel: "Équipes Qualifiées",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Équipes (${pct}%)`,
  spotCtaHub: "Guide Brésil 2027",
  spotCtaDraw: "Tirage 11 Déc",
  spotCtaTeams: (c, t) => `Équipes (${c}/${t})`,
  spotCtaStadiums: "8 Stades →",
  spotCdLabel: "Compte à rebours — Tirage à Rio",
  spotVaultDivider: "Archives Coupe du Monde Masculine 2026 · Résultats & Stats",
  hubH1: "Coupe du Monde Féminine de la FIFA 2027 Brésil",
  hubLead: (c) =>
    `La première Coupe du Monde Féminine en Amérique du Sud réunit 32 équipes et 64 matchs dans 8 stades brésiliens, avec l'ouverture et la finale au Maracanã de Rio. Suivez le tirage du 11 décembre (en direct sur FIFA+), les ${c} qualifiées et les 8 villes hôtes.`,
  hubFormatHeading: "Format Clair à 32 Équipes (Différent de 2026)",
  hubFormatBody: "Brésil 2027 conserve 32 nations en 8 groupes de 4 et 64 matchs. Les deux premières de chaque groupe accèdent directement aux huitièmes de finale.",
  hubConfirmedHeading: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  hubMilestonesHeading: "En Route vers Brésil 2027 — Dates Clés",
  hubStadiumsHeading: "8 Villes Hôtes et Stades Officiels",
  hubFaqHeading: "Questions Fréquentes",
  tagHostGroupA: "Pays hôte · Groupe A",
  tagDefendingChamp: "Tenante du titre",
  tagDebut: "Première participation",
  tagQualified: "Qualifiée",
  drawEyebrow: "Coupe du Monde Féminine 2027 · Rio de Janeiro",
  drawH1: "Tirage au Sort Final — 11 Décembre 2026",
  drawLead:
    "Les 32 nations de Brésil 2027 seront réparties en 8 groupes de 4 (Groupes A–H) vendredi 11 décembre 2026 au MAM Rio, débloquant aussitôt le calendrier complet des 64 matchs.",
  drawCdLabel: "Compte à rebours avant le Tirage",
  drawWatchHeading: "Comment Regarder en Direct",
  drawWatchBody: "Suivez la cérémonie en direct et gratuitement dans le monde entier sur FIFA+ (web et applications), ainsi que chez les diffuseurs régionaux.",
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
  drawPotsLead: "Les chapeaux officiels sont figés lundi 7 décembre 2026 selon le classement mondial féminin de la FIFA.",
  drawPots: [
    { pot: "Chapeau 1 (8 Équipes)", rule: "Le Brésil (hôte, A1) plus les 7 meilleures équipes qualifiées au classement FIFA du 7 décembre." },
    { pot: "Chapeau 2 (8 Équipes)", rule: "Les 8 équipes qualifiées suivantes au classement du 7 décembre." },
    { pot: "Chapeau 3 (8 Équipes)", rule: "Les rangs 16 à 23 parmi les qualifiées au classement du 7 décembre." },
    { pot: "Chapeau 4 (8 Équipes)", rule: "Les 5 qualifiées les moins bien classées plus les 3 vainqueurs des barrages mondiaux (23 fév – 6 mars 2027)." },
  ],
  drawBoardHeading: "Tableau des Groupes A–H",
  drawBoardLead: "Le Brésil est placé d'office en A1. Les 31 autres places seront remplies lors de la cérémonie du 11 décembre.",
  drawGroupLabel: (g) => `Groupe ${g}`,
  drawSlotPending: "Tirage 11 Déc",
  drawPlayoffHeading: "La Veille : Tirage des Barrages Mondiaux (10 Déc)",
  drawPlayoffBody: "Jeudi 10 décembre 2026 à 11h00 BRT (15h00 CET), la FIFA tire au sort les matchs de la phase finale des barrages intercontinentaux (23 fév – 6 mars 2027).",
  drawCtaTeams: (c) => `Voir les ${c} Qualifiées`,
  drawCtaStadiums: "Explorer les 8 Stades",
  teamsH1: (c, t) => `Équipes Qualifiées (${c} sur ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Mis à jour le 3 décembre 2026 : ${c} nations sont déjà qualifiées — dont le Brésil, l'Espagne, la France et les 4 équipes CONCACAF (États-Unis, Canada, Jamaïque, Mexique). Il reste ${r} places : 7 européennes le 5 décembre avant le `,
  teamsLeadLink: "Tirage Final du 11 décembre",
  teamsLeadAfterLink: ", puis 3 places via les barrages mondiaux en février–mars 2027.",
  filterHeading: "Vérifier le Statut de Votre Pays",
  filterSub: "Recherchez une équipe qualifiée, un barragiste UEFA du 5 décembre ou un candidat aux barrages mondiaux.",
  filterPlaceholder: "ex. France, Angleterre, États-Unis, Brésil...",
  filterQuickCheck: "Accès rapide :",
  filterClear: "Effacer",
  filterNoMatch: (q) => `Aucune équipe qualifiée ou barragiste 2027 ne correspond à « ${q} ».`,
  statusQualified: "Qualifiée",
  statusUefaPlayoff: "Barrage UEFA 5 Déc",
  statusGlobalPlayoff: "Barrages Mondiaux",
  uefaHeading: "Barrages UEFA Tour 2 — 5 Déc (7 Places Directes)",
  uefaLead: "Les matchs aller se sont joués le 1er décembre ; retours samedi 5 décembre 2026. Les 7 vainqueurs les mieux classés vont directement au Brésil ; le 8e dispute les barrages mondiaux.",
  confirmedByRegionHeading: "Toutes les Nations Qualifiées par Région",
  stadiumsH1: "8 Stades Officiels au Brésil",
  stadiumsLead: (cap) =>
    `Les 8 enceintes brésiliennes totalisent ${cap} places à travers le pays, emmenées par le Maracanã à Rio (Ouverture et Finale) et l'Arena Itaquera à São Paulo (Demi-finale et 3e place).`,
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
  crumbHome: "Startseite",
  crumbHub: "Frauen-WM 2027",
  crumbDraw: "Auslosung",
  crumbTeams: "Qualifizierte Teams",
  crumbStadiums: "Stadien",
  cdDays: "Tage",
  cdHours: "Std",
  cdMin: "Min",
  cdYourTime: "Deine Zeit:",
  cdInYourTz: "In deiner Zeitzone:",
  spotBadge: "Nächste Weltmeisterschaft",
  spotMeta: "Brasilien · 24. Juni – 25. Juli 2027",
  spotTitle: "FIFA Frauen-Weltmeisterschaft 2027 Brasilien",
  spotDesc: (c, t) =>
    `Die Gruppenauslosung findet am Freitag, 11. Dezember 2026 im MAM Rio statt (live auf FIFA+). ${c} von ${t} Teams stehen bereits fest — darunter Brasilien, Spanien, USA, Kanada, Deutschland, Frankreich und Japan — 7 weitere UEFA-Plätze fallen am 5. Dezember. Der komplette 64-Spiele-Plan startet direkt nach der Auslosung.`,
  spotProgressLabel: "Qualifiziertes Teilnehmerfeld",
  spotProgressCount: (c, t, pct) => `${c} / ${t} Teams (${pct}%)`,
  spotCtaHub: "Brasilien 2027 Hub",
  spotCtaDraw: "Auslosung 11. Dez",
  spotCtaTeams: (c, t) => `Teams (${c}/${t})`,
  spotCtaStadiums: "8 Stadien →",
  spotCdLabel: "Countdown zur Auslosung in Rio",
  spotVaultDivider: "Männer-WM 2026 Archiv · Alle Ergebnisse & Statistiken",
  hubH1: "FIFA Frauen-Weltmeisterschaft 2027 Brasilien",
  hubLead: (c) =>
    `Die erste Frauen-WM in Südamerika bringt 32 Teams und 64 Spiele in 8 brasilianische Stadien — mit Eröffnung und Finale im Maracanã von Rio. Verfolge die Auslosung am 11. Dezember (live auf FIFA+), alle ${c} qualifizierten Teams und die 8 Spielorte.`,
  hubFormatHeading: "Klares 32-Teams-Format (Anders als 2026)",
  hubFormatBody: "Brasilien 2027 bleibt bei 32 Nationen in 8 Vierergruppen und 64 Spielen. Die besten zwei jeder Gruppe erreichen direkt das Achtelfinale.",
  hubConfirmedHeading: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  hubMilestonesHeading: "Weg nach Brasilien 2027 — Wichtige Termine",
  hubStadiumsHeading: "8 Offizielle Spielorte & Stadien",
  hubFaqHeading: "Häufige Fragen",
  tagHostGroupA: "Gastgeber · Gruppe A",
  tagDefendingChamp: "Titelverteidiger",
  tagDebut: "WM-Debüt",
  tagQualified: "Qualifiziert",
  drawEyebrow: "FIFA Frauen-WM 2027 · Rio de Janeiro",
  drawH1: "Gruppenauslosung — 11. Dezember 2026",
  drawLead:
    "Alle 32 Nationen für Brasilien 2027 werden am Freitag, 11. Dezember 2026 im MAM Rio in 8 Vierergruppen (Gruppen A–H) gelost; direkt danach erscheint der komplette 64-Spiele-Spielplan.",
  drawCdLabel: "Zeit bis zur Auslosung",
  drawWatchHeading: "Live verfolgen",
  drawWatchBody: "Die Auslosung läuft weltweit kostenlos im Livestream auf FIFA+ (Web und App) sowie bei regionalen TV-Partnern.",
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
  drawPotsLead: "Die offiziellen Lostöpfe stehen am Montag, 7. Dezember 2026 anhand der FIFA-Weltrangliste der Frauen fest.",
  drawPots: [
    { pot: "Topf 1 (8 Teams)", rule: "Gastgeber Brasilien (A1) plus die 7 bestplatzierten qualifizierten Teams der FIFA-Rangliste vom 7. Dezember." },
    { pot: "Topf 2 (8 Teams)", rule: "Die nächsten 8 bestplatzierten qualifizierten Teams." },
    { pot: "Topf 3 (8 Teams)", rule: "Plätze 16 bis 23 unter den qualifizierten Teams." },
    { pot: "Topf 4 (8 Teams)", rule: "Die 5 am niedrigsten platzierten Teams plus 3 Platzhalter für die Gewinner der globalen Playoffs (23. Feb – 6. März 2027)." },
  ],
  drawBoardHeading: "Gruppen-Übersicht A–H",
  drawBoardLead: "Gastgeber Brasilien steht in Gruppe A (A1). Alle übrigen 31 Plätze werden am 11. Dezember live gelost.",
  drawGroupLabel: (g) => `Gruppe ${g}`,
  drawSlotPending: "Auslosung 11. Dez",
  drawPlayoffHeading: "Einen Tag vorher: Playoff-Auslosung (10. Dez)",
  drawPlayoffBody: "Am Donnerstag, 10. Dezember 2026 um 11:00 BRT (15:00 MEZ) lost die FIFA die Finalrunde der interkontinentalen Playoffs (23. Feb – 6. März 2027) aus.",
  drawCtaTeams: (c) => `Alle ${c} Qualifizierten ansehen`,
  drawCtaStadiums: "8 WM-Stadien entdecken",
  teamsH1: (c, t) => `Qualifizierte Teams (${c} von ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `Stand 3. Dezember 2026: ${c} Nationen sind bereits qualifiziert — darunter Brasilien, Deutschland, Spanien und alle 4 CONCACAF-Teams (USA, Kanada, Jamaika, Mexiko). ${r} Plätze sind offen: 7 UEFA-Tickets am 5. Dezember vor der `,
  teamsLeadLink: "Gruppenauslosung am 11. Dezember",
  teamsLeadAfterLink: ", plus die letzten 3 Plätze in den globalen Playoffs im Feb–März 2027.",
  filterHeading: "Status deines Landes prüfen",
  filterSub: "Suche nach qualifizierten Teams, UEFA-Playoff-Teilnehmern vom 5. Dezember oder globalen Playoff-Kandidaten.",
  filterPlaceholder: "z. B. Deutschland, England, USA, Spanien...",
  filterQuickCheck: "Schnellwahl:",
  filterClear: "Leeren",
  filterNoMatch: (q) => `Kein aktives WM-2027-Team oder Playoff-Kandidat für „${q}“ gefunden.`,
  statusQualified: "Qualifiziert",
  statusUefaPlayoff: "UEFA-Playoff 5. Dez",
  statusGlobalPlayoff: "Interkontinental-Playoff",
  uefaHeading: "UEFA-Playoffs Runde 2 — 5. Dez (7 Direkte Plätze)",
  uefaLead: "Hinspiele fanden am 1. Dezember statt; Rückspiele am Samstag, 5. Dezember 2026. Die 7 bestplatzierten Sieger fahren direkt nach Brasilien; der 8. Sieger spielt im globalen Playoff.",
  confirmedByRegionHeading: "Alle Qualifizierten Nationen nach Region",
  stadiumsH1: "8 Offizielle WM-Stadien in Brasilien",
  stadiumsLead: (cap) =>
    `Brasiliens 8 WM-Arenen bieten zusammen ${cap} Plätze im ganzen Land, angeführt vom Maracanã in Rio (Eröffnung & Finale) und der Arena Itaquera in São Paulo (Halbfinale & Spiel um Platz 3).`,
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
  crumbHome: "الرئيسية",
  crumbHub: "كأس العالم للسيدات 2027",
  crumbDraw: "القرعة النهائية",
  crumbTeams: "المنتخبات المتأهلة",
  crumbStadiums: "الملاعب المستضيفة",
  cdDays: "يوم",
  cdHours: "ساعة",
  cdMin: "دقيقة",
  cdYourTime: "بتوقيتك:",
  cdInYourTz: "في منطقتك الزمنية:",
  spotBadge: "المونديال القادم",
  spotMeta: "البرازيل · 24 يونيو – 25 يوليو 2027",
  spotTitle: "كأس العالم للسيدات 2027 في البرازيل",
  spotDesc: (c, t) =>
    `تُقام القرعة النهائية يوم الجمعة 11 ديسمبر 2026 في ريو دي جانيرو (مباشر على FIFA+). تأهل ${c} من أصل ${t} منتخباً حتى الآن — بينها البرازيل وإسبانيا وأمريكا وكندا وألمانيا وفرنسا واليابان — وتُحسم 7 مقاعد أوروبية في 5 ديسمبر. يُفتح جدول الـ 64 مباراة فور انتهاء القرعة.`,
  spotProgressLabel: "المنتخبات المتأهلة",
  spotProgressCount: (c, t, pct) => `${c} / ${t} منتخباً (${pct}%)`,
  spotCtaHub: "دليل البرازيل 2027",
  spotCtaDraw: "دليل قرعة 11 ديسمبر",
  spotCtaTeams: (c, t) => `المنتخبات (${c}/${t})`,
  spotCtaStadiums: "8 ملاعب ←",
  spotCdLabel: "العد التنازلي لقرعة ريو",
  spotVaultDivider: "أرشيف كأس العالم 2026 للرجال · النتائج النهائية والإحصائيات",
  hubH1: "كأس العالم للسيدات FIFA 2027 البرازيل",
  hubLead: (c) =>
    `تستضيف البرازيل أول كأس عالم للسيدات في أمريكا الجنوبية بمشاركة 32 منتخباً و64 مباراة عبر 8 ملاعب، مع الافتتاح والنهائي على ملعب ماراكانا في ريو دي جانيرو. تابع قرعة 11 ديسمبر (مباشر على FIFA+) وجميع المنتخبات الـ ${c} المتأهلة حتى الآن.`,
  hubFormatHeading: "نظام واضح من 32 منتخباً (بخلاف نسخة 2026)",
  hubFormatBody:
    "تحتفظ البرازيل 2027 بنظام 32 منتخباً في 8 مجموعات من 4 فرق و64 مباراة؛ يتأهل الأول والثاني مباشرة إلى دور الـ16 دون دور الـ32 أو حسابات أفضل ثوالث.",
  hubConfirmedHeading: (c, t) => `المنتخبات المؤكدة (${c} من ${t})`,
  hubMilestonesHeading: "الطريق إلى البرازيل 2027 — المواعيد الرئيسية",
  hubStadiumsHeading: "8 مدن وملاعب رسمية في البرازيل",
  hubFaqHeading: "الأسئلة الشائعة",
  tagHostGroupA: "المستضيف · المجموعة A",
  tagDefendingChamp: "حاملة اللقب",
  tagDebut: "أول مشاركة",
  tagQualified: "متأهل",
  drawEyebrow: "كأس العالم للسيدات 2027 · ريو دي جانيرو",
  drawH1: "قرعة دور المجموعات — 11 ديسمبر 2026",
  drawLead:
    "تتوزع المنتخبات الـ32 في البرازيل 2027 على 8 مجموعات (A–H) يوم الجمعة 11 ديسمبر 2026 في متحف الفن الحديث (MAM Rio) بريو دي جانيرو، يليها إعلان جدول الـ64 مباراة مباشرة.",
  drawCdLabel: "الوقت المتبقي على القرعة النهائية",
  drawCdExpired: "بدء / اكتمال حفل القرعة",
  drawWatchHeading: "كيف تشاهد البث المباشر",
  drawWatchBody: "شاهد حفل القرعة مجاناً ومباشرة حول العالم عبر منصة FIFA+ بالإضافة إلى القنوات الناقلة الإقليمية المعتمدة.",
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
  drawPotsLead: "تُعتمد الأوعية الرسمية يوم الإثنين 7 ديسمبر 2026 وفق تصنيف الفيفا العالمي للسيدات.",
  drawPots: [
    { pot: "الوعاء 1 (8 منتخبات)", rule: "البرازيل المستضيفة (A1) وأفضل 7 منتخبات متأهلة في تصنيف الفيفا الصادر في 7 ديسمبر." },
    { pot: "الوعاء 2 (8 منتخبات)", rule: "المنتخبات الثمانية التالية في تصنيف 7 ديسمبر." },
    { pot: "الوعاء 3 (8 منتخبات)", rule: "المراكز من 16 إلى 23 بين المتأهلين في تصنيف 7 ديسمبر." },
    { pot: "الوعاء 4 (8 منتخبات)", rule: "أقل 5 منتخبات متأهلة تصنيفاً بالإضافة إلى 3 مقاعد للفائزين في الملحق العالمي (23 فبراير – 6 مارس 2027)." },
  ],
  drawBoardHeading: "لوحة المجموعات A–H",
  drawBoardLead: "البرازيل المستضيفة ثابتة في المجموعة A (المركز A1)، وتُحسم بقية المراكز الـ31 خلال حفل 11 ديسمبر.",
  drawGroupLabel: (g) => `المجموعة ${g}`,
  drawSlotPending: "قرعة 11 ديسمبر",
  drawPlayoffHeading: "قبلها بيوم: قرعة الملحق العالمي (10 ديسمبر)",
  drawPlayoffBody: "يوم الخميس 10 ديسمبر 2026 الساعة 11:00 صباحاً بتوقيت برازيليا، تُجري الفيفا قرعة المرحلة النهائية للملحق العالمي لحسم آخر 3 بطاقات.",
  drawCtaTeams: (c) => `عرض المنتخبات الـ ${c} المتأهلة`,
  drawCtaStadiums: "استكشف الملاعب الثمانية",
  teamsH1: (c, t) => `المنتخبات المتأهلة (${c} من ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `تحديث 3 ديسمبر 2026: تأهل ${c} منتخباً رسمياً إلى البرازيل — بينها البرازيل وإسبانيا ورباعي كونكاكاف (أمريكا، كندا، جامايكا، المكسيك). تتبقى ${r} مقاعد: 7 أوروبية تُحسم في 5 ديسمبر قبل `,
  teamsLeadLink: "قرعة 11 ديسمبر النهائية",
  teamsLeadAfterLink: "، وآخر 3 مقاعد عبر الملحق العالمي في فبراير–مارس 2027.",
  filterHeading: "تحقق من حالة منتخبك",
  filterSub: "ابحث عن أي منتخب متأهل أو منافس في ملحق أوروبا (5 ديسمبر) أو الملحق العالمي.",
  filterPlaceholder: "مثل: المغرب، البرازيل، إسبانيا، أمريكا...",
  filterQuickCheck: "بحث سريع:",
  filterClear: "مسح",
  filterNoMatch: (q) => `لم يتم العثور على منتخب مطابق لـ "${q}" في تصفيات 2027.`,
  statusQualified: "متأهل",
  statusUefaPlayoff: "ملحق أوروبا 5 ديسمبر",
  statusGlobalPlayoff: "الملحق العالمي",
  uefaHeading: "ملحق أوروبا (5 ديسمبر · 7 مقاعد مباشرة)",
  uefaLead: "أُقيمت مباريات الذهاب في 1 ديسمبر والإياب يوم السبت 5 ديسمبر 2026؛ يتأهل أفضل 7 فائزين مباشرة إلى البرازيل بينما يخوض الثامن الملحق العالمي.",
  confirmedByRegionHeading: "جميع المنتخبات المؤكدة حسب القارة",
  stadiumsH1: "8 ملاعب رسمية في البرازيل",
  stadiumsLead: (cap) =>
    `تمتد ملاعب البرازيل الـ8 بسعة إجمالية تبلغ ${cap} مقعداً عبر مختلف مناطق البلاد، يتقدمها ملعب ماراكانا في ريو دي جانيرو (الافتتاح والنهائي) وملعب إيتاكيرا في ساو باولو (نصف النهائي والمركز الثالث).`,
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
  crumbHome: "ホーム",
  crumbHub: "2027女子ワールドカップ",
  crumbDraw: "組み合わせ抽選会",
  crumbTeams: "出場決定国",
  crumbStadiums: "開催スタジアム",
  cdDays: "日",
  cdHours: "時間",
  cdMin: "分",
  cdYourTime: "現地時間:",
  cdInYourTz: "あなたのタイムゾーン:",
  spotBadge: "次回ワールドカップ",
  spotMeta: "ブラジル · 2027年6月24日 – 7月25日",
  spotTitle: "2027 FIFA 女子ワールドカップ ブラジル",
  spotDesc: (c, t) =>
    `組み合わせ抽選会は2026年12月11日(金)にリオのMAM Rioで開催（FIFA+ライブ配信）。ブラジル、日本、スペイン、アメリカ、カナダ、ドイツ、フランスなど${t}枠中${c}カ国が決定済み。残り7つの欧州枠は12月5日に決着し、全64試合の日程は抽選会直後に公開されます。`,
  spotProgressLabel: "出場決定状況",
  spotProgressCount: (c, t, pct) => `${c} / ${t} チーム (${pct}%)`,
  spotCtaHub: "2027 ブラジル特集",
  spotCtaDraw: "12/11 抽選会ガイド",
  spotCtaTeams: (c, t) => `出場国 (${c}/${t})`,
  spotCtaStadiums: "8スタジアム →",
  spotCdLabel: "リオ組み合わせ抽選会まで",
  spotVaultDivider: "2026 男子ワールドカップ公式アーカイブ · 全結果と記録",
  hubH1: "2027 FIFA 女子ワールドカップ ブラジル",
  hubLead: (c) =>
    `南米初開催のFIFA女子ワールドカップは32カ国・全64試合をブラジル8スタジアムで開催（開幕戦・決勝はリオのマラカナン）。12月11日の組み合わせ抽選会（FIFA+無料配信）と確定済み${c}カ国をチェック。`,
  hubFormatHeading: "わかりやすい32チーム制（2026年48チーム制とは異なる）",
  hubFormatBody: "ブラジル2027は4チーム×8組の計32カ国・全64試合。各組上位2チームが直接ラウンド16へ進出し、複雑な3位突破計算はありません。",
  hubConfirmedHeading: (c, t) => `出場決定チーム (${c} / ${t})`,
  hubMilestonesHeading: "ブラジル2027への道 — 重要日程",
  hubStadiumsHeading: "8つの公式開催都市・スタジアム",
  hubFaqHeading: "よくある質問",
  tagHostGroupA: "開催国 · グループA",
  tagDefendingChamp: "前回王者",
  tagDebut: "初出場",
  tagQualified: "出場決定",
  tag2011Winners: "2011年大会王者",
  drawEyebrow: "2027 FIFA 女子ワールドカップ · リオデジャネイロ",
  drawH1: "グループステージ組み合わせ抽選会 — 2026年12月11日",
  drawLead:
    "2026年12月11日(金)、リオの現代美術館（MAM Rio）で全32カ国が8組（グループA〜H）に振り分けられ、全64試合の公式日程も確定します。",
  drawCdLabel: "抽選会開始まで",
  drawWatchHeading: "ライブ視聴方法",
  drawWatchBody: "世界中のファンがFIFA+（ウェブサイトおよびアプリ）で無料ライブ配信を視聴できます。各地域の公式放送局でも中継されます。",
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
  drawPotsLead: "公式ポットは2026年12月7日発表のFIFA女子世界ランキングに基づいて決定します。",
  drawPots: [
    { pot: "ポット1（8チーム）", rule: "開催国ブラジル（A1固定）＋12月7日時点のFIFAランキング上位7カ国。" },
    { pot: "ポット2（8チーム）", rule: "12月7日ランキング上位の続く8カ国。" },
    { pot: "ポット3（8チーム）", rule: "開催国を除く16〜23位の8カ国。" },
    { pot: "ポット4（8チーム）", rule: "ランキング下位5カ国＋大陸間プレーオフ勝者3枠（2027年2月23日〜3月6日）。" },
  ],
  drawBoardHeading: "グループ A–H 抽選ボード",
  drawBoardLead: "開催国ブラジルはA1固定。残り31枠は12月11日の抽選会で確定します。",
  drawGroupLabel: (g) => `グループ ${g}`,
  drawSlotPending: "12月11日抽選",
  drawPlayoffHeading: "前日開催：大陸間プレーオフ抽選会（12月10日）",
  drawPlayoffBody: "2026年12月10日(木) 11:00 BRTに、最後の3枠を懸けた大陸間プレーオフ決勝ラウンドの組み合わせ抽選が行われます。",
  drawCtaTeams: (c) => `決定済み${c}カ国を見る`,
  drawCtaStadiums: "8スタジアムを見る",
  teamsH1: (c, t) => `出場決定チーム (${c} / ${t})`,
  teamsLeadBeforeLink: (c, r) =>
    `2026年12月3日更新：日本、ブラジル、スペイン、アメリカ、カナダなど${c}カ国が出場確定。残り${r}枠のうち欧州7枠が12月5日に決定し、`,
  teamsLeadLink: "12月11日の組み合わせ抽選会",
  teamsLeadAfterLink: "を迎えます（最終3枠は2027年2〜3月の大陸間POで決定）。",
  filterHeading: "国の出場状況をチェック",
  filterSub: "出場確定国、12月5日UEFAプレーオフ出場国、大陸間PO候補を検索できます。",
  filterPlaceholder: "例: 日本、アメリカ、イングランド、ブラジル...",
  filterQuickCheck: "クイック検索:",
  filterClear: "クリア",
  filterNoMatch: (q) => `「${q}」に一致する2027年出場国・プレーオフ候補は見つかりませんでした。`,
  statusQualified: "出場決定",
  statusUefaPlayoff: "12/5 欧州プレーオフ",
  statusGlobalPlayoff: "大陸間プレーオフ",
  uefaHeading: "12月5日 UEFA 2次プレーオフ（7枠決定）",
  uefaLead: "第1戦は12月1日、第2戦は12月5日(土)開催。勝者8チームのうちランキング上位7カ国が本大会へ直接出場、8番目は大陸間POへ進みます。",
  confirmedByRegionHeading: "地域別の出場確定国",
  stadiumsH1: "ブラジル公式8スタジアム",
  stadiumsLead: (cap) =>
    `ブラジル全土8会場の総収容人数は${cap}人。開幕戦と決勝のマラカナン（リオ）、準決勝と3位決定戦のアレーナ・イタケーラ（サンパウロ）を中心に全64試合が行われます。`,
  pedigreeLabel: "女子サッカーの実績:",
  seatsLabel: "席",
  stadiumsCtaDraw: "12/11 抽選会ガイド",
  stadiumsCtaTeams: (c, t) => `出場国 (${c}/${t})`,
};

const DICT: Record<Lang, WwcCopy> = { en: EN, tr: TR, pt: PT, es: ES, fr: FR, de: DE, ar: AR, ja: JA };

export function getWwcCopy(lang: Lang): WwcCopy {
  return DICT[lang] ?? EN;
}
