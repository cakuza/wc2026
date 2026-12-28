import type { Metadata } from "next";
import { Ticker } from "@/components/Ticker";
import { Hero } from "@/components/Hero";
import { HomeVaultDirectory } from "@/components/HomeVaultDirectory";
import { HomeTrivia } from "@/components/HomeTrivia";
import { TeamsByConfederationPreview } from "@/components/TeamsByConfederation";
import { ARCHIVE_DEFAULT_DATE, matchSlug, matchUtcDate, MATCHES } from "@/lib/matches";
import { getDisplayMatchdayForTimeZone } from "@/lib/todaySelection";
import { DEFAULT_TIMEZONE } from "@/lib/timezone";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import type { MatchCenterLiveSnapshot } from "@/components/MatchCenterContent";
import type { LiveMatchData } from "@/lib/liveMatchData";
import { selectHomepageTickerMatches, getHomepageMatchCenterSnapshot, getTournamentPhase } from "@/lib/matchCenterSelection";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { getArchiveState } from "@/lib/archiveLifecycle";
import { getResolvedAwayTeam, getResolvedHomeTeam } from "@/lib/participant-resolution";
import { countryName } from "@/lib/i18n";
import { organizationSchema, websiteSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";

export async function generateMetadata(): Promise<Metadata> {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const archive = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now: new Date(ARCHIVE_DEFAULT_DATE) });
  const final = MATCHES.find((match) => "matchNumber" in match && match.matchNumber === 104);
  const thirdPlace = MATCHES.find((match) => "matchNumber" in match && match.matchNumber === 103);
  const finalHome = final ? getResolvedHomeTeam(final, resolvedParticipants) : null;
  const finalAway = final ? getResolvedAwayTeam(final, resolvedParticipants) : null;
  const thirdHome = thirdPlace ? getResolvedHomeTeam(thirdPlace, resolvedParticipants) : null;
  const thirdAway = thirdPlace ? getResolvedAwayTeam(thirdPlace, resolvedParticipants) : null;
  const finalTeams = finalHome && finalAway ? `${countryName(finalHome, "en")} vs ${countryName(finalAway, "en")}` : "2026 World Cup Final";
  const thirdTeams = thirdHome && thirdAway ? `${countryName(thirdHome, "en")} vs ${countryName(thirdAway, "en")} Third-place playoff` : "Third-place playoff";

  const isThirdPlaceFinished = snapshot.matches["match-103"]?.status === "FINISHED";

  const title = archive.isComplete
    ? { absolute: "2027 Women's World Cup Brazil & 2026 Vault | WorldCupMatchDay" }
    : isThirdPlaceFinished
      ? `2026 World Cup Final: ${finalTeams} (England Clinch Third)`
      : `2026 World Cup Final: ${finalTeams} & ${thirdTeams}`;

  const ogTitle = archive.isComplete
    ? "2027 Women's World Cup Brazil & 2026 Vault | WorldCupMatchDay"
    : typeof title === "string"
      ? title
      : title.absolute;

  const description = archive.isComplete
    ? `Track the 2027 FIFA Women's World Cup Brazil (Dec 11 Draw, 29/32 teams, 8 stadiums) and explore the complete 2026 FIFA World Cup archive with all 104 results.`
    : isThirdPlaceFinished
      ? `${finalTeams} in the 2026 World Cup Final. England secured third place with a 6–4 victory over France. See kickoff times, venues, Final preview and the full bracket.`
      : `${finalTeams} in the 2026 World Cup Final, with ${thirdHome && thirdAway ? `${countryName(thirdHome, "en")} vs ${countryName(thirdAway, "en")}` : "the Third-place playoff"}. See kickoff times, venues, semifinal results and the full bracket.`;

  return {
    title,
    description,
    alternates: { canonical: BASE_URL },
    openGraph: { title: ogTitle, description, url: BASE_URL, type: "website" },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}

export const revalidate = 3600;

