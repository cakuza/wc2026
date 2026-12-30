/**
 * Deterministic verification gate for Google Publisher Policy 11112688
 * route-gating and WorldCupMatchDay Editorial Desk publisher attribution.
 *
 * Usage:
 *   npx tsx scripts/test-adsense-policy-gating.ts
 *   npx tsx scripts/test-adsense-policy-gating.ts --expect-client-id=ca-pub-2198254554444215
 */
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { isAdSenseEligiblePath } from "../components/AdSenseScript";

const OUT_DIR = join(process.cwd(), "out");
const EXPECT_ARG = process.argv.find((arg) => arg.startsWith("--expect-client-id="));
const EXPECTED_CLIENT_ID = EXPECT_ARG ? EXPECT_ARG.slice("--expect-client-id=".length) : null;

let passed = 0;
let failed = 0;

function check(condition: boolean, label: string, detail?: string): void {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`FAIL ${label}${detail ? ` — ${detail}` : ""}`);
  }
}

function walkHtmlFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      results.push(...walkHtmlFiles(full));
    } else if (entry.endsWith(".html")) {
      results.push(full);
    }
  }
  return results.sort();
}

function fileToRoute(filePath: string): string {
  const rel = "/" + relative(OUT_DIR, filePath).replace(/\\/g, "/");
  if (rel === "/index.html") return "/";
  if (rel.endsWith("/index.html")) return rel.slice(0, -"/index.html".length) || "/";
  return rel.slice(0, -".html".length);
}

function extractJsonLd(html: string): Record<string, unknown>[] {
  const out: Record<string, unknown>[] = [];
  const re = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html)) !== null) {
    try {
      out.push(JSON.parse(m[1]) as Record<string, unknown>);
    } catch {
      // handled elsewhere
    }
  }
  return out;
}

console.log("=== AdSense Policy 11112688 Route-Gating & Editorial Desk Audit ===\n");

// 1. Unit assertions on isAdSenseEligiblePath
const shouldAllow = [
  "/",
  "/womens-world-cup-2027",
  "/womens-world-cup-2027/",
  "/womens-world-cup-2027/groups",
  "/womens-world-cup-2027/groups/group-h",
  "/womens-world-cup-2027/playoffs",
  "/es/womens-world-cup-2027/draw",
  "/pt/womens-world-cup-2027/groups",
  "/world-cup-2026",
  "/world-cup-2026/results",
  "/world-cup-iconic-names-and-culture",
  "/world-cup-2026-format-explained",
  "/world-cup-2026-group-tiebreakers",
  "/world-cup-2026-knockout-bracket-explained",
  "/world-cup-2026-prize-money",
  "/world-cup-third-place-qualification",
  "/world-cup-2026-teams-by-confederation",
  "/qualified-eliminated-teams",
  "/bracket",
  "/groups",
  "/groups/group-a",
  "/groups/group-l",
  "/teams",
  "/teams/brazil",
  "/teams/england/qualification",
  "/teams/turkey/qualification",
  "/matches/match-104",
  "/schedule",
  "/stats",
  "/stats/top-scorers",
  "/stats/matches",
  "/stats/teams",
  "/stats/players",
];

const shouldBlock = [
  "",
  null,
  undefined,
  "about",
  "/404",
  "/_not-found",
  "/nonexistent-page",
  "/privacy",
  "/privacy/",
  "/terms",
  "/about",
  "/contact",
  "/editorial-policy",
  "/corrections-policy",
  "/faq",
  "/world-cup-2026-data-sources",
  "/quiz",
  "/stats/compare",
  "/today",
  "/matchday-hub",
  "/world-cup-schedule-local-time",
  "/schedule/turkey-time",
  "/schedule/eastern-time",
  "/world-cup-2026/results/2026-06-11",
  "/world-cup-2026/results/2026-07-19",
  "/groups/group-m",
  "/teams/spain/qualification",
];

for (const p of shouldAllow) {
  check(isAdSenseEligiblePath(p), `allow path "${p}"`);
}
for (const p of shouldBlock) {
  check(!isAdSenseEligiblePath(p), `block path "${String(p)}"`);
}

// 2. Full 100% compiled HTML export inspection
check(existsSync(OUT_DIR), "out/ directory exists");
if (!existsSync(OUT_DIR)) {
  console.error(`\nResult: ${passed} passed, ${failed} failed.`);
  process.exit(1);
}

const htmlFiles = walkHtmlFiles(OUT_DIR);
const eligibleRoutes: string[] = [];
const excludedRoutes: string[] = [];
let filesWithAdSenseScript = 0;

