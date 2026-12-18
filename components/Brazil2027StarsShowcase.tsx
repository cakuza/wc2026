"use client";

import { useState } from "react";
import { Flag } from "@/components/Flag";

export type Brazil2027Star = {
  id: string;
  givenName: string;
  shirtLabel: string;
  player: string;
  country: string;
  flagCode: string;
  honor: string;
  births2025: number;
  usRank2025: number;
  trend10YrPct: number;
  highlightOrder: number;
  meaningOrigin: string;
  footballAndShirtNote: string;
  portrait: string;
  portraitPos?: string;
};

export const BRAZIL_2027_STARS: Brazil2027Star[] = [
  {
    id: "catalina",
    givenName: "Catalina",
    shirtLabel: "SHIRT: CATA",
    player: "Cata (Catalina) Coll",
    country: "Spain",
    flagCode: "es",
    honor: "Defending WC Champion",
    births2025: 2456,
    usRank2025: 111,
    trend10YrPct: 138,
    highlightOrder: 1,
    meaningOrigin: "Meaning: Spanish form of Katherine",
    footballAndShirtNote:
      "Echoes Brazilian shirt culture by wearing her short nickname CATA on Spain's goalkeeper jersey after seizing the gloves in the 2023 World Cup knockout rounds.",
    portrait: "/images/culture/cata-coll.jpg",
  },
  {
    id: "alexia",
    givenName: "Alexia",
    shirtLabel: "SHIRT: ALEXIA",
    player: "Alexia Putellas",
    country: "Spain",
    flagCode: "es",
    honor: "2× Ballon d'Or Winner",
    births2025: 239,
    usRank2025: 1040,
    trend10YrPct: -72,
    highlightOrder: 2,
    meaningOrigin: "Meaning: “Defender, helper” (Greek)",
    footballAndShirtNote:
      "Wears her given name ALEXIA — not surname Putellas — above #11 for Spain and Barcelona, making her Europe's most decorated first-name-on-shirt footballer.",
    portrait: "/images/culture/alexia-putellas.jpg",
    portraitPos: "object-top",
  },
  {
    id: "gabriela",
    givenName: "Gabriela",
    shirtLabel: "SHIRT: GABI PORTILHO",
    player: "Gabi (Gabriela) Portilho",
    country: "Brazil",
    flagCode: "br",
    honor: "2027 Host Nation",
    births2025: 961,
    usRank2025: 317,
    trend10YrPct: -23,
    highlightOrder: 3,
    meaningOrigin: "Meaning: “God is my strength” (Portuguese / Hebrew)",
    footballAndShirtNote:
      "Carries Brazil's affectionate diminutive GABI onto the host nation's shirt after scoring knockout goals against France and world champions Spain en route to 2024 Olympic silver.",
    portrait: "/images/culture/gabi-portilho.jpg",
  },
  {
    id: "ada",
    givenName: "Ada",
    shirtLabel: "SHIRT: HEGERBERG",
    player: "Ada Hegerberg",
    country: "Norway",
    flagCode: "no",
    honor: "1st Women's Ballon d'Or",
    births2025: 1401,
    usRank2025: 219,
    trend10YrPct: 45,
    highlightOrder: 4,
    meaningOrigin: "Meaning: “Noble” (Germanic / Hebrew)",
    footballAndShirtNote:
      "Inaugural Women's Ballon d'Or winner and all-time UWCL top scorer; leads Norway while three-letter Ada rises 45% over ten years across U.S. birth certificates.",
    portrait: "/images/culture/ada-hegerberg.jpg",
  },
  {
    id: "naomi",
    givenName: "Naomi",
    shirtLabel: "SHIRT: GIRMA",
    player: "Naomi Girma",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 4644,
    usRank2025: 47,
    trend10YrPct: 22,
    highlightOrder: 5,
    meaningOrigin: "Meaning: “Pleasantness” (Hebrew)",
    footballAndShirtNote:
      "Born in California to Ethiopian parents, America's backline anchor heads toward Brazil 2027 while her given name climbs 22% over the past decade into the U.S. top 50.",
    portrait: "/images/culture/naomi-girma.jpg",
  },
  {
    id: "sophia",
    givenName: "Sophia",
    shirtLabel: "SHIRT: WILSON",
    player: "Sophia Wilson (née Smith)",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 12561,
    usRank2025: 5,
    trend10YrPct: -22,
    highlightOrder: 6,
    meaningOrigin: "Meaning: “Wisdom, skill” (Greek)",
    footballAndShirtNote:
      "Switched her U.S. jersey name from SMITH to WILSON in 2025 after firing the 'Triple Espresso' attack to Olympic gold; carries a longtime top-5 U.S. baby name into Brazil 2027.",
    portrait: "/images/culture/sophia-wilson.jpg",
  },
  {
    id: "chloe",
    givenName: "Chloe",
    shirtLabel: "SHIRT: KELLY",
    player: "Chloe Kelly",
    country: "England",
    flagCode: "gb-eng",
    honor: "Euro Final Winner",
    births2025: 6203,
    usRank2025: 23,
    trend10YrPct: -17,
    highlightOrder: 7,
    meaningOrigin: "Meaning: “Green shoot, blooming” (Ancient Greek)",
    footballAndShirtNote:
      "Scored England's Euro 2022 extra-time Final winner and 2023 World Cup shootout decider — keeping a two-decade English-speaking top-25 name at the center of Lionesses moments.",
    portrait: "/images/culture/chloe-kelly.jpg",
    portraitPos: "object-top",
  },
  {
    id: "trinity",
    givenName: "Trinity",
    shirtLabel: "SHIRT: RODMAN",
    player: "Trinity Rodman",
    country: "United States",
    flagCode: "us",
    honor: "2024 Olympic Gold",
    births2025: 725,
    usRank2025: 428,
    trend10YrPct: -68,
    highlightOrder: 8,
    meaningOrigin: "Meaning: “Triad, group of three” (English / Latin)",
    footballAndShirtNote:
      "Turned a famous basketball surname on her back into her own football signature with three goals at the 2024 Paris Olympics — including an extra-time quarterfinal winner vs. Japan.",
    portrait: "/images/culture/trinity-rodman.jpg",
  },
  {
    id: "linda",
    givenName: "Linda",
    shirtLabel: "SHIRT: L. CAICEDO",
    player: "Linda Caicedo",
    country: "Colombia",
    flagCode: "co",
    honor: "2023 Goal of the Tournament",
    births2025: 294,
    usRank2025: 902,
    trend10YrPct: -34,
    highlightOrder: 9,
    meaningOrigin: "Meaning: “Pretty, beautiful” (Spanish) / “tender” (Germanic)",
    footballAndShirtNote:
      "Scored at the U-17, U-20, and senior World Cups within twelve months — capped by her solo winner vs. Germany — making her first name instant shorthand across South American football.",
    portrait: "/images/culture/linda-caicedo.jpg",
  },
  {
    id: "hinata",
    givenName: "Hinata",
    shirtLabel: "SHIRT: MIYAZAWA",
    player: "Hinata Miyazawa",
    country: "Japan",
    flagCode: "jp",
    honor: "2023 WC Golden Boot",
    births2025: 24,
    usRank2025: 5302,
    trend10YrPct: 4,
    highlightOrder: 10,
    meaningOrigin: "Meaning: Often “sunny place / toward the sun” — 日向 (Japanese)",
    footballAndShirtNote:
      "Won the 2023 Women's World Cup Golden Boot with five counter-attacking goals; a widely chosen modern given name in Japan that remains rare outside East Asia.",
    portrait: "/images/culture/hinata-miyazawa.jpg",
  },
];

