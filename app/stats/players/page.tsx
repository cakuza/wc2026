import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { StatsNav } from "@/components/StatsNav";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { countryName } from "@/lib/i18n";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { Flag } from "@/components/Flag";
import { teamKeyFromName, teamCodeForKey } from "@/lib/teams";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "World Cup 2026 Player Stats - Goals, Assists, Cards",
  description: "Comprehensive player statistics for the 2026 World Cup including top scorers, assists, yellow cards, red cards, and more.",
  alternates: { canonical: "https://www.worldcupmatchday.com/stats/players" },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Player Stats - Goals, Assists, Cards",
    description: "Comprehensive player statistics for the 2026 World Cup including top scorers, assists, yellow cards, red cards, and more.",
    url: "https://www.worldcupmatchday.com/stats/players",
    type: "website",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Stats", href: "/stats" },
  { label: "Players" },
];

export default async function PlayersStatsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const { playerEventLeaderboards, topScorers } = snapshot;
  
  const hasEventData = topScorers.length > 0;

  const lists = [
    { title: "Goals (Golden Boot)", data: topScorers.slice(0, 50).map(s => ({ ...s, value: s.goals })), link: "/stats/top-scorers" },
    { title: "Assists", data: playerEventLeaderboards.assists },
    { title: "Yellow Cards", data: playerEventLeaderboards.yellowCards },
    { title: "Red Cards", data: playerEventLeaderboards.redCards },
    { title: "Penalty Goals", data: playerEventLeaderboards.penaltyGoals },
    { title: "Own Goals", data: playerEventLeaderboards.ownGoals },
    { title: "Shootout Scored", data: playerEventLeaderboards.shootoutScored },
    { title: "Shootout Missed", data: playerEventLeaderboards.shootoutMissed },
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
          Player Stats
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-faint">
          Comprehensive player statistics across the tournament.
        </p>
      </div>

      <StatsNav />

      {snapshot.isFallback ? (
        <div className="mb-8 max-w-5xl">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}



      {hasEventData ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {lists.map((list) => (
            <div key={list.title} className="rounded-xl border border-line bg-surface overflow-hidden">
              <div className="border-b border-line bg-canvas/50 px-4 py-3 flex items-center justify-between">
                <p className="font-heading text-[10px] font-extrabold uppercase tracking-widest text-muted">
                  {list.title}
                </p>
                {list.link && (
                  <Link href={list.link} className="font-heading text-[10px] font-bold uppercase tracking-widest text-accentText hover:text-ink transition">
                    View Full →
                  </Link>
                )}
              </div>
              {list.data.length > 0 ? (
                <ul className="divide-y divide-line">
                  {list.data.slice(0, 10).map((stat, i) => {
                    const teamKey = stat.teamKey;
                    const teamCode = teamKey ? teamCodeForKey(teamKey) : null;
                    return (
                      <li key={stat.playerName + i} className="flex items-center gap-3 px-4 py-3">
                        <span className="w-5 shrink-0 font-heading text-xs font-bold text-faint">{i + 1}</span>
                        <div className="flex-1 min-w-0 flex flex-col">
                          <div className="flex items-center gap-2">
                            {teamCode && <Flag code={teamCode} width={18} height={13} className="shrink-0" alt="" />}
                            <p className="truncate font-semibold text-ink text-sm">{stat.playerName}</p>
                          </div>
                          {stat.teamName && (
                            <p className="text-xs text-faint mt-0.5">{teamKey ? countryName(teamKey, "en") : stat.teamName}</p>
                          )}
                        </div>
                        <span className="font-heading text-base font-extrabold tabular-nums text-ink">
                          {stat.value}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="p-6 text-center text-xs text-faint">No data available</div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-surface p-6 text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-widest text-faint">
            Player stats will appear when event data is available from the match sync.
          </p>
        </div>
      )}

      <section
        aria-labelledby="player-stats-methodology-heading"
        className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6"
      >
        <h2
          id="player-stats-methodology-heading"
          className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
        >
          2026 Individual Player Leaders &amp; Event Coverage
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          The leaderboards above aggregate verified individual match events across all{" "}
          {snapshot.tournamentStats.matchesPlayed} completed matches of the 2026 FIFA World Cup
          (308 total goals). Kylian Mbappé finished atop the Golden Boot race with 10 goals for
          France, while Ferran Torres scored the decisive 106th-minute extra-time winner in
          Spain&apos;s 1–0 Final triumph over Argentina at New York New Jersey Stadium.
        </p>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">
          Penalty shootout conversions and misses are separated from open-play and in-match penalty
          goals so Golden Boot totals strictly reflect FIFA&apos;s scoring rules. Because the
          expanded 48-team format added a Round of 32 — giving finalists up to eight matches instead
          of seven — individual goal and discipline leaderboards reflect both group-stage output
          and deep knockout endurance across the tournament. Explore full team attack and defense
          metrics or compare two nations side by side across the archive below.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
          <Link href="/stats/top-scorers" className="text-accentText hover:underline">
            Full Golden Boot Table →
          </Link>
          <Link href="/stats/teams" className="text-accentText hover:underline">
            48-Team Attack &amp; Defense →
          </Link>
          <Link href="/stats/compare" className="text-accentText hover:underline">
            Head-to-Head Team Compare →
          </Link>
          <Link href="/womens-world-cup-2027" className="text-accentText hover:underline">
            2027 Women&apos;s World Cup Brazil →
          </Link>
        </div>
      </section>
    </div>
  );
}
