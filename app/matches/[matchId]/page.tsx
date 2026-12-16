import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { LiveDataUnavailableNotice } from "@/components/LiveDataUnavailableNotice";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { MatchDetail } from "@/components/MatchDetail";
import { countryName } from "@/lib/i18n";
import { letterToGroupSlug } from "@/lib/groupSlug";
import { slugFor } from "@/lib/teams";
import { getGoalEventCompleteness } from "@/lib/goalEventCompleteness";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { matchBySlug, MATCHES, matchSlug, matchUtcDate } from "@/lib/matches";
import { getResolvedHomeTeam, getResolvedAwayTeam, getParticipantDisplayLabel, isKnockoutMatch, knockoutSlotLabel, matchStageLabel } from "@/lib/participant-resolution";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { buildScheduledKnockoutPreviewData } from "@/lib/scheduledKnockoutPreview";
import type { MatchEvents } from "@/lib/matchEvents";
import { readStaticMatchEvents } from "@/lib/staticArchiveReader";


import { buildFactualMatchDescription, buildMatchSportsEventSchema } from "@/lib/sportsEventSchema";

export const revalidate = 60;
// export const dynamic = "force-dynamic"; // removed for ISR

export function generateStaticParams() {
  return MATCHES.map((match) => ({ matchId: matchSlug(match) }));
}

const BASE_URL = "https://www.worldcupmatchday.com";

// ── Stage string tables ──────────────────────────────────────────────────────

// HTML <title> segment — appended by root layout template as "%s | WorldCupMatchDay"
// Keep short and non-redundant: the template already adds branding.
const TITLE_SEGMENTS: Record<string, string> = {
  QF: "Quarter-final",
  SF: "Semi-final",
  "3P": "Third-place Match",
  F:   "World Cup Final",
};

// OG/Twitter titles — not auto-templated; include explicit tournament context.
const OG_STAGE_LABELS: Record<string, string> = {
  QF: "Quarter-final – FIFA World Cup 2026",
  SF: "Semi-final – FIFA World Cup 2026",
  "3P": "Third-place Match – FIFA World Cup 2026",
  F:   "FIFA World Cup 2026 Final",
};

// FAQ reference phrases — human-readable with year for Q&A legibility.
const FAQ_STAGE_REFS: Record<string, string> = {
  QF: "World Cup 2026 Quarter-final",
  SF: "World Cup 2026 Semi-final",
  "3P": "World Cup 2026 Third-place Match",
  F:   "World Cup 2026 Final",
};

// Round display names for description text.
const ROUND_DISPLAY: Record<string, string> = {
  R32: "Round of 32",
  R16: "Round of 16",
  QF:  "Quarter-final",
  SF:  "Semi-final",
  "3P": "Third-place Match",
  F:   "Final",
};

// Placeholders produced by knockoutSlotLabel for deep unresolved rounds.
const STAGE_PLACEHOLDERS = new Set([
  "Round of 16 winner",
  "Quarter-final winner",
  "Semi-final winner",
  "Semi-final runner-up",
]);

// ── Participant helpers ──────────────────────────────────────────────────────

type AnyMatch = ReturnType<typeof matchBySlug>;

function resolvedTeamName(match: AnyMatch, side: "home" | "away"): string {
  if (!match) return "TBD";
  if (!isKnockoutMatch(match)) {
    return countryName(side === "home" ? match.homeKey : match.awayKey, "en");
  }
  const key = side === "home" ? getResolvedHomeTeam(match) : getResolvedAwayTeam(match);
  if (key) return countryName(key, "en");
  const slot = side === "home" ? match.homeSlot : match.awaySlot;
  return knockoutSlotLabel(slot);
}

/** Is this a stage-level match where both participants are still generic placeholders? */
function isStageLevel(match: NonNullable<AnyMatch>): boolean {
  return (
    isKnockoutMatch(match) &&
    match.stage in TITLE_SEGMENTS &&
    STAGE_PLACEHOLDERS.has(resolvedTeamName(match, "home"))
  );
}

/**
 * Page-specific title segment — goes through root layout template as:
 *   "%s | WorldCupMatchDay"
 * Must NOT include "| WorldCupMatchDay" or "FIFA World Cup 2026" to avoid
 * doubling.  Stage-level matches use the short stage name only; resolved
 * matches use "Team A vs Team B".
 */
function matchTitleSegment(match: NonNullable<AnyMatch>): string {
  if (isStageLevel(match)) return TITLE_SEGMENTS[match.stage as string] ?? resolvedTeamName(match, "home");
  return `${resolvedTeamName(match, "home")} vs ${resolvedTeamName(match, "away")}`;
}

/**
 * Explicit title for OG/Twitter — NOT templated, so includes full context.
 */
