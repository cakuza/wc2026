import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-2026-format-explained`;
// Dates from real git history (git log --follow -- app/world-cup-2026-format-explained/page.tsx), not invented.
const ARTICLE_DATE_PUBLISHED = "2026-06-27T04:05:15+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-13T01:40:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Format Explained" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Format: 48 Teams & 12 Groups",
  description:
    "How the 2026 World Cup format worked: 48 teams, 12 groups of 4, 8 best third-placed qualifiers, and the 32-team knockout bracket across 104 matches.",
  alternates: { canonical: `${BASE_URL}/world-cup-2026-format-explained` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Format: 48 Teams & 12 Groups",
    description:
      "48 teams, 12 groups, and 104 matches — a simple guide to how the 2026 World Cup format worked from group stage to final.",
    url: `${BASE_URL}/world-cup-2026-format-explained`,
    type: "website",
  },
};

const FAQS = [
  {
    q: "How many teams were in the 2026 World Cup?",
    a: "48 teams competed at the 2026 FIFA World Cup — up from 32 at every World Cup from 1998 to 2022. The expansion added 16 more nations and was approved by FIFA Congress in 2017.",
  },
  {
    q: "How did teams advance from the group stage?",
    a: "The top two teams from each of the 12 groups qualified automatically for the Round of 32. The eight best third-placed teams across all groups also advanced, bringing the total to 32.",
  },
  {
    q: "What happened if teams finished level on points in the group stage?",
    a: "Tied teams were first separated by head-to-head results between them, then by overall goal difference, then goals scored. Where still tied, FIFA used disciplinary records and the FIFA/Coca-Cola Men's World Ranking as a final differentiator. See our full tiebreaker guide for exact criteria.",
  },
  {
    q: "How many matches were in the 2026 World Cup?",
    a: "104 matches in total — 72 group-stage matches and 32 knockout matches. This was up from 64 matches at the 2022 World Cup.",
  },
  {
    q: "When did the 2026 World Cup start and end?",
    a: "The tournament ran from 11 June 2026 (opening match at Estadio Azteca) to 19 July 2026 (Final at New York New Jersey Stadium, East Rutherford, New Jersey, where Spain defeated Argentina 1–0 after extra time).",
  },
  {
    q: "How many host nations did the 2026 World Cup have?",
    a: "Three — the United States, Canada, and Mexico. It was the first World Cup hosted by three nations, with the US hosting 11 of the 16 stadiums.",
  },
  {
    q: "Did host nations qualify automatically?",
    a: "Yes. All three host nations — the United States, Canada, and Mexico — qualified automatically for the tournament as co-hosts.",
  },
  {
    q: "What is the Round of 32?",
    a: "The Round of 32 was the first knockout round, introduced for the first time at a World Cup in 2026. 32 teams played 16 single-leg matches, with winners advancing to the Round of 16.",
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
  headline: "World Cup 2026 Format Explained",
  description:
    "The complete guide to the 2026 FIFA World Cup format, covering the 48-team group stage, third-place qualification, and the knockout bracket.",
  url: PAGE_URL,
  datePublished: ARTICLE_DATE_PUBLISHED,
  dateModified: ARTICLE_DATE_MODIFIED,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
        {title}
      </h2>
      <div className="space-y-3 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <div className="font-heading text-lg font-extrabold text-ink">{value}</div>
      <div className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">{label}</div>
    </div>
  );
}

export default function FormatExplainedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }} />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          FIFA World Cup 2026
        </p>
        <h1 className="mb-3 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">
          World Cup 2026 Format Explained
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-muted">
          The 2026 FIFA World Cup was the largest in history: 48 teams, 12 groups, 104 matches — introducing a
          brand-new Round of 32 for the first time at a World Cup. Here is how the format worked.
        </p>

        {/* Quick facts */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <InfoCard label="Teams" value="48" />
          <InfoCard label="Groups" value="12" />
          <InfoCard label="Total matches" value="104" />
          <InfoCard label="Host nations" value="3" />
        </div>

        <Section title="The Group Stage">
          <ul className="space-y-2">
            <li><strong className="text-ink">12 groups of 4 (Groups A–L):</strong> Every nation played the other three teams in its group once (3 group matches each, 72 matches total from 11–27 June 2026).</li>
            <li><strong className="text-ink">Standard scoring:</strong> 3 points for a win, 1 point for a draw, 0 for a loss. Tied teams were split by head-to-head first.</li>
          </ul>
        </Section>

        <Section title="How Teams Qualified from the Group Stage">
          <ul className="space-y-2">
            <li><strong className="text-ink">Top 2 per group (24 teams):</strong> Advanced automatically to the Round of 32.</li>
            <li><strong className="text-ink">8 best third-placed teams:</strong> Ranked across all 12 groups by points, goal difference, then goals scored — bringing the knockout field to 32 teams.</li>
            <li><strong className="text-ink">Eliminated (16 teams):</strong> The bottom 4 third-placed teams plus all 12 fourth-placed teams exited after three matches.</li>
          </ul>
        </Section>

        <Section title="The Knockout Stage">
          <ul className="space-y-2">
            <li><strong className="text-ink">Single-elimination path (32 matches):</strong> Round of 32 (16) → Round of 16 (8) → Quarter-finals (4) → Semi-finals (2) → Third-Place Match + Final (19 July 2026 at New York New Jersey Stadium).</li>
            <li><strong className="text-ink">No draws:</strong> Tied knockout matches went to 30 minutes of extra time, then a penalty shootout.</li>
          </ul>
        </Section>

        <Section title="How 2026 Differs from 2022 &amp; 2027">
          <ul className="space-y-2">
            <li><strong className="text-ink">Expanded from 32 to 48 teams:</strong> Added 4 more groups, 40 more matches (64 → 104), and a brand-new Round of 32.</li>
            <li>
              <strong className="text-ink">Contrast with 2027 Women&apos;s World Cup:</strong>{" "}
              <Link href="/womens-world-cup-2027" className="font-semibold text-ink underline decoration-accent/60 underline-offset-2 hover:text-accentText">
                Brazil 2027
              </Link>{" "}
              uses the classic 32-team, 64-match format (8 groups of 4, top 2 straight to the Round of 16, no third-place cutoff) — explore the{" "}
              <Link href="/womens-world-cup-2027/groups" className="font-semibold text-ink underline decoration-accent/60 underline-offset-2 hover:text-accentText">
                confirmed Groups A–H &amp; 64-match schedule
              </Link>
              .
            </li>
          </ul>
        </Section>

        <Section title="Host Nations and Stadiums">
          <ul className="space-y-2">
            <li><strong className="text-ink">3 co-hosts, 16 stadiums:</strong> United States (11 stadiums, including the Final), Mexico (3 stadiums, including Estadio Azteca for the opener), and Canada (2 stadiums: Toronto &amp; Vancouver).</li>
            <li><strong className="text-ink">Automatic qualification:</strong> All three hosts qualified automatically into separate groups.</li>
          </ul>
        </Section>

        {/* Internal links */}
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { href: "/world-cup-2026-group-tiebreakers", label: "Group Tiebreakers" },
            { href: "/world-cup-2026-knockout-bracket-explained", label: "Knockout Bracket" },
            { href: "/world-cup-third-place-qualification", label: "Third-Place Table" },
            { href: "/groups", label: "Groups" },
            { href: "/bracket", label: "Bracket" },
            { href: "/womens-world-cup-2027", label: "2027 Women's World Cup" },
            { href: "/womens-world-cup-2027/groups", label: "2027 Groups & Schedule" },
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

        {/* FAQ — Collapsible native accordions */}
        <section className="mt-10">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">FAQ</h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-surface">
            {FAQS.map((f, idx) => (
              <details key={f.q} open={idx === 0} className="group p-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  <span>{f.q}</span>
                  <span className="shrink-0 text-accentText transition group-open:rotate-180" aria-hidden="true">▾</span>
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-xs font-bold uppercase tracking-widest text-faint">
            Official Sources
          </h2>
          <ul className="space-y-1 text-xs leading-relaxed text-faint">
            <li>
              <a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">
                FIFA World Cup 2026 — Official Tournament Page
              </a>{" "}— format overview and team entries
            </li>
            <li>
              <a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/host-cities" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">
                FIFA 2026 Host Cities &amp; Stadiums
              </a>{" "}— official 16 host locations and venues
            </li>
            <li>
              <a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/matches" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">
                FIFA 2026 Match Schedule
              </a>{" "}— official dates for all 104 matches
            </li>
          </ul>
        </section>
        <p className="mt-6 text-xs leading-relaxed text-faint">
          WorldCupMatchDay is an independent, fan-made resource and is not affiliated with FIFA. Format
          details are based on publicly available FIFA regulations. Always verify specific rules with
          official FIFA sources.
        </p>
      </div>
    </>
  );
}
