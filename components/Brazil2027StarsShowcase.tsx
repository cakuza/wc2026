"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";

export type Brazil2027Star = {
  id: string;
  givenName: string;
  pronunciation: string;
  player: string;
  country: string;
  flagCode: string;
  honor: string;
  births2025: number;
  usRank2025: number;
  trend10YrPct: number;
  meaning: string;
  origin: string;
  portrait: string;
};

export const BRAZIL_2027_STARS: Brazil2027Star[] = [
  {
    id: "sophia",
    givenName: "Sophia",
    pronunciation: "so·FEE·ah",
    player: "Sophia Wilson (née Smith)",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 12561,
    usRank2025: 5,
    trend10YrPct: -22,
    meaning: "“Wisdom, skill”",
    origin: "Greek",
    portrait: "/images/culture/sophia-wilson.jpg",
  },
  {
    id: "chloe",
    givenName: "Chloe",
    pronunciation: "KLOH·ee",
    player: "Chloe Kelly",
    country: "England",
    flagCode: "gb-eng",
    honor: "Euro Champions",
    births2025: 6203,
    usRank2025: 23,
    trend10YrPct: -17,
    meaning: "“Green shoot, blooming”",
    origin: "Ancient Greek",
    portrait: "/images/culture/chloe-kelly.jpg",
  },
  {
    id: "naomi",
    givenName: "Naomi",
    pronunciation: "nay·OH·mee",
    player: "Naomi Girma",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 4644,
    usRank2025: 47,
    trend10YrPct: 22,
    meaning: "“Pleasantness”",
    origin: "Hebrew",
    portrait: "/images/culture/naomi-girma.jpg",
  },
  {
    id: "catalina",
    givenName: "Catalina",
    pronunciation: "kah·tah·LEE·nah",
    player: "Cata (Catalina) Coll",
    country: "Spain",
    flagCode: "es",
    honor: "Defending Champions",
    births2025: 2456,
    usRank2025: 111,
    trend10YrPct: 138,
    meaning: "Spanish form of Katherine",
    origin: "Spanish / Greek",
    portrait: "/images/culture/cata-coll.jpg",
  },
  {
    id: "ada",
    givenName: "Ada",
    pronunciation: "AY·duh",
    player: "Ada Hegerberg",
    country: "Norway",
    flagCode: "no",
    honor: "1st Women's Ballon d'Or",
    births2025: 1401,
    usRank2025: 219,
    trend10YrPct: 45,
    meaning: "“Noble”",
    origin: "Germanic / Hebrew",
    portrait: "/images/culture/ada-hegerberg.jpg",
  },
  {
    id: "gabriela",
    givenName: "Gabriela",
    pronunciation: "gah·bree·EL·ah",
    player: "Gabi (Gabriela) Portilho",
    country: "Brazil",
    flagCode: "br",
    honor: "2027 Host Nation",
    births2025: 961,
    usRank2025: 317,
    trend10YrPct: -23,
    meaning: "“God is my strength”",
    origin: "Hebrew, via Portuguese",
    portrait: "/images/culture/gabi-portilho.jpg",
  },
  {
    id: "trinity",
    givenName: "Trinity",
    pronunciation: "TRIN·ih·tee",
    player: "Trinity Rodman",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 725,
    usRank2025: 428,
    trend10YrPct: -68,
    meaning: "“Triad, group of three”",
    origin: "English, from Latin",
    portrait: "/images/culture/trinity-rodman.jpg",
  },
  {
    id: "linda",
    givenName: "Linda",
    pronunciation: "LIN·dah",
    player: "Linda Caicedo",
    country: "Colombia",
    flagCode: "co",
    honor: "2023 Goal of the Tournament",
    births2025: 294,
    usRank2025: 902,
    trend10YrPct: -34,
    meaning: "“Pretty, beautiful” / “tender”",
    origin: "Spanish & Germanic",
    portrait: "/images/culture/linda-caicedo.jpg",
  },
  {
    id: "alexia",
    givenName: "Alexia",
    pronunciation: "uh·LEK·see·uh",
    player: "Alexia Putellas",
    country: "Spain",
    flagCode: "es",
    honor: "2× World Player of the Year",
    births2025: 239,
    usRank2025: 1040,
    trend10YrPct: -72,
    meaning: "“Defender, helper”",
    origin: "Greek",
    portrait: "/images/culture/alexia-putellas.jpg",
  },
  {
    id: "hinata",
    givenName: "Hinata",
    pronunciation: "hee·NAH·tah",
    player: "Hinata Miyazawa",
    country: "Japan",
    flagCode: "jp",
    honor: "2023 WC Golden Boot",
    births2025: 24,
    usRank2025: 5302,
    trend10YrPct: 4,
    meaning: "Often “sunny place” (kanji-dependent)",
    origin: "Japanese",
    portrait: "/images/culture/hinata-miyazawa.jpg",
  },
];