type SortMode = "highlights" | "popular" | "rising" | "rare";

function renderRightPill(star: Brazil2027Star) {
  if (star.births2025 < 50) {
    return (
      <span className="rounded-md bg-surfaceRaised px-2 py-0.5 font-body text-[11px] font-bold tabular-nums text-muted">
        Rare in U.S. · 24/yr
      </span>
    );
  }
  if (star.trend10YrPct > 0) {
    return (
      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-body text-[11px] font-bold tabular-nums wwc-emerald-text">
        +{star.trend10YrPct}% U.S. 10-yr
      </span>
    );
  }
  return null;
}

export function Brazil2027StarsShowcase() {
  const [sortMode, setSortMode] = useState<SortMode>("highlights");
  const [showAll, setShowAll] = useState(false);

  const sorted = [...BRAZIL_2027_STARS].sort((a, b) => {
    if (sortMode === "popular") return b.births2025 - a.births2025;
    if (sortMode === "rising") return b.trend10YrPct - a.trend10YrPct;
    if (sortMode === "rare") return a.births2025 - b.births2025;
    return a.highlightOrder - b.highlightOrder;
  });

  const controls: { id: SortMode; label: string }[] = [
    { id: "highlights", label: "Shirt & Rising Picks" },
    { id: "popular", label: "Most U.S. Births ('25)" },
    { id: "rising", label: "Fastest 10-Yr Rise" },
    { id: "rare", label: "Rarest in U.S. First" },
  ];

  function handleTabSelect(mode: SortMode) {
    setSortMode(mode);
    if (mode !== "highlights") {
      setShowAll(true);
    }
  }

  return (
    <div className="mt-6 rounded-xl border border-line bg-surface p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.2em]">
            Brazil 2027 Name Almanac · 10 Active Stars · 7 Nations
          </p>
          <h3 className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl">
            Shirt Names, Nicknames &amp; Name Meanings Heading Into Brazil 2027
          </h3>
        </div>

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
                onClick={() => handleTabSelect(tab.id)}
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
        First-name and diminutive jersey culture carries directly into the 2027 field — led by
        Spain&apos;s <strong className="text-ink">CATA</strong> and{" "}
        <strong className="text-ink">ALEXIA</strong> alongside host Brazil&apos;s{" "}
        <strong className="text-ink">GABI PORTILHO</strong>. Below are four headline shirt-and-trend
        picks first, with all ten contending stars (including surname-shirt icons{" "}
        <strong className="text-ink">Sophia Wilson</strong>,{" "}
        <strong className="text-ink">Chloe Kelly</strong>,{" "}
        <strong className="text-ink">Naomi Girma</strong>,{" "}
        <strong className="text-ink">Trinity Rodman</strong>,{" "}
        <strong className="text-ink">Linda Caicedo</strong>, and{" "}
        <strong className="text-ink">Hinata Miyazawa</strong>) expandable in one click.
      </p>

      {/* All 10 cards stay in SSR HTML for crawlability; cards 5–10 toggle cleanly via CSS */}
      <div className="mt-5 grid gap-3.5 sm:grid-cols-2">
        {sorted.map((s, idx) => {
          const hiddenCompact = !showAll && idx >= 4;
          return (
            <article
              key={s.id}
              className={`${
                hiddenCompact ? "hidden" : "flex"
              } items-start gap-3.5 rounded-xl border border-line bg-canvas/55 p-3.5 transition hover:border-lineStrong sm:p-4`}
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
                  <div className="flex flex-wrap items-center gap-2">
                    <Flag code={s.flagCode} name={`${s.country} flag`} width={18} height={13} />
                    <h4 className="font-heading text-base font-black uppercase tracking-wide text-ink sm:text-lg">
                      {s.givenName}
                    </h4>
                    <span className="rounded border border-line bg-canvas/80 px-1.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-muted">
                      {s.shirtLabel}
                    </span>
                  </div>
                  {renderRightPill(s)}
                </div>

                <p className="mt-0.5 text-xs font-semibold text-ink">
                  {s.player} <span className="font-normal text-faint">· {s.honor}</span>
                </p>

                <p className="mt-1.5 text-[11px] font-medium text-amber-300/90 [html[data-theme=light]_&]:text-amber-800">
                  {s.meaningOrigin}
                </p>
                <p className="mt-0.5 font-body text-[11px] tabular-nums text-faint">
                  2025 U.S. baby-girl rank:{" "}
                  <strong className="font-bold text-ink">
                    #{s.usRank2025.toLocaleString("en-US")}
                  </strong>{" "}
                  · {s.births2025.toLocaleString("en-US")} births
                </p>

                <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                  {s.footballAndShirtNote}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Zero-Fatigue Expand / Collapse Toggle */}
      <div className="mt-4 flex justify-center">
        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-lg border border-lineStrong bg-canvas/70 px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-sky-400 hover:bg-hover"
        >
          <span>
            {showAll
              ? "Show 4 featured shirt & rising picks"
              : "Show all 10 Brazil 2027 stars & name meanings (+6 more)"}
          </span>
          <span aria-hidden="true">{showAll ? "▴" : "▾"}</span>
        </button>
      </div>
    </div>
  );
}
