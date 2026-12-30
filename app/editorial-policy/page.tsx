import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";

const BASE_URL = "https://www.worldcupmatchday.com";
const EDITORIAL_TITLE = "Editorial Policy — WorldCupMatchDay";
const EDITORIAL_DESCRIPTION =
  "Editorial policy for WorldCupMatchDay: factual verification, data sources, and independent coverage of the 2026 World Cup Vault and 2027 Brazil WWC.";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Editorial Policy" },
];

export const metadata: Metadata = {
  title: EDITORIAL_TITLE,
  description: EDITORIAL_DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/editorial-policy` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: EDITORIAL_TITLE,
    description: EDITORIAL_DESCRIPTION,
    url: `${BASE_URL}/editorial-policy`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: EDITORIAL_TITLE,
    description: EDITORIAL_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <BreadcrumbNav items={breadcrumbs} />
      <p className="mb-2 font-heading text-sm font-bold tracking-[0.3em] text-accentText">
        STANDARDS
      </p>
      <h1 className="mb-6 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        EDITORIAL POLICY
      </h1>

      <div className="space-y-5 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Publisher Identity
          </h2>
          <p>
            WorldCupMatchDay is an independent digital publication dedicated to providing reliable, fast, and trustworthy FIFA World Cup information across both the completed 2026 FIFA World Cup Vault and the upcoming 2027 FIFA Women&apos;s World Cup in Brazil. Tournament guides, group previews, and canonical archive maintenance are produced by the WorldCupMatchDay Editorial Desk. We operate with full autonomy, and our coverage is created entirely for informational and fan-engagement purposes.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Factual Verification
          </h2>
          <p>
            Accuracy is our highest priority. Published scores, goal events, statistics, standings and bracket outcomes are sourced from documented providers and canonical tournament records. Material conflicts and corrections are reviewed against cited evidence.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Source Attribution
          </h2>
          <p>
            We attribute our data and information transparently. Match event streams and statistics are sourced from documented sports-data providers, supplemented by public official statements, and cross-referenced with multiple independent broadcasters.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Human-in-the-Loop Review
          </h2>
          <p>
            Automation assists data collection, normalization and drafting. Material corrections, canonical fallbacks and original editorial reports are reviewed against cited evidence before publication.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Two-Edition Data Architecture
          </h2>
          <p>
            Completed 2026 FIFA World Cup Vault records — including all 104 final scores, 308 goals,
            final group standings, and knockout bracket progression — are locked inside
            version-controlled canonical archive files so historical results never regress or disappear
            during rebuilds. Active 2027 FIFA Women&apos;s World Cup Brazil information — including
            Groups A–H from the December 11 Rio Final Draw, the 29 confirmed qualifiers, the
            February 26 Rabat inter-confederation play-off fixtures, eight host stadiums, and
            official ticketing milestones — is updated strictly when FIFA or confederation notices
            confirm a change.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Group Previews &amp; Scouting Assessments
          </h2>
          <p>
            For 2027 Women&apos;s World Cup group evaluations, key-player profiles, injury and
            availability notes, and qualification scenarios, we distinguish verified official facts
            — such as draw positions, qualifying results, and confirmed squad or coach announcements
            — from clearly framed editorial expectations. Projected advancement paths and tactical
            outlooks reflect pre-tournament analysis rather than guaranteed outcomes.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink uppercase">
            Independence &amp; Non-Affiliation
          </h2>
          <p>
            WorldCupMatchDay is not affiliated with, endorsed by, or sponsored by FIFA or any
            national football association. We do not sell match tickets, operate wagering services,
            or accept paid placements that alter match data, qualification statuses, or statistical
            rankings. Any advertising shown on the site is strictly separated from factual records
            and editorial copy.
          </p>
        </section>

        <p className="text-xs text-faint">
          Last updated: 30 December 2026. For inquiries or feedback on our editorial standards, contact the WorldCupMatchDay Editorial Desk at worldcupmatchday@proton.me.
        </p>
      </div>
    </div>
  );
}
