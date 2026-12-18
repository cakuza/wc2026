import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import {
  WWC_ALL_TIME_RECORDS,
  WWC_CHAMPIONS_2027_OUTLOOK,
  WWC_PAST_FINALS,
  WWC_TITLES_BY_NATION,
  WWC_WINNERS_FAQS,
} from "@/lib/wwc2027/winnersHistoryData";

const BASE = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE}/womens-world-cup-2027/winners-history`;

const HOST_CODE_NAMES: Record<string, string> = {
  cn: "China PR",
  se: "Sweden",
  us: "United States",
  de: "Germany",
  ca: "Canada",
  fr: "France",
  au: "Australia",
  nz: "New Zealand",
};

export const metadata: Metadata = {
  title: "Women's World Cup Winners & Finals (1991–2027)",
  description:
    "Complete FIFA Women's World Cup winners list (1991–2023), all 9 final scores & awards, Brazil's 2007 runner-up run, Marta's 17-goal record & 2027 groups.",
  keywords: [
    "Women's World Cup winners",
    "FIFA Women's World Cup past winners 1991 2023",
    "has Brazil ever won Women's World Cup",
    "Women's World Cup winners by country",
    "2027 Women's World Cup Brazil champions history",
    "Marta 17 goals Women's World Cup record",
  ],
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "FIFA Women's World Cup Winners, Past Finals & 2027 Brazil Outlook (1991–2027)",
    description:
      "Every Women's World Cup champion (USA 4, Germany 2, Norway 1, Japan 1, Spain 1), all 9 final scores, Golden Ball/Boot winners, and where past winners drew in 2027.",
    url: PAGE_URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "Women's World Cup Winners & Finals (1991–2027)",
    description:
      "All 9 FIFA Women's World Cup finals (1991–2023), nation honours, Brazil's 2007 final & home quest, and 2027 groups for every former champion.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Winners & History (1991–2027)" },
];

export default function Wwc2027WinnersHistoryPage() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "FIFA Women's World Cup Winners & Finals (1991–2023)",
    url: PAGE_URL,
    numberOfItems: WWC_PAST_FINALS.length,
    itemListElement: WWC_PAST_FINALS.map((f, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${f.year} FIFA Women's World Cup (${f.hostLabel}): ${f.champion} ${f.score} ${f.runnerUp}`,
      url: `${PAGE_URL}#final-${f.year}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: WWC_WINNERS_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div lang="en" className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
        <BreadcrumbNav items={breadcrumbs} />

        {/* Editorial Hero + 4-Column Almanac Strip */}
        <header className="mb-8 overflow-hidden rounded-lg border border-lineStrong bg-surface">
          <div className="px-5 py-5 sm:px-7 sm:py-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Flag code="br" name="Brazil" width={24} height={16} />
              <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
                Tournament Almanac · 1991–2027 · Road to Rio Final
              </p>
            </div>
            <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
              FIFA Women&apos;s World Cup Winners, Past Finals &amp; Records (1991–2027)
            </h1>
            <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.6] text-muted sm:text-base">
              Five nations have lifted the FIFA Women&apos;s World Cup across nine editions from 1991 to 2023 — led by
              four-time winners the United States and defending champions Spain. Below is the complete honour roll of
              every final score, venue, Golden Ball and Golden Boot winner, Brazil&apos;s 2007 run ahead of hosting
              the 10th edition, and where all 10 historical finalists sit in the official December 11, 2026 Brazil 2027
              Groups A–H.
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              <Link
                href="/womens-world-cup-2027/groups"
                className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
              >
                2027 Groups A–H →
              </Link>
              <Link
                href="/womens-world-cup-2027/bracket"
                className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                2027 Knockout Bracket →
              </Link>
              <Link
                href="/womens-world-cup-2027/schedule"
                className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                64-Match Schedule →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
            <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">Past Editions</p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">9</p>
              <p className="mt-2 text-[11px] text-faint">1991 China PR – 2023 AUS/NZL</p>
            </div>
            <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">Champion Nations</p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">5</p>
              <p className="mt-2 text-[11px] text-faint">USA (4), GER (2), NOR, JPN, ESP</p>
            </div>
            <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">All-Time Goals</p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">17</p>
              <p className="mt-2 text-[11px] text-faint">Marta (BRA) · 2003–2019 streak</p>
            </div>
            <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">10th Final</p>
              <p className="mt-1 font-heading text-xl font-black leading-none text-ink tabular-nums sm:text-3xl">Jul 25, 2027</p>
              <p className="mt-2 text-[11px] text-faint">Maracanã · Rio de Janeiro</p>
            </div>
          </div>
        </header>

        {/* Section 1: Complete 1991–2023 Finals Table */}
        <section aria-labelledby="finals-history-heading" className="mb-10">
          <div className="mb-4">
            <h2
              id="finals-history-heading"
              className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              Every Women&apos;s World Cup Final (1991–2023)
            </h2>
            <p className="mt-1 text-sm text-faint">
              Complete results, third-place finishers, final venues, crowds, and official Golden Ball, Golden Boot, and
              goalkeeper awards across all nine tournaments.
            </p>
          </div>

          <div
            role="region"
            tabIndex={0}
            aria-label="FIFA Women's World Cup Finals 1991 to 2023"
            className="overflow-x-auto rounded-lg border border-line bg-surface"
          >
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <caption className="sr-only">
                FIFA Women&apos;s World Cup Past Winners, Final Scores, Venues &amp; Individual Awards (1991–2023)
              </caption>
              <thead className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                <tr>
                  <th scope="col" className="px-4 py-3">Year · Host</th>
                  <th scope="col" className="px-4 py-3">Champion</th>
                  <th scope="col" className="px-4 py-3">Final Score</th>
                  <th scope="col" className="px-4 py-3">Runner-Up</th>
                  <th scope="col" className="px-4 py-3">Third Place</th>
                  <th scope="col" className="px-4 py-3">Venue &amp; Crowd</th>
                  <th scope="col" className="px-4 py-3">Golden Ball &amp; Boot</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {WWC_PAST_FINALS.map((f) => (
                  <tr key={f.year} id={`final-${f.year}`} className="align-top transition hover:bg-hover">
                    <th scope="row" className="whitespace-nowrap px-4 py-3.5 font-heading font-extrabold text-ink">
                      <div className="flex items-center gap-2">
                        <span className="tabular-nums text-base">{f.year}</span>
                        <span className="flex items-center gap-1">
                          {f.hostCodes.map((hc) => (
                            <Flag key={hc} code={hc} name={HOST_CODE_NAMES[hc] ?? f.hostLabel} width={18} height={12} />
                          ))}
                        </span>
                      </div>
                      <p className="mt-0.5 font-sans text-xs font-medium text-faint">
                        {f.hostLabel} · {f.teamsCount} teams
                      </p>
                    </th>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 font-heading font-extrabold uppercase text-ink">
                        <Flag code={f.championCode} name={f.champion} width={22} height={15} />
                        <span>{f.champion}</span>
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3.5 font-heading font-black tabular-nums text-accentText">
                      {f.score}
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 text-muted">
                        <Flag code={f.runnerUpCode} name={f.runnerUp} width={20} height={14} />
                        <span>{f.runnerUp}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2 text-muted">
                        <Flag code={f.thirdPlaceCode} name={f.thirdPlace} width={18} height={12} />
                        <span className="font-medium text-ink">{f.thirdPlace}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-faint">{f.thirdPlaceDetail}</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      <p className="font-semibold text-ink">{f.venue}</p>
                      <p className="mt-0.5 tabular-nums text-faint">{f.attendance.toLocaleString("en-US")} attendance</p>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-muted">
                      <p>
                        <span className="font-semibold text-ink">Ball:</span> {f.goldenBall}
                      </p>
                      <p className="mt-0.5">
                        <span className="font-semibold text-ink">Boot:</span> {f.goldenBoot}
                      </p>
                      {!f.bestGoalkeeper.startsWith("—") && (
                        <p className="mt-0.5 text-faint">GK: {f.bestGoalkeeper}</p>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 2: Titles & Podiums by Nation + Brazil 2027 Slot */}
        <section aria-labelledby="titles-by-nation-heading" className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="titles-by-nation-heading"
                className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                Titles by Country &amp; 2027 Group Slots (All 10 Finalists)
              </h2>
              <p className="mt-1 text-sm text-faint">
                Every single finalist in Women&apos;s World Cup history (all 10 nations) qualified for Brazil 2027.
              </p>
            </div>
            <Link
              href="/womens-world-cup-2027/teams"
              className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
            >
              All 29/32 Qualified Teams →
            </Link>
          </div>

          <div
            role="region"
            tabIndex={0}
            aria-label="Women's World Cup titles and podium finishes by nation"
            className="overflow-x-auto rounded-lg border border-line bg-surface"
          >
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <caption className="sr-only">
                Women&apos;s World Cup Titles, Runners-Up, Third Places &amp; Brazil 2027 Group Slots by Nation
              </caption>
              <thead className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
                <tr>
                  <th scope="col" className="px-4 py-3">Nation</th>
                  <th scope="col" className="px-4 py-3">Titles</th>
                  <th scope="col" className="px-4 py-3">Runners-Up</th>
                  <th scope="col" className="px-4 py-3">3rd Place</th>
                  <th scope="col" className="px-4 py-3">Brazil 2027 Group</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {WWC_TITLES_BY_NATION.map((row) => (
                  <tr key={row.teamKey} className="transition hover:bg-hover">
                    <th scope="row" className="px-4 py-3 font-heading font-extrabold uppercase text-ink">
                      <div className="flex items-center gap-2.5">
                        <Flag code={row.code} name={row.nation} width={22} height={15} />
                        <span>{row.nation}</span>
                      </div>
                    </th>
                    <td className="px-4 py-3">
                      <span
                        className={`font-heading text-base font-black tabular-nums ${
                          row.titles > 0 ? "wwc-emerald-text" : "text-faint"
                        }`}
                      >
                        {row.titles}
                      </span>
                      {row.titles > 0 && <span className="ml-2 text-xs text-muted">({row.titleYears})</span>}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted">
                      {row.runnersUp}
                      {row.runnersUp > 0 && <span className="ml-1.5 text-xs text-faint">({row.runnerUpYears})</span>}
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted">{row.thirdPlaces}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/womens-world-cup-2027/groups#group-${row.group2027.toLowerCase()}`}
                        className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
                      >
                        Group {row.group2027} · {row.slot2027} →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 3: Has Brazil Ever Won? Spotlight */}
        <section
          aria-labelledby="brazil-first-star-heading"
          className="mb-10 rounded-lg border border-line border-t-2 border-t-accent bg-surface p-5 sm:p-6"
        >
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            Host Nation History · 1999 Bronze · 2007 Final
          </p>
          <h2
            id="brazil-first-star-heading"
            className="mt-1.5 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
          >
            Has Brazil Ever Won the Women&apos;s World Cup?
          </h2>
          <p className="mt-2.5 max-w-[76ch] text-sm leading-[1.7] text-muted sm:text-[15px]">
            <strong className="text-ink">No — Brazil has never won the senior FIFA Women&apos;s World Cup.</strong> Their
            closest finish remains runner-up in 2007, when Nadine Angerer saved Marta&apos;s penalty in Germany&apos;s
            2–0 final victory in Shanghai after Brazil had swept past the United States 4–0 in the semi-finals. Brazil
            also placed third in 1999 (winning on penalties against Norway) and earned Olympic silver medals in 2004,
            2008, and 2024. Despite no senior World Cup star yet, Brazilian icons hold the tournament&apos;s longevity
            and scoring benchmarks — <strong className="text-ink">Marta&apos;s all-time 17 goals</strong> (2003–2019)
            and <strong className="text-ink">Formiga&apos;s seven World Cups</strong> (1995–2019). Playing South
            America&apos;s first tournament at home, Brazil (A1) open Group A against New Zealand on June 24 at the
            Maracanã — the same Rio stadium set to stage the July 25 Final.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/womens-world-cup-2027/stadiums"
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              Maracanã &amp; 8 Host Stadiums →
            </Link>
            <Link
              href="/womens-world-cup-2027/tickets"
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              Tickets &amp; Brazil Travel Guide →
            </Link>
            <Link
              href="/world-cup-iconic-names-and-culture"
              className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
            >
              Marta, Formiga &amp; Naming Culture →
            </Link>
          </div>
        </section>

        {/* Section 4: Where All 5 Former Champions Landed in 2027 */}
        <section aria-labelledby="champions-2027-heading" className="mb-10">
          <div className="mb-4">
            <h2
              id="champions-2027-heading"
              className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              Where All 5 Former Champions Play in Brazil 2027
            </h2>
            <p className="mt-1 text-sm text-faint">
              Confirmed post-draw Group A–H fixtures (BRT, UTC-3) and Round-of-16 crossover paths for every past
              champion plus hosts Brazil.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {WWC_CHAMPIONS_2027_OUTLOOK.map((card) => (
              <article
                key={card.id}
                className="wwc-card flex flex-col justify-between rounded-lg border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
                      {card.badge}
                    </span>
                    <span className="rounded bg-surfaceRaised px-2 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                      {card.fifaRankLabel}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2.5">
                    <Flag code={card.code} name={card.teamName} width={26} height={18} />
                    <h3 className="font-heading text-xl font-black uppercase tracking-wide text-ink">
                      {card.teamName}
                    </h3>
                  </div>
                  <p className="mt-1 font-heading text-xs font-bold uppercase tracking-wider text-accentText">
                    {card.titlesLabel} · {card.groupLabel}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">{card.storyline}</p>
                  <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs text-muted">
                    {card.groupFixtures.map((fix) => (
                      <li key={fix} className="tabular-nums">
                        <span className="mr-1.5 text-accentText" aria-hidden="true">•</span>
                        {fix}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2.5 text-xs leading-relaxed text-faint">{card.r16Path}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-3 border-t border-line pt-3">
                  <Link
                    href={`/womens-world-cup-2027/groups#group-${card.groupAnchor.toLowerCase()}`}
                    className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
                  >
                    Group {card.groupAnchor} Table →
                  </Link>
                  <Link
                    href="/womens-world-cup-2027/how-to-watch"
                    className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
                  >
                    TV &amp; Local Times →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 5: All-Time Records */}
        <section aria-labelledby="all-time-records-heading" className="mb-10">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="all-time-records-heading"
                className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                All-Time Women&apos;s World Cup Benchmarks (1991–2027)
              </h2>
              <p className="mt-1 text-sm text-faint">
                Verified scoring, appearance, defence, and qualification streaks entering the 2027 tournament.
              </p>
            </div>
            <Link
              href="/world-cup-2026"
              className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
            >
              2026 Men&apos;s World Cup Vault →
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {WWC_ALL_TIME_RECORDS.map((rec) => (
              <div key={rec.label} className="rounded-lg border border-line bg-surface p-4">
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                  {rec.label}
                </p>
                <p className="mt-1.5 font-heading text-lg font-black uppercase leading-snug text-ink">{rec.value}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{rec.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 6: Visible FAQ Accordion (100% Parity With FAQPage JSON-LD) */}
        <section aria-labelledby="winners-faq-heading" className="mb-6">
          <h2
            id="winners-faq-heading"
            className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
          >
            Women&apos;s World Cup Winners &amp; History FAQ
          </h2>
          <div className="divide-y divide-line rounded-lg border border-line bg-surface">
            {WWC_WINNERS_FAQS.map((f, idx) => (
              <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  <span>{f.q}</span>
                  <span className="shrink-0 text-accentText transition group-open:rotate-180" aria-hidden="true">▾</span>
                </summary>
                <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
