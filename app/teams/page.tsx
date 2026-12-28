import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { TeamsDirectory } from "@/components/TeamsDirectory";
import { TEAMS } from "@/lib/teams";
import { MATCHES } from "@/lib/matches";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { getTeamTournamentStatus, getTeamStatusLabel } from "@/lib/teamTournamentStatus";
import { getResolvedAwayTeam, getResolvedHomeTeam } from "@/lib/participant-resolution";

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "All Teams" },
];

export const metadata: Metadata = {
  title: "All 48 World Cup 2026 Teams & How Far They Went",
  description:
    "Browse all 48 FIFA World Cup 2026 teams by final tournament finish, knockout stage reached, and confederation, with full results, scorers, and squads.",
  alternates: { canonical: `${BASE_URL}/teams` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "All 48 World Cup 2026 Teams & How Far They Went",
    description:
      "Browse all 48 FIFA World Cup 2026 teams by final tournament finish, knockout stage reached, and confederation, with full results, scorers, and squads.",
    url: `${BASE_URL}/teams`,
    type: "website",
  },
};

export default async function TeamsPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const statuses = Object.fromEntries(TEAMS.map((team) => [team.key, getTeamTournamentStatus({ teamKey: team.key, matches: MATCHES, snapshotMatches: snapshot.matches, resolvedParticipants })]));
  const classifications = Object.fromEntries(Object.entries(statuses).map(([key, status]) => [key, status.classification]));

  const match104 = snapshot.matches["match-104"];
  const finalists: string[] = [];
  if (match104) {
    const finalHome = match104.match.homeKey !== "tbd" ? match104.match.homeKey : (getResolvedHomeTeam(match104.match, resolvedParticipants) ?? "tbd");
    const finalAway = match104.match.awayKey !== "tbd" ? match104.match.awayKey : (getResolvedAwayTeam(match104.match, resolvedParticipants) ?? "tbd");
    if (finalHome !== "tbd") finalists.push(finalHome);
    if (finalAway !== "tbd") finalists.push(finalAway);
  }
  const statusLabels = Object.fromEntries(TEAMS.map((team) => [team.key, getTeamStatusLabel(team.key, statuses[team.key], snapshot.matches, resolvedParticipants)]));
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <BreadcrumbNav items={breadcrumbs} />
      <h1 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">
        All Teams
      </h1>
      <p className="mb-6 max-w-3xl text-sm text-muted">
        Explore every World Cup side by final tournament standing, knockout status or confederation.
      </p>

      <TeamsDirectory classifications={classifications} finalists={finalists} statusLabels={statusLabels} />

      <section
        aria-labelledby="teams-directory-overview-heading"
        className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6"
      >
        <h2
          id="teams-directory-overview-heading"
          className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
        >
          About the 48-Team 2026 World Cup Field
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          The 2026 FIFA World Cup expanded from 32 to 48 national teams across six confederations:
          UEFA (16 nations), CAF (9), AFC (8), CONMEBOL (6), Concacaf (6, including co-hosts
          Canada, Mexico, and the United States), OFC (1), plus two inter-confederation play-off
          winners. Thirty-two sides advanced from the 12 opening groups into the inaugural Round of
          32 knockout bracket, while 16 nations exited after three group matches.
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Select any nation above to inspect its archived 2026 campaign summary, verified match
          scorelines, goalscorers, group standings, and squad list. Looking for the next FIFA World
          Cup? Track all 29 confirmed qualifiers for the{" "}
          <Link
            href="/womens-world-cup-2027/teams"
            className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
          >
            2027 FIFA Women&apos;s World Cup in Brazil
          </Link>
          .
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Dedicated UEFA qualification route archives are also preserved for{" "}
          <Link
            href="/teams/england/qualification"
            className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
          >
            England
          </Link>{" "}
          and{" "}
          <Link
            href="/teams/turkey/qualification"
            className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
          >
            Turkey
          </Link>
          .
        </p>
      </section>

      <div className="mt-8 flex flex-wrap gap-3 text-sm">
        {[
          { href: "/groups", label: "Groups" },
          { href: "/schedule", label: "Schedule" },
          { href: "/world-cup-2026-teams-by-confederation", label: "About the confederations" },
          { href: "/world-cup-iconic-names-and-culture", label: "Iconic Names & Culture" },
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
    </div>
  );
}
