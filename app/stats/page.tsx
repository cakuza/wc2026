import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import StatsContent from "@/components/StatsContent";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { getArchiveState } from "@/lib/archiveLifecycle";
import { ARCHIVE_DEFAULT_DATE, MATCHES } from "@/lib/matches";
import { getTiedLeaders } from "@/lib/tournamentStats";

const BASE = "https://www.worldcupmatchday.com";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Statistics" },
];

export const revalidate = 60;
// export const dynamic = "force-dynamic"; // removed for ISR

/** "A" / "A & B" / "A, B & C" — for naming every player tied for a leaderboard's top value. */
function joinNames(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} & ${names[1]}`;
  return `${names.slice(0, -1).join(", ")} & ${names[names.length - 1]}`;
}

export async function generateMetadata(): Promise<Metadata> {
  const snapshot = await getTournamentLiveSnapshot();
  const stats = snapshot.tournamentStats;

  const title = "World Cup 2026 Stats: Goals, Records & Leaders";
  const description = `Complete 2026 FIFA World Cup statistics archive — all ${stats.totalGoals} goals across ${stats.matchesPlayed} matches, top scorers, clean sheet leaders and team metrics.`;

  return {
    title,
    description,
    alternates: { canonical: `${BASE}/stats` },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title, description, url: `${BASE}/stats`, type: "website" },
  };
}

export default async function StatsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const archive = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now: new Date(ARCHIVE_DEFAULT_DATE) });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: archive.isComplete ? "2026 World Cup Final Statistics" : "2026 World Cup Statistics",
    description: `2026 World Cup tournament stats, including matches played (${snapshot.tournamentStats.matchesPlayed}), total goals (${snapshot.tournamentStats.totalGoals}), team stats, clean sheets and top scorers.`,
    url: `${BASE}/stats`,
  };
  const hasEventData = snapshot.topScorers.length > 0;
  const refreshPolicy = getLiveRefreshPolicy(Object.values(snapshot.matches));

  return (
    <>
      <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }}
      />
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      {snapshot.isFallback ? (
        <div className="mx-auto max-w-5xl px-4 pt-6">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}
      <StatsContent
        tournamentStats={snapshot.tournamentStats}
        teamLeaderboards={snapshot.teamLeaderboards}
        topScorers={snapshot.topScorers}
        playerEventLeaderboards={snapshot.playerEventLeaderboards}
        teamStatLeaderboards={snapshot.teamStatLeaderboards}
        hasEventData={hasEventData}
        awards={archive.awards}
      />

      <div className="mx-auto max-w-5xl px-4 pb-10">
        <section
          aria-labelledby="stats-hub-summary-heading"
          className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="stats-hub-summary-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            2026 World Cup Final Statistics Archive Overview
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            The first 48-team FIFA World Cup spanned 104 matches from 11 June to 19 July 2026 across
            16 stadiums in the United States, Mexico, and Canada, finishing with{" "}
            {snapshot.tournamentStats.totalGoals} goals ({snapshot.tournamentStats.averageGoalsPerMatch}{" "}
            per match) and {snapshot.tournamentStats.cleanSheets} clean sheets. Champions Spain
            allowed just one goal across the entire tournament, while England and France led all
            teams with 20 goals each and Kylian Mbappé finished as Golden Boot winner with 10 goals.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            The 48-team schedule split into 72 group-stage fixtures across 12 four-team groups
            followed by a 32-match single-elimination bracket from the Round of 32 through the
            July 19 Final at New York New Jersey Stadium. All regulation and extra-time goals —
            including Ferran Torres&apos;s 106th-minute Final winner for Spain against Argentina —
            count toward Golden Boot and team scoring totals, whereas post-match penalty shootout
            kicks are tracked separately in dedicated shootout leaderboards. Tied players and
            nations share identical rankings throughout every table.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Every ranking on this hub is computed directly from our frozen, canonical 2026 match
            archive with recorded data provenance. Dive deeper into individual{" "}
            <Link href="/stats/players" className="font-semibold text-accentText underline underline-offset-2">
              player leaderboards
            </Link>
            ,{" "}
            <Link href="/stats/teams" className="font-semibold text-accentText underline underline-offset-2">
              team attack &amp; defense tables
            </Link>
            ,{" "}
            <Link href="/stats/compare" className="font-semibold text-accentText underline underline-offset-2">
              head-to-head comparisons
            </Link>
            , or switch to our active{" "}
            <Link href="/womens-world-cup-2027" className="font-semibold text-accentText underline underline-offset-2">
              2027 Women&apos;s World Cup Brazil hub
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
