import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Corrections Policy" },
];

export const metadata: Metadata = {
  title: "Corrections Policy — WorldCupMatchDay",
  description:
    "Corrections policy for WorldCupMatchDay: how we verify match scores, goalscorer records, and schedules across our 2026 Vault and 2027 Brazil guide.",
  alternates: { canonical: `${BASE_URL}/corrections-policy` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Corrections Policy — WorldCupMatchDay",
    description:
      "Corrections policy for WorldCupMatchDay: how we verify match scores, goalscorer records, and schedules across our 2026 Vault and 2027 Brazil guide.",
    url: `${BASE_URL}/corrections-policy`,
    type: "website",
  },
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <BreadcrumbNav items={breadcrumbs} />
      <p className="mb-2 font-heading text-sm font-bold tracking-[0.3em] text-accentText">
        ACCURACY
      </p>
      <h1 className="mb-6 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        CORRECTIONS POLICY
      </h1>

      <div className="space-y-5 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Our Commitment to Accuracy
          </h2>
          <p>
            At WorldCupMatchDay, we strive for zero errors in our published scores, qualification registries, schedules, and statistics across both the 2026 World Cup archive and our 2027 Women&apos;s World Cup Brazil coverage. When upstream provider latency or official adjustments create discrepancies, we are committed to correcting any inaccuracies promptly and transparently.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Correction Protocols
          </h2>
          <p>
            When a data inconsistency is identified, we verify the correction against canonical tournament resources. Verified corrections are updated directly in our structured data repository. Changes take effect across our pages in the next verified rebuild, data-sync cycle or reviewed release.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            How to Report an Error
          </h2>
          <p>
            If you detect a mistake—such as an incorrect score line, a missing goal scorer, or an incorrect venue—please email us at{" "}
            <a href="mailto:worldcupmatchday@proton.me" className="text-accentText underline">
              worldcupmatchday@proton.me
            </a>
            . To help us process the correction quickly, please specify the match (teams and date), the precise error, and a link to an official or reputable broadcast source supporting the correction.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Scope of Auditable Records
          </h2>
          <p>
            Our correction process covers all factual tournament fields published on
            WorldCupMatchDay: full-time, extra-time, and penalty shootout scorelines; goalscorer
            names and minute stamps (including stoppage-time notation, penalties, and own goals);
            disciplinary cards and lineup records; stadium names and capacities; BRT, UTC, and local
            timezone kickoff conversions; and 2027 Women&apos;s World Cup group, draw, and Rabat
            play-off slot assignments.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Archive Provenance &amp; Regression Checks
          </h2>
          <p>
            Confirmed corrections are written directly into version-controlled data files alongside
            a record of the supporting source. Before each release goes live, automated cross-route
            consistency checks verify that updated scores, goal events, group tables, and player
            leaderboards remain synchronized across match detail pages, team profiles, schedules,
            and summary statistics.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Substantive Updates &amp; Transparency
          </h2>
          <p>
            Minor typographical fixes or formatting adjustments are applied during regular site
            maintenance without changing historical meaning. When a material factual correction is
            made — such as revising a match scoreline, penalty shootout outcome, goalscorer credit,
            or official tournament kickoff date — we update the affected data record and relevant
            page timestamp together so readers always know which edition reflects the latest
            verified status.
          </p>
        </section>

        <p className="text-xs text-faint">
          Last updated: 28 December 2026.
        </p>
      </div>
    </div>
  );
}
