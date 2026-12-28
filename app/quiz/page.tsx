import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { QuizContent } from "@/components/QuizContent";

const BASE_URL = "https://www.worldcupmatchday.com";
const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup Quiz" },
];

export const metadata: Metadata = {
  title: "World Cup Quiz — Test Your 2026 Knowledge",
  description:
    "Take a quick interactive World Cup quiz covering tournament history, records and the 2026 edition. See how well you know the beautiful game.",
  alternates: { canonical: `${BASE_URL}/quiz` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup Quiz — Test Your 2026 Knowledge",
    description:
      "A quick interactive quiz on World Cup history, records and the 2026 tournament.",
    url: `${BASE_URL}/quiz`,
    type: "website",
  },
};

export default function QuizPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />
      <div className="mx-auto max-w-3xl px-4 pt-6">
        <BreadcrumbNav items={breadcrumbs} />
      </div>
      <QuizContent />
      <div className="mx-auto max-w-3xl px-4 pb-12">
        <section
          aria-labelledby="quiz-guide-heading"
          className="rounded-xl border border-line bg-surface p-5 sm:p-6"
        >
          <h2
            id="quiz-guide-heading"
            className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink"
          >
            What This World Cup Quiz Covers
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            Our interactive quiz tests both classic FIFA World Cup history and verified facts from
            the landmark 48-team 2026 edition hosted across the United States, Canada, and Mexico.
            Every question is grounded in official tournament records archived across
            WorldCupMatchDay — no trivia guesswork or unverified rumors.
          </p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              <strong className="text-ink">2026 Tournament Format &amp; Scale:</strong> How the
              first 48-team World Cup expanded to 12 groups of four, 104 total matches, and a new
              32-team knockout bracket including the eight best third-placed qualifiers.
            </li>
            <li>
              <strong className="text-ink">Champions, Venues &amp; Milestones:</strong> From the
              opening fixture at Estadio Azteca to Spain&apos;s 1–0 extra-time Final triumph over
              Argentina at New York New Jersey Stadium (MetLife Stadium) on 19 July 2026.
            </li>
            <li>
              <strong className="text-ink">All-Time World Cup Records:</strong> Multi-time champions
              led by Brazil (five titles), Germany and Italy (four each), Argentina (three), and
              two-time winners Spain, France, and Uruguay.
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Each round grades your answers immediately with instant right-or-wrong feedback and
            tracks your running score across ten shuffled questions rather than leaving you guessing.
            Questions draw directly from verified 2026 benchmarks — including Kylian Mbappé&apos;s
            10-goal Golden Boot haul, Spain conceding just one goal across eight matches on the way
            to lifting the trophy across 16 North American venues, and England&apos;s 6–4 third-place
            victory over France — alongside classic World Cup records. Whether you are revisiting
            the 104-match 2026 archive or brushing up on international football history ahead of
            the 2027 FIFA Women&apos;s World Cup in Brazil, every fact links back to our permanent
            reference guides below.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Want to check an answer straight against the primary ledger? Jump to our archived final
            match reports, compare individual player totals across all 308 goals scored in 2026, or
            preview the official Groups A–H drawn in Rio for June 2027.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider">
            <Link href="/world-cup-2026" className="text-accentText hover:underline">
              Explore 2026 Vault →
            </Link>
            <Link href="/world-cup-2026-format-explained" className="text-accentText hover:underline">
              48-Team Format Guide →
            </Link>
            <Link href="/womens-world-cup-2027" className="text-accentText hover:underline">
              2027 Women&apos;s World Cup Brazil →
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
