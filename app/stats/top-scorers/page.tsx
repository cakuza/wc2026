import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LastUpdated } from "@/components/LastUpdated";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { StatsNav } from "@/components/StatsNav";
import { TopScorersTable } from "@/components/TopScorersTable";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { hasTrustedTopScorerData, topScorerRows } from "@/lib/topScorersPageData";
import { slugFor } from "@/lib/teams";

const BASE = "https://www.worldcupmatchday.com";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Top Scorers — Golden Boot Standings",
  description: "Kylian Mbappé won the 2026 FIFA World Cup Golden Boot with 10 goals. See the complete final top scorers table, goals, assists and team totals across all 104 matches.",
  alternates: { canonical: `${BASE}/stats/top-scorers` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Top Scorers — Golden Boot Standings",
    description: "Kylian Mbappé won the 2026 FIFA World Cup Golden Boot with 10 goals. See the complete final top scorers table, goals, assists and team totals across all 104 matches.",
    url: `${BASE}/stats/top-scorers`,
    type: "website",
  },
  twitter: {
    images: [DEFAULT_OG_IMAGE.url],
    card: "summary_large_image",
    title: "World Cup 2026 Top Scorers — Golden Boot Standings",
    description: "Kylian Mbappé won the 2026 FIFA World Cup Golden Boot with 10 goals. See the complete final top scorers table, goals, assists and team totals across all 104 matches.",
  },
};

const breadcrumbs = [{ label: "Home", href: "/" }, { label: "Stats", href: "/stats" }, { label: "Top Scorers" }];

export default async function TopScorersPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const topScorers = topScorerRows(snapshot.topScorers);
  const refreshPolicy = getLiveRefreshPolicy(Object.values(snapshot.matches));
  const hasData = hasTrustedTopScorerData(snapshot);
  const breadcrumbSchema = breadcrumbLd(breadcrumbs, BASE);
  const itemListLd = hasData ? {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "World Cup 2026 Top Scorers",
    description: "Leading goal scorers at the 2026 FIFA World Cup.",
    url: `${BASE}/stats/top-scorers`,
    numberOfItems: topScorers.length,
    itemListElement: topScorers.slice(0, 10).map((scorer) => ({ "@type": "ListItem", position: scorer.rank, name: scorer.playerName, url: scorer.teamKey ? `${BASE}/teams/${slugFor(scorer.teamKey)}` : `${BASE}/stats/top-scorers`, description: `${scorer.goals} goal${scorer.goals !== 1 ? "s" : ""}${scorer.teamName ? ` — ${scorer.teamName}` : ""}` })),
  } : null;

  return <>
    <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
    <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
    {breadcrumbSchema ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} /> : null}
    {itemListLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} /> : null}
    <div className="mx-auto max-w-3xl px-4 py-8">
      <BreadcrumbNav items={breadcrumbs} />
      <p className="mb-1 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">World Cup 2026</p>
      <h1 className="mb-1 font-heading text-3xl font-extrabold uppercase tracking-wide text-ink sm:text-4xl">Top Scorers</h1>
      <p className="mb-2 text-sm text-faint">Final Golden Boot standings.</p>
      <p className="mb-4 text-sm leading-relaxed text-muted">The final FIFA World Cup Golden Boot standings. Kylian Mbappé won the Golden Boot with 10 goals. Players tied on goals stay level here unless the available, complete tiebreak information separates them.</p>
      <StatsNav />
      {hasData ? <><TopScorersTable rows={topScorers} /><p className="-mt-3 mb-4 text-xs leading-relaxed text-faint">Assist markers are provider-recorded event data, not official FIFA assist awards. An asterisk means the available assist or minutes coverage is incomplete and is not used to break a goals tie.</p><LastUpdated isoTimestamp={snapshot.updatedAt} label="Scorer data last synced" /></> : !snapshot.isFallback ? <div className="mb-6 rounded-xl border border-line bg-surface px-4 py-4 text-sm text-faint">No scorer data available yet. This table populates once enriched goal events from completed matches are synced.</div> : null}
      <section aria-labelledby="golden-boot-context-heading" className="mt-6 rounded-xl border border-line bg-surface p-5">
        <h2 id="golden-boot-context-heading" className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
          2026 Golden Boot Race &amp; Scoring Context
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          With the expanded 48-team format increasing the maximum matches for semi-finalists to eight
          (three group matches plus five knockout rounds), the 2026 FIFA World Cup generated{" "}
          {snapshot.tournamentStats.totalGoals} goals across {snapshot.tournamentStats.matchesPlayed}{" "}
          matches. France forward Kylian Mbappé secured the Golden Boot with 10 goals, while
          decisive knockout strikes — including Ferran Torres&apos;s 106th-minute Final winner for
          Spain and a 10-goal third-place match between England and France (6–4) — shaped the final
          standings above.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Own goals and post-extra-time penalty shootout kicks are excluded from Golden Boot totals
          in accordance with FIFA rules. View complete assist, card, and shootout leaderboards on{" "}
          <Link href="/stats/players" className="font-semibold text-accentText underline underline-offset-2">
            Player Stats
          </Link>{" "}
          or read our{" "}
          <Link href="/world-cup-2026-data-sources" className="font-semibold text-accentText underline underline-offset-2">
            data provenance methodology
          </Link>
          . For the wider cultural story behind football&apos;s biggest names from Pelé and Mia Hamm
          to Kylian Mbappé and Aitana Bonmatí, see our{" "}
          <Link href="/world-cup-iconic-names-and-culture" className="font-semibold text-accentText underline underline-offset-2">
            iconic World Cup names and football culture guide
          </Link>
          .
        </p>
      </section>
      <div className="mt-6 flex flex-wrap gap-3">
        {[{ href: "/stats", label: "All Stats" }, { href: "/groups", label: "Group Standings" }, { href: "/world-cup-third-place-qualification", label: "Third-Place Table" }, { href: "/qualified-eliminated-teams", label: "Qualified Teams" }].map((link) => <Link key={link.href} href={link.href} className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink">{link.label}</Link>)}
      </div>
    </div>
  </>;
}