type SortMode = "popular" | "rising" | "rare";

function formatTrend(pct: number): string {
  return pct > 0 ? `+${pct}%` : `−${Math.abs(pct)}%`;
}

export function Brazil2027StarsShowcase() {
  const [sortMode, setSortMode] = useState<SortMode>("popular");

  const sorted = [...BRAZIL_2027_STARS].sort((a, b) => {
    if (sortMode === "rising") return b.trend10YrPct - a.trend10YrPct;
    if (sortMode === "rare") return a.births2025 - b.births2025;
    return b.births2025 - a.births2025;
  });

  const controls: { id: SortMode; label: string }[] = [
    { id: "popular", label: "Most Popular (2025 U.S.)" },
    { id: "rising", label: "Fastest Rising (10-Yr)" },
    { id: "rare", label: "Rarest First (<300/yr)" },
  ];

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.2em]">
            Brazil 2027 Watchlist · 10 Stars · 7 Nations
          </p>
          <h3 className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl">
            10 Women&apos;s World Cup Stars Heading Toward Brazil 2027
          </h3>
        </div>

        {/* Interactive Sort Bar */}
        <div
          role="tablist"
          aria-label="Sort Brazil 2027 Women's World Cup stars"
          className="inline-flex flex-wrap gap-1 rounded-lg border border-line bg-canvas/70 p-1"
        >
          {controls.map((tab) => {
            const active = sortMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSortMode(tab.id)}
                className={`rounded-md px-2.5 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-wider transition ${
                  active
                    ? "bg-surfaceRaised text-ink shadow-sm ring-1 ring-lineStrong"
                    : "text-muted hover:bg-hover hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">
        Alongside Mia Hamm, Aitana Bonmatí, Alessia Russo, and Mallory Swanson above, these ten
        headline players across seven contending nations will carry the spotlight across
        Brazil&apos;s eight host stadiums (June 24 – July 25, 2027). Every card shows official 2025
        U.S. SSA girls&apos; births, national rank, 10-year change (2016–2025), and name origin.
      </p>

      {/* 10 Illustrated Star Cards (2 cols on md, 5 cols? 2 cols gives comfortable room for portrait + full stats without cramping!) */}
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        {sorted.map((s) => {
          const isRising = s.trend10YrPct > 0;
          return (
            <article
              key={s.id}
              className="flex items-start gap-3.5 rounded-xl border border-line bg-canvas/55 p-3.5 transition hover:border-lineStrong sm:p-4"
            >
              <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised sm:h-20 sm:w-20">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.portrait}
                  alt={`${s.player} portrait`}
                  width={160}
                  height={160}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="min-w-0 flex-1">
                {/* Name + Flag + 10-Yr Trend Badge */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Flag code={s.flagCode} alt="" width={18} height={13} />
                    <h4 className="font-heading text-base font-black uppercase tracking-wide text-ink sm:text-lg">
                      {s.givenName}
                    </h4>
                    <span className="text-[11px] text-faint">({s.pronunciation})</span>
                  </div>
                  <span
                    className={`rounded-md px-2 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider tabular-nums ${
                      isRising
                        ? "bg-emerald-500/15 wwc-emerald-text"
                        : "bg-surfaceRaised text-faint"
                    }`}
                  >
                    {formatTrend(s.trend10YrPct)} 10-yr
                  </span>
                </div>

                {/* Player + Honor */}
                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {s.player} <span className="font-normal text-faint">· {s.honor}</span>
                </p>

                {/* Consistent 2025 U.S. SSA Metrics Row */}
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px]">
                  <span className="font-heading font-bold tabular-nums text-muted">
                    <strong className="text-ink">{s.births2025.toLocaleString("en-US")}</strong> U.S.
                    births (2025)
                  </span>
                  <span className="text-lineStrong" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-heading font-bold tabular-nums text-muted">
                    U.S. Rank <strong className="text-ink">#{s.usRank2025.toLocaleString("en-US")}</strong>
                  </span>
                </div>

                {/* Meaning & Origin */}
                <p className="mt-1.5 text-[11px] leading-snug text-faint">
                  <span className="text-muted">{s.meaning}</span> · {s.origin}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
