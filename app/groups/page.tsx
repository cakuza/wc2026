import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { GroupsContent } from "./GroupsContent";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";

export const revalidate = 60;
// export const dynamic = "force-dynamic"; // removed for ISR

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Groups" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Groups — All 12 Groups & Standings",
  description:
    "All 12 FIFA World Cup 2026 groups (A–L) with their four teams and standings, plus how the top two and best third-placed teams qualify for the Round of 32.",
  alternates: { canonical: `${BASE_URL}/groups` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Groups — All 12 Groups & Standings",
    description:
      "All 12 World Cup 2026 groups with teams and standings.",
    url: `${BASE_URL}/groups`,
    type: "website",
  },
};

export default async function GroupsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const refreshPolicy = getLiveRefreshPolicy(Object.values(snapshot.matches));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-5xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      {snapshot.isFallback ? (
        <div className="mx-auto max-w-5xl px-4 pt-6">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}
      <GroupsContent standings={snapshot.standingsByGroup} />

      <div className="mx-auto max-w-5xl px-4 pb-10">
        <section
          aria-labelledby="groups-overview-heading"
          className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="groups-overview-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            How the 12 Groups &amp; Third-Place Cut Worked in 2026
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            The 2026 FIFA World Cup introduced 12 four-team groups (Groups A through L) across 72
            group-stage fixtures. The top two finishers in every group (24 nations) progressed
            automatically to the Round of 32, joined by the eight highest-ranked third-placed teams
            across all 12 tables. When teams finished level on points inside a group, FIFA applied
            head-to-head results before overall goal difference and goals scored.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Click any group card above for full final tables, match scorelines, and verified
            qualification outcomes. You can also inspect the final{" "}
            <Link
              href="/world-cup-third-place-qualification"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              12-team third-place ranking
            </Link>
            , read the{" "}
            <Link
              href="/world-cup-2026-group-tiebreakers"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              official tiebreaker rules
            </Link>
            , or compare 2026&apos;s 48-team structure against the classic 32-team format returning
            for the{" "}
            <Link
              href="/womens-world-cup-2027"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              2027 Women&apos;s World Cup in Brazil
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