export default async function HomePage() {
  const selectedTimeZone = DEFAULT_TIMEZONE;
  const now = new Date(ARCHIVE_DEFAULT_DATE);
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const archiveState = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now });
  const tickerMatches = selectHomepageTickerMatches({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, now, resolvedParticipants });
  const initialMatchday = getDisplayMatchdayForTimeZone({ now, timeZone: selectedTimeZone, resolvedParticipants, liveDataByProviderId: snapshot.liveDataByProviderId });
  const tournamentPhase = getTournamentPhase({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, now });
  const homepageMatches = getHomepageMatchCenterSnapshot({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, now, phase: tournamentPhase });
  // The shared selector already identifies the first placement match that is
  // not final. Do not hard-code Match 103 here: between the third-place
  // playoff and the Final, the countdown must advance to Match 104.
  const nextCountdownMatch = homepageMatches.nextDestinationMatch ?? homepageMatches.upcomingCurrentRound[0];
  const countdownTarget = nextCountdownMatch ? matchUtcDate(nextCountdownMatch).toISOString() : null;

  // Build slim server-side MatchCenterLiveSnapshot so Next.js does not serialize
  // 666 KB of unused raw provider arrays (bookings, substitutions, standings) into / HTML.
  // All 104 match scores/statuses are preserved intact in liveDataByProviderId.
  const slimLiveDataByProviderId: Record<string, LiveMatchData> = {};
  for (const [pid, d] of Object.entries(snapshot.liveDataByProviderId)) {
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
  const homepageScorerMatchIds = new Set<string>([
    ...(homepageMatches.destinations ?? []).map(matchSlug),
    ...homepageMatches.completedCurrentRound.map(matchSlug),
    ...homepageMatches.upcomingCurrentRound.map(matchSlug),
    ...homepageMatches.completedPreviousRound.map(matchSlug),
    "match-103",
    "match-104",
  ]);
  const scorersByMatchId: MatchCenterLiveSnapshot["scorersByMatchId"] = {};
  for (const id of homepageScorerMatchIds) {
    const entry = snapshot.matches[id];
    if (entry && entry.scorers.length > 0) {
      scorersByMatchId[id] = entry.scorers;
    }
  }
  const homepageLiveSnapshot: MatchCenterLiveSnapshot = {
    snapshotId: snapshot.snapshotId,
    generatedAt: snapshot.generatedAt,
    liveDataByProviderId: slimLiveDataByProviderId,
    scorersByMatchId,
    resolvedParticipants,
    primaryProviderFetchedAt: snapshot.primaryProviderFetchedAt,
    primaryProviderOk: snapshot.primaryProviderOk,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema()) }} />
      <Ticker items={tickerMatches} resolvedParticipants={resolvedParticipants} />
      {snapshot.isFallback ? <div className="mx-auto max-w-7xl px-4 pt-6"><LiveDataUnavailableNotice show /></div> : null}
      <Hero
        initialMatchday={initialMatchday}
        liveSnapshot={homepageLiveSnapshot}
        tournamentPhase={tournamentPhase}
        countdownTarget={countdownTarget}
        archiveState={archiveState}
        vaultExtra={
          <>
            {archiveState.isComplete ? (
              <HomeVaultDirectory
                championKey={archiveState.champion?.toLowerCase().replace(/\s+/g, "") ?? ""}
                runnerUpKey={archiveState.runnerUp?.toLowerCase().replace(/\s+/g, "") ?? ""}
                championFallback={archiveState.champion ?? "Spain"}
                runnerUpFallback={archiveState.runnerUp ?? "Argentina"}
                finalScore={
                  archiveState.finalResult
                    ? {
                        homeScore: archiveState.finalResult.homeScore,
                        awayScore: archiveState.finalResult.awayScore,
                      }
                    : null
                }
              />
            ) : null}
            <HomeTrivia />
            <TeamsByConfederationPreview />
          </>
        }
      />
    </>
  );
}
