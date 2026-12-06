import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { LiveSnapshotDebug } from "@/components/LiveSnapshotDebug";
import { ThirdPlaceTable } from "@/components/ThirdPlaceTable";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { getTournamentLiveSnapshot } from "@/lib/liveSnapshot";

export const revalidate = 60;

const BASE_URL = "https://www.worldcupmatchday.com";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Groups", href: "/groups" },
  { label: "Third-Place Qualification" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Third-Place Ranking & Rules",
  description:
    "Final 2026 World Cup third-place ranking table: see which 8 of 12 third-placed teams reached the Round of 32 and how FIFA ranked tied teams.",
  alternates: { canonical: `${BASE_URL}/world-cup-third-place-qualification` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Third-Place Ranking & Rules",
    description:
      "Final 2026 World Cup third-place ranking table: which 8 of 12 third-placed teams reached the Round of 32 and how ties were ranked.",
    url: `${BASE_URL}/world-cup-third-place-qualification`,
    type: "website",
  },
};

const FAQS = [
  { q: "How many third-placed teams qualified?", a: "The 8 best third-placed teams across the 12 groups qualified for the Round of 32." },
  { q: "How many teams reached the Round of 32?", a: "32 teams: the top two from each of the 12 groups (24 teams) plus the 8 best third-placed teams." },
  { q: "Did all third-placed teams qualify?", a: "No. There were 12 third-placed teams but only the 8 best-ranked teams qualified. Exact internal order remains tied where the available published criteria do not separate teams." },
  { q: "When was the third-place ranking known?", a: "The group stage is complete. This final table is preserved as tournament history; teams tied on the available published criteria share a tied position when no further verified ordering is available." },
  { q: "Is WorldCupMatchDay affiliated with FIFA?", a: "No. WorldCupMatchDay is an independent, fan-made resource and is not affiliated with FIFA." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

function Step({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-surface p-4">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/20 font-heading text-sm font-extrabold text-accentText">{n}</span>
        <h2 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">{title}</h2>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

export default async function ThirdPlaceQualificationPage() {
  const snapshot = await getTournamentLiveSnapshot();
  const thirdPlaceRanking = snapshot.thirdPlaceRanking;

  return (
    <>
      <LiveSnapshotDebug snapshotId={snapshot.snapshotId} generatedAt={snapshot.generatedAt} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }} />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">World Cup 2026</p>
        <h1 className="mb-2 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">
          Final third-place ranking
        </h1>
        <p className="mb-6 max-w-2xl text-sm text-muted">
          The group stage is complete. This final table is preserved as tournament history and records which
          third-placed teams qualified for the Round of 32.
        </p>

        <section className="mb-8">
          <h2 className="mb-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            Final third-place ranking
          </h2>
          <p className="mb-3 max-w-2xl text-sm text-muted">
            The top 8 of 12 third-placed teams qualified for the Round of 32. Teams with identical points,
            goal difference, and goals scored share a tied rank (such as 3=).
          </p>
          <ThirdPlaceTable rows={thirdPlaceRanking} />
        </section>

        <div className="space-y-3">
          <Step n="1" title="12 groups of four">
            The 48 teams were split into 12 groups (A-L) of four. Every team played the other three in its group once.
          </Step>
          <Step n="2" title="Top two qualified automatically">
            The first- and second-placed team in each group qualified directly - 24 teams in total.
          </Step>
          <Step n="3" title="8 best third-placed teams">
            Each group also had a third-placed team (12 in total). The 8 best-ranked third-placed teams qualified;
            where available published criteria remain level, the final table records a tied position.
          </Step>
          <Step n="4" title="32 teams reached the Round of 32">
            24 group winners and runners-up plus the 8 best third-placed teams made up the 32-team knockout bracket.
          </Step>
        </div>

        <section className="mt-6 rounded-xl border border-line bg-surface p-4">
          <h2 className="mb-2 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
            How the 8 Best Third-Placed Teams Were Ranked
          </h2>
          <ul className="space-y-1.5 text-sm leading-relaxed text-muted">
            <li><strong className="text-ink">1. Points</strong> across all three group matches.</li>
            <li><strong className="text-ink">2. Goal difference</strong>, then <strong className="text-ink">3. Goals scored</strong> (no head-to-head, because third-placed teams came from different groups).</li>
            <li><strong className="text-ink">4. Fair-play (card points)</strong> and <strong className="text-ink">5. FIFA World Ranking</strong>. Rows marked <code className="text-ink">3=</code> above finished with the exact same points, goal difference, and goals scored — both safely qualified inside the top 8.</li>
          </ul>
          <p className="mt-3 border-t border-line pt-3 text-sm leading-relaxed text-muted">
            <strong className="text-ink">What about 2027?</strong> The{" "}
            <Link href="/womens-world-cup-2027" className="font-semibold text-ink underline decoration-accent/60 underline-offset-2 hover:text-accentText">
              2027 FIFA Women&apos;s World Cup in Brazil
            </Link>{" "}
            uses the classic 32-team format (8 groups of 4, top two advance straight to the Round of 16) with no third-place ranking table — see the{" "}
            <Link href="/womens-world-cup-2027/draw" className="font-semibold text-ink underline decoration-accent/60 underline-offset-2 hover:text-accentText">
              December 11 Final Draw guide
            </Link>
            .
          </p>
        </section>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {[
            { href: "/groups", label: "Groups" },
            { href: "/bracket", label: "Bracket" },
            { href: "/stats", label: "Stats" },
            { href: "/womens-world-cup-2027", label: "2027 Women's World Cup" },
            { href: "/womens-world-cup-2027/draw", label: "2027 Dec 11 Draw" },
          ].map((l) => (
            <Link key={l.href} href={l.href} className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink">
              {l.label}
            </Link>
          ))}
        </div>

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
      </div>
    </>
  );
}
