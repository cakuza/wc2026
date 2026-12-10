"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";

type DataPoint = {
  year: string;
  value: number;
  note: string;
  isPeak?: boolean;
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
  catalystMarkerX?: number;
  catalystMarkerLabel?: string;
  points: DataPoint[];
  portrait: string;
  portraitPosition?: string;
  summary: string;
  crossAtlanticNote: string;
};

export const NAMING_STARS: NamingStar[] = [
  {
    id: "thiago",
    givenName: "Thiago",
    player: "Thiago Silva & Lionel Messi's son",
    country: "Brazil / Argentina",
    flagCode: "br",
    category: "mens",
    tournament: "2012 Messi's First Son · 2014 Brazil Captain",
    badge: "31× · Still Rising",
    registryLabel: "U.S. SSA · Boys · #50 in 2025",
    catalystTag: "★ 2012–14 Catalyst",
    catalystMarkerX: 78,
    catalystMarkerLabel: "2012–14",
    points: [
      { year: "2011", value: 188, note: "Baseline" },
      { year: "2017", value: 1766, note: "9× climb" },
      { year: "2025", value: 5835, note: "31× high", isPeak: true },
    ],
    portrait: "/images/culture/thiago-silva.jpg",
    portraitPosition: "object-center",
    summary:
      "After Lionel Messi named his first son Thiago in November 2012, U.S. births more than doubled the next year. Brazil captain Thiago Silva kept the name in global headlines at the 2014 World Cup, and it has climbed every year since.",
    crossAtlanticNote: "Now the highest-ranked boys' name in the dataset (#50 U.S. overall in 2025).",
  },
  {
    id: "kylian",
    givenName: "Kylian",
    player: "Kylian Mbappé",
    country: "France",
    flagCode: "fr",
    category: "mens",
    tournament: "2018 Champion · 2022 Final Hat-Trick · 2026 Golden Boot",
    badge: "17× U.S. Surge",
    registryLabel: "U.S. SSA · Boys · #622 in 2025",
    catalystTag: "★ 2018 & 2022 Finals",
    catalystMarkerX: 78,
    catalystMarkerLabel: "2018 WC",
    points: [
      { year: "2017", value: 55, note: "Pre-2018" },
      { year: "2023", value: 950, note: "17× peak", isPeak: true },
      { year: "2025", value: 448, note: "Steady now" },
    ],
    portrait: "/images/culture/kylian-mbappe.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "After becoming the first teenager since Pelé to score in a World Cup Final in 2018 — then hitting a 2022 Final hat-trick — American births rose seventeenfold across five summers before settling well above pre-2018 levels.",
    crossAtlanticNote: "2025: 448 U.S. boys vs. ~175 in France (INSEE; U.S. births run ~5× higher).",
  },
  {
    id: "mia",
    givenName: "Mia",
    player: "Mia Hamm",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "1996 Olympic Gold · 1999 Women's World Cup Champion",
    badge: "17× · #6 U.S. Classic",
    registryLabel: "U.S. SSA · Girls · #6 in 2025",
    catalystTag: "★ 1995–99 WWC Run",
    catalystMarkerX: 108,
    catalystMarkerLabel: "1999 WWC",
    points: [
      { year: "1994", value: 861, note: "Pre-1995" },
      { year: "1999", value: 2738, note: "WWC title" },
      { year: "2015", value: 14943, note: "17× peak", isPeak: true },
      { year: "2025", value: 11078, note: "#6 classic" },
    ],
    portrait: "/images/culture/mia-hamm.jpg",
    portraitPosition: "object-center",
    summary:
      "Nearly tripled from 861 in 1994 to 2,738 during the 1999 Women's World Cup summer. Unlike brief tournament waves, Mia kept climbing for another decade and remains America's #6 girls' name.",
    crossAtlanticNote: "2025: 11,078 U.S. girls — the most enduring top-10 crossover in the study.",
  },
  {
    id: "lionel",
    givenName: "Lionel",
    player: "Lionel Messi",
    country: "Argentina",
    flagCode: "ar",
    category: "mens",
    tournament: "2022 World Cup Champion & 2026 Finalist",
    badge: "~2× in Argentina",
    registryLabel: "ARG RENAPER · First & middle names",
    catalystTag: "★ Dec 2022 Qatar Title",
    catalystMarkerX: 150,
    catalystMarkerLabel: "Dec 2022",
    points: [
      { year: "2022", value: 4863, note: "Pre-Title (ARG)" },
      { year: "2023", value: 9505, note: "Post-Title (~2×)", isPeak: true },
    ],
    portrait: "/images/culture/lionel-messi.jpg",
    portraitPosition: "object-[50%_18%]",
    summary:
      "In Argentina's national registry, babies given Lionel as a first or middle name nearly doubled the year after Qatar 2022 — echoing a steady 4× long-term climb across U.S. SSA records since Messi's 2009 World Player win.",
    crossAtlanticNote: "U.S. SSA boys: 161 (2008) → 609 (2023 high, 4×) → 419 (2025, #659).",
  },
  {
    id: "aitana",
    givenName: "Aitana",
    player: "Aitana Bonmatí",
    country: "Spain",
    flagCode: "es",
    category: "womens",
    tournament: "2023 Women's World Cup Champion & Golden Ball",
    badge: "+47% Since 2022",
    registryLabel: "U.S. SSA · Girls · #211 in 2025",
    catalystTag: "★ 2023 WWC Title",
    catalystMarkerX: 108,
    catalystMarkerLabel: "2023 WWC",
    points: [
      { year: "2022", value: 990, note: "Pre-2023" },
      { year: "2023", value: 1368, note: "+38% WWC" },
      { year: "2024", value: 1460, note: "+47% peak", isPeak: true },
      { year: "2025", value: 1435, note: "Near high" },
    ],
    portrait: "/images/culture/aitana-bonmati.jpg",
    portraitPosition: "object-center",
    summary:
      "Already growing steadily in the U.S. since 2015, Aitana jumped 38% in 2023 as Spain lifted the Women's World Cup and Bonmatí swept world player honors — holding near its all-time U.S. high in 2025.",
    crossAtlanticNote: "2025: 1,435 U.S. girls vs. 793 in Spain (INE; U.S. births run ~11× higher).",
  },
  {
    id: "alessia",
    givenName: "Alessia",
    player: "Alessia Russo",
    country: "England",
    flagCode: "gb-eng",
    category: "womens",
    tournament: "Euro 2022 Champion & 2023 World Cup Finalist",
    badge: "+56% Since 2021",
    registryLabel: "U.S. SSA · Girls · #326 in 2025",
    catalystTag: "★ Euro 2022 & 2023 Final",
    catalystMarkerX: 82,
    catalystMarkerLabel: "2022–23",
    points: [
      { year: "2021", value: 717, note: "Pre-Euro" },
      { year: "2024", value: 1122, note: "+56% peak", isPeak: true },
      { year: "2025", value: 937, note: "Above baseline" },
    ],
    portrait: "/images/culture/alessia-russo.jpg",
    portraitPosition: "object-[50%_16%]",
    summary:
      "Already edging upward before 2022, Alessia accelerated across the U.S. as Russo scored four goals in England's Euro 2022 triumph and helped drive the Lionesses to the 2023 World Cup Final.",
    crossAtlanticNote: "2025: 937 U.S. girls vs. 160 in England & Wales (ONS; U.S. births ~6× higher).",
  },
  {
    id: "mallory",
    givenName: "Mallory",
    player: "Mallory Swanson",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "2024 Olympic Gold-Medal Match Winner",
    badge: "+42% Rebound",
    registryLabel: "U.S. SSA · Girls · #372 in 2025",
    catalystTag: "★ 2024 Olympic Final Goal",
    catalystMarkerX: 192,
    catalystMarkerLabel: "2024 Gold",
    points: [
      { year: "2020", value: 521, note: "30-yr low" },
      { year: "2022", value: 583, note: "Turning up" },
      { year: "2024", value: 768, note: "+32% Gold" },
      { year: "2025", value: 825, note: "+42% high", isPeak: true },
    ],
    portrait: "/images/culture/mallory-swanson.jpg",
    portraitPosition: "object-center",
    summary:
      "After falling for three decades to 521 U.S. girls in 2020, Mallory reversed course during Swanson's 2023 scoring run and surged further after her match-winning goal against Brazil in the 2024 Olympic final.",
    crossAtlanticNote: "2025: 825 U.S. girls (#372 overall) — still climbing heading toward Brazil 2027.",
  },
  {
    id: "iker",
    givenName: "Iker",
    player: "Iker Casillas",
    country: "Spain",
    flagCode: "es",
    category: "mens",
    tournament: "2010 World Cup Champion & Captain",
    badge: "12× U.S. Surge",
    registryLabel: "U.S. SSA · Boys · #390 in 2025",
    catalystTag: "★ 2010 WC Champion",
    catalystMarkerX: 74,
    catalystMarkerLabel: "2010 WC",
    points: [
      { year: "2009", value: 175, note: "Pre-2010" },
      { year: "2015", value: 2176, note: "12× peak", isPeak: true },
      { year: "2025", value: 815, note: "Steady now" },
    ],
    portrait: "/images/culture/iker-casillas.jpg",
    portraitPosition: "object-center",
    summary:
      "After Casillas lifted Spain's first World Cup in Johannesburg, the Basque given name grew more than twelvefold in American civil records over five years and settled far above its pre-2010 baseline.",
    crossAtlanticNote: "2025: 815 U.S. boys vs. 501 in Spain (INE; per-capita far higher in Spain).",
  },
  {
    id: "beckham",
    givenName: "Beckham",
    player: "David Beckham",
    country: "England",
    flagCode: "gb-eng",
    category: "mens",
    tournament: "2002 England Captain & 2007 LA Galaxy Move",
    badge: "2,185 U.S. vs 3 UK",
    registryLabel: "U.S. SSA · Boys · #168 in 2025",
    catalystTag: "★ 2002 WC & 2007 MLS",
    catalystMarkerX: 150,
    catalystMarkerLabel: "2007 MLS",
    points: [
      { year: "2001", value: 5, note: "Baseline" },
      { year: "2007", value: 173, note: "35× MLS" },
      { year: "2025", value: 2185, note: "437× high", isPeak: true },
    ],
    portrait: "/images/culture/david-beckham.jpg",
    portraitPosition: "object-center",
    summary:
      "Barely passing the SSA threshold in 2001, Beckham climbed 437× across the U.S. following the 2002 World Cup, his 2007 LA Galaxy arrival, and later NFL headlines from Odell Beckham Jr. — while staying rare in England.",
    crossAtlanticNote: "2025: 2,185 U.S. boys vs. just 3 in England & Wales (ONS).",
  },
  {
    id: "landon",
    givenName: "Landon",
    player: "Landon Donovan",
    country: "United States",
    flagCode: "us",
    category: "mens",
    tournament: "2002 World Cup Best Young Player",
    badge: "6× U.S. Climb",
    registryLabel: "U.S. SSA · Boys · #127 in 2025",
    catalystTag: "★ 2002 Quarterfinals",
    catalystMarkerX: 74,
    catalystMarkerLabel: "2002 WC",
    points: [
      { year: "2001", value: 1881, note: "Pre-2002" },
      { year: "2010", value: 10483, note: "6× peak", isPeak: true },
      { year: "2025", value: 2840, note: "Steady now" },
    ],
    portrait: "/images/culture/landon-donovan.jpg",
    portraitPosition: "object-center",
    summary:
      "Already rising before Korea/Japan 2002, Landon accelerated after Donovan's knockout goal against Mexico and kept climbing for eight straight years — topping 10,000 boys in 2010.",
    crossAtlanticNote: "2025: 2,840 U.S. boys (#127 overall) — a lasting American staple.",
  },
];

