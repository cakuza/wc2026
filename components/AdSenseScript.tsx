"use client";

import Script from "next/script";
import { usePathname, useSelectedLayoutSegment } from "next/navigation";

const ELIGIBLE_EXACT_PATHS = new Set<string>([
  "/",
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
  "/teams",
  "/schedule",
  "/stats",
  "/stats/top-scorers",
  "/stats/matches",
  "/stats/teams",
  "/stats/players",
]);

const LOCALIZED_WWC_RE =
  /^\/(tr|es|fr|de|pt|ar|ja)\/womens-world-cup-2027(\/[a-z0-9-]+)*$/;
const ENGLISH_WWC_RE = /^\/womens-world-cup-2027\/[a-z0-9-]+(\/[a-z0-9-]+)*$/;
const GROUP_2026_RE = /^\/groups\/group-[a-l]$/;
const TEAM_2026_RE = /^\/teams\/[a-z0-9-]+$/;
const TEAM_QUAL_2026_RE = /^\/teams\/(england|turkey)\/qualification$/;
const MATCH_2026_RE = /^\/matches\/[a-z0-9-]+$/;

/**
 * Positive allowlist enforcing Google Publisher Policy 11112688
 * (Google-served ads on screens without publisher-content).
 *
 * Explicitly excludes legal/policy pages (/privacy, /terms, /about, /contact,
 * /editorial-policy, /corrections-policy, /faq, /world-cup-2026-data-sources),
 * utility/game screens (/quiz, /stats/compare, /today, /matchday-hub,
 * /world-cup-schedule-local-time), noindex clusters (/schedule/[zone],
 * /world-cup-2026/results/[date]), and error routes (/404, /_not-found).
 */
export function isAdSenseEligiblePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  const raw = pathname.trim();
  if (!raw.startsWith("/")) return false;
  const clean = raw.length > 1 ? raw.replace(/\/+$/, "") : "/";

  if (clean === "/404" || clean === "/_not-found") return false;
  if (clean === "/womens-world-cup-2027") return true;
  if (LOCALIZED_WWC_RE.test(clean) || ENGLISH_WWC_RE.test(clean)) return true;
  if (ELIGIBLE_EXACT_PATHS.has(clean)) return true;
  if (GROUP_2026_RE.test(clean)) return true;
  if (TEAM_2026_RE.test(clean)) return true;
  if (TEAM_QUAL_2026_RE.test(clean)) return true;
  if (MATCH_2026_RE.test(clean)) return true;

  return false;
}

export function AdSenseScript({ clientId }: { clientId?: string }) {
  const pathname = usePathname();
  const segment = useSelectedLayoutSegment();

  if (
    !clientId ||
    segment === "/_not-found" ||
    segment === "_not-found" ||
    !isAdSenseEligiblePath(pathname)
  ) {
    return null;
  }

  return (
    <Script
      id="google-adsense"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${clientId}`}
    />
  );
}