for (const file of htmlFiles) {
  const route = fileToRoute(file);
  const html = readFileSync(file, "utf8");
  const eligible = isAdSenseEligiblePath(route);
  const hasAdSenseScript = html.includes("adsbygoogle.js");

  if (hasAdSenseScript) filesWithAdSenseScript++;

  if (eligible) {
    eligibleRoutes.push(route);
    if (EXPECTED_CLIENT_ID) {
      const expectedSrc = `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${EXPECTED_CLIENT_ID}`;
      check(
        html.includes(expectedSrc),
        `eligible route ${route} includes AdSense script with client=${EXPECTED_CLIENT_ID}`,
      );
    } else {
      check(!hasAdSenseScript, `default build route ${route} omits adsbygoogle.js without env var`);
    }
  } else {
    excludedRoutes.push(route);
    check(!hasAdSenseScript, `excluded route ${route} omits adsbygoogle.js`);
  }
}

console.log(`Scanned HTML files: ${htmlFiles.length}`);
console.log(`  Eligible routes:  ${eligibleRoutes.length}`);
console.log(`  Excluded routes:  ${excludedRoutes.length}`);
console.log(`  Files with adsbygoogle.js: ${filesWithAdSenseScript}`);

check(htmlFiles.length === 295, `expected 295 HTML files, got ${htmlFiles.length}`);
check(eligibleRoutes.length === 259, `expected 259 eligible routes, got ${eligibleRoutes.length}`);
check(excludedRoutes.length === 36, `expected 36 excluded routes, got ${excludedRoutes.length}`);
check(
  eligibleRoutes.length + excludedRoutes.length === htmlFiles.length,
  "eligible + excluded partitions 100% of built HTML files",
);

if (EXPECTED_CLIENT_ID) {
  check(
    filesWithAdSenseScript === eligibleRoutes.length,
    `expected ${eligibleRoutes.length} files with adsbygoogle.js, got ${filesWithAdSenseScript}`,
  );
} else {
  check(filesWithAdSenseScript === 0, `expected 0 files with adsbygoogle.js, got ${filesWithAdSenseScript}`);
}

// 3. Account verification meta + JSON-LD + Editorial Desk checks
const indexHtml = readFileSync(join(OUT_DIR, "index.html"), "utf8");
check(
  indexHtml.includes('name="google-adsense-account" content="ca-pub-2198254554444215"'),
  "out/index.html preserves google-adsense-account verification meta tag",
);

const indexLd = extractJsonLd(indexHtml);
const orgLd = indexLd.find((b) => b["@type"] === "Organization");
check(Boolean(orgLd), "out/index.html includes Organization JSON-LD");
check(
  orgLd?.publishingPrinciples === "https://www.worldcupmatchday.com/editorial-policy",
  "Organization JSON-LD includes publishingPrinciples",
);
check(
  orgLd?.correctionsPolicy === "https://www.worldcupmatchday.com/corrections-policy",
  "Organization JSON-LD includes correctionsPolicy",
);
const contactPoint = orgLd?.contactPoint as Record<string, unknown> | undefined;
check(
  contactPoint?.["@type"] === "ContactPoint" &&
    contactPoint?.contactType === "editorial" &&
    contactPoint?.email === "worldcupmatchday@proton.me",
  "Organization JSON-LD includes editorial contactPoint",
);

const aboutHtml = readFileSync(join(OUT_DIR, "about.html"), "utf8");
check(
  aboutHtml.includes("WorldCupMatchDay Editorial Desk"),
  "out/about.html contains WorldCupMatchDay Editorial Desk",
);
check((aboutHtml.match(/<h1\b/g) || []).length === 1, "out/about.html has exactly one <h1>");
const aboutLd = extractJsonLd(aboutHtml);
const aboutPageLd = aboutLd.find((b) => b["@type"] === "AboutPage");
check(Boolean(aboutPageLd), "out/about.html includes AboutPage JSON-LD");
check(
  (aboutPageLd?.mainEntity as Record<string, unknown> | undefined)?.["@id"] ===
    "https://www.worldcupmatchday.com/#organization",
  "AboutPage JSON-LD links mainEntity to #organization",
);

const editorialHtml = readFileSync(join(OUT_DIR, "editorial-policy.html"), "utf8");
check(
  editorialHtml.includes("WorldCupMatchDay Editorial Desk"),
  "out/editorial-policy.html contains WorldCupMatchDay Editorial Desk",
);
check(
  (editorialHtml.match(/<h1\b/g) || []).length === 1,
  "out/editorial-policy.html has exactly one <h1>",
);
check(
  editorialHtml.includes("independent digital publication"),
  "out/editorial-policy.html preserves independent digital publication phrase",
);
check(
  editorialHtml.includes("documented sports-data providers"),
  "out/editorial-policy.html preserves documented sports-data providers phrase",
);
check(
  !editorialHtml.includes("rigorous developer and editor review"),
  "out/editorial-policy.html avoids forbidden staffing claim",
);

console.log(`\nResult: ${passed} passed, ${failed} failed.`);
if (failed > 0) {
  process.exit(1);
}
