import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BracketContent } from "./BracketContent";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";
import { buildKnockoutResolution } from "@/lib/knockoutResolution";
import { ARCHIVE_DEFAULT_DATE, MATCHES } from "@/lib/matches";
import { getTournamentPhase } from "@/lib/matchCenterSelection";
import { getArchiveState } from "@/lib/archiveLifecycle";

const BASE_URL = "https://www.worldcupmatchday.com";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Bracket" },
];

// export const dynamic = "force-dynamic"; // removed for ISR
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const snapshot = await getTournamentLiveSnapshot();
  const resolvedParticipants = buildKnockoutResolution(snapshot.matches);
  const archive = getArchiveState({ matches: MATCHES, liveData: snapshot.liveDataByProviderId, resolvedParticipants, now: new Date(ARCHIVE_DEFAULT_DATE) });

  const title = archive.isComplete
    ? `2026 World Cup Bracket: ${archive.champion} Champions`
    : "World Cup 2026 Bracket — Knockout Stage";
  const description = archive.isComplete
    ? `The complete 2026 FIFA World Cup knockout bracket: every Round of 32 through Final result. ${archive.champion} won the Final ${archive.finalResult?.homeScore}-${archive.finalResult?.awayScore}; ${archive.thirdPlace} finished third.`
    : "The FIFA World Cup 2026 knockout bracket: Round of 32 through to the final. All 32 teams confirmed from the group stage.";

  return {
    title,
    description,
    alternates: { canonical: `${BASE_URL}/bracket` },
    openGraph: {
    images: [DEFAULT_OG_IMAGE], title, description, url: `${BASE_URL}/bracket`, type: "website" },
  };
}

export default async function BracketPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const tournamentPhase = getTournamentPhase({
    matches: MATCHES,
    liveData: snapshot.liveDataByProviderId,
    now: new Date(snapshot.generatedAt),
  });
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-7xl px-4 pt-8">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <BracketContent resolvedParticipants={buildKnockoutResolution(snapshot.matches)} tournamentPhase={tournamentPhase} />

      <div className="mx-auto max-w-5xl px-4 pb-10">
        <section
          aria-labelledby="bracket-recap-heading"
          className="mt-8 rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="bracket-recap-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            2026 Knockout Stage Overview: Round of 32 to the Final
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            The 2026 edition was the first FIFA World Cup to begin its knockout phase with a
            32-team Round of 32, adding an extra elimination round so finalists played eight matches
            in total. Across all 32 single-leg knockout ties, level matches went to two 15-minute
            periods of extra time and penalty shootouts where needed, culminating on 19 July 2026
            at New York New Jersey Stadium (MetLife Stadium).
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Spain completed a historic defensive run by beating Argentina 1–0 after extra time via
            Ferran Torres&apos;s 106th-minute winner, while England outlasted France 6–4 in a
            10-goal third-place match in Miami. Explore full tie-by-tie knockout mechanics on our{" "}
            <Link
              href="/world-cup-2026-knockout-bracket-explained"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              knockout bracket rules guide
            </Link>
            , review the{" "}
            <Link
              href="/matches/match-104"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              Final match report
            </Link>
            , or simulate the next World Cup bracket on our{" "}
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-semibold text-accentText underline underline-offset-2"
            >
              2027 Brazil Draw &amp; Knockout Simulator
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
