import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { AboutContent } from "@/components/AboutContent";
import { aboutPageSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const ABOUT_TITLE = "About — 2027 Women's World Cup & 2026 Vault";
const ABOUT_DESCRIPTION =
  "WorldCupMatchDay is an independent fan guide to the 2027 FIFA Women's World Cup in Brazil and the complete 104-match 2026 FIFA World Cup archive.";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About" },
];

export const metadata: Metadata = {
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: ABOUT_TITLE,
    description:
      "An independent fan guide to the 2027 FIFA Women's World Cup in Brazil and the complete 104-match 2026 FIFA World Cup archive. Not affiliated with FIFA.",
    url: `${BASE_URL}/about`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_TITLE,
    description: ABOUT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageSchema()) }}
      />
      <div className="mx-auto max-w-2xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <AboutContent />
      <div className="mx-auto max-w-2xl space-y-6 px-4 pb-12">
        <section
          aria-labelledby="about-editorial-desk-heading"
          className="rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="about-editorial-desk-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            WorldCupMatchDay Editorial Desk &amp; Verification Standards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            All tournament guides, group scouting previews, format explainers, and archived match
            records on this site are researched and maintained by the{" "}
            <strong className="font-semibold text-ink">WorldCupMatchDay Editorial Desk</strong>{" "}
            (reachable at{" "}
            <a
              href="mailto:worldcupmatchday@proton.me"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              worldcupmatchday@proton.me
            </a>
            ).
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Confirmed tournament records (including final scores, goalscorer minutes, shootout
            outcomes, draw positions, and fixture schedules) are cross-checked against official
            FIFA and confederation (UEFA, CONCACAF, CONMEBOL, AFC, CAF, OFC) publications and
            documented sports-data providers before publication. Editorial scouting assessments and
            group previews clearly separate confirmed facts from projections and analytical
            commentary.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
            <Link href="/editorial-policy" className="text-accentText hover:underline">
              Editorial Policy →
            </Link>
            <Link href="/corrections-policy" className="text-accentText hover:underline">
              Corrections Policy →
            </Link>
            <Link href="/world-cup-2026-data-sources" className="text-accentText hover:underline">
              Data Sources →
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="about-architecture-heading"
          className="rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="about-architecture-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            Two-Edition Scope &amp; Archive Architecture
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            To prevent historical records from colliding with active tournament scheduling,
            WorldCupMatchDay keeps both editions in separate data layers. The completed 2026 FIFA
            World Cup Vault preserves canonical scorelines, goalscorer minutes, penalty shootout
            records, group standings, and third-place tiebreaker tables across all 104 fixtures
            played between June 11 and July 19, 2026.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Alongside the archive, our active 2027 FIFA Women&apos;s World Cup section tracks the
            32-team, 64-match tournament across eight Brazilian host cities in eight languages,
            covering Groups A–H from the December 11 Rio Final Draw, the February 26 Rabat
            play-off finals, official FIFA ticketing phases, and venue climate data.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
            <Link href="/womens-world-cup-2027" className="text-accentText hover:underline">
              2027 Brazil Hub →
            </Link>
            <Link href="/world-cup-2026" className="text-accentText hover:underline">
              2026 Vault →
            </Link>
            <Link href="/world-cup-2026-data-sources" className="text-accentText hover:underline">
              Data Sources →
            </Link>
          </div>
        </section>

        <section
          aria-labelledby="about-maintenance-log-heading"
          className="rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="about-maintenance-log-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
          >
            Recent Editorial &amp; Data Maintenance Log
          </h2>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed text-muted">
            <div className="border-s-2 border-accent ps-3">
              <dt className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                28–30 December 2026
              </dt>
              <dd className="mt-1">
                Completed full 104-match / 308-goal canonical audit of the 2026 FIFA World Cup
                Vault (verifying penalty goals, stoppage-time minutes, extra-time markers, and
                Golden Boot tallies against official match summaries), updated publisher and
                privacy disclosures, and published nine 2027 Women&apos;s World Cup tactical
                scouting guides covering{" "}
                <Link
                  href="/womens-world-cup-2027/groups/group-a"
                  className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
                >
                  Groups A–H
                </Link>{" "}
                and the{" "}
                <Link
                  href="/womens-world-cup-2027/playoffs"
                  className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
                >
                  26 February Rabat Play-Off Finals
                </Link>
                .
              </dd>
            </div>
            <div className="border-s-2 border-lineStrong ps-3">
              <dt className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                11–28 December 2026
              </dt>
              <dd className="mt-1">
                Published official 2027 FIFA Women&apos;s World Cup Brazil Groups A–H and complete
                64-match schedule from the MAM Rio Final Draw, Phase 3 ticketing guide, broadcast
                rights tracker, and 1991–2023 Women&apos;s World Cup finals history.
              </dd>
            </div>
            <div className="border-s-2 border-lineStrong ps-3">
              <dt className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                5–10 December 2026
              </dt>
              <dd className="mt-1">
                Recorded final UEFA and CONCACAF qualification outcomes (29 of 32 teams confirmed)
                and the three 26 February 2027 Rabat inter-confederation play-off finals.
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </>
  );
}
