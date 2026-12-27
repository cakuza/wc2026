import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TeamDetail } from "@/components/TeamDetail";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { TEAMS, slugFor, teamBySlug, teamsInGroup, withArticle } from "@/lib/teams";
import { letterToGroupSlug } from "@/lib/groupSlug";
import { MATCHES, matchesInGroup, ARCHIVE_DEFAULT_DATE } from "@/lib/matches";
import { squadFor } from "@/lib/squads";
import { countryName } from "@/lib/i18n";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { matchSlug } from "@/lib/matches";
import { firstMatchResultSentence } from "@/lib/teamCopy";
import type { MatchEvents } from "@/lib/matchEvents";
import { readStaticMatchEvents } from "@/lib/staticArchiveReader";

import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { getResolvedAwayTeam, getResolvedHomeTeam } from "@/lib/participant-resolution";
import { getTeamTournamentStatus } from "@/lib/teamTournamentStatus";
import { getArchiveState } from "@/lib/archiveLifecycle";

const BASE_URL = "https://www.worldcupmatchday.com";

export function generateStaticParams() {
  return TEAMS.map((t) => ({ slug: slugFor(t.key) }));
}

export const dynamicParams = false;
// export const dynamic = "force-dynamic"; // removed for ISR
export const revalidate = 60;

// ── helpers ────────────────────────────────────────────────────────────────

function longDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T00:00:00`));
}

// ── generateMetadata ───────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const team = teamBySlug(slug);
  if (!team) return {};

  const name = countryName(team.key, "en");
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const tournamentStatus = getTeamTournamentStatus({
    teamKey: team.key,
    matches: MATCHES,
    snapshotMatches: snapshot.matches,
    resolvedParticipants,
  });
  const squad = squadFor(team.key);
  const playerCount = squad?.length ?? 0;
  const BASE = "https://www.worldcupmatchday.com";
  const url = `${BASE}/teams/${slug}`;
  const flagUrl = `https://flagcdn.com/w320/${team.code}.png`;

  // Opponents for richer description
  const opponents = teamsInGroup(team.group)
    .filter((t) => t.key !== team.key)
    .map((t) => countryName(t.key, "en"));
  const opponentStr = opponents.join(", ");

  const getParticipantName = (m: any, side: "home" | "away") => {
    const key = side === "home" ? getResolvedHomeTeam(m, resolvedParticipants) : getResolvedAwayTeam(m, resolvedParticipants);
    if (key) return countryName(key, "en");
    if (!("matchNumber" in m)) return countryName(side === "home" ? m.homeKey : m.awayKey, "en");
    return m[side === "home" ? "homeSlot" : "awaySlot"] ? m[side === "home" ? "homeSlot" : "awaySlot"].kind === "group" ? `Runner-up Group ${m[side === "home" ? "homeSlot" : "awaySlot"].group}` : `Winner Match ${m[side === "home" ? "homeSlot" : "awaySlot"].matchNumber}` : "TBD";
  };

  const nextMatch = tournamentStatus.nextMatch;
  const nextFixture = nextMatch
    ? `${getParticipantName(nextMatch, "home")} vs ${getParticipantName(nextMatch, "away")}`
    : null;

  // Eliminated-at-group-stage pages previously used generic "fixtures/squad"
  // titles that didn't answer the actual query intent: GSC shows a large,
  // near-zero-CTR cluster searching "was [team] eliminated" / "[team] Group
  // [X] standings" — see docs/seo/ARCHIVE_SEO_V1_AUDIT.md §4 (Turkey Group D:
  // 70 query variants, 450 impressions, 0 clicks despite position ~10).
  const groupRank = snapshot.standingsByGroup[team.group]?.find((r) => r.teamKey === team.key)?.rank;
  const isEliminatedGroupStage = tournamentStatus.classification === "ELIMINATED_GROUP_STAGE";
  const groupRankLabel = groupRank ? `${groupRank}${groupRank === 1 ? "st" : groupRank === 2 ? "nd" : groupRank === 3 ? "rd" : "th"}` : null;

  let title: string;
  if (tournamentStatus.hasKnockoutJourney && tournamentStatus.currentStageLabel) {
    const withStage = `${name} (${tournamentStatus.currentStageLabel}) — World Cup 2026`;
    const withStageShort = `${name} (${tournamentStatus.currentStageLabel}) — WC 2026`;
    const fallbackRun = `${name} — World Cup 2026 Results & Squad`;
    const fallbackShort = `${name} — WC 2026 Results & Squad`;
    title =
      withStage.length <= 51
        ? withStage
        : withStageShort.length <= 51
          ? withStageShort
          : fallbackRun.length <= 51
            ? fallbackRun
            : fallbackShort;
  } else if (isEliminatedGroupStage) {
    const rankPart = groupRankLabel ? ` (${groupRankLabel})` : "";
    const fullElim = `${name} Eliminated: World Cup 2026 Group ${team.group}${rankPart}`;
    const shortElim = `${name} Eliminated: WC 2026 Group ${team.group}${rankPart}`;
    title = fullElim.length <= 51 ? fullElim : shortElim;
  } else {
    const fullSched = `${name} World Cup 2026 — Group ${team.group} Squad`;
    const shortSched = `${name} WC 2026 — Group ${team.group} Squad`;
    title = fullSched.length <= 51 ? fullSched : shortSched;
  }
  const stageSummarySentence = (stage: string) => {
    switch (stage) {
      case "Champion":
        return `${name} won the 2026 FIFA World Cup.`;
      case "Runner-up":
        return `${name} finished runners-up at the 2026 FIFA World Cup.`;
      case "Third place":
        return `${name} finished third at the 2026 FIFA World Cup.`;
      case "Fourth place":
        return `${name} finished fourth at the 2026 FIFA World Cup.`;
      case "Quarter-finalist":
        return `${name} reached the quarter-finals at the 2026 FIFA World Cup.`;
      case "Round of 16":
        return `${name} reached the Round of 16 at the 2026 FIFA World Cup.`;
      case "Round of 32 participant":
        return `${name} reached the Round of 32 at the 2026 FIFA World Cup.`;
      default:
        return `${name} finished as ${stage} at the 2026 FIFA World Cup.`;
    }
  };
  const description = tournamentStatus.hasKnockoutJourney && tournamentStatus.currentStageLabel
    ? `${stageSummarySentence(tournamentStatus.currentStageLabel)}${nextFixture ? ` Next: ${nextFixture}.` : ""} Full Group ${team.group} and knockout results, fixtures and squad archive.`
    : isEliminatedGroupStage
      ? `${name} were eliminated in the group stage of the 2026 FIFA World Cup${groupRankLabel ? `, finishing ${groupRankLabel} in Group ${team.group}` : ` in Group ${team.group}`}. Full group results, fixtures and squad.`
      : `${name} World Cup 2026: Group ${team.group} fixtures vs ${opponentStr}. ` +
        (playerCount > 0 ? `Squad of ${playerCount} players. ` : "") +
        `Qualification scenarios and group standings.`;

  return {
    title,
    description,
    keywords: [
      name,
      "FIFA World Cup 2026",
      `${name} World Cup 2026`,
      `${name} squad`,
      `${name} fixtures`,
      `Group ${team.group} World Cup 2026`,
      "World Cup schedule",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [{ url: flagUrl, width: 320, height: 213, alt: `${name} flag` }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [flagUrl],
    },
  };
}

// ── page ───────────────────────────────────────────────────────────────────

