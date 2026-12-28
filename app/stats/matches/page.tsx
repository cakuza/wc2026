import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { StatsNav } from "@/components/StatsNav";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { countryName } from "@/lib/i18n";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Match Records",
  description:
    "2026 FIFA World Cup match records across all 104 games: highest-scoring match (France 4–6 England), biggest wins, 308 total goals & clean sheet totals.",
  alternates: { canonical: "https://www.worldcupmatchday.com/stats/matches" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Match Records",
    description:
      "2026 FIFA World Cup match records across all 104 games: highest-scoring match (France 4–6 England), biggest wins, 308 total goals & clean sheet totals.",
    url: "https://www.worldcupmatchday.com/stats/matches",
    type: "website",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Stats", href: "/stats" },
  { label: "Matches" },
];

export default async function MatchesStatsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const { highestScoringMatch, biggestWin, cleanSheets, matchesPlayed } = snapshot.tournamentStats;
  
  const hasData = matchesPlayed > 0;

  function fmtResult(r: { homeKey: string; awayKey: string; homeScore: number; awayScore: number }) {
    return `${countryName(r.homeKey, "en")} ${r.homeScore}–${r.awayScore} ${countryName(r.awayKey, "en")}`;
  }



  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, "https://www.worldcupmatchday.com")) }}
      />
      <BreadcrumbNav items={breadcrumbs} />

      <div className="mb-6 mt-4">
        <p className="font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          World Cup 2026
        </p>
        <h1 className="mt-1 font-heading text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
          Match Records
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-faint">
          Match extremes from the 2026 tournament.
        </p>
      </div>

      <StatsNav />

      <section className="mb-12">
        <div className="mb-4 flex items-center gap-3">
          <h2 className="font-heading text-lg font-extrabold uppercase tracking-widest text-ink">
            2026 Tournament Records
          </h2>
          <div className="h-px flex-1 bg-line" />
        </div>

        {hasData ? (
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="flex gap-4 rounded-xl border border-line bg-surface p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-2xl">
                🔥
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-faint">
                  Highest Scoring Match
                </p>
                <p className="mt-1 font-heading text-lg font-extrabold leading-snug text-ink">
                  {highestScoringMatch ? (
                    highestScoringMatch.matchId ? (
                      <Link href={`/matches/${highestScoringMatch.matchId}`} className="hover:underline">
                        {fmtResult(highestScoringMatch)}
                      </Link>
                    ) : fmtResult(highestScoringMatch)
                  ) : "—"}
                </p>
                {highestScoringMatch && (
                  <p className="text-xs text-faint mt-1">{highestScoringMatch.totalGoals} total goals</p>
                )}
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-line bg-surface p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-2xl">
                📊
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-faint">
                  Biggest Win
                </p>
                <p className="mt-1 font-heading text-lg font-extrabold leading-snug text-ink">
                  {biggestWin ? (
                    biggestWin.matchId ? (
                      <Link href={`/matches/${biggestWin.matchId}`} className="hover:underline">
                        {fmtResult(biggestWin)}
                      </Link>
                    ) : fmtResult(biggestWin)
                  ) : "—"}
                </p>
                {biggestWin && (
                  <p className="text-xs text-faint mt-1">{biggestWin.margin}-goal margin</p>
                )}
              </div>
            </div>
            <div className="flex gap-4 rounded-xl border border-line bg-surface p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-2xl">
                🧤
              </div>
              <div className="min-w-0 flex flex-col justify-center">
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-faint">
                  Clean Sheets
                </p>
                <p className="mt-1 font-heading text-lg font-extrabold leading-snug text-ink">
                  {cleanSheets}
                </p>
                <p className="text-xs text-faint mt-1">across all {matchesPlayed} matches</p>
              </div>
            </div>
          </div>
        ) : (
          <p className="rounded-xl border border-line bg-surface p-5 text-sm text-faint">
            Tournament records will update after completed matches are synced.
          </p>
        )}
      </section>

      <section
        aria-labelledby="match-records-summary-heading"
        className="rounded-xl border border-line bg-surface p-5 sm:p-6"
      >
        <h2
          id="match-records-summary-heading"
          className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink"
        >
          2026 Scoring &amp; Defensive Summary Across {matchesPlayed} Matches
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          The expanded 48-team 2026 FIFA World Cup produced {snapshot.tournamentStats.totalGoals}{" "}
          total goals across {matchesPlayed} matches — an average of{" "}
          {snapshot.tournamentStats.averageGoalsPerMatch} goals per game — alongside {cleanSheets}{" "}
          clean sheets. The scoring peak arrived on the penultimate day in Miami, where England
          defeated France 6–4 in a 10-goal third-place playoff featuring strikes from Bukayo Saka,
          Jude Bellingham, and Kylian Mbappé.
        </p>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          At the opposite end of the tactical spectrum, champions Spain conceded just one goal
          through their entire title campaign and shut out Argentina 1–0 after extra time in the
          Final (106&apos; Ferran Torres) at New York New Jersey Stadium. Across the 72-match group
          stage and 32-match knockout bracket, margins tightened sharply once elimination rounds
          began, making both extremes — high-scoring bursts and resolute shutouts — defining
          features of the first 48-team edition. Explore individual player scoring milestones, team
          attack/defense rankings, or the full archived fixture ledger below.
        </p>
        <h3 className="mt-5 font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
          How Match Extremes &amp; Clean Sheets Are Counted
        </h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Official match goal totals and winning margins include 90 minutes of regulation play plus
          any extra time required in knockout rounds, while excluding post-match penalty shootout
          kicks. Clean sheets credit any side holding its opponent to zero goals through the end of
          regulation or extra time across all 104 matches. Matches decided on penalties remain
          archived with their shootout scores alongside the drawn regulation and extra-time line.
          Expanding to 48 nations added 40 extra fixtures over the previous 32-team format — a
          contrast you can also compare against the classic 64-match calendar returning for the
          2027 FIFA Women&apos;s World Cup in Brazil. Every record link above opens the full
          archived match report with verified scorers, disciplinary bookings, stadium metadata, and
          chronological match timelines.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
          <Link href="/matches/match-103" className="text-accentText hover:underline">
            France 4–6 England Report →
          </Link>
          <Link href="/matches/match-104" className="text-accentText hover:underline">
            Spain 1–0 Argentina Final →
          </Link>
          <Link href="/stats/top-scorers" className="text-accentText hover:underline">
            Top Scorers Leaderboard →
          </Link>
          <Link href="/world-cup-2026/results" className="text-accentText hover:underline">
            All 104 Archived Results →
          </Link>
        </div>
      </section>
    </div>
  );
}
