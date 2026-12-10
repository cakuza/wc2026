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
  domesticRegistryPill: string;
};

export const NAMING_STARS: NamingStar[] = [
  {
    id: "thiago",
    givenName: "Thiago",
    player: "Thiago Silva · Messi family catalyst",
    country: "Brazil / Argentina",
    flagCode: "br",
    category: "mens",
    tournament: "Nov 2012 Catalyst · 2014 Brazil World Cup Captain",
    badge: "31× U.S. Climb · #50",
    registryLabel: "U.S. SSA · Boys · #50 in 2025",
    catalystTag: "2012–14 Catalyst",
    points: [
      { year: "2011", value: 188, note: "Pre-2012" },
      { year: "2017", value: 1766, note: "9× climb" },
      { year: "2025", value: 5835, note: "31× high", isHighlight: true },
    ],
    portrait: "/images/culture/thiago-silva.jpg",
    portraitPosition: "object-center",
    summary:
      "U.S. registrations more than doubled the year after Lionel Messi named his first son Thiago in late 2012, stayed visible under Brazil captain Thiago Silva in 2014, and compounded alongside wider Hispanic and Brazilian-American adoption.",
    domesticRegistryPill: "U.S. 2025 Rank #50 overall — highest-ranked boys' name in the 25-player study",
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
    registryLabel: "U.S. SSA · Boys · #622 in 2025",
    catalystTag: "2018 & 2022 Finals",
    points: [
      { year: "2017", value: 55, note: "Pre-2018" },
      { year: "2023", value: 950, note: "17× peak", isHighlight: true },
      { year: "2025", value: 448, note: "8× vs '17" },
    ],
    portrait: "/images/culture/kylian-mbappe.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "After Mbappé became the first teenager since Pelé to score in a World Cup Final (2018) and hit a Final hat-trick in Qatar (2022), U.S. counts climbed seventeenfold before settling at eight times their 2017 baseline.",
    domesticRegistryPill:
      "Home registry (FR INSEE, 2025): ~175 boys in France (~2× higher per-capita than U.S.)",
  },
  {
    id: "mia",
    givenName: "Mia",
    player: "Mia Hamm",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "1995 & 1999 Women's World Cup · 1996 Olympic Gold",
    badge: "17× Peak · Still #6",
    registryLabel: "U.S. SSA · Girls · #6 in 2025",
    catalystTag: "1995–99 WWC Run",
    points: [
      { year: "1994", value: 861, note: "Pre-1995" },
      { year: "1999", value: 2738, note: "WWC title" },
      { year: "2015", value: 14943, note: "17× peak", isHighlight: true },
      { year: "2025", value: 11078, note: "Still #6" },
    ],
    portrait: "/images/culture/mia-hamm.jpg",
    portraitPosition: "object-center",
    summary:
      "Tripled from 861 in 1994 to 2,738 during the 1999 Women's World Cup summer. Rather than fading after Hamm retired, Mia crossed into mainstream American culture and remains a top-10 staple three decades later.",
    domesticRegistryPill: "U.S. 2025 Rank #6 overall (11,078 girls) — longest-lasting top-10 crossover",
  },
  {
    id: "lionel",
    givenName: "Lionel",
    player: "Lionel Messi",
    country: "Argentina",
    flagCode: "ar",
    category: "mens",
    tournament: "2009 1st Ballon d'Or · 2022 World Cup Champion",
    badge: "~2× ARG · 4× U.S.",
    registryLabel: "U.S. SSA · Boys · #659 in 2025",
    catalystTag: "Dec 2022 Qatar Title",
    points: [
      { year: "2008", value: 161, note: "Pre-2009" },
      { year: "2023", value: 609, note: "4× post-WC", isHighlight: true },
      { year: "2025", value: 419, note: "2.6× vs '08" },
    ],
    portrait: "/images/culture/lionel-messi.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "Gradually quadrupled across U.S. records between Messi's first World Player award (2009) and the year after Qatar 2022 — while Argentina's own civil registry saw babies registered with Lionel nearly double in a single year.",
    domesticRegistryPill: "Home registry (ARG RENAPER, 1st & middle): 4,863 (2022) → 9,505 (2023 Post-Title)",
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
    registryLabel: "U.S. SSA · Girls · #211 in 2025",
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
      "Already rising steadily in the U.S. since 2015, Aitana jumped 38% in 2023 as Spain won the Women's World Cup and Bonmatí swept Golden Ball honors — holding within 25 births of its all-time U.S. high in 2025.",
    domesticRegistryPill: "Home registry (ES INE, 2025): 793 girls in Spain (~6× higher per-capita than U.S.)",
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
    registryLabel: "U.S. SSA · Girls · #326 in 2025",
    catalystTag: "Euro 2022 & '23 Final",
    points: [
      { year: "2021", value: 717, note: "Pre-Euro" },
      { year: "2024", value: 1122, note: "+56% peak", isHighlight: true },
      { year: "2025", value: 937, note: "+31% vs '21" },
    ],
    portrait: "/images/culture/alessia-russo.jpg",
    portraitPosition: "object-[50%_16%]",
    summary:
      "Accelerated across American birth files after Russo scored four times during England's Euro 2022 run and helped carry the Lionesses into the 2023 World Cup Final, peaking 56% above 2021 in 2024.",
    domesticRegistryPill: "Home registry (UK ONS, 2025): 160 girls in England & Wales vs. 937 in U.S. (~6× pool)",
  },
  {
    id: "mallory",
    givenName: "Mallory",
    player: "Mallory Swanson",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "2024 Olympic Gold-Medal Match Winner vs. Brazil",
    badge: "+42% Since 2022",
    registryLabel: "U.S. SSA · Girls · #372 in 2025",
    catalystTag: "2024 Olympic Final",
    points: [
      { year: "2022", value: 583, note: "2022 base" },
      { year: "2024", value: 768, note: "+32% vs '22" },
      { year: "2025", value: 825, note: "+42% vs '22", isHighlight: true },
    ],
    portrait: "/images/culture/mallory-swanson.jpg",
    portraitPosition: "object-center",
    summary:
      "After sliding for three decades to a 2020 trough of 521 U.S. births, Mallory stabilized at 583 in 2022 and rose 42% over the next three years as Swanson returned from injury to score the 2024 Olympic final winner.",
    domesticRegistryPill: "Reversed a 30-year U.S. decline (521 low in 2020 → 825 in 2025, #372 overall)",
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
    registryLabel: "U.S. SSA · Boys · #390 in 2025",
    catalystTag: "2010 WC Title",
    points: [
      { year: "2009", value: 175, note: "Pre-2010" },
      { year: "2015", value: 2176, note: "12× peak", isHighlight: true },
      { year: "2025", value: 815, note: "4.7× vs '09" },
    ],
    portrait: "/images/culture/iker-casillas.jpg",
    portraitPosition: "object-center",
    summary:
      "When Casillas captained Spain to their first World Cup trophy in Johannesburg, the Basque given name multiplied twelvefold across U.S. birth certificates within five years and settled nearly five times above 2009.",
    domesticRegistryPill: "Home registry (ES INE, 2025): 501 boys in Spain (~7× higher per-capita than U.S.)",
  },
  {
    id: "beckham",
    givenName: "Beckham",
    player: "David Beckham",
    country: "England",
    flagCode: "gb-eng",
    category: "mens",
    tournament: "2002 England Captain · 2007 MLS Move · U.S. Surname Trend",
    badge: "2,185 U.S. vs 3 UK",
    registryLabel: "U.S. SSA · Boys · #168 in 2025",
    catalystTag: "2002 WC & 2007 MLS",
    points: [
      { year: "2001", value: 5, note: "SSA floor" },
      { year: "2007", value: 173, note: "MLS arrival" },
      { year: "2025", value: 2185, note: "#168 high", isHighlight: true },
    ],
    portrait: "/images/culture/david-beckham.jpg",
    portraitPosition: "object-center",
    summary:
      "Sitting right at the 5-birth SSA reporting threshold in 2001, Beckham surged across America via his 2002 captaincy, 2007 LA Galaxy move, U.S. surname-as-given-name habits, and 2014 NFL headlines — while England shunned it.",
    domesticRegistryPill: "Home registry (UK ONS, 2025): Just 3 boys in England & Wales (>120× higher per-capita in U.S.)",
  },
  {
    id: "landon",
    givenName: "Landon",
    player: "Landon Donovan",
    country: "United States",
    flagCode: "us",
    category: "mens",
    tournament: "2002 FIFA World Cup Best Young Player & Quarterfinalist",
    badge: "~6× Peak (2010)",
    registryLabel: "U.S. SSA · Boys · #127 in 2025",
    catalystTag: "2002 Quarterfinals",
    points: [
      { year: "2001", value: 1881, note: "Pre-2002" },
      { year: "2010", value: 10483, note: "5.6× peak", isHighlight: true },
      { year: "2025", value: 2840, note: "#127 steady" },
    ],
    portrait: "/images/culture/landon-donovan.jpg",
    portraitPosition: "object-top",
    summary:
      "Already climbing before Korea/Japan 2002, Landon accelerated after twenty-year-old Donovan scored against Mexico in the Round of 16 and compounded for eight more years past 10,000 annual births.",
    domesticRegistryPill: "U.S. 2025 Rank #127 overall (2,840 boys) — still 50% above its pre-2002 count",
  },
];

