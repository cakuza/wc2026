import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_MILESTONES,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
} from "@/lib/wwc2027/data";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Brazil — Draw & Teams",
  description:
    "2027 FIFA Women's World Cup in Brazil (Jun 24–Jul 25, 2027): Dec 11 Rio Draw, 22 of 32 teams qualified (USA, Spain, Brazil), 8 stadiums & 32-team format.",
  alternates: { canonical: URL },
  openGraph: {
    title: "2027 Women's World Cup Brazil — Draw, Teams & Stadiums",
    description:
      "Track Brazil 2027: December 11 Final Draw in Rio (1:30 PM BRT / 11:30 AM ET / 4:30 PM GMT), 22 of 32 confirmed teams, 8 host stadiums, and key dates.",
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 Women's World Cup Brazil — Draw & Teams",
    description:
      "June 24 – July 25, 2027 across 8 Brazil host cities. Follow the Dec 11 Final Draw, 22 confirmed teams, and stadiums.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup" },
];

const FAQS = [
  {
    q: "When is the 2027 FIFA Women's World Cup?",
    a: "The 2027 FIFA Women's World Cup runs from June 24 to July 25, 2027 in Brazil. Both host Brazil's opening match and the Final take place at Estádio do Maracanã in Rio de Janeiro.",
  },
  {
    q: "When is the 2027 Women's World Cup Final Draw and how can I watch?",
    a: "The Final Draw takes place on Friday, December 11, 2026 at 1:30 PM Brasília Time (BRT / UTC-3), which is 11:30 AM ET, 10:30 AM CT, 8:30 AM PT, 4:30 PM GMT in the UK, and 5:30 PM CET in Central Europe. It streams live globally on FIFA+.",
  },
  {
    q: "How does the 2027 format compare to the 2026 Men's World Cup?",
    a: "Brazil 2027 uses the classic 32-team format: 8 groups of 4 teams and 64 total matches, where the top two from each group go straight to the Round of 16. Unlike the expanded 48-team 2026 Men's World Cup, there is no Round of 32 and no third-place qualification tiebreaker.",
  },
  {
    q: "How many teams have qualified for Brazil 2027 so far?",
    a: "22 of 32 teams are confirmed as of December 3, 2026: host Brazil, 4 from CONCACAF (United States, Canada, Jamaica, Mexico), 6 from Asia (AFC), 4 from Africa (CAF), 2 more from South America (CONMEBOL), 1 from Oceania (OFC), and 4 European League A winners (Spain, Germany, France, Denmark). Seven more European spots finish December 5, 2026, and the final 3 spots are decided in the global play-offs (February 23 – March 6, 2027).",
  },
];