function TrajectorySparkline({ star }: { star: NamingStar }) {
  const isWomens = star.category === "womens";
  const strokeColor = isWomens ? "rgb(var(--color-wwc-emerald))" : "rgb(var(--color-accent))";
  const gradId = `spark-grad-${star.id}`;

  const W = 300;
  const BASE_Y = 58;
  const TOP_Y = 14;
  const PLOT_H = BASE_Y - TOP_Y;

  const maxVal = Math.max(...star.points.map((p) => p.value), 1);

  const xs =
    star.points.length === 2
      ? [64, 236]
      : star.points.length === 3
        ? [28, 150, 272]
        : [26, 108, 192, 274];

  const coords = star.points.map((p, idx) => {
    const x = xs[idx];
    const y = BASE_Y - (p.value / maxVal) * PLOT_H;
    return { ...p, x, y };
  });

  const polylinePoints = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const areaPoints = `${coords[0].x.toFixed(1)},${BASE_Y} ${polylinePoints} ${coords[coords.length - 1].x.toFixed(1)},${BASE_Y}`;

  const gridColsClass =
    star.points.length === 2
      ? "grid-cols-2"
      : star.points.length === 3
        ? "grid-cols-3"
        : "grid-cols-4";

  return (
    <div className="mt-4 rounded-lg border border-line/80 bg-canvas/60 p-3">
      {/* Explicit Registry & Catalyst Header */}
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[10px]">
        <span className="font-heading font-extrabold uppercase tracking-wider text-muted">
          {star.registryLabel}
        </span>
        <span
          className={`font-heading font-bold tracking-wide ${
            isWomens ? "wwc-emerald-text" : "text-accentText"
          }`}
        >
          {star.catalystTag}
        </span>
      </div>

      {/* Zero-Based Honest SVG Trajectory Sparkline */}
      <svg
        viewBox={`0 0 ${W} 66`}
        className="h-[66px] w-full overflow-visible"
        role="img"
        aria-label={`${star.givenName} annual birth registrations (${star.registryLabel}): ${star.points
          .map((p) => `${p.year}: ${p.value.toLocaleString("en-US")}`)
          .join(", ")}`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Honest 50% and Zero Reference Lines */}
        <line
          x1="12"
          y1={TOP_Y + PLOT_H / 2}
          x2={W - 8}
          y2={TOP_Y + PLOT_H / 2}
          stroke="rgb(var(--color-line))"
          strokeOpacity="0.45"
          strokeDasharray="2 3"
          strokeWidth="1"
        />
        <line
          x1="12"
          y1={BASE_Y}
          x2={W - 8}
          y2={BASE_Y}
          stroke="rgb(var(--color-line-strong))"
          strokeOpacity="0.7"
          strokeWidth="1"
        />
        <text
          x="4"
          y={BASE_Y + 3}
          fill="rgb(var(--color-faint))"
          fontSize="8"
          fontWeight="700"
        >
          0
        </text>

        {/* Vertical Dashed Tournament Catalyst Marker */}
        {star.catalystMarkerX !== undefined && (
          <g>
            <line
              x1={star.catalystMarkerX}
              y1="8"
              x2={star.catalystMarkerX}
              y2={BASE_Y}
              stroke="rgb(var(--color-faint))"
              strokeOpacity="0.55"
              strokeDasharray="3 3"
              strokeWidth="1"
            />
            {star.catalystMarkerLabel && (
              <text
                x={star.catalystMarkerX}
                y="7"
                textAnchor="middle"
                fill="rgb(var(--color-faint))"
                fontSize="8"
                fontWeight="700"
              >
                {star.catalystMarkerLabel}
              </text>
            )}
          </g>
        )}

        {/* Shaded Area + Trajectory Line */}
        <polygon points={areaPoints} fill={`url(#${gradId})`} />
        <polyline
          points={polylinePoints}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Data Point Nodes */}
        {coords.map((c) => (
          <g key={c.year}>
            {c.isPeak && (
              <circle cx={c.x} cy={c.y} r="7" fill={strokeColor} fillOpacity="0.22" />
            )}
            <circle
              cx={c.x}
              cy={c.y}
              r={c.isPeak ? "4.2" : "3.4"}
              fill={c.isPeak ? strokeColor : "rgb(var(--color-surface))"}
              stroke={strokeColor}
              strokeWidth="2"
            />
          </g>
        ))}
      </svg>

      {/* Aligned Milestone Readout Strip */}
      <div className={`mt-1.5 grid gap-1.5 border-t border-line/60 pt-2 ${gridColsClass}`}>
        {star.points.map((p) => (
          <div key={p.year} className="min-w-0 text-center">
            <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
              {p.year}
            </p>
            <p
              className={`font-heading text-xs font-black tabular-nums sm:text-[13px] ${
                p.isPeak ? (isWomens ? "wwc-emerald-text" : "text-accentText") : "text-ink"
              }`}
            >
              {p.value.toLocaleString("en-US")}
            </p>
            <p className="truncate text-[10px] text-faint">{p.note}</p>
          </div>
        ))}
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
    { id: "all", label: "All Stars", count: NAMING_STARS.length },
    {
      id: "mens",
      label: "Men's World Cup",
      count: NAMING_STARS.filter((s) => s.category === "mens").length,
    },
    {
      id: "womens",
      label: "Women's World Cup",
      count: NAMING_STARS.filter((s) => s.category === "womens").length,
    },
  ];

  return (
    <div>
      {/* Interactive Filter Bar + Explicit 2-Color Chart Legend */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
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

        {/* Clear, Self-Explanatory Color Key */}
        <div className="flex flex-wrap items-center gap-4 text-[11px] font-semibold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full bg-accent"
              aria-hidden="true"
            />
            Men&apos;s World Cup
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="wwc-progress-fill inline-block h-2.5 w-2.5 rounded-full"
              aria-hidden="true"
            />
            Women&apos;s World Cup
          </span>
          <span className="hidden text-faint sm:inline">· Zero-based annual counts</span>
        </div>
      </div>

      {/* 10 Illustrated Portrait & Honest Trajectory Cards (Clean Uniform Borders) */}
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
                        className={`rounded-md px-2 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider tabular-nums ${
                          isWomens
                            ? "bg-emerald-500/15 wwc-emerald-text"
                            : "bg-accent/15 text-accentText"
                        }`}
                      >
                        {star.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-ink">{star.player}</p>
                    <p className="text-[11px] text-faint">{star.tournament}</p>
                  </div>
                </div>

                {/* Honest Zero-Based SVG Sparkline */}
                <TrajectorySparkline star={star} />

                <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {star.summary}
                </p>
              </div>

              <p className="mt-3 border-t border-line/70 pt-2.5 font-heading text-[11px] font-bold tracking-wide text-faint">
                {star.crossAtlanticNote}
              </p>
            </article>
          );
        })}
      </div>

      {/* Calm, Magazine-Grade Editorial Source & Full Dataset Box (Zero Banner Ad Styling) */}
      <aside
        aria-labelledby="featured-dataset-heading"
        className="mt-6 rounded-xl border border-lineStrong bg-surfaceRaised/80 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.2em] text-faint">
              Source Dataset &amp; Methodology · BabyNameScore (1993–2025)
            </p>
            <h3
              id="featured-dataset-heading"
              className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink"
            >
              Full 25-Player Annual Curves, 5 Additional Climbers &amp; Name-Pairing Tools
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
              The ten charts above plot key milestone years across five public registries (U.S. SSA,
              ARG RENAPER, UK ONS, Spain INE, and France INSEE). The underlying study tracks five
              additional climbers — <strong className="text-ink">Cristiano</strong> (30×),{" "}
              <strong className="text-ink">Endrick</strong> (23×),{" "}
              <strong className="text-ink">Xavi</strong> (13×),{" "}
              <strong className="text-ink">Neymar</strong> (≥100×), and{" "}
              <strong className="text-ink">Carli</strong> (+43%), plus{" "}
              <strong className="text-ink">Harper Beckham</strong> — alongside complete 33-year
              annual curves, pronunciation guides, and surname-rhythm checks.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="https://www.babynamescore.com/soccer-baby-names"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-accent hover:text-accentText sm:text-sm"
            >
              <span>Read the complete 1993–2025 dataset</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-2 text-[11px] text-faint lg:text-right">
              babynamescore.com · Public SSA, ONS, INE, INSEE &amp; RENAPER data
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
