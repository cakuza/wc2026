import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { StatsNav } from "@/components/StatsNav";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { TeamCompareClient } from "./TeamCompareClient";
import { TEAMS } from "@/lib/teams";
import { countryName } from "@/lib/i18n";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Team Compare - Head to Head Stats",
  description: "Compare 2026 FIFA World Cup team statistics head-to-head: goals scored, shots, possession, clean sheets, saves and more.",
  alternates: { canonical: "https://www.worldcupmatchday.com/stats/compare" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Team Compare - Head to Head Stats",
    description: "Compare 2026 FIFA World Cup team statistics head-to-head: goals scored, shots, possession, clean sheets, saves and more.",
    url: "https://www.worldcupmatchday.com/stats/compare",
    type: "website",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Stats", href: "/stats" },
  { label: "Compare" },
];

export default async function CompareStatsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const { teamStatLeaderboards } = snapshot;

  // We only want teams that are actually in the tournament
  const teamsList = TEAMS.map(t => ({
    key: t.key,
    name: countryName(t.key, "en") || t.key
  })).sort((a, b) => a.name.localeCompare(b.name));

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
          Team Compare
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-faint">
          Compare cumulative tournament statistics between any two teams.
        </p>
      </div>

      <StatsNav />

      <div className="max-w-4xl mx-auto">
        <TeamCompareClient
          teamsList={teamsList}
          teamStatLeaderboards={teamStatLeaderboards}
        />

        <section
          aria-labelledby="compare-guide-heading"
          className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="compare-guide-heading"
            className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink"
          >
            2026 Tournament Benchmarks &amp; Comparison Guide
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Select any two of the 48 participating nations above to contrast cumulative 2026 FIFA
            World Cup totals side by side across all 104 archived matches. Because teams eliminated
            in the group stage played three games while finalists played eight under the expanded
            48-team format (including the new Round of 32), raw counting totals should always be
            read alongside per-match efficiency and defensive record.
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <article className="rounded-lg border border-line bg-surfaceRaised p-4">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-accentText">
                Defensive Control vs. Attacking Volume (Finalists)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Champions Spain built their title run on extraordinary defensive control — scoring 14
                goals while conceding just 1 across the entire tournament with 7 clean sheets.
                Runners-up Argentina produced heavier attacking output with 19 goals scored (8
                conceded, 2 clean sheets), illustrating two distinct tactical profiles that both
                reached New York New Jersey Stadium.
              </p>
            </article>
            <article className="rounded-lg border border-line bg-surfaceRaised p-4">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-accentText">
                Highest-Scoring Attacks (20 Goals Each)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Third-place finishers England and fourth-place France finished level as the
                tournament&apos;s top-scoring teams with 20 goals apiece, capped by England&apos;s
                6–4 victory in the 10-goal third-place playoff at Hard Rock Stadium. Use the selector
                above to compare either attack against group-stage or quarter-final rivals.
              </p>
            </article>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs font-heading font-bold uppercase tracking-wider">
            <Link href="/stats/teams" className="text-accentText hover:underline">
              Full 48-Team Leaderboard →
            </Link>
            <Link href="/stats/top-scorers" className="text-accentText hover:underline">
              2026 Golden Boot &amp; Top Scorers →
            </Link>
            <Link href="/bracket" className="text-accentText hover:underline">
              Complete Knockout Bracket →
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
