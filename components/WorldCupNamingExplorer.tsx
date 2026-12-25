"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";

type BenchmarkPoint = {
  year: string;
  value: number;
  note: string;
  isHighlight?: boolean;
};

export type NamingStar = {
  id: string;
  givenName: string;
  player: string;
  country: string;
  flagCode: string;
  category: "mens" | "womens";
  tournament: string;
  badge: string;
  registryLabel: string;
  catalystTag: string;
  points: BenchmarkPoint[];
  portrait: string;
  portraitPosition?: string;
  summary: string;
  deepLink?: {
    prefix: string;
    anchor: string;
    href: string;
    suffix: string;
  };
  domesticRegistryPill: string;
};

export const NAMING_STARS: NamingStar[] = [
  {
    id: "lionel",
    givenName: "Lionel",
    player: "Lionel Messi",
    country: "Argentina",
    flagCode: "ar",
    category: "mens",
    tournament: "2022 World Cup Champion & Golden Ball · 2026 Finalist",
    badge: "~2× in Argentina",
    registryLabel: "ARG RENAPER · First & middle names",
    catalystTag: "Dec 2022 World Cup Title",
    points: [
      { year: "2022", value: 4863, note: "Pre-Final yr" },
      { year: "2023", value: 9505, note: "Post-Qatar (~2×)", isHighlight: true },
    ],
    portrait: "/images/culture/lionel-messi.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "In Argentina's national civil registry, babies registered with Lionel as a first or middle name nearly doubled in the calendar year after Argentina lifted the 2022 trophy in Lusail.",
    domesticRegistryPill:
      "Also in U.S. SSA: 161 boys (2008) → 609 peak (2023, 4×) → 419 in 2025 (#659 U.S. boy-name rank)",
  },
  {
    id: "beckham",
    givenName: "Beckham",
    player: "David Beckham",
    country: "England",
    flagCode: "gb-eng",
    category: "mens",
    tournament: "2002 England Captain · 2007 MLS Move · U.S. Surname Custom",
    badge: "2,185 U.S. vs 3 UK",
    registryLabel: "U.S. SSA · #168 U.S. boy-name rank ('25)",
    catalystTag: "2002 WC & 2007 MLS",
    points: [
      { year: "2001", value: 5, note: "SSA floor" },
      { year: "2007", value: 173, note: "MLS move" },
      { year: "2025", value: 2185, note: "#168 boy name", isHighlight: true },
    ],
    portrait: "/images/culture/david-beckham.jpg",
    portraitPosition: "object-center",
    summary:
      "Sitting at the 5-birth SSA privacy floor in 2001, Beckham surged in America via his 2002 captaincy, 2007 LA Galaxy move, U.S. surname-as-first-name culture, and 2014 Odell Beckham Jr. headlines — while England barely used it.",
    domesticRegistryPill:
      "Home registry (UK ONS, 2025): Only 3 baby boys in England & Wales (>120× higher per-capita in U.S.)",
  },
  {
    id: "kylian",
    givenName: "Kylian",
    player: "Kylian Mbappé",
    country: "France",
    flagCode: "fr",
    category: "mens",
    tournament: "2018 Final Scorer · 2022 Final Hat-Trick · 2026 Golden Boot",
    badge: "17× Peak (2023)",
    registryLabel: "U.S. SSA · #622 U.S. boy-name rank ('25)",
    catalystTag: "2018 & 2022 Finals",
    points: [
      { year: "2017", value: 55, note: "Pre-2018" },
      { year: "2023", value: 950, note: "17× peak", isHighlight: true },
      { year: "2025", value: 448, note: "8× vs '17" },
    ],
    portrait: "/images/culture/kylian-mbappe.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "After Mbappé scored as a teenager in the 2018 Final and hit a Final hat-trick in 2022, U.S. registrations rose seventeenfold by 2023 before cooling to 448 in 2025 — still eight times its 2017 level",
    deepLink: {
      prefix: " (see the full ",
      anchor: "Kylian name meaning and U.S. trend",
      href: "https://www.babynamescore.com/baby-names-after-athletes#kylian",
      suffix: ").",
    },
    domesticRegistryPill:
      "Home registry (FR INSEE, 2025): ~175 baby boys in France (INSEE rounds to nearest 5; ~2× U.S. per-capita)",
  },
  {
    id: "mia",
    givenName: "Mia",
    player: "Mia Hamm",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "1995 & 1999 Women's World Cup · 1996 Olympic Gold",
    badge: "3.2× in '99 · #6 Today",
    registryLabel: "U.S. SSA · #6 U.S. girl-name rank ('25)",
    catalystTag: "1995–99 WWC Era",
    points: [
      { year: "1994", value: 861, note: "Pre-1995" },
      { year: "1999", value: 2738, note: "3.2× WWC yr" },
      { year: "2015", value: 14943, note: "All-time high", isHighlight: true },
      { year: "2025", value: 11078, note: "#6 girl name" },
    ],
    portrait: "/images/culture/mia-hamm.jpg",
    portraitPosition: "object-center",
    summary:
      "More than tripled from 861 to 2,738 between 1994 and the 1999 Women's World Cup Final at the Rose Bowl, before detaching from sports entirely to spend the next two decades as a top-10 American classic.",
    domesticRegistryPill:
      "2025 U.S. baby-name rank: #6 among all girls (11,078 births) — three decades of staying power",
  },
  {
    id: "iker",
    givenName: "Iker",
    player: "Iker Casillas",
    country: "Spain",
    flagCode: "es",
    category: "mens",
    tournament: "2010 FIFA World Cup Champion & Spain Captain",
    badge: "12× Peak (2015)",
    registryLabel: "U.S. SSA · #390 U.S. boy-name rank ('25)",
    catalystTag: "2010 WC Title",
    points: [
      { year: "2009", value: 175, note: "Pre-2010" },
      { year: "2015", value: 2176, note: "12× peak", isHighlight: true },
      { year: "2025", value: 815, note: "4.7× vs '09" },
    ],
    portrait: "/images/culture/iker-casillas.jpg",
    portraitPosition: "object-center",
    summary:
      "After Casillas lifted Spain's first World Cup in Johannesburg, the Basque given name multiplied twelvefold across U.S. birth certificates within five years and settled nearly five times above its 2009 baseline.",
    domesticRegistryPill:
      "Home registry (ES INE, 2025): 501 baby boys in Spain (~7× higher per-capita than U.S.)",
  },
  {
    id: "aitana",
    givenName: "Aitana",
    player: "Aitana Bonmatí",
    country: "Spain",
    flagCode: "es",
    category: "womens",
    tournament: "2023 Women's World Cup Champion & Golden Ball",
    badge: "+47% Peak (2024)",
    registryLabel: "U.S. SSA · #211 U.S. girl-name rank ('25)",
    catalystTag: "2023 WWC Title",
    points: [
      { year: "2022", value: 990, note: "Pre-2023" },
      { year: "2023", value: 1368, note: "+38% WWC" },
      { year: "2024", value: 1460, note: "+47% peak", isHighlight: true },
      { year: "2025", value: 1435, note: "+45% vs '22" },
    ],
    portrait: "/images/culture/aitana-bonmati.jpg",
    portraitPosition: "object-center",
    summary:
      "Already climbing in both Spain and the U.S. before 2023, Aitana jumped 38% in U.S. files the year Spain won the Women's World Cup and Bonmatí won the Golden Ball — holding near its high in 2025.",
    domesticRegistryPill:
      "Home registry (ES INE, 2025): 793 baby girls in Spain (~6× higher per-capita than U.S.)",
  },
  {
    id: "landon",
    givenName: "Landon",
    player: "Landon Donovan",
    country: "United States",
    flagCode: "us",
    category: "mens",
    tournament: "2002 Best Young Player · 2010 Algeria Stoppage-Time Winner",
    badge: "~6× Peak (2010)",
    registryLabel: "U.S. SSA · #127 U.S. boy-name rank ('25)",
    catalystTag: "2002 & 2010 WC Runs",
    points: [
      { year: "2001", value: 1881, note: "Pre-2002" },
      { year: "2010", value: 10483, note: "5.6× peak", isHighlight: true },
      { year: "2025", value: 2840, note: "#127 boy name" },
    ],
    portrait: "/images/culture/landon-donovan.jpg",
    portraitPosition: "object-top",
    summary:
      "Accelerated after twenty-year-old Donovan scored against Mexico in 2002 and reached its all-time 10,483-birth peak in 2010 — the exact summer of his 91st-minute World Cup winner against Algeria.",
    domesticRegistryPill:
      "2025 U.S. baby-name rank: #127 among boys (2,840 births) — still 50% above pre-2002",
  },
  {
    id: "thiago",
    givenName: "Thiago",
    player: "Thiago Silva · Latin American wave",
    country: "Brazil / Argentina",
    flagCode: "br",
    category: "mens",
    tournament: "Nov 2012 Messi's First Son · 2014 Brazil World Cup Captain",
    badge: "31× Climb · #50 Boy Name",
    registryLabel: "U.S. SSA · #50 U.S. boy-name rank ('25)",
    catalystTag: "31× Climb (2011–2025)",
    points: [
      { year: "2011", value: 188, note: "Pre-2012" },
      { year: "2017", value: 1766, note: "9× climb" },
      { year: "2025", value: 5835, note: "#50 boy name", isHighlight: true },
    ],
    portrait: "/images/culture/thiago-silva.jpg",
    portraitPosition: "object-center",
    summary:
      "Propelled primarily by broader Hispanic and Brazilian-American naming trends, Thiago also received back-to-back football boosts when Messi named his first son Thiago in late 2012 (doubling U.S. counts in 2013) and Thiago Silva captained host Brazil in 2014.",
    domesticRegistryPill:
      "2025 U.S. baby-name rank: #50 among all boys (5,835 births) — most-given boys' name among the 10 benchmarks",
  },
  {
    id: "alessia",
    givenName: "Alessia",
    player: "Alessia Russo",
    country: "England",
    flagCode: "gb-eng",
    category: "womens",
    tournament: "Euro 2022 Winner · 2023 Women's World Cup Finalist",
    badge: "+56% Peak (2024)",
    registryLabel: "U.S. SSA · #326 U.S. girl-name rank ('25)",
    catalystTag: "2022–23 Finals Run",
    points: [
      { year: "2021", value: 717, note: "Pre-Euro" },
      { year: "2024", value: 1122, note: "+56% peak", isHighlight: true },
      { year: "2025", value: 937, note: "+31% vs '21" },
    ],
    portrait: "/images/culture/alessia-russo.jpg",
    portraitPosition: "object-[50%_16%]",
    summary:
      "Coinciding with wider English-speaking adoption of Italian-root names, U.S. counts for Alessia rose 56% between 2021 and 2024 as Russo starred in England's Euro 2022 title and 2023 World Cup Final run.",
    domesticRegistryPill:
      "Home registry (UK ONS, 2025): 160 baby girls in England & Wales (matching U.S. per-capita rate)",
  },
  {
    id: "mallory",
    givenName: "Mallory",
    player: "Mallory Swanson",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "2023 USWNT Scoring Run · 2024 Olympic Final Winner vs. Brazil",
    badge: "+42% Since 2022",
    registryLabel: "U.S. SSA · #372 U.S. girl-name rank ('25)",
    catalystTag: "2023–24 USWNT Return",
    points: [
      { year: "2022", value: 583, note: "2022 base" },
      { year: "2024", value: 768, note: "+32% vs '22" },
      { year: "2025", value: 825, note: "+42% vs '22", isHighlight: true },
    ],
    portrait: "/images/culture/mallory-swanson.jpg",
    portraitPosition: "object-center",
    summary:
      "After falling for three decades to a 2020 low of 521 births, Mallory turned upward during Swanson's early-2023 USWNT tear and climbed 42% above 2022 following her 2024 Olympic gold-medal winner against Brazil.",
    domesticRegistryPill:
      "2025 U.S. baby-name rank: #372 among girls (up from 521 low in 2020 to 825 in 2025)",
  },
];

