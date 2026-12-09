import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveDataAutoRefresh } from "@/components/LiveDataAutoRefresh";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { StandingsTable } from "@/components/StandingsTable";
import { QuickAnswer } from "@/components/QuickAnswer";
import { LastUpdated } from "@/components/LastUpdated";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { SourcesAndMethodology } from "@/components/SourcesAndMethodology";
import { Flag } from "@/components/Flag";
import { groupSlugToLetter, generateGroupStaticParams, letterToGroupSlug } from "@/lib/groupSlug";
import { teamsInGroup, GROUP_LETTERS, slugFor } from "@/lib/teams";
import { matchesInGroup, matchSlug, matchUtcDate, MATCHES } from "@/lib/matches";
import { countryName } from "@/lib/i18n";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { getLiveRefreshPolicy } from "@/lib/liveRefreshPolicy";
import { getTeamTournamentStatus } from "@/lib/teamTournamentStatus";
import { resolveGroupOutcome } from "@/lib/groupOutcomes";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";

const BASE = "https://www.worldcupmatchday.com";

export const dynamicParams = false;
// export const dynamic = "force-dynamic"; // removed for ISR
export const revalidate = 60;

export function generateStaticParams() {
  return generateGroupStaticParams();
}

function teamNamesInGroup(letter: string): string[] {
  return teamsInGroup(letter).map((t) => countryName(t.key, "en"));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ groupSlug: string }>;
}): Promise<Metadata> {
  const { groupSlug } = await params;
  const letter = groupSlugToLetter(groupSlug);
  if (!letter) return {};

  const teamNames = teamNamesInGroup(letter);
  const teamsStr = teamNames.join(", ");
  const url = `${BASE}/groups/${groupSlug}`;

  const title = `World Cup 2026 Group ${letter} Standings & Results`;
  const description = `Final 2026 World Cup Group ${letter} standings and results (${teamsStr}): points, goal difference, scores and goalscorers.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title, description, url, type: "website" },
  };
}

function fmtMatchDate(m: { date: string; time?: string }): string {
  const d = new Date(`${m.date}T${m.time ?? "00:00"}:00`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(matchUtcDate(m as Parameters<typeof matchUtcDate>[0]));
}


export default async function GroupPage({
  params,
}: {
  params: Promise<{ groupSlug: string }>;
}) {
  const { groupSlug } = await params;
  const letter = groupSlugToLetter(groupSlug);
  if (!letter) notFound();

  const teams = teamsInGroup(letter);
  const matches = matchesInGroup(letter);
  const snapshot = await getTournamentLiveSnapshot();
  const standingsRows = snapshot.standingsByGroup[letter] ?? [];
  const refreshPolicy = getLiveRefreshPolicy(Object.values(snapshot.matches));
  const teamNames = teams.map((t) => countryName(t.key, "en"));
  const teamNamesStr = teamNames.join(", ");

  const anyPlayed = standingsRows.some((r) => r.played > 0);
  const allGroupMatchesFinished = matches.every(
    (m) => snapshot.matches[matchSlug(m)]?.status === "FINISHED",
  );

  // Leader(s) — for quick answer
  const leader = standingsRows[0];
  const leaderName = leader ? countryName(leader.teamKey, "en") : null;

  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);

  const teamOutcomes = new Map<string, string>();
  if (allGroupMatchesFinished) {
    for (const row of standingsRows) {
      const status = getTeamTournamentStatus({
        teamKey: row.teamKey,
        matches: MATCHES,
        snapshotMatches: snapshot.matches,
        resolvedParticipants,
      });
      const outcome = resolveGroupOutcome(row.rank ?? 0, status.classification, allGroupMatchesFinished);
      if (outcome) {
        teamOutcomes.set(row.teamKey, outcome);
      }
    }
  }

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Groups", href: "/groups" },
    { label: `Group ${letter}` },
  ];

  // Structured data
  const breadcrumbSchema = breadcrumbLd(breadcrumbs, BASE);
  const url = `${BASE}/groups/${groupSlug}`;
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `World Cup 2026 Group ${letter} Final Standings`,
    description: `Final Group ${letter} standings, results and qualification outcomes for the 2026 FIFA World Cup.`,
    url,
    breadcrumb: breadcrumbSchema,
  };

  // Previous / next group nav
  const idx = GROUP_LETTERS.indexOf(letter);
  const prevGroup = idx > 0 ? GROUP_LETTERS[idx - 1] : null;
  const nextGroup = idx < GROUP_LETTERS.length - 1 ? GROUP_LETTERS[idx + 1] : null;

  const groupGoalsTotal = matches.reduce((sum, m) => {
    const snap = snapshot.matches[matchSlug(m)];
    return sum + (snap?.homeScore ?? 0) + (snap?.awayScore ?? 0);
  }, 0);
  const runnerUp = standingsRows[1];
  const thirdPlaced = standingsRows[2];
  const fourthPlaced = standingsRows[3];
  const runnerUpName = runnerUp ? countryName(runnerUp.teamKey, "en") : null;
  const thirdPlacedName = thirdPlaced ? countryName(thirdPlaced.teamKey, "en") : null;
  const fourthPlacedName = fourthPlaced ? countryName(fourthPlaced.teamKey, "en") : null;
  const thirdOutcome = thirdPlaced ? teamOutcomes.get(thirdPlaced.teamKey) : undefined;

  return (
    <>
      <LiveDataAutoRefresh intervalMs={refreshPolicy.intervalMs} />
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }}
      />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />

        <p className="mb-1 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          World Cup 2026
        </p>
        <h1 className="mb-1 font-heading text-3xl font-extrabold uppercase tracking-wide text-ink sm:text-4xl">
          Group {letter} Standings
        </h1>
        <p className="mb-4 text-sm text-faint">{teamNamesStr}</p>


        {snapshot.isFallback && (
          <div className="mb-4">
            <LiveDataUnavailableNotice show />
          </div>
        )}

        {/* Quick answer */}
        {anyPlayed && leaderName && (
          <QuickAnswer label={`Group ${letter} winner`}>
            {leaderName} {allGroupMatchesFinished ? "won" : "leads"} Group {letter} with {leader.points} point
            {leader.points !== 1 ? "s" : ""}.{" "}
            {allGroupMatchesFinished
              ? "All group matches are complete."
              : "Group play is ongoing — standings update as results are synced."}
          </QuickAnswer>
        )}

        {/* Standings */}
        <section className="mb-6">
          <h2 className="mb-2 font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
            Group {letter} Table
          </h2>
          {anyPlayed ? (
            <>
              <StandingsTable teams={teams} rows={standingsRows} showQualInfo={!allGroupMatchesFinished} />
              <LastUpdated isoTimestamp={snapshot.updatedAt} label="Standings last synced" />
            </>
          ) : (
            <div className="rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 text-sm text-muted">
              Group {letter} matches have not yet kicked off. Standings will appear here once play
              begins.
            </div>
          )}
        </section>

        {/* Qualification info */}
        <section className="mb-6 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
            {allGroupMatchesFinished ? `How Qualification Worked for Group ${letter}` : `Qualification from Group ${letter}`}
          </h2>
          {!allGroupMatchesFinished && (
            <ul className="space-y-1 text-xs leading-relaxed text-muted mb-3">
              <li>
                <span className="font-bold text-green-400">1st &amp; 2nd</span> — advance
                automatically to the Round of 32.
              </li>
              <li>
                <span className="font-bold text-amber-400">3rd</span> — eligible to advance as one
                of the 8 best third-placed teams.
              </li>
              <li>
                <span className="font-bold text-red-400">4th</span> — eliminated.
              </li>
            </ul>
          )}
          <p className="text-xs text-faint">
            Third-place qualification is determined across all 12 groups — see{" "}
            <Link
              href="/world-cup-third-place-qualification"
              className="text-accentText underline-offset-2 hover:underline"
            >
              Best Third-Place Teams table
            </Link>
            .{" "}
            <Link
              href="/world-cup-2026-group-tiebreakers"
              className="text-accentText underline-offset-2 hover:underline"
            >
              How tiebreakers work →
            </Link>
          </p>
        </section>

        {/* Fixtures / Results */}
        <section className="mb-6">
          <h2 className="mb-2 font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
            Group {letter} Fixtures &amp; Results
          </h2>
          <div className="space-y-2">
            {matches.map((m) => {
              const snap = snapshot.matches[matchSlug(m)];
              const status = snap?.status ?? "SCHEDULED";
              const finished = status === "FINISHED";
              const live = status === "LIVE" || status === "HALFTIME";
              const homeScore = snap?.homeScore ?? null;
              const awayScore = snap?.awayScore ?? null;
              const homeName = countryName(m.homeKey, "en");
              const awayName = countryName(m.awayKey, "en");
              return (
                <Link
                  key={matchSlug(m)}
                  href={`/matches/${matchSlug(m)}`}
                  className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 transition hover:border-lineStrong"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Flag code={m.homeCode} width={28} height={20} />
                    <span className="truncate text-sm font-bold text-ink">{homeName}</span>
                  </div>
                  <div className="mx-3 shrink-0 text-center">
                    {finished || live ? (
                      <span
                        className={`font-heading text-base font-extrabold ${live ? "text-accentText" : "text-ink"}`}
                      >
                        {homeScore} – {awayScore}
                      </span>
                    ) : (
                      <span className="font-heading text-xs font-bold uppercase text-faint">
                        {fmtMatchDate(m)}
                      </span>
                    )}
                    {live && (
                      <span className="mt-0.5 block font-heading text-[9px] font-extrabold uppercase tracking-widest text-accentText">
                        Live
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 min-w-0 justify-end">
                    <span className="truncate text-sm font-bold text-ink">{awayName}</span>
                    <Flag code={m.awayCode} width={28} height={20} />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Teams in this group */}
        <section className="mb-6">
          <h2 className="mb-2 font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
            Teams in Group {letter}
          </h2>
          <div className="flex flex-col gap-2">
            {teams.map((t) => {
              const outcome = teamOutcomes.get(t.key);
              return (
                <div key={t.key} className="flex items-center justify-between gap-4 rounded-lg border border-line bg-surface px-4 py-3">
                  <Link
                    href={`/teams/${slugFor(t.key)}`}
                    className="flex items-center gap-2 font-bold text-ink transition hover:text-accentText"
                  >
                    <Flag code={t.code} width={22} height={16} />
                    {countryName(t.key, "en")}
                  </Link>
                  {outcome && (
                    <span className="text-xs font-semibold text-muted text-right">
                      {outcome}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Group Archive Summary */}
        {allGroupMatchesFinished && leader && runnerUp && thirdPlaced && fourthPlaced && (
          <section
            aria-labelledby="group-archive-summary-heading"
            className="mb-6 rounded-xl border border-line bg-surface p-5"
          >
            <h2
              id="group-archive-summary-heading"
              className="font-heading text-base font-extrabold uppercase tracking-wide text-ink"
            >
              Group {letter} Tournament Recap &amp; Qualification Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Across all six Group {letter} matches in the 2026 FIFA World Cup, {groupGoalsTotal}{" "}
              goals were scored ({(groupGoalsTotal / 6).toFixed(2)} per match). {leaderName} topped
              the table on {leader.points} point{leader.points !== 1 ? "s" : ""} (
              {leader.goalsFor} scored, {leader.goalsAgainst} conceded), followed by {runnerUpName}{" "}
              in second place with {runnerUp.points} point{runnerUp.points !== 1 ? "s" : ""} — both
              securing automatic Round of 32 qualification under the 48-team tournament format.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {thirdPlacedName} finished third on {thirdPlaced.points} point
              {thirdPlaced.points !== 1 ? "s" : ""} ({thirdOutcome ? `${thirdOutcome.toLowerCase()}` : "entering the 12-group third-place ranking"}),
              while {fourthPlacedName} concluded the group in fourth place with{" "}
              {fourthPlaced.points} point{fourthPlaced.points !== 1 ? "s" : ""}. Compare every
              third-place cutoff across all twelve groups on our{" "}
              <Link
                href="/world-cup-third-place-qualification"
                className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
              >
                third-place qualification table
              </Link>{" "}
              or follow the{" "}
              <Link
                href="/womens-world-cup-2027"
                className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
              >
                2027 Women&apos;s World Cup Brazil guide
              </Link>
              .
            </p>
          </section>
        )}

        {/* Prev / next group nav */}
        <div className="mb-6 flex items-center justify-between">
          {prevGroup ? (
            <Link
              href={`/groups/${letterToGroupSlug(prevGroup)}`}
              className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
            >
              ← Group {prevGroup}
            </Link>
          ) : (
            <span />
          )}
          {nextGroup ? (
            <Link
              href={`/groups/${letterToGroupSlug(nextGroup)}`}
              className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
            >
              Group {nextGroup} →
            </Link>
          ) : (
            <span />
          )}
        </div>

        {/* Related links */}
        <div className="flex flex-wrap gap-3">
          {[
            { href: "/groups", label: "All Groups" },
            { href: "/world-cup-third-place-qualification", label: "Third-Place Table" },
            { href: "/qualified-eliminated-teams", label: "Qualified Teams" },
            { href: "/stats/top-scorers", label: "Top Scorers" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <SourcesAndMethodology>
          <p>
            Final Group {letter} scores and standings are archived from verified 2026 FIFA World Cup
            match records. Standings are calculated directly from completed group-stage results.
          </p>
          <p>
            WorldCupMatchDay is not affiliated with FIFA.
          </p>
        </SourcesAndMethodology>
      </div>
    </>
  );
}
