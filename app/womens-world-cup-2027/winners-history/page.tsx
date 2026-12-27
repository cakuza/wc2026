import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import {
  WWC_ALL_TIME_RECORDS,
  WWC_BRAZIL_QUEST_PORTRAITS,
  WWC_CHAMPIONS_2027_OUTLOOK,
  WWC_HERO_KIT_PORTRAITS,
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
    "FIFA Women's World Cup winners (1991–2023): USA (4×), Germany (2×), Spain, Japan & Norway — all 9 final scores, Brazil's 2007 final, Marta's 17 goals & 2027 groups.",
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

  const finalsTableVars = {
    "--wwc-col-2": '"Champion"',
    "--wwc-col-3": '"Final Score"',
    "--wwc-col-4": '"Runner-Up"',
    "--wwc-col-5": '"Third Place"',
    "--wwc-col-6": '"Venue & Crowd"',
    "--wwc-col-7": '"Golden Ball & Boot"',
  } as CSSProperties;

  const nationTableVars = {
    "--wwc-col-2": '"Titles"',
    "--wwc-col-3": '"Runners-Up"',
    "--wwc-col-4": '"3rd Place"',
    "--wwc-col-5": '"Brazil 2027 Group"',
  } as CSSProperties;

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

        {/* Editorial Maracanã Backdrop Hero + Match-Kit Portraits + 4-Column Almanac Strip */}
        <header className="mb-8 overflow-hidden rounded-2xl border border-lineStrong bg-surface">
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg"
                alt="Estádio do Maracanã in Rio de Janeiro, host stadium of the 2027 FIFA Women's World Cup Final"
                width={1200}
                height={750}
                className="h-full w-full object-cover object-center opacity-30"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(108deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.88) 56%, rgba(10,22,40,0.72) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <Flag code="br" name="Brazil" width={24} height={16} />
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#6ee7b7]">
                    Tournament Almanac · 1991–2027 · Road to Rio Final
                  </p>
                </div>
                <h1 className="mt-2.5 text-balance font-heading text-3xl font-black uppercase leading-[0.96] tracking-tight text-white sm:text-5xl">
                  FIFA Women&apos;s World Cup Winners, Past Finals &amp; Records (1991–2027)
                </h1>
                <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.6] text-slate-200 sm:text-base">
                  Five nations have lifted the FIFA Women&apos;s World Cup across nine editions from 1991 to 2023 — led by
                  four-time winners the United States and defending champions Spain. Below is the complete honour roll of
                  every final score, venue, Golden Ball and Golden Boot winner, Brazil&apos;s 2007 run ahead of hosting
                  the 10th edition, and where all 10 historical finalists sit in the official December 11, 2026 Brazil 2027
                  Groups A–H.
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <Link
                    href="/womens-world-cup-2027/groups"
                    className="rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-white transition hover:opacity-90"
                  >
                    2027 Groups A–H →
                  </Link>
                  <Link
                    href="/womens-world-cup-2027/bracket"
                    className="rounded-md border border-white/25 bg-white/10 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                  >
                    2027 Knockout Bracket →
                  </Link>
                  <Link
                    href="/womens-world-cup-2027/schedule"
                    className="rounded-md border border-white/25 bg-white/10 px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-white transition hover:bg-white/20"
                  >
                    64-Match Schedule →
                  </Link>
                </div>
              </div>

              {/* 5 Match-Kit Player Medallions with Country Flags */}
              <div className="flex flex-col items-start lg:items-end">
                <div className="flex -space-x-2.5">
                  {WWC_HERO_KIT_PORTRAITS.map((p) => (
                    <div key={p.name} className="relative shrink-0" title={`${p.name} (${p.nation} · ${p.role})`}>
                      <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#0a1628] bg-slate-900 shadow-lg sm:h-16 sm:w-16">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.src}
                          alt={p.alt}
                          width={128}
                          height={128}
                          className={`h-full w-full object-cover ${p.objectPos}`}
                        />
                      </div>
                      <span className="absolute -bottom-1 -right-0.5 overflow-hidden rounded-sm border border-[#0a1628] shadow">
                        <Flag code={p.flag.code} name={p.flag.name} width={18} height={12} />
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 font-heading text-[10px] font-bold uppercase tracking-wider text-slate-300 lg:text-right">
                  Putellas · Wilson · Hegerberg · Miyazawa · Marta
                </p>
              </div>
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
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <p className="font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">5</p>
                <div className="flex items-center gap-1">
                  <Flag code="us" name="United States" width={16} height={11} />
                  <Flag code="de" name="Germany" width={16} height={11} />
                  <Flag code="no" name="Norway" width={16} height={11} />
                  <Flag code="jp" name="Japan" width={16} height={11} />
                  <Flag code="es" name="Spain" width={16} height={11} />
                </div>
              </div>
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
            className="wwc-table-wrapper rounded-lg border border-line bg-surface"
          >
            <table
              className="wwc-stack-table w-full border-collapse text-left text-sm"
              style={finalsTableVars}
            >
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
            className="wwc-table-wrapper rounded-lg border border-line bg-surface"
          >
            <table
              className="wwc-stack-table w-full border-collapse text-left text-sm"
              style={nationTableVars}
            >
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
          className="mb-10 rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface p-5 sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Flag code="br" name="Brazil" width={20} height={14} />
                <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
                  Host Nation History · 1999 Bronze · 2007 Final
                </p>
              </div>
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
            </div>

            {/* Right Column: Match-Kit Legends + Group A Road Showcase */}
            <aside className="min-w-0 rounded-lg border border-line bg-surfaceRaised p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Flag code="br" name="Brazil" width={22} height={15} />
                  <p className="font-heading text-xs font-extrabold uppercase tracking-[0.16em] text-ink">
                    Brazil Home Quest · Group A (A1)
                  </p>
                </div>
                <span className="rounded bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-accentText">
                  Jun 24 Opener
                </span>
              </div>

              <div className="mt-3.5 grid grid-cols-2 gap-2.5">
                {WWC_BRAZIL_QUEST_PORTRAITS.map((p) => (
                  <div key={p.name} className="flex items-center gap-2.5 rounded-md border border-line bg-surface p-2">
                    <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-lineStrong bg-canvas">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.src}
                        alt={p.alt}
                        width={96}
                        height={96}
                        className={`h-full w-full object-cover ${p.objectPos}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-heading text-xs font-extrabold uppercase text-ink">{p.name}</p>
                      <p className="truncate text-[10px] font-semibold text-faint">{p.role}</p>
                    </div>
                  </div>
                ))}
              </div>

              <ul className="mt-3.5 space-y-2 border-t border-line pt-3 text-xs text-muted">
                <li className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium text-ink">
                    <Flag code="nz" name="New Zealand" width={18} height={12} />
                    <span>Jun 24 · vs. New Zealand</span>
                  </span>
                  <span className="tabular-nums text-[11px] text-faint">Maracanã · #1</span>
                </li>
                <li className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-medium text-ink">
                    <Flag code="kp" name="North Korea" width={18} height={12} />
                    <span>Jun 29 · vs. North Korea</span>
                  </span>
                  <span className="tabular-nums text-[11px] text-faint">Itaquera · #18</span>
                </li>
                <li className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-medium text-ink">
                    <Flag code="at" name="Austria" width={16} height={11} />
                    <Flag code="sv" name="El Salvador" width={16} height={11} />
                    <span>Jul 4 · Path 1 (AUT/SLV)</span>
                  </span>
                  <span className="tabular-nums text-[11px] text-faint">Brasília · #34</span>
                </li>
              </ul>
            </aside>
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
                className={`wwc-card flex min-w-0 flex-col justify-between rounded-xl border border-line bg-surface p-5 ${
                  card.featuredFullWidth ? "md:col-span-2 border-t-2 border-t-accent" : ""
                }`}
              >
                <div className={card.featuredFullWidth ? "grid min-w-0 gap-5 md:grid-cols-[1.2fr_1fr] md:items-start" : "min-w-0"}>
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <span className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
                          {card.badge}
                        </span>
                        <div className="mt-1.5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5">
                            {card.flags.map((fl) => (
                              <Flag key={fl.code} code={fl.code} name={fl.name} width={26} height={18} />
                            ))}
                          </span>
                          <h3 className="font-heading text-xl font-black uppercase tracking-wide text-ink">
                            {card.teamName}
                          </h3>
                        </div>
                        <p className="mt-1 font-heading text-xs font-bold uppercase tracking-wider text-accentText">
                          {card.titlesLabel} · {card.groupLabel}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1.5">
                        <div className="h-14 w-14 overflow-hidden rounded-full border-2 border-lineStrong bg-surfaceRaised shadow-sm">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={card.portrait.src}
                            alt={card.portrait.alt}
                            width={112}
                            height={112}
                            className={`h-full w-full object-cover ${card.portrait.objectPos}`}
                          />
                        </div>
                        <span className="max-w-[140px] rounded bg-surfaceRaised px-2 py-0.5 text-right font-heading text-[10px] font-bold uppercase leading-tight tracking-wider text-faint sm:max-w-none">
                          {card.fifaRankLabel}
                        </span>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">{card.storyline}</p>
                    {card.featuredFullWidth && (
                      <p className="mt-2.5 text-xs leading-relaxed text-faint">{card.r16Path}</p>
                    )}
                  </div>

                  <div className="min-w-0">
                    <ul className={`space-y-2 ${card.featuredFullWidth ? "rounded-lg border border-line bg-surfaceRaised p-3.5" : "mt-3 border-t border-line pt-3"} text-xs text-muted`}>
                      {card.fixtures.map((fix) => (
                        <li key={fix.matchup} className="flex flex-wrap items-center justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="inline-flex shrink-0 items-center gap-1">
                              {fix.opponentFlags.map((of) => (
                                <Flag key={of.code} code={of.code} name={of.name} width={18} height={12} />
                              ))}
                              {fix.playoffTag && (
                                <span className="rounded bg-surfaceSubtle px-1.5 py-0.5 font-heading text-[9px] font-extrabold uppercase tracking-wider text-ink">
                                  {fix.playoffTag}
                                </span>
                              )}
                            </span>
                            <span className="truncate font-semibold text-ink">{fix.matchup}</span>
                          </span>
                          <span className="tabular-nums text-[11px] text-faint">
                            {fix.dateTime} · {fix.venue}
                          </span>
                        </li>
                      ))}
                    </ul>
                    {!card.featuredFullWidth && (
                      <p className="mt-2.5 text-xs leading-relaxed text-faint">{card.r16Path}</p>
                    )}
                  </div>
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
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                    {rec.label}
                  </p>
                  <div className="flex flex-wrap items-center gap-1">
                    {rec.flags.map((fl) => (
                      <Flag key={fl.code} code={fl.code} name={fl.name} width={16} height={11} />
                    ))}
                  </div>
                </div>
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
