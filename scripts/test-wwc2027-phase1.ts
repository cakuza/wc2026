/**
 * Deterministic verification suite for FIFA Women's World Cup 2027 Phase 1
 * and the hybrid homepage (/).
 *
 * Run after `npm run build`:
 *   npx tsx scripts/test-wwc2027-phase1.ts
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "../lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "../lib/wwc2027/i18n";
import { LANGUAGES, T } from "../lib/i18n";
import { ARCHIVE_PRIMARY_LINKS } from "../lib/navLinks";

const OUT_DIR = join(process.cwd(), "out");
const BASE = "https://www.worldcupmatchday.com";

let passed = 0;
let failed = 0;

function check(cond: boolean, msg: string) {
  if (cond) {
    passed++;
    console.log(`  PASS  ${msg}`);
  } else {
    failed++;
    console.error(`  FAIL  ${msg}`);
  }
}

function readRoute(route: string): string {
  const file = route === "/" ? join(OUT_DIR, "index.html") : join(OUT_DIR, `${route.replace(/^\//, "")}.html`);
  check(existsSync(file), `${route} static HTML exists`);
  return existsSync(file) ? readFileSync(file, "utf8").replace(/<!-- -->/g, "") : "";
}

console.log("=== WWC 2027 Phase 1 & Hybrid Homepage Audit ===\n");

// 1. Data invariants
const totalSlots = WWC2027_CONFEDERATIONS.reduce((s, c) => s + c.totalSlots, 0);
const totalConfirmed = WWC2027_CONFEDERATIONS.reduce((s, c) => s + c.confirmedCount, 0);
const totalPending = WWC2027_CONFEDERATIONS.reduce((s, c) => s + c.pendingCount, 0);
check(totalSlots === 32, `Confederation slot sum is exactly 32 (got ${totalSlots})`);
check(totalConfirmed === WWC2027_QUALIFIED_TEAMS.length, `Confirmed count (${totalConfirmed}) matches team registry (${WWC2027_QUALIFIED_TEAMS.length})`);
check(totalConfirmed === 29, `Confirmed count is 29 as of Dec 6, 2026 (got ${totalConfirmed})`);
check(totalConfirmed + totalPending === 32, `Confirmed + Pending = 32`);
check(WWC2027_STADIUMS.length === 8, `Exactly 8 official Brazil stadiums registered`);
check(WWC2027_UEFA_PLAYOFF_TIES.length === 8, `All 8 UEFA Round 2 play-off ties registered`);
check(
  ARCHIVE_PRIMARY_LINKS.some((l) => l.href === "/womens-world-cup-2027"),
  "Mobile primary nav (ARCHIVE_PRIMARY_LINKS) exposes /womens-world-cup-2027 directly",
);

// 2. Sitemap inclusion
const sitemapXml = readFileSync(join(OUT_DIR, "sitemap.xml"), "utf8");
const wwcRoutes = [
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/draw",
  "/womens-world-cup-2027/teams",
  "/womens-world-cup-2027/stadiums",
  "/womens-world-cup-2027/tickets",
];
for (const r of wwcRoutes) {
  check(sitemapXml.includes(`<loc>${BASE}${r}</loc>`), `sitemap.xml includes ${r}`);
}

// 3. Hybrid homepage spotlight & ESPN 2-column front page
const homeHtml = readRoute("/");
check(homeHtml.includes("2027 FIFA Women") && homeHtml.includes("December 11, 2026"), "Homepage surfaces 2027 Women's World Cup Brazil and Dec 11 Final Draw");
check(homeHtml.includes("29 of 32 teams") || homeHtml.includes("29 / 32"), "Homepage reflects verified 29/32 qualified team count");
check(!homeHtml.includes("22/32") && !homeHtml.includes("22 / 32") && !homeHtml.includes("22 of 32"), "Homepage contains zero stale 22/32 counts");
check(homeHtml.includes("publishes the full 64-match schedule"), "Homepage truthfully states FIFA publishes the 64-match schedule after Dec 11 Draw");
check(homeHtml.includes("Ferran Torres") && homeHtml.includes("106"), "Homepage Final card surfaces canonical goalscorer Ferran Torres (106')");
check(!homeHtml.includes("Every defining moment"), "Homepage removes LLM triadic tagline ('Every defining moment')");
for (const r of wwcRoutes) {
  check(homeHtml.includes(`href="${r}"`), `Homepage directly links ${r}`);
}
const homeH1Count = (homeHtml.replace(/<script[\s\S]*?<\/script>/gi, "").match(/<h1\b/g) || []).length;
check(homeH1Count === 1, `Homepage keeps exactly 1 <h1> (got ${homeH1Count})`);

// 4. All 4 WWC 2027 pages SEO + content parity + De-AI regression guard
const BANNED_AI_PHRASES = [
  "cathedral of football",
  "sets the stage",
  "marquee",
  "wwc-brazil-stripe",
  "unlock right after",
  "unlocking the full",
  "pairs tropical warmth",
  "crisp southern-hemisphere winter conditions",
];
for (const phrase of BANNED_AI_PHRASES) {
  check(!homeHtml.toLowerCase().includes(phrase), `/ contains zero AI cliché or stripe token ('${phrase}')`);
}
for (const r of wwcRoutes) {
  const html = readRoute(r);
  const noScript = html.replace(/<script[\s\S]*?<\/script>/gi, "");
  const bodyOnly = noScript.replace(/^[\s\S]*?<body[^>]*>/i, "");
  const h1Count = (noScript.match(/<h1\b/g) || []).length;
  check(h1Count === 1, `${r} has exactly 1 <h1> (got ${h1Count})`);
  check(html.includes(`<link rel="canonical" href="${BASE}${r}"`), `${r} is self-canonical`);
  check(html.includes('"@type":"BreadcrumbList"') || html.includes('"@type": "BreadcrumbList"'), `${r} emits BreadcrumbList JSON-LD`);
  check(!/\btbd\b/i.test(noScript), `${r} contains zero raw TBD placeholders`);
  check(!bodyOnly.includes(`>${WWC2027_META.registryUpdatedDate}<`), `${r} does not render raw ISO updated date in visible text`);
  check(!bodyOnly.includes(`>${WWC2027_META.drawDateIso}<`), `${r} does not render raw ISO draw date in pre-hydration countdown`);
  check(!html.includes("USA 2026") && !html.includes("Mexico 2026"), `${r} overrides 2026 layout meta keywords (no 2026 keyword bleed)`);
  check(!html.includes("22/32") && !html.includes("22 / 32") && !html.includes("22 of 32"), `${r} contains zero stale 22/32 counts`);
  for (const phrase of BANNED_AI_PHRASES) {
    check(!html.toLowerCase().includes(phrase), `${r} contains zero AI cliché or stripe token ('${phrase}')`);
  }
}

// 5. Domain-specific content verification
const hubHtml = readRoute("/womens-world-cup-2027");
check(hubHtml.includes("Defending champions"), "/womens-world-cup-2027 highlights defending champions Spain");
check(hubHtml.includes("32-nation format: 8 groups of 4"), "/womens-world-cup-2027 explains clean 32-team format vs 2026");
check(hubHtml.includes("Zanara") && hubHtml.includes("Atlantic Forest"), "/womens-world-cup-2027 features official mascot Zanara editorial card & FAQ");

const teamsHtml = readRoute("/womens-world-cup-2027/teams");
for (const t of WWC2027_QUALIFIED_TEAMS) {
  check(teamsHtml.includes(t.name), `/womens-world-cup-2027/teams includes confirmed team ${t.name}`);
}
check(teamsHtml.includes("Ukraine 0–4 England") && teamsHtml.includes("Scotland 0–2 Sweden"), "/womens-world-cup-2027/teams lists verified Dec 1 UEFA 1st-leg scores");
check(
  teamsHtml.includes("7–0") &&
    teamsHtml.includes("5–2") &&
    teamsHtml.includes("3–0") &&
    teamsHtml.includes("2–1") &&
    teamsHtml.includes("Iceland") &&
    teamsHtml.includes("Republic of Ireland"),
  "/womens-world-cup-2027/teams lists verified Dec 5 UEFA 2nd-leg aggregates & newly qualified teams",
);
check(teamsHtml.includes('role="region"') && teamsHtml.includes('tabindex="0"'), "/womens-world-cup-2027/teams uses accessible scrollable table wrapper");
check(teamsHtml.includes("A–Z Country List") && teamsHtml.includes("Venezuela (#42)"), "/womens-world-cup-2027/teams renders A–Z Country List and Dec 10 play-off seedings");

const stadiumsHtml = readRoute("/womens-world-cup-2027/stadiums");
for (const st of WWC2027_STADIUMS) {
  check(stadiumsHtml.includes(st.city), `/womens-world-cup-2027/stadiums includes host city ${st.city}`);
  check(stadiumsHtml.includes(`id="${st.slug}"`), `/womens-world-cup-2027/stadiums exposes anchor id="${st.slug}"`);
}
const stadiumsBodyNoScript = stadiumsHtml.replace(/<script[\s\S]*?<\/script>/gi, "");
check(!stadiumsBodyNoScript.includes("20271-130"), "/womens-world-cup-2027/stadiums keeps postal zip codes out of visible cards (JSON-LD only)");
check(stadiumsHtml.includes('"@type":"StadiumOrArena"') || stadiumsHtml.includes('"@type": "StadiumOrArena"'), "/womens-world-cup-2027/stadiums emits StadiumOrArena JSON-LD");
check(stadiumsHtml.includes("29/32"), "/womens-world-cup-2027/stadiums uses dynamic 29/32 count");
check(stadiumsHtml.includes("Brazil 2027 Host Map"), "/womens-world-cup-2027/stadiums renders interactive Brazil 8-city SVG map");

const drawHtml = readRoute("/womens-world-cup-2027/draw");
check(drawHtml.includes("MAM Rio") && drawHtml.includes("December 7, 2026") && drawHtml.includes("December 10, 2026"), "/womens-world-cup-2027/draw includes MAM Rio, Dec 7 Ranking pots, and Dec 10 Play-Off Draw");
check(drawHtml.includes("FIFA+") && drawHtml.includes("Netflix") && drawHtml.includes("Julie Ertz") && drawHtml.includes("Zanara") && drawHtml.includes("4:30 PM") && drawHtml.includes("10:30 AM"), "/womens-world-cup-2027/draw includes FIFA+, Netflix, ceremony cast, Zanara, UK GMT, and US CT start times");
check(drawHtml.includes("Austria (#23)") && drawHtml.includes("Venezuela (#42)") && drawHtml.includes("Haiti (#45)"), "/womens-world-cup-2027/draw includes Dec 10 Inter-Confederation Play-Off seedings");
check(drawHtml.includes("Group H") && drawHtml.includes("Confirmed Pot 1 Seeds"), "/womens-world-cup-2027/draw includes Groups A–H board and Confirmed Pot 1 Seeds");
check(drawHtml.includes("Canada") && drawHtml.includes("FIFA #8") && drawHtml.includes("Official Pots &amp; Time"), "/womens-world-cup-2027/draw reflects Dec 7 official Pot 1 (Canada #8) & CTR-optimized title");
check(teamsHtml.includes("2027 Women&#x27;s World Cup Qualified Teams (29/32)") || teamsHtml.includes("2027 Women's World Cup Qualified Teams (29/32)"), "/womens-world-cup-2027/teams title includes exact 'Qualified Teams (29/32)' phrase");
check(hubHtml.includes("Dates &amp; Guide") && !hubHtml.includes("<title>2027 Women's World Cup Brazil — Draw"), "/womens-world-cup-2027 Hub title de-cannibalizes Draw queries in favor of /draw");
check(drawHtml.includes('id="draw-simulator"') && drawHtml.includes("Simulate Full Draw"), "/womens-world-cup-2027/draw includes interactive FIFA Draw Simulator");

const ticketsHtml = readRoute("/womens-world-cup-2027/tickets");
check(ticketsHtml.includes("FIFA.com/tickets") && ticketsHtml.includes("Visa Presale") && ticketsHtml.includes("FIFA ID"), "/womens-world-cup-2027/tickets covers official FIFA.com/tickets sales phases & FIFA ID");
check(ticketsHtml.includes("Brazilian Real (BRL") && ticketsHtml.includes("Pix"), "/womens-world-cup-2027/tickets covers Brazil currency (BRL) & payment basics");
check(ticketsHtml.includes('role="region"') && ticketsHtml.includes('tabindex="0"'), "/womens-world-cup-2027/tickets uses accessible scrollable responsive table wrapper");
check(ticketsHtml.includes('"@type":"FAQPage"') || ticketsHtml.includes('"@type": "FAQPage"'), "/womens-world-cup-2027/tickets emits FAQPage JSON-LD");

// 6. 8-Language i18n parity check (en, tr, es, fr, de, pt, ar, ja)
const enCopy = getWwcCopy("en");
for (const l of LANGUAGES) {
  const copy = getWwcCopy(l.code);
  check(Boolean(T[l.code]?.nav_wwc2027), `lib/i18n.ts defines nav_wwc2027 for ${l.code}`);
  check(Boolean(copy.hubH1 && copy.drawH1 && copy.stadiumsH1 && copy.spotTitle), `lib/wwc2027/i18n.ts defines core copy for ${l.code}`);
  check(Boolean(wwcCountryName("brazil", l.code, "")), `WWC country name for Brazil defined in ${l.code}`);
  if (l.code !== "en") {
    check(copy.hubLead(29) !== enCopy.hubLead(29), `${l.code} translates hubLead (no EN fallback)`);
    check(copy.drawLead !== enCopy.drawLead, `${l.code} translates drawLead (no EN fallback)`);
    check(copy.drawRules[0].title !== enCopy.drawRules[0].title, `${l.code} translates drawRules (no EN fallback)`);
    check(copy.drawPots[0].pot !== enCopy.drawPots[0].pot, `${l.code} translates drawPots (no EN fallback)`);
    check(copy.teamsLeadBeforeLink(29, 3) !== enCopy.teamsLeadBeforeLink(29, 3), `${l.code} translates teamsLead (no EN fallback)`);
    check(copy.stadiumsLead("469,718") !== enCopy.stadiumsLead("469,718"), `${l.code} translates stadiumsLead (no EN fallback)`);
    check(copy.filterNoMatch("xyz") !== enCopy.filterNoMatch("xyz"), `${l.code} translates filterNoMatch (no EN fallback)`);
  }
}

const trCopy = getWwcCopy("tr");
check(!trCopy.hubLead(29).includes("ikonik"), "TR hubLead omits 'ikonik' AI cliché");
check(!trCopy.cdYourTime.includes("Senin saatinle"), "TR countdown uses neutral sports-desk register ('Yerel saatiniz:')");
check(trCopy.statVenues === "Ev Sahibi Stadyum", "TR statVenues uses 'Ev Sahibi Stadyum'");
check(!trCopy.drawWatchBody.includes("canlı ekran getirecek"), "TR drawWatchBody uses natural Turkish ('canlı yayınlayacak')");
check(!trCopy.drawPlayoffBody.includes("bileti dolduracak"), "TR drawPlayoffBody avoids broken idiom ('bileti dolduracak')");
check(!trCopy.drawRules[1].body.includes("boşaltır"), "TR drawRules uses natural Turkish ('Önce 1. Torba çekilir')");
check(!trCopy.hubFormatHeading.includes("Sade 32"), "TR hubFormatHeading uses 'Klasik 32 Takımlı Format'");
check(!trCopy.drawBoardLead.includes("slot"), "TR drawBoardLead avoids anglicism 'slot'");
check(!trCopy.stadiumsH1.includes("8 Resmi Brezilya Ev Sahibi Stadyumu"), "TR stadiumsH1 uses natural Turkish noun order");
check(
  !trCopy.teamsLeadAfterLink.includes("öncesinde kalan son"),
  "TR teamsLeadAfterLink does not claim Feb–Mar 2027 play-offs happen before Dec 11 Draw",
);

// 7. Multilingual localized WWC 2027 SSR routes & bidirectional hreflang (28 localized + 4 EN = 32)
const LOCALIZED_LANGS = ["tr", "es", "fr", "de", "pt", "ar", "ja"] as const;
const NATIVE_SSR_MARKERS: Record<(typeof LOCALIZED_LANGS)[number], string> = {
  tr: "Brezilya",
  es: "Brasil",
  fr: "Brésil",
  de: "Brasilien",
  pt: "Brasil",
  ar: "البرازيل",
  ja: "ブラジル",
};

for (const baseRoute of wwcRoutes) {
  const enHtml = readRoute(baseRoute);
  const enHreflangMatches = [...enHtml.matchAll(/<link[^>]+rel="alternate"[^>]+href[Ll]ang="([^"]+)"[^>]+href="([^"]+)"/g)];
  check(
    enHreflangMatches.length === 9,
    `${baseRoute} emits all 9 hreflang alternates (x-default + 8 languages; got ${enHreflangMatches.length})`,
  );

  for (const langCode of LOCALIZED_LANGS) {
    const locRoute = `/${langCode}${baseRoute}`;
    check(sitemapXml.includes(`<loc>${BASE}${locRoute}</loc>`), `sitemap.xml includes ${locRoute}`);
    const locHtml = readRoute(locRoute);
    const locNoScript = locHtml.replace(/<script[\s\S]*?<\/script>/gi, "");
    const locBody = locNoScript.replace(/^[\s\S]*?<body[^>]*>/i, "");
    const locHreflangs = [...locHtml.matchAll(/<link[^>]+rel="alternate"[^>]+href[Ll]ang="([^"]+)"[^>]+href="([^"]+)"/g)];
    check(locHreflangs.length === 9, `${locRoute} emits all 9 bidirectional hreflang alternates (got ${locHreflangs.length})`);
    check(locHtml.includes(`<link rel="canonical" href="${BASE}${locRoute}"`), `${locRoute} is self-canonical`);
    check(locHtml.includes("og:image"), `${locRoute} emits og:image`);
    check(locBody.includes(NATIVE_SSR_MARKERS[langCode]), `${locRoute} renders native ${langCode} SSR HTML`);
    check(!locHtml.includes("USA 2026") && !locHtml.includes("Mexico 2026"), `${locRoute} has zero 2026 keyword bleed`);
    check(!locHtml.includes("22/32") && !locHtml.includes("22 / 32") && !locHtml.includes("22 of 32"), `${locRoute} has zero stale 22/32 counts`);
    check(
      !locBody.includes(">Languages:<") &&
        !locBody.includes("Groups A–H Board") &&
        !locBody.includes("Automatic Pot 1 top seed") &&
        !locBody.includes("Brazil qualify automatically as tournament hosts") &&
        !locBody.includes("All 11 direct European spots are confirmed"),
      `${locRoute} has zero untranslated English data/UI leaks`,
    );
    if (langCode === "ar") {
      check(locBody.includes('dir="rtl"'), `${locRoute} sets dir="rtl" in static SSR HTML`);
    }
    if (langCode === "tr" && baseRoute === "/womens-world-cup-2027/teams") {
      check(
        !locHtml.includes('"North America') && !locHtml.includes("World Cup debut"),
        "/tr/womens-world-cup-2027/teams ItemList JSON-LD has zero English region/note leaks",
      );
    }
    if (langCode === "tr" && baseRoute === "/womens-world-cup-2027/stadiums") {
      check(!locBody.includes("12–16°C"), "/tr/womens-world-cup-2027/stadiums has zero contradictory 12–16°C Porto Alegre copy");
    }
    const footerMatch = locHtml.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);
    const footerHtml = footerMatch ? footerMatch[1] : "";
    check(
      footerHtml.includes(`href="/${langCode}/womens-world-cup-2027"`) &&
        footerHtml.includes(`href="/${langCode}/womens-world-cup-2027/draw"`) &&
        !footerHtml.includes('href="/womens-world-cup-2027"'),
      `${locRoute} footer keeps WWC 2027 links inside /${langCode}/`,
    );
  }
}

// 8. Event & SportsEvent JSON-LD completeness across all 16 WWC 2027 Hub & Draw pages (EN + 7 languages)
function extractJsonLdNodes(html: string): Record<string, unknown>[] {
  const nodes: Record<string, unknown>[] = [];
  const matches = html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi);
  for (const m of matches) {
    try {
      const parsed = JSON.parse(m[1]);
      if (parsed && typeof parsed === "object") nodes.push(parsed as Record<string, unknown>);
    } catch {
      // ignore malformed scripts (test below will fail if expected Event node missing)
    }
  }
  return nodes;
}

const eventRoutes = [
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/draw",
  ...LOCALIZED_LANGS.flatMap((langCode) => [
    `/${langCode}/womens-world-cup-2027`,
    `/${langCode}/womens-world-cup-2027/draw`,
  ]),
];

for (const route of eventRoutes) {
  const html = readRoute(route);
  const nodes = extractJsonLdNodes(html);
  const isDraw = route.endsWith("/draw");
  const expectedType = isDraw ? "Event" : "SportsEvent";
  const ev = nodes.find((n) => n["@type"] === expectedType);
  check(Boolean(ev), `${route} emits ${expectedType} JSON-LD`);
  if (!ev) continue;
  const desc = typeof ev.description === "string" ? ev.description : "";
  const startDate = typeof ev.startDate === "string" ? ev.startDate : "";
  const endDate = typeof ev.endDate === "string" ? ev.endDate : "";
  const images = Array.isArray(ev.image) ? ev.image : [];
  check(desc.length >= 25, `${route} ${expectedType} includes factual description (${desc.length} chars)`);
  check(Boolean(startDate) && Boolean(endDate) && Date.parse(endDate) > Date.parse(startDate), `${route} ${expectedType} has valid startDate & endDate`);
  check(
    images[0] === `${BASE}/womens-world-cup-2027/opengraph-image`,
    `${route} ${expectedType} includes crawlable 1200x630 PNG image`,
  );
  if (isDraw) {
    const perf = ev.performer as Record<string, unknown> | undefined;
    check(
      Boolean(perf && perf["@type"] === "PerformingGroup" && perf.name === "FIFA"),
      `${route} Event includes valid PerformingGroup performer`,
    );
  } else {
    const perf = ev.performer;
    check(
      Array.isArray(perf) && perf.length === WWC2027_QUALIFIED_TEAMS.length,
      `${route} SportsEvent includes ${WWC2027_QUALIFIED_TEAMS.length} SportsTeam performers`,
    );
  }
  check(ev.offers === undefined, `${route} ${expectedType} omits fabricated offers`);
}

console.log(`\nWWC 2027 Phase 1 Summary: ${passed} passed, ${failed} failed.`);
if (failed > 0) process.exit(1);
