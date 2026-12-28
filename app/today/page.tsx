import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import type { GoalScorerEvent } from "@/lib/worldcup26Provider";
import type { LiveMatchData } from "@/lib/liveMatchData";
import type { MatchCenterLiveSnapshot } from "@/components/MatchCenterContent";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { TodayClientWrapper } from "@/components/TodayClientWrapper";
import { ARCHIVE_DEFAULT_DATE, MATCHES } from "@/lib/matches";
import { getTournamentPhase } from "@/lib/matchCenterSelection";
import { getArchiveState } from "@/lib/archiveLifecycle";

const BASE_URL = "https://www.worldcupmatchday.com";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const archive = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now: new Date(ARCHIVE_DEFAULT_DATE) });

  const title = archive.isComplete
    ? "2026 World Cup Complete — Final Result & Champion"
    : "World Cup Match Center — Scores, Fixtures & Kickoff Times";
  const description = archive.isComplete
    ? `The 2026 FIFA World Cup is complete. ${archive.champion} beat ${archive.runnerUp} ${archive.finalResult?.homeScore}-${archive.finalResult?.awayScore} in the Final. See the full archive of results, bracket and stats.`
    : "Follow the World Cup Match Center with live scores, upcoming fixtures, latest results, and goal scorers.";

  return {
    title,
    description,
    alternates: { canonical: `${BASE_URL}/today` },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title, description, url: `${BASE_URL}/today`, type: "website" },
  };
}

const FAQS: { q: string; a: string }[] = [
  {
    q: "What matches are happening in the World Cup?",
    a: "The 2026 World Cup has concluded. The Match Center lists all completed match results, goal scorers, and brackets.",
  },
  {
    q: "What time did the World Cup matches kick off?",
    a: "Kickoff times are shown in your selected timezone (defaults to your device's timezone, with US Eastern as the fallback, and can be changed using the timezone selector). The tournament's opening match kicked off on 11 June 2026, and the Final concluded on 19 July 2026.",
  },
  {
    q: "Where can I see the full World Cup schedule?",
    a: "The complete fixture list and results are on the schedule page, and the final groups with standings are on the groups page.",
  },
  {
    q: "Is WorldCupMatchDay affiliated with FIFA?",
    a: "No. WorldCupMatchDay is an independent fan resource for following the 2026 World Cup and is not affiliated with FIFA.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default async function TodayPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const isFallbackSnapshot = snapshot.isFallback === true;
  const liveData = snapshot.liveDataByProviderId;
  // Build slim server-side liveDataByProviderId so Next.js does not serialize
  // unused raw provider arrays (bookings, substitutions, standings) into /today HTML.
  const slimLiveDataByProviderId: Record<string, LiveMatchData> = {};
  for (const [pid, d] of Object.entries(liveData)) {
    slimLiveDataByProviderId[pid] = {
      provider: d.provider,
      providerMatchId: d.providerMatchId,
      status: d.status,
      homeScore: d.homeScore,
      awayScore: d.awayScore,
      winner: d.winner,
      stage: d.stage,
      scoreDuration: d.scoreDuration,
      regularTimeScore: d.regularTimeScore,
      extraTimeScore: d.extraTimeScore,
      penaltyShootoutScore: d.penaltyShootoutScore,
      utcDate: d.utcDate,
      lastSyncedAt: d.lastSyncedAt,
      eventDataAvailable: d.eventDataAvailable,
      goalEventCompleteness: d.goalEventCompleteness,
    };
  }
  const scorerLines: Record<string, GoalScorerEvent[]> = {};
  for (const [id, entry] of Object.entries(snapshot.matches)) {
    if (entry.scorers.length > 0) scorerLines[id] = entry.scorers;
  }
  const matchCenterSnapshot: MatchCenterLiveSnapshot = {
    snapshotId: snapshot.snapshotId,
    generatedAt: snapshot.generatedAt,
    liveDataByProviderId: slimLiveDataByProviderId,
    scorersByMatchId: scorerLines,
    resolvedParticipants,
    primaryProviderFetchedAt: snapshot.primaryProviderFetchedAt,
    primaryProviderOk: snapshot.primaryProviderOk,
  };
  const liveDataUnavailableByMatchId = Object.fromEntries(
    Object.entries(snapshot.matches).map(([id, entry]) => [id, Boolean(entry.liveDataUnavailable)]),
  );
  const now = new Date(ARCHIVE_DEFAULT_DATE);
  const tournamentPhase = getTournamentPhase({ matches: MATCHES, liveData, now });
  const archiveState = getArchiveState({ matches: MATCHES, liveData, resolvedParticipants, now });

  return (
    <>
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <TodayClientWrapper
        snapshot={matchCenterSnapshot}
        isFallbackSnapshot={isFallbackSnapshot}
        liveDataUnavailableByMatchId={liveDataUnavailableByMatchId}
        tournamentPhase={tournamentPhase}
        archiveState={archiveState}
      />

      {/* Server-rendered 2026 Final Archive Summary & 2027 Next Tournament Context */}
      <div className="mx-auto max-w-4xl px-4 pt-2 pb-8">
        <section
          aria-labelledby="today-archive-summary-heading"
          className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="today-archive-summary-heading"
            className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
          >
            2026 World Cup Final Archive &amp; Next World Cup
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            The 2026 FIFA World Cup concluded on 19 July 2026 across 16 host venues in the United
            States, Mexico, and Canada. Across all {snapshot.tournamentStats.matchesPlayed} completed
            matches, {snapshot.tournamentStats.totalGoals} goals were scored (
            {snapshot.tournamentStats.averageGoalsPerMatch} per match) with{" "}
            {snapshot.tournamentStats.cleanSheets} clean sheets recorded. Spain captured their second
            Men&apos;s World Cup title by defeating Argentina 1–0 after extra time in the Final at New
            York New Jersey Stadium (MetLife Stadium), decided by Ferran Torres in the 106th minute,
            while England beat France 6–4 in the third-place playoff.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Every archived match report, final group table, and knockout bracket path remains
            permanently accessible below. For live upcoming FIFA tournament coverage, follow our{" "}
            <Link
              href="/womens-world-cup-2027"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              2027 FIFA Women&apos;s World Cup Brazil guide
            </Link>{" "}
            — covering the December 11 Final Draw, 29 of 32 confirmed teams, 8 Brazilian host
            stadiums, and official FIFA ticket phases.
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href="/world-cup-2026"
              className="rounded-lg border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              2026 Tournament Vault →
            </Link>
            <Link
              href="/schedule"
              className="rounded-lg border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              All 104 Archived Results →
            </Link>
            <Link
              href="/womens-world-cup-2027/draw"
              className="rounded-lg border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              2027 Brazil Dec 11 Draw →
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="today-faq-heading" className="mt-10">
          <h2
            id="today-faq-heading"
            className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
          >
            FAQ
          </h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
