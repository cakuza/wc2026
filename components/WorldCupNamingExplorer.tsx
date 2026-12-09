"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";

export type NamingStar = {
  id: string;
  givenName: string;
  player: string;
  country: string;
  flagCode: string;
  category: "mens" | "womens";
  tournament: string;
  badge: string;
  beforeLabel: string;
  peakLabel: string;
  barBeforePct: number;
  barPeakPct: number;
  portrait: string;
  portraitPosition?: string;
  accentHex: string;
  summary: string;
  crossAtlanticNote?: string;
};

export const NAMING_STARS: NamingStar[] = [
  {
    id: "kylian",
    givenName: "Kylian",
    player: "Kylian Mbappé",
    country: "France",
    flagCode: "fr",
    category: "mens",
    tournament: "2018 & 2022 World Cup · 2026 Golden Boot",
    badge: "17× U.S. Surge",
    beforeLabel: "2017: 55 boys",
    peakLabel: "2023 peak: 950",
    barBeforePct: 6,
    barPeakPct: 100,
    portrait: "/images/culture/kylian-mbappe.jpg",
    portraitPosition: "object-[50%_18%]",
    accentHex: "#2563eb",
    summary:
      "After scoring as a 19-year-old in the 2018 Final and hitting a hat-trick in 2022, U.S. registrations rose seventeenfold over five summers.",
    crossAtlanticNote: "2025: 448 U.S. boys vs. ~175 in France (INSEE).",
  },
  {
    id: "mia",
    givenName: "Mia",
    player: "Mia Hamm",
    country: "United States",
    flagCode: "us",
    category: "womens",
    tournament: "1995 & 1999 Women's World Cup",
    badge: "17× Climb · #6 U.S.",
    beforeLabel: "1994: 861 girls",
    peakLabel: "2015 peak: 14,943",
    barBeforePct: 6,
    barPeakPct: 100,
    portrait: "/images/culture/mia-hamm.jpg",
    portraitPosition: "object-[45%_15%]",
    accentHex: "#dc2626",
    summary:
      "Nearly tripled from 861 in 1994 to 2,738 during the 1999 Women's World Cup summer — and never faded, staying a top-10 U.S. classic.",
    crossAtlanticNote: "2025: 11,078 U.S. girls (#6 overall).",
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
    beforeLabel: "2022 ARG: 4,863",
    peakLabel: "2023 ARG: 9,505",
    barBeforePct: 51,
    barPeakPct: 100,
    portrait: "/images/culture/lionel-messi.jpg",
    portraitPosition: "object-[50%_18%]",
    accentHex: "#38bdf8",
    summary:
      "Babies registered with Lionel in Argentina nearly doubled the year after Qatar 2022 (first & middle names), while U.S. boys hit a 609-birth high.",
    crossAtlanticNote: "U.S. SSA climbed 4× from 161 (2008) to 609 (2023).",
  },
  {
    id: "aitana",
    givenName: "Aitana",
    player: "Aitana Bonmatí",
    country: "Spain",
    flagCode: "es",
    category: "womens",
    tournament: "2023 Women's World Cup & Golden Ball",
    badge: "+47% Since 2022",
    beforeLabel: "2022: 990 girls",
    peakLabel: "2024 peak: 1,460",
    barBeforePct: 68,
    barPeakPct: 100,
    portrait: "/images/culture/aitana-bonmati.jpg",
    portraitPosition: "object-[50%_14%]",
    accentHex: "#ef4444",
    summary:
      "Already climbing in the U.S., Aitana jumped 38% in 2023 as Spain lifted the Women's World Cup and Bonmatí swept world player honors.",
    crossAtlanticNote: "2025: 1,435 U.S. girls vs. 793 in Spain (INE).",
  },
  {
    id: "alessia",
    givenName: "Alessia",
    player: "Alessia Russo",
    country: "England",
    flagCode: "gb-eng",
    category: "womens",
    tournament: "Euro 2022 & 2023 World Cup Finalist",
    badge: "+56% Since 2021",
    beforeLabel: "2021: 717 girls",
    peakLabel: "2024 peak: 1,122",
    barBeforePct: 64,
    barPeakPct: 100,
    portrait: "/images/culture/alessia-russo.jpg",
    portraitPosition: "object-[50%_16%]",
    accentHex: "#e11d48",
    summary:
      "Accelerated across America after Russo scored four goals in England's Euro 2022 triumph and reached the 2023 Women's World Cup Final.",
    crossAtlanticNote: "2025: 937 U.S. girls vs. 160 in England & Wales (ONS).",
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
    beforeLabel: "2009: 175 boys",
    peakLabel: "2015 peak: 2,176",
    barBeforePct: 8,
    barPeakPct: 100,
    portrait: "/images/culture/iker-casillas.jpg",
    portraitPosition: "object-[50%_16%]",
    accentHex: "#f59e0b",
    summary:
      "After Casillas lifted Spain's first World Cup in Johannesburg, the Basque given name grew more than twelvefold in U.S. records over five years.",
    crossAtlanticNote: "2025: 815 U.S. boys vs. 501 in Spain (INE).",
  },
  {
    id: "beckham",
    givenName: "Beckham",
    player: "David Beckham",
    country: "England",
    flagCode: "gb-eng",
    category: "mens",
    tournament: "2002 England Captain & 2007 MLS Move",
    badge: "2,185 U.S. vs 3 UK",
    beforeLabel: "2001: 5 boys",
    peakLabel: "2025 peak: 2,185",
    barBeforePct: 2,
    barPeakPct: 100,
    portrait: "/images/culture/david-beckham.jpg",
    portraitPosition: "object-[50%_18%]",
    accentHex: "#94a3b8",
    summary:
      "Barely registered in 2001, Beckham grew 437× in the U.S. following the 2002 World Cup and LA Galaxy era — while remaining rare in England.",
    crossAtlanticNote: "2025: 2,185 U.S. boys vs. only 3 in England & Wales (ONS).",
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
    beforeLabel: "2001: 1,881 boys",
    peakLabel: "2010 peak: 10,483",
    barBeforePct: 18,
    barPeakPct: 100,
    portrait: "/images/culture/landon-donovan.jpg",
    portraitPosition: "object-[50%_14%]",
    accentHex: "#3b82f6",
    summary:
      "Already rising before Korea/Japan 2002, Landon surged after Donovan's knockout goal against Mexico and stayed climbing for eight more years.",
    crossAtlanticNote: "2025: 2,840 U.S. boys (#127 overall).",
  },
];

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
      {/* Interactive Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter World Cup naming records"
        className="mb-5 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="inline-flex flex-wrap gap-1.5 rounded-lg border border-line bg-surface p-1">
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
                    ? "bg-accent text-onAccent shadow-sm"
                    : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                {tab.label}{" "}
                <span className={active ? "opacity-90" : "text-faint"}>({tab.count})</span>
              </button>
            );
          })}
        </div>
        <p className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint">
          Official U.S. SSA · ARG RENAPER · UK ONS · ES INE · FR INSEE
        </p>
      </div>

      {/* Visual Portrait & Growth Bar Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((star) => (
          <article
            key={star.id}
            className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-4 transition hover:border-lineStrong sm:p-5"
            style={{ borderLeftWidth: "3px", borderLeftColor: star.accentHex }}
          >
            <div>
              {/* Top Row: Portrait + Identity + Multiplier Badge */}
              <div className="flex items-start gap-3.5">
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised sm:h-[88px] sm:w-[88px]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={star.portrait}
                    alt={`${star.player} portrait`}
                    width={176}
                    height={176}
                    loading="lazy"
                    className={`h-full w-full object-cover ${star.portraitPosition ?? "object-top"}`}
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
                    <span className="rounded-md bg-accent/15 px-2 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText tabular-nums">
                      {star.badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs font-semibold text-ink">{star.player}</p>
                  <p className="text-[11px] text-faint">{star.tournament}</p>
                </div>
              </div>

              {/* Visual CSS Before -> Peak Surge Bars */}
              <div className="mt-4 space-y-2 rounded-lg border border-line/80 bg-canvas/60 p-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-faint">Before breakout</span>
                    <span className="font-heading font-bold tabular-nums text-muted">
                      {star.beforeLabel}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-surfaceRaised">
                    <div
                      className="h-full rounded-full bg-faint/60"
                      style={{ width: `${Math.max(star.barBeforePct, 4)}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-ink">Post-tournament peak</span>
                    <span className="font-heading font-extrabold tabular-nums text-accentText">
                      {star.peakLabel}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-surfaceRaised">
                    <div
                      className="h-full rounded-full bg-accent"
                      style={{ width: `${star.barPeakPct}%` }}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                {star.summary}
              </p>
            </div>

            {star.crossAtlanticNote && (
              <p className="mt-3 border-t border-line/70 pt-2.5 font-heading text-[11px] font-bold tracking-wide text-faint">
                {star.crossAtlanticNote}
              </p>
            )}
          </article>
        ))}
      </div>

      {/* Featured Primary Research Attribution Card (High Reasonable-Surfer Visibility) */}
      <aside
        aria-labelledby="featured-dataset-heading"
        className="mt-6 rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surfaceRaised p-5 sm:p-6"
      >
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-accentText">
              Primary Research Dataset · 25 Players Tracked (1993–2025)
            </p>
            <h3
              id="featured-dataset-heading"
              className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl"
            >
              See All 17 Additional Players, Year-by-Year SSA Curves &amp; Pronunciation Notes
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              The 8 portraits above highlight the steepest World Cup inflection points, while the
              full dataset tracks 25 men&apos;s and women&apos;s names — including{" "}
              <strong className="text-ink">Thiago</strong> (#50 in the U.S. at 5,835 boys),{" "}
              <strong className="text-ink">Mallory</strong>,{" "}
              <strong className="text-ink">Cristiano</strong>,{" "}
              <strong className="text-ink">Endrick</strong>,{" "}
              <strong className="text-ink">Xavi</strong>,{" "}
              <strong className="text-ink">Neymar</strong>,{" "}
              <strong className="text-ink">Carli</strong>, and 10 women&apos;s stars heading toward
              Brazil 2027 — with interactive 1993–2025 charts and name-origin breakdowns.
            </p>
          </div>
          <div className="shrink-0">
            <a
              href="https://www.babynamescore.com/soccer-baby-names"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent shadow-sm transition hover:opacity-90 sm:text-sm"
            >
              <span>Explore the full soccer baby names study</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p className="mt-2 text-[11px] text-faint lg:text-right">
              Source: BabyNameScore · U.S. SSA, ONS, INE, INSEE &amp; RENAPER
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
