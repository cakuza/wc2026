/**
 * Deterministic SEO, open-prose depth, schema completeness, internal-linking,
 * and pairwise 5-gram shingle uniqueness gate for 2027 Women's World Cup
 * Groups A–H scouting preview pages.
 *
 * Usage:
 *   npx tsx scripts/test-wwc2027-group-scouting.ts
 */
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_WWC_GROUP_SLUGS } from "../lib/wwc2027/groupScoutingGuides";

const OUT_DIR = join(process.cwd(), "out");
const BASE = "https://www.worldcupmatchday.com";

let passed = 0;
let failed = 0;

function check(cond: boolean, label: string, detail?: string): void {
  if (cond) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function decodeEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function extractMain(html: string): string {
  const start = html.indexOf("<main");
  if (start === -1) return "";
  const openEnd = html.indexOf(">", start);
  const end = html.lastIndexOf("</main>");
  if (openEnd === -1 || end === -1 || end <= openEnd) return "";
  return html.slice(openEnd + 1, end);
}

function stripTags(html: string): string {
  return decodeEntities(html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractOpenProseWords(mainHtml: string): number {
  const noScripts = mainHtml.replace(/<script[\s\S]*?<\/script>/gi, " ");
  const blocks = noScripts.match(/<(p|li|dd)\b[^>]*>[\s\S]*?<\/\1>/gi) ?? [];
  const joined = blocks.map((b) => stripTags(b)).join(" ");
  const words = joined.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w));
  return words.length;
}

function fiveGramShingles(text: string): Set<string> {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const set = new Set<string>();
  for (let i = 0; i <= tokens.length - 5; i++) {
    set.add(tokens.slice(i, i + 5).join(" "));
  }
  return set;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const x of a) {
    if (b.has(x)) inter++;
  }
  return inter / (a.size + b.size - inter);
}

function extractJsonLd(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  const re = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    try {
      out.push(JSON.parse(m[1]) as Record<string, unknown>);
    } catch {
      // handled by null check below
    }
  }
  return out;
}

const BANNED_AI_CLICHES = [
  "delve",
  "tapestry",
  "testament",
  "beacon",
  "game-changer",
  "moreover",
  "furthermore",
  "in conclusion",
  "underscores",
  "unleash",
  "unlock",
  "razor-thin",
] as const;

console.log("=== WWC 2027 Groups A–H Scouting Guides Audit ===\n");

const shingleBySlug = new Map<string, Set<string>>();
const wordsBySlug = new Map<string, number>();
let corpusRelentlessCount = 0;

for (const slug of ALL_WWC_GROUP_SLUGS) {
  const relPath = `womens-world-cup-2027/groups/${slug}.html`;
  const fullPath = join(OUT_DIR, relPath);
  check(existsSync(fullPath), `${relPath} exists`);
  if (!existsSync(fullPath)) continue;

  const html = readFileSync(fullPath, "utf8");
  const mainHtml = extractMain(html);
  check(mainHtml.length > 0, `${slug} has <main>`);

  const h1Count = (html.match(/<h1\b/g) || []).length;
  check(h1Count === 1, `${slug} has exact 1 <h1>`, `got ${h1Count}`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? decodeEntities(titleMatch[1]) : "";
  check(title.length > 0 && title.length <= 70, `${slug} title <= 70 chars`, `len=${title.length} "${title}"`);

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const ogUrlMatch = html.match(/<meta property="og:url" content="([^"]+)"/);
  const expectedUrl = `${BASE}/womens-world-cup-2027/groups/${slug}`;
  check(canonicalMatch?.[1] === expectedUrl, `${slug} canonical matches`, `got ${canonicalMatch?.[1]}`);
  check(ogUrlMatch?.[1] === expectedUrl, `${slug} og:url matches canonical`, `got ${ogUrlMatch?.[1]}`);

  const detailsCount = (mainHtml.match(/<details\b/gi) || []).length;
  check(detailsCount === 0, `${slug} has zero collapsed <details> in <main>`, `got ${detailsCount}`);

  const proseWords = extractOpenProseWords(mainHtml);
  wordsBySlug.set(slug, proseWords);
  check(proseWords >= 900, `${slug} open prose >= 900 words`, `got ${proseWords}`);

  const ldBlocks = extractJsonLd(html);
  const bc = ldBlocks.find((b) => b["@type"] === "BreadcrumbList");
  const art = ldBlocks.find((b) => b["@type"] === "Article");
  const list = ldBlocks.find((b) => b["@type"] === "ItemList");
  const faq = ldBlocks.find((b) => b["@type"] === "FAQPage");
  check(Boolean(bc), `${slug} includes BreadcrumbList JSON-LD`);
  check(
    Boolean(art) &&
      (art?.author as Record<string, unknown> | undefined)?.name ===
        "WorldCupMatchDay Editorial Desk",
    `${slug} includes Article JSON-LD authored by WorldCupMatchDay Editorial Desk`,
  );
  const listItems = (list?.itemListElement as Array<Record<string, unknown>> | undefined) ?? [];
  check(
    Boolean(list) &&
      listItems.length === 4 &&
      listItems.every((it) => typeof it.url === "string" && it.url.length > 0),
    `${slug} includes ItemList JSON-LD with 4 url-bearing items`,
  );
  const faqItems = (faq?.mainEntity as Array<Record<string, unknown>> | undefined) ?? [];
  check(Boolean(faq) && faqItems.length === 3, `${slug} includes FAQPage JSON-LD with 3 Q&As`);

  const proseOnly = (mainHtml.replace(/<script[\s\S]*?<\/script>/gi, " ").match(/<(p|li|dd)\b[^>]*>[\s\S]*?<\/\1>/gi) ?? [])
    .map((b) => stripTags(b))
    .join(" ");
  const emDashCount = (proseOnly.match(/—/g) || []).length;
  check(emDashCount <= 3, `${slug} prose em-dashes <= 3`, `got ${emDashCount}`);
  const lowerProse = proseOnly.toLowerCase();
  for (const cliché of BANNED_AI_CLICHES) {
    const hits = (lowerProse.match(new RegExp(`\\b${cliché}\\b`, "g")) || []).length;
    check(hits === 0, `${slug} avoids banned AI cliché "${cliché}"`, `got ${hits}`);
  }
  corpusRelentlessCount += (lowerProse.match(/\brelentless(?:ly)?\b/g) || []).length;
  shingleBySlug.set(slug, fiveGramShingles(proseOnly));
  console.log(`  ${slug}: ${proseWords} open prose words | title=${title.length} chars | details=${detailsCount} | em-dashes=${emDashCount}`);
}

