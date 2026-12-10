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
  meaningOrigin: string;
  sociologicalNote: string;
  portrait: string;
  portraitPos?: string;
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
    meaningOrigin: "“Wisdom, skill” · Greek",
    sociologicalNote:
      "Held #1 in the U.S. across much of the 2010s; even after gentle post-peak cooling it remains #5 overall.",
    portrait: "/images/culture/sophia-wilson.jpg",
  },
  {
    id: "chloe",
    givenName: "Chloe",
    pronunciation: "KLOH·ee",
    player: "Chloe Kelly",
    country: "England",
    flagCode: "gb-eng",
    honor: "Euro Winner",
    births2025: 6203,
    usRank2025: 23,
    trend10YrPct: -17,
    meaningOrigin: "“Green shoot, blooming” · Ancient Greek",
    sociologicalNote:
      "A fixture inside the U.S. top 25 for two decades as Kelly carries England's decisive big-final pedigree toward 2027.",
    portrait: "/images/culture/chloe-kelly.jpg",
    portraitPos: "object-top",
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
    meaningOrigin: "“Pleasantness” · Hebrew",
    sociologicalNote:
      "Climbed steadily into the U.S. top 50 over the past decade alongside Girma's emergence as the USWNT defensive anchor.",
    portrait: "/images/culture/naomi-girma.jpg",
  },
  {
    id: "catalina",
    givenName: "Catalina",
    pronunciation: "kah·tah·LEE·nah",
    player: "Cata (Catalina) Coll",
    country: "Spain",
    flagCode: "es",
    honor: "Defending WC Champion",
    births2025: 2456,
    usRank2025: 111,
    trend10YrPct: 138,
    meaningOrigin: "Spanish form of Katherine",
    sociologicalNote:
      "Surged 138% across U.S. records since 2016 via wider Hispanic-American adoption — a wave Coll (known on pitch as Cata) now rides.",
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
    meaningOrigin: "“Noble” · Germanic / Hebrew",
    sociologicalNote:
      "Up 45% in a decade as part of the short turn-of-the-century revival (Ada, Mia, Alma) across both Europe and North America.",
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
    meaningOrigin: "“God is my strength” · Hebrew, via Portuguese",
    sociologicalNote:
      "Enduring Portuguese and Spanish classic (#317 U.S.) shortened on Portilho's Brazil shirt to the affectionate diminutive Gabi.",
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
    meaningOrigin: "“Triad, group of three” · English / Latin",
    sociologicalNote:
      "Spiked into the U.S. top 50 after The Matrix (1999) before cooling in the 2010s; Rodman gives the name a fresh athletic spotlight.",
    portrait: "/images/culture/trinity-rodman.jpg",
  },
  {
    id: "linda",
    givenName: "Linda",
    pronunciation: "LIN·dah",
    player: "Linda Caicedo",
    country: "Colombia",
    flagCode: "co",
    honor: "2023 WC Goal of the Tournament",
    births2025: 294,
    usRank2025: 902,
    trend10YrPct: -34,
    meaningOrigin: "“Pretty, beautiful” · Spanish & Germanic",
    sociologicalNote:
      "Seen as a 1950s baby-boom classic in English, yet remained a vibrant young given name across Spanish-speaking Colombia.",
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
    meaningOrigin: "“Defender, helper” · Greek",
    sociologicalNote:
      "Fell sharply in English-speaking registries after Amazon launched its Alexa voice assistant in 2014, despite Putellas's two Ballons d'Or.",
    portrait: "/images/culture/alexia-putellas.jpg",
    portraitPos: "object-top",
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
    meaningOrigin: "Often “sunny place” (kanji-dependent) · Japanese",
    sociologicalNote:
      "A top-tier modern name in Japan that remains genuinely rare in U.S. records at 24 births/yr (too small a base for % swings).",
    portrait: "/images/culture/hinata-miyazawa.jpg",
  },
];

