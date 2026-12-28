import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { MatchdayHubContent } from "@/components/MatchdayHubContent";

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Matchday Hub" },
];

export const metadata: Metadata = {
  title: "Matchday Hub — World Cup 2026 Tools & Schedules",
  description:
    "World Cup 2026 matchday tools: local-time schedules, teams by confederation, third-place qualification and prize money explainers.",
  alternates: { canonical: `${BASE_URL}/matchday-hub` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Matchday Hub — World Cup 2026 Tools & Schedules",
    description:
      "Local-time schedules, team lists, qualification explainers and prize money for the 2026 World Cup.",
    url: `${BASE_URL}/matchday-hub`,
    type: "website",
  },
};

export default function MatchdayHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-4xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <MatchdayHubContent />
      <div className="mx-auto max-w-4xl px-4 pb-12">
        <section
          aria-labelledby="hub-editions-guide-heading"
          className="rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="hub-editions-guide-heading"
            className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink"
          >
            Two Editions, One Authoritative Reference
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            WorldCupMatchDay keeps our concluded{" "}
            <strong className="text-ink">2026 FIFA World Cup Vault</strong> and our live{" "}
            <strong className="text-ink">2027 FIFA Women&apos;s World Cup Brazil</strong> coverage
            strictly separated so historical archive data never collides with upcoming tournament
            tracking. Every 2026 score, goalscorer minute, third-place tiebreaker table, and
            knockout bracket path is frozen against verified final match records across all 104
            fixtures.
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            For upcoming FIFA tournament planning, switch to our 2027 Brazil hub — featuring
            official Groups A–H and the complete 64-match schedule from the December 11 Final Draw,
            an interactive knockout bracket predictor, all 29 confirmed teams plus the 3 February 26,
            2027 Rabat play-off finals, an 8-city Brazilian host stadium &amp; June–July climate matrix,
            and an official FIFA.com/tickets (Phase 3 General Sale &amp; PMA Supporter Tickets — 1,097,053 sold)
            &amp; Brazilian Real (BRL) travel guide in eight languages.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
            <Link href="/womens-world-cup-2027" className="text-accentText hover:underline">
              2027 Brazil Hub →
            </Link>
            <Link href="/womens-world-cup-2027/groups" className="text-accentText hover:underline">
              Groups A–H &amp; 64-Match Schedule →
            </Link>
            <Link href="/womens-world-cup-2027/tickets" className="text-accentText hover:underline">
              2027 Tickets &amp; BRL Travel →
            </Link>
            <Link href="/world-cup-2026" className="text-accentText hover:underline">
              2026 Tournament Vault →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