// Audit Rabat Play-Off Finals 6-Team Scouting Guide alongside Groups A–H
const PLAYOFFS_REL = "womens-world-cup-2027/playoffs.html";
const playoffsFull = join(OUT_DIR, PLAYOFFS_REL);
check(existsSync(playoffsFull), `${PLAYOFFS_REL} exists`);
if (existsSync(playoffsFull)) {
  const html = readFileSync(playoffsFull, "utf8");
  const mainHtml = extractMain(html);
  check(mainHtml.length > 0, "playoffs has <main>");

  const h1Count = (html.match(/<h1\b/g) || []).length;
  check(h1Count === 1, "playoffs has exact 1 <h1>", `got ${h1Count}`);

  const titleMatch = html.match(/<title>([^<]+)<\/title>/);
  const title = titleMatch ? decodeEntities(titleMatch[1]) : "";
  check(title.length > 0 && title.length <= 70, "playoffs title <= 70 chars", `len=${title.length} "${title}"`);

  const canonicalMatch = html.match(/<link rel="canonical" href="([^"]+)"/);
  const ogUrlMatch = html.match(/<meta property="og:url" content="([^"]+)"/);
  const expectedUrl = `${BASE}/womens-world-cup-2027/playoffs`;
  check(canonicalMatch?.[1] === expectedUrl, "playoffs canonical matches", `got ${canonicalMatch?.[1]}`);
  check(ogUrlMatch?.[1] === expectedUrl, "playoffs og:url matches canonical", `got ${ogUrlMatch?.[1]}`);

  const detailsCount = (mainHtml.match(/<details\b/gi) || []).length;
  check(detailsCount === 0, "playoffs has zero collapsed <details> in <main>", `got ${detailsCount}`);

  const proseWords = extractOpenProseWords(mainHtml);
  wordsBySlug.set("playoffs", proseWords);
  check(proseWords >= 1100, "playoffs open prose >= 1100 words", `got ${proseWords}`);

  const ldBlocks = extractJsonLd(html);
  const bc = ldBlocks.find((b) => b["@type"] === "BreadcrumbList");
  const art = ldBlocks.find((b) => b["@type"] === "Article");
  const list = ldBlocks.find((b) => b["@type"] === "ItemList");
  const faq = ldBlocks.find((b) => b["@type"] === "FAQPage");
  check(Boolean(bc), "playoffs includes BreadcrumbList JSON-LD");
  check(
    Boolean(art) &&
      (art?.author as Record<string, unknown> | undefined)?.name ===
        "WorldCupMatchDay Editorial Desk",
    "playoffs includes Article JSON-LD authored by WorldCupMatchDay Editorial Desk",
  );
  const listItems = (list?.itemListElement as Array<Record<string, unknown>> | undefined) ?? [];
  check(
    Boolean(list) &&
      listItems.length === 3 &&
      listItems.every((it) => typeof it.url === "string" && it.url.length > 0),
    "playoffs includes ItemList JSON-LD with 3 url-bearing items",
  );
  const faqItems = (faq?.mainEntity as Array<Record<string, unknown>> | undefined) ?? [];
  check(Boolean(faq) && faqItems.length === 4, "playoffs includes FAQPage JSON-LD with 4 Q&As");

  const proseOnly = (mainHtml.replace(/<script[\s\S]*?<\/script>/gi, " ").match(/<(p|li|dd)\b[^>]*>[\s\S]*?<\/\1>/gi) ?? [])
    .map((b) => stripTags(b))
    .join(" ");
  const emDashCount = (proseOnly.match(/—/g) || []).length;
  check(emDashCount <= 3, "playoffs prose em-dashes <= 3", `got ${emDashCount}`);
  const lowerProse = proseOnly.toLowerCase();
  for (const cliché of BANNED_AI_CLICHES) {
    const hits = (lowerProse.match(new RegExp(`\\b${cliché}\\b`, "g")) || []).length;
    check(hits === 0, `playoffs avoids banned AI cliché "${cliché}"`, `got ${hits}`);
  }
  corpusRelentlessCount += (lowerProse.match(/\brelentless(?:ly)?\b/g) || []).length;
  shingleBySlug.set("playoffs", fiveGramShingles(proseOnly));
  console.log(`  playoffs: ${proseWords} open prose words | title=${title.length} chars | details=${detailsCount} | em-dashes=${emDashCount}`);
}

