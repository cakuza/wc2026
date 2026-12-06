import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-2026-data-sources`;
// Dates from real git history (git log --follow -- app/world-cup-2026-data-sources/page.tsx), not invented.
const ARTICLE_DATE_PUBLISHED = "2026-06-27T04:05:15+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-06T18:50:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Data Sources & Methodology" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Data Sources & Methodology",
  description:
    "How WorldCupMatchDay sources and verifies World Cup 2026 match results, refresh windows, correction policies and editorial independence.",
  alternates: { canonical: `${BASE_URL}/world-cup-2026-data-sources` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Data Sources & Methodology",
    description: "Where WorldCupMatchDay gets its data, how match-window refreshes work, and how to report a correction.",
    url: `${BASE_URL}/world-cup-2026-data-sources`,
    type: "website",
  },
};

const FAQS = [

  {
    q: "Where does WorldCupMatchDay get its match data?",
    a: "WorldCupMatchDay primarily uses documented sports-data providers. When provider coverage is incomplete or contradictory, verified reconciliation and canonical corrections may be applied with recorded provenance. Squad lists are static (sourced from officially announced squads at the start of the tournament) and do not update during the competition.",
  },
  {
    q: "How quickly do scores update during a live match?",
    a: "During active tournament match windows, eligible pages refresh every 30 seconds (starting 15 minutes before kickoff and stopping 3 hours after kickoff). Now that the 2026 FIFA World Cup has concluded, all 104 results are served from our frozen, verified tournament archive.",
  },
  {
    q: "How often do standings update?",
    a: "Group standings are calculated from completed, synced match results.",
  },
  {
    q: "Is WorldCupMatchDay affiliated with FIFA or any official body?",
    a: "No. WorldCupMatchDay is an entirely independent, fan-made website. We have no affiliation with FIFA, any national football federation, or any official tournament body. All content is for informational and entertainment purposes only.",
  },
  {
    q: "How do I report a data error?",
    a: "Email us at worldcupmatchday@proton.me. Please include the match name, the incorrect data you see, and the correct information with a source if possible.",
  },
  {
    q: "What happens if your data source is down?",
    a: "The site uses a cached snapshot of the last known good data. When the live feed is unavailable, a Live data unavailable notice is shown. Scores displayed during an outage reflect the last successful sync, not necessarily the current match state.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const articleLd = articleSchema({
  headline: "WorldCupMatchDay - Data Sources, Methodology and Corrections",
  description: "How WorldCupMatchDay sources, processes, and displays World Cup 2026 match data.",
  url: PAGE_URL,
  datePublished: ARTICLE_DATE_PUBLISHED,
  dateModified: ARTICLE_DATE_MODIFIED,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">{title}</h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export default function DataSourcesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }} />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">About WorldCupMatchDay</p>
        <h1 className="mb-3 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">Data Sources &amp; Methodology</h1>
        <p className="mb-8 max-w-2xl text-sm text-muted">
          WorldCupMatchDay is an independent fan site covering both the completed 2026 FIFA World Cup Vault
          and the upcoming 2027 FIFA Women&apos;s World Cup in Brazil. This page explains where our data comes from,
          how we verify and archive it, and how to report corrections.
        </p>

        <Section title="Match Data, Archive and Refresh Windows">
          <p>
            During live tournament periods, scores and match status flow from a primary third-party football data provider via an API.
            For the completed 2026 FIFA World Cup (all 104 matches), final scores, goal events, and standings are now frozen in our verified archive. When upstream provider coverage was incomplete or conflicted with official evidence, we performed documented reconciliation against canonical tournament records and published provenance-backed corrections.
          </p>
          <p>
            Refreshing begins 15 minutes before kickoff and stops 3 hours after kickoff during active tournament windows, with eligible live pages updating every 30 seconds. Outside live match windows — including our frozen 2026 archive and our 2027 Women&apos;s World Cup qualification registry — there is no continuous provider polling; verified archived data is served statically.
          </p>
          <p>
            Displayed scores can lag the event itself because the upstream provider controls its own update cycle and
            network conditions. We do not guarantee real-time accuracy to the second.
          </p>
        </Section>

        <Section title="Goal Scorers and Match Events">
          <p>
            Goal scorer and match event data come from an additional enrichment source that supplements primary match
            data. Scorer details can lag scores by several minutes.
          </p>
          <p>
            We reconcile recorded goal events against the final score. Where there is a discrepancy, score accuracy
            takes priority and verified corrections are applied when evidence supports them.
          </p>
        </Section>

        <Section title="Group Standings and Historical Data">
          <p>
            Group standings are computed by our own code from completed, synced match results. Fixture schedules,
            kickoff times, venues, and group assignments come from official pre-tournament information and are shown
            in the viewer&apos;s selected timezone.
          </p>
          <p>
            Historical results and tournament statistics remain available from cached and verified records without
            continuous provider polling.
          </p>
        </Section>

        <Section title="Fallback Behaviour">
          <p>
            If the live data feed is unavailable, the site falls back to the last successfully cached snapshot. A Live
            data unavailable notice appears on affected pages, and scores may not reflect the current match state. We
            do not fabricate or estimate scores during outages.
          </p>
        </Section>

        <Section title="Independence Disclosure">
          <p>
            WorldCupMatchDay is an independent fan project. We are not affiliated with FIFA, any national football
            federation, stadium, broadcaster, or official sponsor. For details on our publisher independence and factual verification, see our{" "}
            <Link href="/editorial-policy" className="text-accentText underline font-semibold">
              Editorial Policy
            </Link>
            .
          </p>
        </Section>

        <Section title="How to Report a Correction">
          <p>
            If you see a score, scorer name, venue, or other data that appears incorrect, email us at{" "}
            <a href="mailto:worldcupmatchday@proton.me" className="font-semibold text-accentText underline-offset-2 hover:underline">
              worldcupmatchday@proton.me
            </a>
            . Include the match name, the issue, and a source for the correction where possible. You can read more about how corrections are processed and applied in our{" "}
            <Link href="/corrections-policy" className="text-accentText underline font-semibold">
              Corrections Policy
            </Link>
            .
          </p>
        </Section>

        <section className="mt-8 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-xs font-bold uppercase tracking-widest text-faint">Official Sources</h2>
          <ul className="space-y-1 text-xs leading-relaxed text-faint">
            <li><a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/matches" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">FIFA 2026 Match Schedule</a> - official fixtures and results source</li>
            <li><a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/host-cities" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">FIFA 2026 Host Cities &amp; Stadiums</a> - official venue information</li>
            <li><a href="https://legal.fifa.com/en/official-documents" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">FIFA Official Documents</a> - official competition regulations and rules</li>
          </ul>
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { href: "/contact", label: "Contact Us" },
            { href: "/about", label: "About" },
            { href: "/editorial-policy", label: "Editorial Policy" },
            { href: "/corrections-policy", label: "Corrections Policy" },
            { href: "/faq", label: "FAQ" },
            { href: "/privacy", label: "Privacy" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>

        <section className="mt-10">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">FAQ</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
