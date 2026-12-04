import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { GroupsContent } from "./GroupsContent";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";

export const revalidate = 60;
// export const dynamic = "force-dynamic"; // removed for ISR

const BASE_URL = "https://www.worldcupmatchday.com";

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
      <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      {snapshot.isFallback ? (
        <div className="mx-auto max-w-5xl px-4 pt-6">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}
      <GroupsContent standings={snapshot.standingsByGroup} />
    </>
  );
}
