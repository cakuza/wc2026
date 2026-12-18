/**
 * Deterministic verification for /womens-world-cup-2027/winners-history pillar guide.
 *
 * Run after `npm run build`:
 *   npx tsx scripts/test-wwc2027-winners-history.ts
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { OFFICIAL_WWC2027_GROUP_KEYS } from "@/lib/wwc2027/drawSimulator";
import {
  WWC_ALL_TIME_RECORDS,
  WWC_CHAMPIONS_2027_OUTLOOK,
  WWC_PAST_FINALS,
  WWC_TITLES_BY_NATION,
  WWC_WINNERS_FAQS,
} from "@/lib/wwc2027/winnersHistoryData";

let checks = 0;
function check(cond: unknown, msg: string) {
  assert.ok(cond, `FAIL: ${msg}`);
  checks++;
}

const OUT_DIR = join(process.cwd(), "out");
const BASE = "https://www.worldcupmatchday.com";

// 1. Historical data integrity
check(WWC_PAST_FINALS.length === 9, "All 9 Women's World Cup finals (1991–2023) present");
check(
  JSON.stringify(WWC_PAST_FINALS.map((f) => f.year)) ===
    JSON.stringify([1991, 1995, 1999, 2003, 2007, 2011, 2015, 2019, 2023]),
  "Finals span 1991–2023 consecutively",
);

const totalTitles = WWC_TITLES_BY_NATION.reduce((s, r) => s + r.titles, 0);
const totalRunnersUp = WWC_TITLES_BY_NATION.reduce((s, r) => s + r.runnersUp, 0);
const totalThirds = WWC_TITLES_BY_NATION.reduce((s, r) => s + r.thirdPlaces, 0);
check(totalTitles === 9, `Total titles across nations equals 9 (got ${totalTitles})`);
check(totalRunnersUp === 9, `Total runner-up finishes equals 9 (got ${totalRunnersUp})`);
check(totalThirds === 9, `Total third-place podium finishes equals 9 (got ${totalThirds})`);

const qualifiedKeys = new Set(WWC2027_QUALIFIED_TEAMS.map((t) => t.key));
check(WWC_TITLES_BY_NATION.length === 10, "All 10 historical finalists represented");
for (const row of WWC_TITLES_BY_NATION) {
  check(qualifiedKeys.has(row.teamKey), `Finalist ${row.nation} (${row.teamKey}) is confirmed for Brazil 2027`);
  check(
    OFFICIAL_WWC2027_GROUP_KEYS[row.group2027].includes(row.teamKey),
    `Finalist ${row.nation} matches official 2027 Group ${row.group2027}`,
  );
}

check(WWC_CHAMPIONS_2027_OUTLOOK.length === 5, "All 5 champion+host outlook cards defined");
check(WWC_ALL_TIME_RECORDS.length === 8, "8 all-time records defined");
check(WWC_WINNERS_FAQS.length === 6, "6 FAQs defined");

// 2. Built HTML, SEO, schema & link integrity
const pagePath = join(OUT_DIR, "womens-world-cup-2027/winners-history.html");
check(existsSync(pagePath), "out/womens-world-cup-2027/winners-history.html exists");
const rawHtml = readFileSync(pagePath, "utf8").replace(/<!-- -->/g, "");
const noScript = rawHtml.replace(/<script[\s\S]*?<\/script>/gi, "");

const titleMatch = rawHtml.match(/<title>([^<]+)<\/title>/);
check(Boolean(titleMatch), "winners-history has a <title>");
const fullTitle = (titleMatch?.[1] ?? "").replace(/&#x27;/g, "'").replace(/&amp;/g, "&");
const shortTitle = fullTitle.replace(/\s*\|\s*WorldCupMatchDay$/, "");
check(shortTitle.length <= 50, `Short title length <= 50 (got ${shortTitle.length}: "${shortTitle}")`);

check(
  rawHtml.includes(`<link rel="canonical" href="${BASE}/womens-world-cup-2027/winners-history"`),
  "winners-history is self-canonical",
);
check(
  !rawHtml.includes("USA 2026") && !rawHtml.includes("Mexico 2026"),
  "winners-history overrides root 2026 meta keywords",
);
const h1Count = (noScript.match(/<h1\b/g) || []).length;
check(h1Count === 1, `winners-history renders exactly one <h1> (got ${h1Count})`);
check(!rawHtml.includes('alt=""'), "winners-history emits zero empty alt attributes");

// Visual kit portraits, dual Germany+Norway flags, and stacked responsive tables
check(
  rawHtml.includes("/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg"),
  "winners-history renders Maracanã backdrop image",
);
for (const kitImg of [
  "/images/culture/alexia-putellas.jpg",
  "/images/culture/sophia-wilson.jpg",
  "/images/culture/ada-hegerberg.jpg",
  "/images/culture/hinata-miyazawa.jpg",
  "/images/culture/marta.jpg",
  "/images/culture/gabi-portilho.jpg",
]) {
  check(rawHtml.includes(kitImg), `winners-history uses match-kit portrait ${kitImg}`);
}
check(!rawHtml.includes("mia-hamm.jpg"), "winners-history avoids civilian-jacket mia-hamm.jpg");
check(
  rawHtml.includes("https://flagcdn.com/w80/de.png") && rawHtml.includes("https://flagcdn.com/w80/no.png"),
  "winners-history renders both Germany and Norway flags",
);
check(
  rawHtml.includes("wwc-table-wrapper") && rawHtml.includes("wwc-stack-table") && !rawHtml.includes("min-w-[820px]"),
  "winners-history uses stacked responsive tables without fixed 820px mobile overflow",
);

// /tickets visual parity & zero empty alts (EN + TR + AR)
for (const ticketRel of [
  "womens-world-cup-2027/tickets.html",
  "tr/womens-world-cup-2027/tickets.html",
  "ar/womens-world-cup-2027/tickets.html",
]) {
  const tkPath = join(OUT_DIR, ticketRel);
  check(existsSync(tkPath), `out/${ticketRel} exists`);
  const tkHtml = readFileSync(tkPath, "utf8").replace(/<!-- -->/g, "");
  check(!tkHtml.includes('alt=""'), `${ticketRel} emits zero empty alt attributes`);
  check(
    tkHtml.includes("/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg") &&
      tkHtml.includes("https://flagcdn.com/w80/us.png") &&
      tkHtml.includes("https://flagcdn.com/w80/br.png"),
    `${ticketRel} renders Maracanã hero and country flags`,
  );
}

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
  check(!rawHtml.toLowerCase().includes(phrase), `winners-history contains zero banned AI phrase ('${phrase}')`);
}

// Language bar must NOT appear on this English-only route
check(
  !rawHtml.includes("/tr/womens-world-cup-2027/winners-history") &&
    !rawHtml.includes("/es/womens-world-cup-2027/winners-history"),
  "English-only winners-history omits non-existent localized language links",
);

// JSON-LD checks: BreadcrumbList + ItemList + FAQPage
const jsonLdBlocks = [...rawHtml.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(
  (m) => JSON.parse(m[1]),
);
check(jsonLdBlocks.some((b) => b["@type"] === "BreadcrumbList"), "BreadcrumbList JSON-LD emitted");
check(
  jsonLdBlocks.some((b) => b["@type"] === "ItemList" && b.numberOfItems === 9),
  "ItemList JSON-LD lists all 9 finals",
);
const faqBlock = jsonLdBlocks.find((b) => b["@type"] === "FAQPage");
check(Boolean(faqBlock) && faqBlock.mainEntity?.length === 6, "FAQPage JSON-LD lists all 6 questions");
for (const item of faqBlock?.mainEntity ?? []) {
  check(
    noScript.includes(item.name) ||
      noScript.includes(item.name.replace(/'/g, "&#x27;")),
    `FAQPage question visibly rendered: "${item.name}"`,
  );
}

// 3. Sitemap + Internal link reachability & localization isolation
const sitemapXml = readFileSync(join(OUT_DIR, "sitemap.xml"), "utf8");
const locCount = (sitemapXml.match(/<loc>/g) || []).length;
check(
  sitemapXml.includes(`<loc>${BASE}/womens-world-cup-2027/winners-history</loc>`),
  "sitemap.xml includes /womens-world-cup-2027/winners-history",
);
check(locCount === 272, `sitemap.xml contains 272 URLs (got ${locCount})`);

const homeHtml = readFileSync(join(OUT_DIR, "index.html"), "utf8");
const hubHtml = readFileSync(join(OUT_DIR, "womens-world-cup-2027.html"), "utf8");
const esHubHtml = readFileSync(join(OUT_DIR, "es/womens-world-cup-2027.html"), "utf8");
check(homeHtml.includes('href="/womens-world-cup-2027/winners-history"'), "Homepage links /winners-history");
check(hubHtml.includes('href="/womens-world-cup-2027/winners-history"'), "WWC 2027 Hub links /winners-history");
check(
  !esHubHtml.includes('href="/womens-world-cup-2027/winners-history"'),
  "Localized /es/womens-world-cup-2027 footer/hub keeps WWC links inside /es/",
);

console.log(`PASS Winners History pillar test (${checks} checks passed)`);