export default function WomensWorldCup2027HubPage() {
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "2027 FIFA Women's World Cup Brazil Hub",
    url: URL,
    description:
      "Guide and tournament tracker for the 10th FIFA Women's World Cup hosted in Brazil from June 24 to July 25, 2027.",
    inLanguage: "en",
  };

  const eventLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: "2027 FIFA Women's World Cup",
    startDate: WWC2027_META.startDateIso,
    endDate: WWC2027_META.endDateIso,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    sport: "Soccer",
    url: URL,
    location: {
      "@type": "Place",
      name: "Estádio do Maracanã & 7 Host Stadiums across Brazil",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Rio de Janeiro",
        addressRegion: "RJ",
        addressCountry: "BR",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "FIFA",
      url: "https://www.fifa.com/en/tournaments/womens/womensworldcup/brazil-2027",
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div className="mx-auto max-w-6xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <WwcSubnav />

        {/* Hero */}
        <header className="mb-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <Flag code="br" width={26} height={18} />
            <p className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-accentText">
              {WWC2027_META.edition} · {WWC2027_META.hostCountry} · {WWC2027_META.displayDates}
            </p>
          </div>
          <h1 className="mt-2 font-heading text-3xl font-black uppercase tracking-tight text-ink sm:text-5xl">
            2027 FIFA Women&apos;s World Cup Brazil
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            South America&apos;s first FIFA Women&apos;s World Cup brings{" "}
            <strong className="text-ink">32 teams</strong> and{" "}
            <strong className="text-ink">64 matches</strong> to{" "}
            <strong className="text-ink">8 Brazilian stadiums</strong>, opening and concluding at
            Rio de Janeiro&apos;s Estádio do Maracanã. Track the{" "}
            <strong className="text-ink">December 11, 2026 Final Draw</strong> (live on FIFA+),
            all {confirmedCount} confirmed qualifiers, and the 8 host cities below — with the full
            64-match schedule unlocking immediately after the draw.
          </p>

          {/* At-a-glance stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Teams", value: `${confirmedCount} / ${WWC2027_META.totalTeams}`, sub: "Confirmed so far" },
              { label: "Groups & Format", value: "8 × 4", sub: "Top 2 to Round of 16" },
              { label: "Total Matches", value: String(WWC2027_META.totalMatches), sub: "Schedule unlocks Dec 11" },
              { label: "Host Venues", value: String(WWC2027_STADIUMS.length), sub: "Across 8 Brazil cities" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-line bg-surfaceRaised p-4">
                <p className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
                  {stat.label}
                </p>
                <p className="mt-1 font-heading text-2xl font-black text-ink sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-xs text-faint">{stat.sub}</p>
              </div>
            ))}
          </div>
        </header>

        {/* Dual Countdowns */}
        <section aria-label="Tournament Countdowns" className="mb-10 grid gap-4 md:grid-cols-2">
          <WwcCountdown
            dateIso={WWC2027_META.drawDateIso}
            timeLocal={WWC2027_META.drawTimeBrt}
            eventTimeZone={WWC2027_META.hostTimeZone}
            utcIso={WWC2027_META.drawUtcIso}
            fallbackDateLabel="Dec 11, 2026 · 1:30 PM BRT"
            label="Final Group Stage Draw · MAM Rio (Dec 11, 2026)"
            expiredLabel="Final Draw Completed"
          />
          <WwcCountdown
            dateIso={WWC2027_META.openerDateIso}
            timeLocal={WWC2027_META.openerTimeBrt}
            eventTimeZone={WWC2027_META.hostTimeZone}
            utcIso={WWC2027_META.openerUtcIso}
            fallbackDateLabel="June 24, 2027 · Maracanã"
            label="Opening Match · Maracanã (Jun 24, 2027)"
            expiredLabel="Tournament Underway in Brazil"
          />
        </section>

        {/* Format comparison callout */}
        <section className="mb-10 rounded-xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
              Clean 32-Team Format (Unlike 2026&apos;s 48-Team Bracket)
            </h2>
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
            >
              See Draw Rules &amp; Pots →
            </Link>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Brazil 2027 stays with <strong className="text-ink">32 nations in 8 groups of 4</strong>{" "}
            and <strong className="text-ink">64 total matches</strong>. The top two teams from each
            group advance directly to the Round of 16 — no Round of 32 and no third-place cutoff
            table to decode.
          </p>
        </section>

        {/* Qualified teams preview */}
        <section className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
                Confirmed Teams ({confirmedCount} of 32)
              </h2>
              <p className="text-sm text-faint">
                Updated {WWC2027_META.registryUpdatedDisplay}. Seven European play-off spots lock December 5, 2026.
              </p>
            </div>
            <Link
              href="/womens-world-cup-2027/teams"
              className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
            >
              Search Teams &amp; Dec 5 Play-Offs →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {WWC2027_QUALIFIED_TEAMS.map((team) => {
              const subLabel = team.isHost
                ? "Host · Group A"
                : team.isDefendingChampion
                  ? "Defending champions"
                  : team.isDebut
                    ? `${team.regionLabel} · Debut`
                    : team.note && team.note.includes("winners")
                      ? team.note
                      : `${team.regionLabel} (${team.confederation})`;
              const highlight = team.isHost || team.isDefendingChampion || team.isDebut;
              return (
                <div
                  key={team.key}
                  className="flex items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-2.5"
                >
                  <Flag code={team.code} width={26} height={18} />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-xs font-extrabold uppercase tracking-wide text-ink">
                      {team.name}
                    </p>
                    <p className={`truncate text-[11px] ${highlight ? "font-semibold text-accentText" : "text-faint"}`}>
                      {subLabel}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Key Milestones */}
        <section className="mb-10">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            Road to Brazil 2027 — Key Dates
          </h2>
          <ol className="space-y-3">
            {WWC2027_MILESTONES.map((ms) => (
              <li
                key={ms.id}
                className="rounded-xl border border-line bg-surface p-4 sm:flex sm:items-start sm:justify-between sm:gap-6"
              >
                <div className="sm:w-64 sm:shrink-0">
                  <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText">
                    {ms.displayDate}
                  </p>
                  <p className="mt-0.5 text-xs text-faint">{ms.location}</p>
                </div>
                <div className="mt-2 sm:mt-0 sm:flex-1">
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                    {ms.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{ms.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* 8 Host Cities quick cards */}
        <section className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
                8 Official Host Cities &amp; Stadiums
              </h2>
              <p className="text-sm text-faint">
                Spanning Brazil from Porto Alegre to Fortaleza — anchored by the Maracanã and Arena Itaquera.
              </p>
            </div>
            <Link
              href="/womens-world-cup-2027/stadiums"
              className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
            >
              Explore All 8 Stadiums →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WWC2027_STADIUMS.map((st) => (
              <div key={st.slug} className="rounded-xl border border-line bg-surface p-4">
                <p className="font-heading text-[11px] font-bold uppercase tracking-widest text-accentText">
                  {st.city}, {st.state}
                </p>
                <h3 className="mt-1 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                  {st.name}
                </h3>
                <p className="mt-1 text-xs text-faint">
                  Capacity: {st.capacity.toLocaleString("en-US")}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{st.keyMatches}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Remaining slots */}
        <section className="mb-10 rounded-xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
              Remaining 10 Spots to Fill
            </h2>
            <Link
              href="/womens-world-cup-2027/teams"
              className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
            >
              See All 8 UEFA Dec 5 Ties →
            </Link>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {WWC2027_CONFEDERATIONS.filter((c) => c.pendingCount > 0).map((c) => (
              <div key={c.id} className="rounded-lg border border-line bg-surfaceRaised p-4">
                <p className="font-heading text-xs font-bold uppercase tracking-widest text-accentText">
                  {c.label} · {c.decisionDateLabel}
                </p>
                <p className="mt-1 font-heading text-xl font-black text-ink">
                  {c.pendingCount} spot{c.pendingCount > 1 ? "s" : ""} remaining
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">{c.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-6">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  {f.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
