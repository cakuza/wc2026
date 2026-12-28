import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { StatsNav } from "@/components/StatsNav";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { countryName } from "@/lib/i18n";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { TeamsClient } from "./TeamsClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Team Stats: Attack & Defense",
  description: "Comprehensive team statistics for the 2026 World Cup including most goals, possession, clean sheets, and more.",
  alternates: { canonical: "https://www.worldcupmatchday.com/stats/teams" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Team Stats: Attack & Defense",
    description: "Comprehensive team statistics for the 2026 World Cup including most goals, possession, clean sheets, and more.",
    url: "https://www.worldcupmatchday.com/stats/teams",
    type: "website",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Stats", href: "/stats" },
  { label: "Teams" },
];

export default async function TeamsStatsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const { teamLeaderboards, teamStatLeaderboards } = snapshot;
  
  const hasTeamData = teamStatLeaderboards.goalsScored.length > 0;

  const attackLists = [
    { title: "Goals Scored", data: teamStatLeaderboards.goalsScored },
    { title: "Shots", data: teamStatLeaderboards.shots },
    { title: "Shots on Target", data: teamStatLeaderboards.shotsOnTarget },
  ];

  const controlLists = [
    { title: "Average Possession (%)", data: teamStatLeaderboards.possession, isAverage: true },
    { title: "Corners Won", data: teamStatLeaderboards.corners },
    { title: "Offsides", data: teamStatLeaderboards.offsides },
  ];

  const defenseLists = [
    { title: "Clean Sheets", data: teamStatLeaderboards.cleanSheets, showCoverage: true },
    { title: "Goals Conceded", data: teamStatLeaderboards.goalsConceded, showCoverage: true },
    { title: "Saves", data: teamStatLeaderboards.saves },
  ];

  const disciplineLists = [
    { title: "Fouls Committed", data: teamStatLeaderboards.fouls },
    { title: "Substitutions Used", data: teamStatLeaderboards.substitutions },
  ];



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
          Team Stats
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-faint">
          Analyze team performance across attack, control, defense, and discipline metrics.
        </p>
      </div>

      <StatsNav />

      {snapshot.isFallback ? (
        <div className="mb-8 max-w-5xl">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}

      {hasTeamData ? (
        <TeamsClient 
          attackLists={attackLists}
          controlLists={controlLists}
          defenseLists={defenseLists}
          disciplineLists={disciplineLists}
        />
      ) : (
        <div className="rounded-xl border border-line bg-surface p-6 text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-faint">
            Team stats will appear when match data is available.
          </p>
        </div>
      )}

      <section
        aria-labelledby="team-stats-summary-heading"
        className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6"
      >
        <h2
          id="team-stats-summary-heading"
          className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
        >
          How the 48 Teams Performed Across Attack &amp; Defense
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          Every leaderboard above summarizes complete tournament totals across all 104 archived
          2026 FIFA World Cup fixtures. England and France led the tournament with 20 goals scored
          apiece — culminating in England&apos;s 6–4 win in the third-place playoff — while
          runners-up Argentina finished right behind on 19 goals.
        </p>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          Defensively, champions Spain set the standard for the expanded 48-team format by
          conceding only one goal across their entire championship campaign and posting seven clean
          sheets (including a 1–0 extra-time shutout in the Final). Because semifinalists played
          eight total fixtures while group-stage exits played three, pairing raw totals with clean
          sheets and per-match discipline gives the clearest picture of team efficiency. Use the
          comparison tool to evaluate any two teams head to head across all archived categories.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
          <Link href="/stats/compare" className="text-accentText hover:underline">
            Compare Any Two Teams →
          </Link>
          <Link href="/stats/matches" className="text-accentText hover:underline">
            2026 Match Records →
          </Link>
          <Link href="/world-cup-2026" className="text-accentText hover:underline">
            2026 Tournament Vault →
          </Link>
        </div>
      </section>
    </div>
  );
}