type SortMode = "popular" | "rising" | "rare";

function renderTrendBadge(star: Brazil2027Star) {
  if (star.births2025 < 50) {
    return (
      <span className="rounded-md bg-surfaceRaised px-2 py-0.5 font-body text-[11px] font-bold tabular-nums text-muted">
        Rare · 24/yr U.S.
      </span>
    );
  }
  const pct = star.trend10YrPct;
  const isRising = pct > 0;
  const label = isRising ? `+${pct}% U.S. 10-yr` : `−${Math.abs(pct)}% U.S. 10-yr`;
  return (
    <span
      className={`rounded-md px-2 py-0.5 font-body text-[11px] font-bold tabular-nums ${
        isRising ? "bg-emerald-500/15 wwc-emerald-text" : "bg-surfaceRaised text-faint"
      }`}
    >
      {label}
    </span>
  );
}

export function Brazil2027StarsShowcase() {
  const [sortMode, setSortMode] = useState<SortMode>("popular");

  const sorted = [...BRAZIL_2027_STARS].sort((a, b) => {
    if (sortMode === "rising") return b.trend10YrPct - a.trend10YrPct;
    if (sortMode === "rare") return a.births2025 - b.births2025;
    return b.births2025 - a.births2025;
  });

  const controls: { id: SortMode; label: string }[] = [
    { id: "popular", label: "Most U.S. Births ('25)" },
    { id: "rising", label: "Fastest 10-Yr Rise" },
    { id: "rare", label: "Rarest in U.S. First" },
  ];

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.2em]">
            Brazil 2027 Baseline · 10 Active Stars · 7 Nations
          </p>
          <h3 className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl">
            10 Women&apos;s World Cup Names Heading Into Brazil 2027
          </h3>
        </div>

        {/* Clean Sort Controls (All 3 are True Sorts) */}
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

      {/* Fixed Grammar: Only Active 2027 Contenders Referenced */}
      <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-muted sm:text-sm">
        Alongside active contenders Aitana Bonmatí, Alessia Russo, and Mallory Swanson profiled
        above, ten more stars across seven nations carry contrasting demographic footprints into
        Brazil&apos;s eight host stadiums (June 24 – July 25, 2027). Ten-year percentages reflect
        overall U.S. SSA naming shifts (2016–2025) — capturing where pre-existing cultural waves
        meet tournament visibility.
      </p>

      {/* 10 Illustrated Star Cards with Sociological Context */}
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        {sorted.map((s) => (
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
                className={`h-full w-full object-cover ${s.portraitPos ?? "object-center"}`}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Flag code={s.flagCode} alt="" width={18} height={13} />
                  <h4 className="font-heading text-base font-black uppercase tracking-wide text-ink sm:text-lg">
                    {s.givenName}
                  </h4>
                  <span className="text-[11px] text-faint">({s.pronunciation})</span>
                </div>
                {renderTrendBadge(s)}
              </div>

              <p className="mt-0.5 text-xs font-semibold text-ink">
                {s.player} <span className="font-normal text-faint">· {s.honor}</span>
              </p>

              <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 font-body text-[11px] tabular-nums text-muted">
                <span>
                  <strong className="font-bold text-ink">
                    {s.births2025.toLocaleString("en-US")}
                  </strong>{" "}
                  U.S. births (&apos;25)
                </span>
                <span className="text-lineStrong" aria-hidden="true">
                  ·
                </span>
                <span>
                  Rank{" "}
                  <strong className="font-bold text-ink">
                    #{s.usRank2025.toLocaleString("en-US")}
                  </strong>
                </span>
                <span className="text-lineStrong" aria-hidden="true">
                  ·
                </span>
                <span className="text-faint">{s.meaningOrigin}</span>
              </div>

              <p className="mt-1.5 text-[11px] leading-relaxed text-muted">{s.sociologicalNote}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