function BenchmarkColumns({ star }: { star: NamingStar }) {
  const isWomens = star.category === "womens";
  const maxVal = Math.max(...star.points.map((p) => p.value), 1);

  const gridColsClass =
    star.points.length === 2
      ? "grid-cols-2"
      : star.points.length === 4
        ? "grid-cols-4"
        : "grid-cols-3";

  return (
    <div className="mt-4 rounded-lg border border-line/80 bg-canvas/65 p-3">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <span className="font-heading font-extrabold uppercase tracking-wider text-muted">
          {star.registryLabel}
        </span>
        <span
          className={`font-heading font-bold uppercase tracking-wider ${
            isWomens
              ? "text-amber-300 [html[data-theme=light]_&]:text-amber-700"
              : "text-sky-300 [html[data-theme=light]_&]:text-sky-700"
          }`}
        >
          ★ {star.catalystTag}
        </span>
      </div>

      <div
        role="img"
        aria-label={`${star.givenName} benchmark annual births (${star.registryLabel}): ${star.points
          .map((p) => `${p.year}: ${p.value.toLocaleString("en-US")}`)
          .join(", ")}`}
      >
        <div className={`grid items-end gap-2.5 px-1 ${gridColsClass}`}>
          {star.points.map((p) => {
            const heightPct = Math.max((p.value / maxVal) * 100, 4);
            const barColorClass = p.isHighlight
              ? isWomens
                ? "bg-amber-400 [html[data-theme=light]_&]:bg-amber-600"
                : "bg-sky-400 [html[data-theme=light]_&]:bg-sky-600"
              : isWomens
                ? "bg-amber-400/60 [html[data-theme=light]_&]:bg-amber-600/55"
                : "bg-sky-400/60 [html[data-theme=light]_&]:bg-sky-600/55";

            const valueColorClass = p.isHighlight
              ? isWomens
                ? "text-amber-300 [html[data-theme=light]_&]:text-amber-700"
                : "text-sky-300 [html[data-theme=light]_&]:text-sky-700"
              : "text-ink";

            return (
              <div key={p.year} className="flex flex-col items-center">
                <span
                  className={`mb-1 font-body text-xs font-bold tabular-nums tracking-tight ${valueColorClass}`}
                >
                  {p.value.toLocaleString("en-US")}
                </span>
                <div className="flex h-12 w-full items-end justify-center rounded-t bg-surfaceRaised/55 px-1.5 pt-1">
                  <div
                    className={`w-full max-w-[52px] rounded-t transition-all ${barColorClass}`}
                    style={{ height: `${heightPct.toFixed(1)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 border-t border-lineStrong/80 pt-1.5">
          <div className={`grid w-full gap-2.5 px-1 ${gridColsClass}`}>
            {star.points.map((p) => (
              <div key={p.year} className="min-w-0 text-center">
                <p className="font-body text-[11px] font-bold tabular-nums text-ink">{p.year}</p>
                <p className="truncate text-[10px] text-faint">{p.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

type FilterMode = "all" | "mens" | "womens";

export function WorldCupNamingExplorer() {
  const [filter, setFilter] = useState<FilterMode>("all");

  const visible =
    filter === "all" ? NAMING_STARS : NAMING_STARS.filter((s) => s.category === filter);

  const tabs: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: "All Benchmarks", count: NAMING_STARS.length },
    {
      id: "mens",
      label: "Men's Stars",
      count: NAMING_STARS.filter((s) => s.category === "mens").length,
    },
    {
      id: "womens",
      label: "Women's Stars",
      count: NAMING_STARS.filter((s) => s.category === "womens").length,
    },
  ];

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter football naming records"
          className="inline-flex flex-wrap gap-1.5 rounded-lg border border-line bg-surface p-1"
        >
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                  active
                    ? "bg-surfaceRaised text-ink shadow-sm ring-1 ring-lineStrong"
                    : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                {tab.label}{" "}
                <span className={active ? "text-muted" : "text-faint"}>({tab.count})</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm bg-sky-400 [html[data-theme=light]_&]:bg-sky-600"
              aria-hidden="true"
            />
            Men&apos;s Stars
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm bg-amber-400 [html[data-theme=light]_&]:bg-amber-600"
              aria-hidden="true"
            />
            Women&apos;s Stars
          </span>
          <span className="hidden text-faint sm:inline">· Zero-based annual counts</span>
        </div>
      </div>

      <p className="mb-5 rounded-lg border border-line/70 bg-surface/60 px-3.5 py-2 text-[11px] leading-relaxed text-faint">
        <strong className="font-semibold text-muted">How to read the ranks:</strong> Every{" "}
        <span className="text-muted">#rank</span> on this page refers to official{" "}
        <strong className="font-semibold text-muted">2025 U.S. baby-name popularity rank</strong>{" "}
        (among 1.71M newborn boys or 1.61M newborn girls; SSA suppresses &lt;5 births/yr). Lionel
        plots Argentina&apos;s national <span className="text-muted">RENAPER</span> tally directly,
        while European cards include domestic 2025 counts from{" "}
        <span className="text-muted">UK ONS</span>, <span className="text-muted">ES INE</span>, and{" "}
        <span className="text-muted">FR INSEE</span>.
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((star) => {
          const isWomens = star.category === "womens";
          return (
            <article
              key={star.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-4 transition hover:border-lineStrong sm:p-5"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised sm:h-[88px] sm:w-[88px]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={star.portrait}
                      alt={`${star.player} portrait`}
                      width={176}
                      height={176}
                      loading="lazy"
                      className={`h-full w-full object-cover ${star.portraitPosition ?? "object-center"}`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Flag code={star.flagCode} name={`${star.country} flag`} width={20} height={14} />
                        <h3 className="font-heading text-xl font-black uppercase tracking-wide text-ink">
                          {star.givenName}
                        </h3>
                      </div>
                      <span
                        className={`rounded-md px-2 py-0.5 font-body text-[11px] font-bold tabular-nums ${
                          isWomens
                            ? "bg-amber-400/15 text-amber-300 [html[data-theme=light]_&]:text-amber-700"
                            : "bg-sky-400/15 text-sky-300 [html[data-theme=light]_&]:text-sky-700"
                        }`}
                      >
                        {star.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-ink">{star.player}</p>
                    <p className="text-[11px] text-faint">{star.tournament}</p>
                  </div>
                </div>

                <BenchmarkColumns star={star} />

                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {star.summary}
                  {star.deepLink ? (
                    <>
                      {star.deepLink.prefix}
                      <a
                        href={star.deepLink.href}
                        target="_blank"
                        rel="noopener"
                        className="font-semibold text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                      >
                        {star.deepLink.anchor}
                      </a>
                      {star.deepLink.suffix}
                    </>
                  ) : null}
                </p>
              </div>

              <div className="mt-3 rounded-md border border-line/70 bg-surfaceRaised/50 px-2.5 py-1.5 text-[11px] font-medium text-muted">
                {star.domesticRegistryPill}
              </div>
            </article>
          );
        })}
      </div>

      {/* Additional Verified World Cup Spikes in U.S. SSA Files */}
      <aside
        aria-label="Additional players tracked in U.S. SSA birth records"
        className="mt-5 rounded-xl border border-line bg-surface/80 px-4 py-3.5 text-xs leading-relaxed text-muted sm:px-5 sm:py-4"
      >
        <p>
          <strong className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
            Additional tournament spikes in U.S. SSA records:
          </strong>{" "}
          <strong className="text-ink">Neymar</strong> (&lt;5 boys in 2009 → 499 peak in 2014; 53 in
          &apos;25) · <strong className="text-ink">Xavi</strong> (21 in 2007 → 272 in 2011; 112 in
          &apos;25) · <strong className="text-ink">Cristiano</strong> (9 in 2003 → 267 peak in 2015;
          152 in &apos;25) · <strong className="text-ink">Endrick</strong> (7 in 2022 → 161 in 2024;
          143 in &apos;25) · <strong className="text-ink">Carli</strong> (110 girls in 2014 → 157
          after 2015 Women&apos;s World Cup Final).
        </p>
      </aside>
    </div>
  );
}