function matchOgTitle(match: NonNullable<AnyMatch>): string {
  if (isStageLevel(match)) {
    return OG_STAGE_LABELS[match.stage as string] ?? `${TITLE_SEGMENTS[match.stage as string]} – FIFA World Cup 2026`;
  }
  return `${resolvedTeamName(match, "home")} vs ${resolvedTeamName(match, "away")} – FIFA World Cup 2026`;
}

/**
 * Reference phrase used in FAQ JSON-LD questions and answers.
 * For deep rounds uses the full "World Cup 2026 Quarter-final" form.
 */
function matchFaqRef(match: NonNullable<AnyMatch>): string {
  if (isStageLevel(match)) return FAQ_STAGE_REFS[match.stage as string] ?? matchTitleSegment(match);
  return `${resolvedTeamName(match, "home")} vs ${resolvedTeamName(match, "away")}`;
}

// ── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ matchId: string }>;
}): Promise<Metadata> {
  const { matchId } = await params;
  const match = matchBySlug(matchId);
  if (!match) return {};

  const snapshot = await getTournamentLiveSnapshot();
  const snap = snapshot.matches[matchId];
  const isCompleted =
    snap?.status === "FINISHED" &&
    snap.homeScore !== null &&
    snap.awayScore !== null;

  const roundLabel = isKnockoutMatch(match)
    ? (ROUND_DISPLAY[match.stage] ?? match.stage)
    : match.group ? `Group ${match.group}` : "";

  const venueStr = match.venue ?? "";
  const BASE     = "https://www.worldcupmatchday.com";

  let titleSeg = matchTitleSegment(match);
  let ogTitle  = matchOgTitle(match);
  let desc     = [
    ogTitle,
    roundLabel && !isStageLevel(match) ? roundLabel : "",
    match.date,
    venueStr,
    "WorldCupMatchDay",
  ]
    .filter(Boolean)
    .join(" – ");
  let ogDesc   = [roundLabel, match.date, venueStr].filter(Boolean).join(" – ");

  if (isCompleted) {
    const homeName = resolvedTeamName(match, "home");
    const awayName = resolvedTeamName(match, "away");
    const scoreStr = `${snap.homeScore}–${snap.awayScore}`;
    const durSuffix =
      snap.live?.scoreDuration === "EXTRA_TIME"
        ? " (AET)"
        : snap.live?.scoreDuration === "PENALTY_SHOOTOUT"
          ? " (PEN)"
          : "";
    const durProse =
      snap.live?.scoreDuration === "EXTRA_TIME"
        ? " after extra time"
        : snap.live?.scoreDuration === "PENALTY_SHOOTOUT"
          ? " on penalties"
          : "";
    const stageSuffix = roundLabel ? ` ${roundLabel}` : "";
    const baseScore = `${homeName} ${scoreStr} ${awayName}${durSuffix}`;
    const fullStageTitle = `${baseScore} — 2026 World Cup${stageSuffix}`;
    const compactStageTitle = `${baseScore} — WC 2026${stageSuffix}`;
    const compactTitle = `${baseScore} — WC 2026`;
    if (fullStageTitle.length <= 51) {
      titleSeg = fullStageTitle;
    } else if (compactStageTitle.length <= 51) {
      titleSeg = compactStageTitle;
    } else if (compactTitle.length <= 51) {
      titleSeg = compactTitle;
    } else {
      titleSeg = baseScore;
    }
    ogTitle  = `${baseScore} — FIFA World Cup 2026${stageSuffix}`;
    const fullDesc = `Final score: ${homeName} ${scoreStr} ${awayName}${durProse} in the 2026 FIFA World Cup${stageSuffix} on ${longDate(match.date)}${venueStr ? ` at ${venueStr}` : ""}. Goalscorers, report & stats.`;
    desc =
      fullDesc.length <= 160
        ? fullDesc
        : `Final score: ${homeName} ${scoreStr} ${awayName}${durProse} in the 2026 World Cup${stageSuffix} (${longDate(match.date)}). Goalscorers, report & stats.`;
    ogDesc   = desc;
  }

  const imageUrl = `${BASE}/matches/${matchId}/opengraph-image`;

  return {
    title: titleSeg,          // template: "%s | WorldCupMatchDay" appends branding
    description: desc,
    alternates: { canonical: `${BASE}/matches/${matchId}` },
    openGraph: {
      title: ogTitle,
      description: ogDesc,
      url: `${BASE}/matches/${matchId}`,
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${titleSeg} — World Cup 2026 Vault`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDesc,
      images: [imageUrl],
    },
  };
}

// ── Page component ────────────────────────────────────────────────────────────

function longDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${iso}T00:00:00`));
}

