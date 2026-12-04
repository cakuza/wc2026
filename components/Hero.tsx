"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { MatchCenterContent, type MatchCenterLiveSnapshot } from "@/components/MatchCenterContent";
import { HomeWwcSpotlight } from "@/components/wwc2027/HomeWwcSpotlight";
import { useLang } from "@/components/LanguageProvider";
import { useEdition } from "@/components/EditionProvider";
import type { DisplayMatchday } from "@/lib/matches";
import type { TournamentLiveSnapshot } from "@/lib/liveSnapshot";
import type { ResolvedParticipantLookup } from "@/lib/participant-resolution";
import type { TournamentPhase } from "@/lib/matchCenterSelection";
import type { ArchiveState } from "@/lib/archiveLifecycle";
import { getVaultHomeCopy } from "@/lib/wwc2027/interactiveI18n";

function toMatchCenterLiveSnapshot(snapshot: TournamentLiveSnapshot, resolvedParticipants: ResolvedParticipantLookup): MatchCenterLiveSnapshot {
  const scorersByMatchId: Record<string, MatchCenterLiveSnapshot["scorersByMatchId"][string]> = {};
  for (const [id, entry] of Object.entries(snapshot.matches)) {
    if (entry.scorers.length > 0) scorersByMatchId[id] = entry.scorers;
  }
  return {
    snapshotId: snapshot.snapshotId,
    generatedAt: snapshot.generatedAt,
    liveDataByProviderId: snapshot.liveDataByProviderId,
    scorersByMatchId,
    resolvedParticipants,
    primaryProviderFetchedAt: snapshot.primaryProviderFetchedAt,
    primaryProviderOk: snapshot.primaryProviderOk,
  };
}

function toCountryKey(name: string | null | undefined): string {
  if (!name) return "";
  return name.trim().toLowerCase().replace(/\s+/g, "");
}

export function Hero({
  initialMatchday: _initialMatchday,
  snapshot,
  resolvedParticipants,
  tournamentPhase,
  countdownTarget,
  archiveState,
  vaultExtra,
}: {
  initialMatchday: DisplayMatchday;
  snapshot: TournamentLiveSnapshot;
  resolvedParticipants: ResolvedParticipantLookup;
  tournamentPhase: TournamentPhase;
  countdownTarget: string | null;
  archiveState: ArchiveState;
  vaultExtra?: ReactNode;
}) {
  const { lang, country } = useLang();
  const { edition } = useEdition();
  const vault = getVaultHomeCopy(lang);
  const isComplete = archiveState.isComplete;

  const champName = archiveState.champion
    ? lang === "en"
      ? archiveState.champion
      : country(toCountryKey(archiveState.champion))
    : "";
  const runnerUpName = archiveState.runnerUp
    ? lang === "en"
      ? archiveState.runnerUp
      : country(toCountryKey(archiveState.runnerUp))
    : "";

  const show2027 = isComplete && edition === "2027";
  const show2026 = !isComplete || edition === "2026";

  return (
    <>
      {/* 2027 FIFA Women's World Cup Brazil — Active Front Page (100% isolated from 2026 Men's) */}
      {isComplete ? (
        <div
          id="edition-panel-2027"
          role="tabpanel"
          aria-label="2027 FIFA Women's World Cup Brazil"
          hidden={!show2027}
        >
          <section className="border-b border-line bg-canvas">
            <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-7">
              <HomeWwcSpotlight />
            </div>
          </section>
        </div>
      ) : null}

      {/* 2026 FIFA World Cup Vault — Toggleable Background Edition */}
      <div
        id="edition-panel-2026"
        role="tabpanel"
        aria-label="2026 FIFA World Cup Vault"
        hidden={!show2026}
      >
        <section className="border-b border-line bg-canvas">
          <div className="mx-auto max-w-7xl px-4 py-5 sm:px-8 sm:py-7">
            <header className="mb-5 border-b border-line pb-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-accentText">
                  {isComplete ? vault.eyebrowComplete : vault.eyebrowFinalWeekend}
                </p>
                {isComplete ? (
                  <div className="flex flex-wrap items-center gap-3 font-heading text-[11px] font-bold uppercase tracking-wider text-muted">
                    <Link href="/world-cup-2026/results" className="hover:text-ink">{vault.link104Results}</Link>
                    <Link href="/bracket" className="hover:text-ink">{vault.linkBracket}</Link>
                    <Link href="/stats/top-scorers" className="hover:text-ink">{vault.linkTopScorers}</Link>
                    <Link href="/teams" className="hover:text-ink">{vault.link48Teams}</Link>
                  </div>
                ) : null}
              </div>

              {isComplete ? (
                <h2 className="mt-1.5 font-heading text-3xl font-black uppercase leading-[0.94] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                  {vault.h1Complete}
                </h2>
              ) : (
                <h1 className="mt-1.5 font-heading text-3xl font-black uppercase leading-[0.94] tracking-tight text-ink sm:text-4xl lg:text-[2.6rem]">
                  {vault.h1FinalWeekend}
                </h1>
              )}

              {isComplete ? (
                archiveState.finalResult ? (
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
                    {vault.summaryBeat(
                      champName,
                      runnerUpName,
                      archiveState.finalResult.homeScore,
                      archiveState.finalResult.awayScore,
                    )}
                  </p>
                ) : (
                  <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
                    {vault.summaryFallback}
                  </p>
                )
              ) : null}

              {!isComplete ? (
                <div className="mt-3 flex flex-wrap gap-2 sm:mt-5 sm:gap-3">
                  <Link href="/matches/match-104" className="rounded-md bg-accent px-3 py-2.5 font-heading text-[10px] font-bold uppercase tracking-widest text-onAccent transition hover:opacity-90 sm:px-4 sm:text-xs">
                    View the Final
                  </Link>
                  <Link href="/schedule" className="rounded-md border border-lineStrong bg-surface px-3 py-2.5 font-heading text-[10px] font-bold uppercase tracking-widest text-ink transition hover:border-accent sm:px-4 sm:text-xs">
                    Kickoff times
                  </Link>
                  <Link href="/bracket" className="hidden rounded-md border border-line px-4 py-3 font-heading text-xs font-bold uppercase tracking-widest text-muted transition hover:text-ink sm:block">
                    Complete bracket
                  </Link>
                </div>
              ) : null}
            </header>

            <MatchCenterContent
              liveSnapshot={toMatchCenterLiveSnapshot(snapshot, resolvedParticipants)}
              mode="homepage"
              tournamentPhase={tournamentPhase}
              countdownTarget={countdownTarget}
              isTournamentComplete={archiveState.isComplete}
            />
          </div>
        </section>

        {vaultExtra}
      </div>
    </>
  );
}