check(
  corpusRelentlessCount <= 2,
  "corpus-wide relentless/relentlessly count <= 2 across all 9 guides",
  `got ${corpusRelentlessCount}`,
);

const allEditorialSlugs = [...ALL_WWC_GROUP_SLUGS, "playoffs"];
console.log("\nPairwise 5-gram shingle overlap across all 9 guides (target < 15.0%):");
let maxOverlap = 0;
let maxPair = "";
for (let i = 0; i < allEditorialSlugs.length; i++) {
  for (let j = i + 1; j < allEditorialSlugs.length; j++) {
    const a = allEditorialSlugs[i];
    const b = allEditorialSlugs[j];
    const sA = shingleBySlug.get(a);
    const sB = shingleBySlug.get(b);
    if (!sA || !sB) continue;
    const ov = jaccard(sA, sB);
    if (ov > maxOverlap) {
      maxOverlap = ov;
      maxPair = `${a} vs ${b}`;
    }
    check(ov < 0.15, `5-gram overlap ${a} vs ${b} < 15%`, `${(ov * 100).toFixed(2)}%`);
  }
}
console.log(`  Max pairwise 5-gram Jaccard overlap: ${(maxOverlap * 100).toFixed(2)}% (${maxPair})`);

const indexHtml = readFileSync(join(OUT_DIR, "index.html"), "utf8");
const groupsHubHtml = readFileSync(join(OUT_DIR, "womens-world-cup-2027/groups.html"), "utf8");
const wwcHubHtml = readFileSync(join(OUT_DIR, "womens-world-cup-2027.html"), "utf8");
const wwcTeamsHtml = readFileSync(join(OUT_DIR, "womens-world-cup-2027/teams.html"), "utf8");
const wwcDrawHtml = readFileSync(join(OUT_DIR, "womens-world-cup-2027/draw.html"), "utf8");
const sitemapXml = readFileSync(join(OUT_DIR, "sitemap.xml"), "utf8");
const sitemapCount = (sitemapXml.match(/<loc>/g) || []).length;
check(sitemapCount === 281, `sitemap has 281 URLs`, `got ${sitemapCount}`);

check(wwcHubHtml.includes("/womens-world-cup-2027/playoffs"), "out/womens-world-cup-2027.html links to /womens-world-cup-2027/playoffs");
check(wwcTeamsHtml.includes("/womens-world-cup-2027/playoffs"), "out/womens-world-cup-2027/teams.html links to /womens-world-cup-2027/playoffs");
check(wwcDrawHtml.includes("/womens-world-cup-2027/playoffs"), "out/womens-world-cup-2027/draw.html links to /womens-world-cup-2027/playoffs");
check(sitemapXml.includes(`<loc>${BASE}/womens-world-cup-2027/playoffs</loc>`), "out/sitemap.xml includes /womens-world-cup-2027/playoffs");

for (const slug of ALL_WWC_GROUP_SLUGS) {
  const href = `/womens-world-cup-2027/groups/${slug}`;
  check(indexHtml.includes(href), `out/index.html links to ${href}`);
  check(groupsHubHtml.includes(href), `out/womens-world-cup-2027/groups.html links to ${href}`);
  check(sitemapXml.includes(`<loc>${BASE}${href}</loc>`), `out/sitemap.xml includes ${href}`);
}

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