export default async function MatchPage({
  params,
}: {
  params: Promise<{ matchId: string }>;
}) {
  const { matchId } = await params;
  const match = matchBySlug(matchId);
  if (!match) notFound();

  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const snap = snapshot.matches[matchId];
  const live = snap?.live ?? null;
  const goalEventCompleteness =
    snap?.goalEventCompleteness ??
    getGoalEventCompleteness({
      homeScore: null,
      awayScore: null,
      goals: undefined,
      eventDataAvailable: false,
    });

  const faqRef  = matchFaqRef(match);
  const isCompleted = snap?.status === "FINISHED";
  const knockoutPreviewData = (!isCompleted && matchId !== "match-101") ? buildScheduledKnockoutPreviewData(matchId, snapshot, resolvedParticipants) : null;
  const dateStr = longDate(match.date);
  const venueStr = match.venue ?? "venue TBC";
  const timeStr = match.time
    ? `, kickoff ${match.time} venue local time (${venueStr})`
    : "";

  const stageLabel = isKnockoutMatch(match) ? ROUND_DISPLAY[match.stage] : undefined;
  const groupOrStage = match.group
    ? `Group ${match.group}`
    : stageLabel
      ? `2026 World Cup ${stageLabel}`
      : "";

  const homeName = resolvedTeamName(match, "home");
  const awayName = resolvedTeamName(match, "away");

  const homeKey = isKnockoutMatch(match) ? getResolvedHomeTeam(match) : match.homeKey;
  const awayKey = isKnockoutMatch(match) ? getResolvedAwayTeam(match) : match.awayKey;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Schedule", href: "/schedule" },
    { label: `${homeName} vs ${awayName}` },
  ];

  const sportsEventLd = buildMatchSportsEventSchema({
    match,
    matchId,
    homeName,
    awayName,
    homeKey,
    awayKey,
    status: snap?.status ?? "SCHEDULED",
    homeScore: snap?.homeScore ?? null,
    awayScore: snap?.awayScore ?? null,
    scoreDuration: snap?.live?.scoreDuration ?? null,
    stageLabel,
    scorers: snap?.scorers,
  });

  const matchFaqs = [
    {
      q: isCompleted ? `When was ${faqRef} played?` : `When is ${faqRef}?`,
      a: isCompleted
        ? `${faqRef} was played on ${dateStr}${timeStr}.`
        : `${faqRef} is on ${dateStr}${timeStr}.`,
    },
    {
      q: isCompleted ? `Where was ${faqRef} played?` : `Where is ${faqRef} played?`,
      a: isCompleted
        ? `The match was played at ${venueStr}.`
        : `The match is played at ${venueStr}.`,
    },
    {
      q: isCompleted ? `What stage was ${faqRef}?` : `What stage is ${faqRef}?`,
      a: `${groupOrStage ? `${groupOrStage} – ` : ""}${faqRef} at the 2026 FIFA World Cup.`,
    },
  ];

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: matchFaqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const allMatchEvents = readStaticMatchEvents();
  const providerId = match.providerIds?.footballData ? String(match.providerIds.footballData) : null;
  // Frozen cached events filtered to this match only.
  const archiveEvents = allMatchEvents.filter(
    (e) => (e.providerMatchId !== undefined && String(e.providerMatchId) === providerId) || e.matchId === matchId
  );

  const homeScoreVal = snap?.homeScore ?? null;
  const awayScoreVal = snap?.awayScore ?? null;
  const factualSummary = buildFactualMatchDescription({
    match,
    homeName,
    awayName,
    status: snap?.status ?? "SCHEDULED",
    homeScore: homeScoreVal,
    awayScore: awayScoreVal,
    scoreDuration: snap?.live?.scoreDuration ?? null,
    stageLabel,
  });
  const totalGoals =
    homeScoreVal !== null && awayScoreVal !== null ? homeScoreVal + awayScoreVal : null;
  const formattedScorers = (snap?.scorers ?? [])
    .filter((s) => Boolean(s.playerName))
    .map((s) => {
      const minText =
        s.displayMinute ||
        s.minuteLabel ||
        (s.minute !== null
          ? s.stoppageTime
            ? `${s.minute}+${s.stoppageTime}'`
            : `${s.minute}'`
          : "");
      const suffix = s.isOwnGoal ? " (OG)" : s.isPenalty ? " (pen.)" : "";
      return `${s.playerName}${minText ? ` (${minText})` : ""}${suffix}`;
    });
  const homeSlug = homeKey && homeKey !== "tbd" ? slugFor(homeKey) : null;
  const awaySlug = awayKey && awayKey !== "tbd" ? slugFor(awayKey) : null;

  return (
    <>
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(sportsEventLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      {snapshot.isFallback ? (
        <div className="mx-auto max-w-4xl px-4 pt-6">
          <LiveDataUnavailableNotice show />
        </div>
      ) : null}
      <div className="mx-auto max-w-4xl px-4 pt-6 pb-2 text-center">
        <BreadcrumbNav items={breadcrumbs} />
        <h1 className="font-heading text-2xl font-extrabold uppercase text-ink">
          {snap?.status === "FINISHED"
            ? `${resolvedTeamName(match, "home")} ${snap.homeScore ?? 0}–${snap.awayScore ?? 0} ${resolvedTeamName(match, "away")}`
            : `${resolvedTeamName(match, "home")} vs ${resolvedTeamName(match, "away")}`}
        </h1>
      </div>
      <MatchDetail
        match={match}
        archiveEvents={archiveEvents}
        live={live}
        status={snap?.status ?? "SCHEDULED"}
        liveDataUnavailable={snap?.liveDataUnavailable ?? false}
        homeScore={homeScoreVal}
        awayScore={awayScoreVal}
        scorers={snap?.scorers ?? []}
        goalEventCompleteness={goalEventCompleteness}
        primaryProviderFetchedAt={snapshot.primaryProviderFetchedAt}
        primaryProviderOk={snapshot.primaryProviderOk}
        secondaryProviderFetchedAt={snapshot.secondaryProviderFetchedAt}
        secondaryProviderOk={snapshot.secondaryProviderOk}
        groupStandings={match.group ? snapshot.standingsByGroup[match.group] : undefined}
        thirdPlaceRows={snapshot.thirdPlaceRanking}
        resolvedParticipants={resolvedParticipants}
        knockoutPreviewData={knockoutPreviewData}
      />

      <div className="mx-auto max-w-4xl px-4 pb-10">
        {isCompleted && (
          <section
            aria-labelledby="match-archive-summary-heading"
            className="mt-6 rounded-xl border border-line bg-surface p-5 sm:p-6"
          >
            <h2
              id="match-archive-summary-heading"
              className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
            >
              Match Archive Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {factualSummary} Played on {dateStr} as part of the permanent 2026 FIFA World Cup
              Vault
              {totalGoals === 0
                ? ", the match ended scoreless with both defenses recording a clean sheet."
                : formattedScorers.length > 0
                  ? `, the ${totalGoals}-goal fixture featured verified goals from ${formattedScorers.join(", ")}.`
                  : totalGoals !== null
                    ? `, producing ${totalGoals} goal${totalGoals !== 1 ? "s" : ""} across the contest.`
                    : "."}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {match.group
                ? `This Group ${match.group} fixture counted toward the 12-group opening round of the first 48-team World Cup, where the top two nations in each group and the eight best third-placed finishers advanced to the Round of 32.`
                : `This ${stageLabel ?? "knockout"} tie formed part of the single-elimination 32-team bracket leading to Spain's 1–0 extra-time Final victory over Argentina at New York New Jersey Stadium on 19 July 2026.`}{" "}
              Final scoreboard records, venue details ({venueStr}), and verified match events are
              preserved permanently inside WorldCupMatchDay&apos;s 104-match 2026 tournament archive.
              Readers can inspect both nations&apos; full campaign histories, group or knockout
              bracket progression, and statistical leaders directly through the reference links
              below.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
              {homeSlug && (
                <Link href={`/teams/${homeSlug}`} className="text-accentText hover:underline">
                  {homeName} 2026 Profile →
                </Link>
              )}
              {awaySlug && (
                <Link href={`/teams/${awaySlug}`} className="text-accentText hover:underline">
                  {awayName} 2026 Profile →
                </Link>
              )}
              {match.group ? (
                <Link
                  href={`/groups/${letterToGroupSlug(match.group)}`}
                  className="text-accentText hover:underline"
                >
                  Final Group {match.group} Table →
                </Link>
              ) : (
                <Link href="/bracket" className="text-accentText hover:underline">
                  2026 Knockout Bracket →
                </Link>
              )}
              <Link href="/womens-world-cup-2027" className="text-accentText hover:underline">
                2027 Women&apos;s World Cup Brazil →
              </Link>
            </div>
          </section>
        )}

        <section aria-labelledby="match-faq-heading" className="mt-6">
          <h2
            id="match-faq-heading"
            className="mb-2.5 font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-faint"
          >
            Match Quick Facts
          </h2>
          <dl className="space-y-2">
            {matchFaqs.map((item) => (
              <div key={item.q} className="rounded-lg border border-line bg-surface/60 px-4 py-3">
                <dt className="font-heading text-xs font-extrabold uppercase tracking-wide text-faint">
                  {item.q}
                </dt>
                <dd className="mt-1 text-sm text-ink">{item.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </>
  );
}