function BenchmarkColumns({ star }: { star: NamingStar }) {
  const isWomens = star.category === "womens";
  const maxVal = Math.max(...star.points.map((p) => p.value), 1);

  const gridColsClass = star.points.length === 4 ? "grid-cols-4" : "grid-cols-3";

  return (
    <div className="mt-4 rounded-lg border border-line/80 bg-canvas/65 p-3">
      {/* Explicit Registry & Catalyst Header */}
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

      {/* Zero-Based Discrete Benchmark Column Chart (Zero Non-Linear Time Distortion) */}
      <div
        role="img"
        aria-label={`${star.givenName} benchmark annual births (${star.registryLabel}): ${star.points
          .map((p) => `${p.year}: ${p.value.toLocaleString("en-US")}`)
          .join(", ")}`}
      >
        <div className={`grid items-end gap-2.5 px-1 ${gridColsClass}`}>
          {star.points.map((p) => {
            const heightPct = Math.max((p.value / maxVal) * 100, 3);
            const barColorClass = p.isHighlight
              ? isWomens
                ? "bg-amber-400 [html[data-theme=light]_&]:bg-amber-600"
                : "bg-sky-400 [html[data-theme=light]_&]:bg-sky-600"
              : isWomens
                ? "bg-amber-400/35 [html[data-theme=light]_&]:bg-amber-600/35"
                : "bg-sky-400/35 [html[data-theme=light]_&]:bg-sky-600/35";

            const valueColorClass = p.isHighlight
              ? isWomens
                ? "text-amber-300 [html[data-theme=light]_&]:text-amber-700"
                : "text-sky-300 [html[data-theme=light]_&]:text-sky-700"
              : "text-ink";

            return (
              <div key={p.year} className="flex flex-col items-center">
                {/* Crisp Non-Condensed Barlow Tabular Count (583 never misread as 683!) */}
                <span
                  className={`mb-1 font-body text-xs font-bold tabular-nums tracking-tight ${valueColorClass}`}
                >
                  {p.value.toLocaleString("en-US")}
                </span>
                {/* Fixed-Height Zero-Based Column Track */}
                <div className="flex h-12 w-full items-end justify-center rounded-t bg-surfaceRaised/55 px-1.5 pt-1">
                  <div
                    className={`w-full max-w-[44px] rounded-t transition-all ${barColorClass}`}
                    style={{ height: `${heightPct.toFixed(1)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Explicit Zero Baseline */}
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
      {/* Interactive Filter Bar + Non-Clashing Sky/Amber Key */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter World Cup naming records"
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

        {/* Distinct Analytical Color Key (Sky = Men's Stars, Gold = Women's Stars — zero red/green clash) */}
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
          <span className="hidden text-faint sm:inline">· Zero-based benchmark years</span>
        </div>
      </div>

      {/* Visible Statistical Scale & Privacy Note (Never Buried in Collapsed FAQ) */}
      <p className="mb-5 rounded-lg border border-line/70 bg-surface/60 px-3.5 py-2 text-[11px] leading-relaxed text-faint">
        <strong className="font-semibold text-muted">Registry scale note:</strong> Columns plot
        official annual U.S. SSA first-name counts from a zero baseline (SSA suppresses &lt;5
        births/yr); where European or South American agencies publish annual files, cards also cite
        domestic tallies from <span className="text-muted">ARG RENAPER</span> (first &amp; middle
        names), <span className="text-muted">ES INE</span>,{" "}
        <span className="text-muted">UK ONS</span>, and <span className="text-muted">FR INSEE</span>
        .
      </p>

      {/* 10 Illustrated Portrait & Zero-Based Benchmark Column Cards */}
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((star) => {
          const isWomens = star.category === "womens";
          return (
            <article
              key={star.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-4 transition hover:border-lineStrong sm:p-5"
            >
              <div>
                {/* Top Row: Portrait + Identity + Category/Growth Badge */}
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
                        <Flag code={star.flagCode} alt="" width={20} height={14} />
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

                {/* Honest Zero-Based Benchmark Columns */}
                <BenchmarkColumns star={star} />

                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {star.summary}
                </p>
              </div>

              {/* Elevated Home-Country / National Rank Pill */}
              <div className="mt-3 rounded-md border border-line/70 bg-surfaceRaised/50 px-2.5 py-1.5 text-[11px] font-medium text-muted">
                {star.domesticRegistryPill}
              </div>
            </article>
          );
        })}
      </div>

      {/* Balanced, High-Trust Full Dataset & Year-by-Year Curves Attribution Box */}
      <aside
        aria-labelledby="featured-dataset-heading"
        className="mt-6 rounded-xl border border-lineStrong bg-surfaceRaised/80 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-faint">
              Underlying Multi-Registry Compilation · 1993–2025
            </p>
            <h3
              id="featured-dataset-heading"
              className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
            >
              Explore All 25 Players &amp; Continuous 33-Year Annual Curves
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              The ten cards above compare discrete benchmark years so uneven time gaps are never
              warped. The full 25-player table plots every single calendar year from 1993 to 2025 —
              including <strong className="text-ink">Cristiano</strong> (9 → 267 peak, 30×),{" "}
              <strong className="text-ink">Endrick</strong> (7 → 161, 23×),{" "}
              <strong className="text-ink">Xavi</strong> (21 → 272, 13×),{" "}
              <strong className="text-ink">Neymar</strong> (&lt;5 → 499),{" "}
              <strong className="text-ink">Carli</strong> (+43% after 2015), and{" "}
              <strong className="text-ink">Harper Beckham</strong> — alongside vetted name origins
              and pronunciation notes.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="https://www.babynamescore.com/soccer-baby-names"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-sky-400 hover:text-sky-300 [html[data-theme=light]_&]:hover:text-sky-700 sm:text-sm"
            >
              <span>Explore all 25 players &amp; 1993–2025 curves</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-2 text-[11px] text-faint lg:text-right">
              babynamescore.com · Compiled from SSA, ONS, INE, INSEE &amp; RENAPER
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
