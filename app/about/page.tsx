import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { AboutContent } from "@/components/AboutContent";

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "About" },
];

export const metadata: Metadata = {
  title: "About — 2027 Women's World Cup & 2026 Vault",
  description:
    "WorldCupMatchDay is an independent fan guide to the 2027 FIFA Women's World Cup in Brazil and the complete 104-match 2026 FIFA World Cup archive.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "About — 2027 Women's World Cup & 2026 Vault",
    description:
      "An independent fan guide to the 2027 FIFA Women's World Cup in Brazil and the complete 104-match 2026 FIFA World Cup archive. Not affiliated with FIFA.",
    url: `${BASE_URL}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-2xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <AboutContent />
      <div className="mx-auto max-w-2xl px-4 pb-12">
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
            32-team, 64-match tournament across eight Brazilian host cities in eight languages —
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
      </div>
    </>
  );
}