export default async function TeamPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const team = teamBySlug(slug);
  if (!team) notFound();

  const groupTeams = teamsInGroup(team.group);
  const groupMatches = matchesInGroup(team.group);
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const now = new Date(ARCHIVE_DEFAULT_DATE);
  const tournamentStatus = getTeamTournamentStatus({
    teamKey: team.key,
    matches: MATCHES,
    snapshotMatches: snapshot.matches,
    resolvedParticipants,
    now,
  });
  const archiveState = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now });
  const teamMatches = tournamentStatus.listedMatches;
  const hasReachedKnockoutStage = tournamentStatus.hasKnockoutJourney;
  const name = countryName(team.key, "en");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Teams", href: "/teams" },
    { label: name },
  ];

  // Team's first match (sorted ascending → first entry)
  const teamFirstMatch = groupMatches
    .filter((m) => m.homeKey === team.key || m.awayKey === team.key)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())[0];

  const firstOpponentKey = teamFirstMatch
    ? teamFirstMatch.homeKey === team.key
      ? teamFirstMatch.awayKey
      : teamFirstMatch.homeKey
    : null;

  const teammates = groupTeams
    .filter((t) => t.key !== team.key)
    .map((t) => countryName(t.key, "en"));

  // ── JSON-LD: SportsOrganization ──────────────────────────────────────────
  const sportsOrgLd = {
    "@context": "https://schema.org",
    "@type": "SportsOrganization",
    name: `${name} national football team`,
    sport: "Association football",
    url: `https://www.worldcupmatchday.com/teams/${slugFor(team.key)}`,
    logo: `https://flagcdn.com/w160/${team.code}.png`,
  };

  // ── JSON-LD: FAQPage ─────────────────────────────────────────────────────
  const faqEntities: object[] = [];

  if (teamFirstMatch && firstOpponentKey) {
    const opponentName = countryName(firstOpponentKey, "en");
    const snapshotFirstMatch = snapshot.matches[matchSlug(teamFirstMatch)];
    const dateStr = longDate(teamFirstMatch.date);
    const venueStr = teamFirstMatch.venue ? ` at ${teamFirstMatch.venue}` : "";
    const timeStr = teamFirstMatch.time ? `, kickoff ${teamFirstMatch.time} venue local time` : "";
    const played =
      snapshotFirstMatch?.status === "FINISHED" &&
      snapshotFirstMatch.homeScore !== null &&
      snapshotFirstMatch.awayScore !== null;
    const isFirstMatchHome = teamFirstMatch.homeKey === team.key;
    const resultText = played
      ? firstMatchResultSentence({
          teamName: name,
          opponentName,
          date: dateStr,
          homeScore: snapshotFirstMatch.homeScore ?? 0,
          awayScore: snapshotFirstMatch.awayScore ?? 0,
          isHome: isFirstMatchHome,
        })
      : `${withArticle(name, true)} play ${opponentName} on ${dateStr}${venueStr}${timeStr}.`;
    faqEntities.push({
      "@type": "Question",
      name: played
        ? `When did ${withArticle(name)} play their first match at the 2026 FIFA World Cup?`
        : `When do ${withArticle(name)} play their first match at the 2026 FIFA World Cup?`,
      acceptedAnswer: {
        "@type": "Answer",
        text: resultText,
      },
    });
  }

  faqEntities.push({
    "@type": "Question",
    name: archiveState.isComplete
      ? `What group were ${withArticle(name)} in at the 2026 World Cup?`
      : `What group are ${withArticle(name)} in at the 2026 World Cup?`,
    acceptedAnswer: {
      "@type": "Answer",
      text: archiveState.isComplete
        ? `${withArticle(name, true)} were in Group ${team.group} with ${teammates.join(", ")}.`
        : `${withArticle(name, true)} are in Group ${team.group} with ${teammates.join(", ")}.`,
    },
  });

  if (!hasReachedKnockoutStage && !archiveState.isComplete) {
    faqEntities.push({
      "@type": "Question",
      name: `How can ${withArticle(name)} qualify for the knockout stage at World Cup 2026?`,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          `${withArticle(name, true)} qualify automatically by finishing 1st or 2nd in Group ${team.group}. ` +
          `They may also advance as one of the 8 best third-placed teams across all groups.`,
      },
    });
  } else if (!hasReachedKnockoutStage && archiveState.isComplete) {
    const groupRows = snapshot.standingsByGroup[team.group] ?? [];
    const rankIdx = groupRows.findIndex((r) => r.teamKey === team.key);
    const rankOrdinal = rankIdx === 0 ? "1st" : rankIdx === 1 ? "2nd" : rankIdx === 2 ? "3rd" : rankIdx === 3 ? "4th" : null;
    faqEntities.push({
      "@type": "Question",
      name: `Did ${withArticle(name)} reach the 2026 World Cup knockout stage?`,
      acceptedAnswer: {
        "@type": "Answer",
        text:
          `No. ${withArticle(name, true)} were eliminated in the group stage of the 2026 FIFA World Cup` +
          `${rankOrdinal ? `, finishing ${rankOrdinal} in Group ${team.group}` : ` in Group ${team.group}`}.`,
      },
    });
  }

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntities,
  };

  const allMatchEvents = readStaticMatchEvents();
  const teamProviderMatchIds = new Set(teamMatches.map(m => m.providerIds?.footballData).filter(Boolean).map(String));
  const teamMatchSlugs = new Set(teamMatches.map((m) => matchSlug(m)));
  const teamEvents = allMatchEvents.filter(
    (e) =>
      (e.providerMatchId !== undefined && teamProviderMatchIds.has(String(e.providerMatchId))) ||
      (e.matchId !== undefined && teamMatchSlugs.has(e.matchId)),
  );

  // Verified campaign summary metrics computed strictly from canonical match records
  const groupRows = snapshot.standingsByGroup[team.group] ?? [];
  const groupRow = groupRows.find((r) => r.teamKey === team.key);
  const groupRankIdx = groupRow ? groupRows.indexOf(groupRow) : -1;
  const groupRankOrd =
    groupRankIdx === 0 ? "1st" : groupRankIdx === 1 ? "2nd" : groupRankIdx === 2 ? "3rd" : groupRankIdx === 3 ? "4th" : null;

  let totalPlayed = 0;
  let totalWins = 0;
  let totalDraws = 0;
  let totalLosses = 0;
  let totalGf = 0;
  let totalGa = 0;
  let totalCs = 0;
  const resultSnippets: string[] = [];

  for (const m of teamMatches) {
    const snap = snapshot.matches[matchSlug(m)];
    if (!snap || snap.status !== "FINISHED" || snap.homeScore === null || snap.awayScore === null) continue;
    const hKey = "matchNumber" in m ? getResolvedHomeTeam(m, resolvedParticipants) : m.homeKey;
    const aKey = "matchNumber" in m ? getResolvedAwayTeam(m, resolvedParticipants) : m.awayKey;
    const isHome = hKey === team.key;
    const oppKey = isHome ? aKey : hKey;
    if (!oppKey || oppKey === "tbd") continue;
    const gf = isHome ? snap.homeScore : snap.awayScore;
    const ga = isHome ? snap.awayScore : snap.homeScore;
    const shootout = snap.live?.penaltyShootoutScore;
    const penGf =
      shootout && shootout.home !== null && shootout.away !== null
        ? (isHome ? shootout.home : shootout.away)
        : null;
    const penGa =
      shootout && shootout.home !== null && shootout.away !== null
        ? (isHome ? shootout.away : shootout.home)
        : null;
    totalPlayed++;
    totalGf += gf;
    totalGa += ga;
    if (ga === 0) totalCs++;
    if (gf > ga) totalWins++;
    else if (gf < ga) totalLosses++;
    else totalDraws++;
    const oppName = countryName(oppKey, "en");
    const penNote =
      penGf !== null && penGa !== null ? ` (${penGf}–${penGa} pens)` : "";
    resultSnippets.push(`${gf}–${ga}${penNote} vs ${oppName}`);
  }

  const finishSentence =
    tournamentStatus.hasKnockoutJourney && tournamentStatus.currentStageLabel
      ? tournamentStatus.currentStageLabel === "Champion"
        ? `${withArticle(name, true)} won the 2026 FIFA World Cup title.`
        : tournamentStatus.currentStageLabel === "Runner-up"
          ? `${withArticle(name, true)} finished as runners-up at the 2026 FIFA World Cup.`
          : tournamentStatus.currentStageLabel === "Third place"
            ? `${withArticle(name, true)} claimed third place at the 2026 FIFA World Cup.`
            : tournamentStatus.currentStageLabel === "Fourth place"
              ? `${withArticle(name, true)} reached the semi-finals and finished fourth at the 2026 FIFA World Cup.`
              : `${withArticle(name, true)} advanced out of Group ${team.group} and finished as a ${tournamentStatus.currentStageLabel} at the 2026 FIFA World Cup.`
      : `${withArticle(name, true)} competed in Group ${team.group} of the expanded 48-team 2026 FIFA World Cup${groupRankOrd ? `, finishing ${groupRankOrd}` : ""} and exiting at the group stage.`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsOrgLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-4xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      {snapshot.isFallback ? (
        <div className="mx-auto max-w-4xl px-4 pt-6">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}
      <TeamDetail
        team={team}
        groupTeams={groupTeams}
        groupMatches={groupMatches}
        teamMatches={teamMatches}
        standingsRows={snapshot.standingsByGroup[team.group]}
        snapshotMatches={snapshot.matches}
        eventsArchive={teamEvents}
        resolvedParticipants={resolvedParticipants}
        isTournamentComplete={archiveState.isComplete}
      />

      {totalPlayed > 0 && (
        <div className="mx-auto max-w-4xl px-4 pb-10">
          <section
            aria-labelledby="team-campaign-summary-heading"
            className="mt-6 rounded-xl border border-line bg-surface p-5 sm:p-6"
          >
            <h2
              id="team-campaign-summary-heading"
              className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
            >
              {name} 2026 World Cup Campaign Summary
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              {finishSentence} Drawn alongside {teammates.join(", ")} in Group {team.group}
              {groupRow ? ` (${groupRow.points} group point${groupRow.points !== 1 ? "s" : ""})` : ""},{" "}
              {withArticle(name)} played {totalPlayed} tournament match{totalPlayed !== 1 ? "es" : ""} in
              the United States, Mexico, and Canada, compiling a record of {totalWins} win
              {totalWins !== 1 ? "s" : ""}, {totalDraws} draw{totalDraws !== 1 ? "s" : ""}, and{" "}
              {totalLosses} loss{totalLosses !== 1 ? "es" : ""} with {totalGf} goal
              {totalGf !== 1 ? "s" : ""} scored, {totalGa} conceded, and {totalCs} clean sheet
              {totalCs !== 1 ? "s" : ""}.
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-muted">
              Verified match scorelines across {name}&apos;s 2026 archive:{" "}
              {resultSnippets.join(" · ")}. All scores, goalscorer minutes, and squad records above
              are preserved in our permanent 104-match 2026 FIFA World Cup Vault, alongside live
              tracking for the{" "}
              <Link
                href="/womens-world-cup-2027"
                className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
              >
                2027 FIFA Women&apos;s World Cup in Brazil
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
              <Link href={`/groups/${letterToGroupSlug(team.group)}`} className="text-accentText hover:underline">
                Final Group {team.group} Standings →
              </Link>
              <Link href="/bracket" className="text-accentText hover:underline">
                2026 Knockout Bracket →
              </Link>
              <Link href="/stats/compare" className="text-accentText hover:underline">
                Compare {name} Head-to-Head →
              </Link>
              <Link href="/world-cup-2026" className="text-accentText hover:underline">
                2026 Vault Hub →
              </Link>
              {["brazil", "spain", "argentina", "france", "unitedStates", "england"].includes(team.key) && (
                <Link href="/world-cup-iconic-names-and-culture" className="text-accentText hover:underline">
                  World Cup Naming Culture →
                </Link>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
