"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { extractLangFromPathname, localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

interface CalcTie {
  id: string;
  favKey: string;
  favName: string;
  favAbbr: string;
  favCode: string;
  favRank: number;
  dogKey: string;
  dogName: string;
  dogAbbr: string;
  dogCode: string;
  dogRank: number;
  firstLeg: string;
}

const CALC_TIES: CalcTie[] = [
  { id: "eng-ukr", favKey: "england", favName: "England", favAbbr: "ENG", favCode: "gb-eng", favRank: 4, dogKey: "ukraine", dogName: "Ukraine", dogAbbr: "UKR", dogCode: "ua", dogRank: 34, firstLeg: "0–4" },
  { id: "swe-sco", favKey: "sweden", favName: "Sweden", favAbbr: "SWE", favCode: "se", favRank: 5, dogKey: "scotland", dogName: "Scotland", dogAbbr: "SCO", dogCode: "gb-sct", dogRank: 24, firstLeg: "0–2" },
  { id: "ned-svn", favKey: "netherlands", favName: "Netherlands", favAbbr: "NED", favCode: "nl", favRank: 11, dogKey: "slovenia", dogName: "Slovenia", dogAbbr: "SVN", dogCode: "si", dogRank: 40, firstLeg: "1–4" },
  { id: "ita-fin", favKey: "italy", favName: "Italy", favAbbr: "ITA", favCode: "it", favRank: 13, dogKey: "finland", dogName: "Finland", dogAbbr: "FIN", dogCode: "fi", dogRank: 26, firstLeg: "0–1" },
  { id: "nor-wal", favKey: "norway", favName: "Norway", favAbbr: "NOR", favCode: "no", favRank: 15, dogKey: "wales", dogName: "Wales", dogAbbr: "WAL", dogCode: "gb-wls", dogRank: 29, firstLeg: "1–2" },
  { id: "isl-por", favKey: "iceland", favName: "Iceland", favAbbr: "ISL", favCode: "is", favRank: 16, dogKey: "portugal", dogName: "Portugal", dogAbbr: "POR", dogCode: "pt", dogRank: 22, firstLeg: "1–2" },
  { id: "aut-sui", favKey: "austria", favName: "Austria", favAbbr: "AUT", favCode: "at", favRank: 18, dogKey: "switzerland", dogName: "Switzerland", dogAbbr: "SUI", dogCode: "ch", dogRank: 23, firstLeg: "0–1" },
  { id: "irl-pol", favKey: "ireland", favName: "Republic of Ireland", favAbbr: "IRL", favCode: "ie", favRank: 25, dogKey: "poland", dogName: "Poland", dogAbbr: "POL", dogCode: "pl", dogRank: 28, firstLeg: "0–1" },
];

interface ConfirmedRankedTeam {
  key: string;
  name: string;
  code: string;
  rank: number;
  isHost?: boolean;
}

const CONFIRMED_TOP_CANDIDATES: ConfirmedRankedTeam[] = [
  { key: "brazil", name: "Brazil", code: "br", rank: 7, isHost: true },
  { key: "spain", name: "Spain", code: "es", rank: 1 },
  { key: "united-states", name: "United States", code: "us", rank: 2 },
  { key: "germany", name: "Germany", code: "de", rank: 3 },
  { key: "japan", name: "Japan", code: "jp", rank: 6 },
  { key: "france", name: "France", code: "fr", rank: 8 },
  { key: "canada", name: "Canada", code: "ca", rank: 9 },
  { key: "north-korea", name: "North Korea", code: "kp", rank: 10 },
  { key: "denmark", name: "Denmark", code: "dk", rank: 12 },
  { key: "australia", name: "Australia", code: "au", rank: 14 },
];

const DEFAULT_POT1_KEYS = new Set([
  "brazil",
  "spain",
  "united-states",
  "germany",
  "england",
  "sweden",
  "japan",
  "france",
]);

export function WwcUefaPotCalculator() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const drawSimHref = `${routeLang ? localizedWwcHref("/womens-world-cup-2027/draw", routeLang) : "/womens-world-cup-2027/draw"}#draw-simulator`;
  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const firstLegShort = wwc.uefaFirstLeg.replace(/\s*\([^)]*\)/g, "").replace(/:$/, "");
  // Map of tieId -> true when underdog pulls off the upset
  const [upsets, setUpsets] = useState<Record<string, boolean>>({});

  const toggleTie = (id: string) => {
    setUpsets((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activePreset: "chalk" | "sweden" | "chaos" | "custom" = useMemo(() => {
    const upsetIds = Object.entries(upsets)
      .filter(([, v]) => Boolean(v))
      .map(([k]) => k)
      .sort()
      .join(",");
    if (upsetIds === "") return "chalk";
    if (upsetIds === "swe-sco") return "sweden";
    if (upsetIds === "eng-ukr,swe-sco") return "chaos";
    return "custom";
  }, [upsets]);

  const applyPreset = (mode: "chalk" | "sweden" | "chaos") => {
    if (mode === "chalk") setUpsets({});
    else if (mode === "sweden") setUpsets({ "swe-sco": true });
    else setUpsets({ "eng-ukr": true, "swe-sco": true });
  };

  const { direct7, eighthGlobal, pot1 } = useMemo(() => {
    const winners = CALC_TIES.map((tie) => {
      const isUpset = Boolean(upsets[tie.id]);
      return isUpset
        ? { key: tie.dogKey, name: tie.dogName, code: tie.dogCode, rank: tie.dogRank, isUpset: true }
        : { key: tie.favKey, name: tie.favName, code: tie.favCode, rank: tie.favRank, isUpset: false };
    }).sort((a, b) => a.rank - b.rank);

    const direct = winners.slice(0, 7);
    const eighth = winners[7];

    // Recalculate Pot 1: Host Brazil + Top 7 ranked qualifiers among confirmed + 7 direct UEFA winners
    const host = CONFIRMED_TOP_CANDIDATES.find((t) => t.isHost)!;
    const pool = [
      ...CONFIRMED_TOP_CANDIDATES.filter((t) => !t.isHost).map((t) => ({ ...t, promoted: !DEFAULT_POT1_KEYS.has(t.key) })),
      ...direct.map((t) => ({ key: t.key, name: t.name, code: t.code, rank: t.rank, promoted: !DEFAULT_POT1_KEYS.has(t.key) })),
    ].sort((a, b) => a.rank - b.rank);

    const top7 = pool.slice(0, 7);
    return {
      direct7: direct,
      eighthGlobal: eighth,
      pot1: [{ ...host, promoted: false }, ...top7],
    };
  }, [upsets]);

  return (
    <section
      id="pot-shift-calculator"
      aria-labelledby="pot-calc-heading"
      className="mt-8 overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface"
    >
      <div className="border-b border-line bg-surfaceRaised px-5 py-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.18em]">
              {ui.calcEyebrow}
            </p>
            <h2
              id="pot-calc-heading"
              className="mt-1 font-heading text-xl font-black uppercase tracking-wide text-ink sm:text-2xl"
            >
              {ui.calcTitle}
            </h2>
            <p className="mt-1 max-w-[68ch] text-xs leading-[1.6] text-muted sm:text-[13px]">
              {ui.calcSub}
            </p>
          </div>
          <Link
            href={drawSimHref}
            className="shrink-0 rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {ui.calcLaunchSimCta}
          </Link>
        </div>

        {/* One-click scenario presets */}
        <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
          {(
            [
              { mode: "chalk", testId: "calc-preset-chalk", label: ui.calcPresetChalk },
              { mode: "sweden", testId: "calc-preset-sweden", label: ui.calcPresetUpset },
              { mode: "chaos", testId: "calc-preset-chaos", label: ui.calcPresetChaos },
            ] as const
          ).map((btn) => {
            const selected = activePreset === btn.mode;
            return (
              <button
                key={btn.mode}
                type="button"
                aria-pressed={selected}
                data-testid={btn.testId}
                onClick={() => applyPreset(btn.mode)}
                className={`rounded border px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider transition ${
                  selected
                    ? "border-accent bg-accent/15 text-ink"
                    : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-12">
        {/* Left: 8 Interactive Toggle Ties */}
        <div className="border-b border-line p-4 sm:p-5 lg:col-span-7 lg:border-b-0 lg:border-e">
          <div className="grid gap-2 sm:grid-cols-2">
            {CALC_TIES.map((tie) => {
              const isUpset = Boolean(upsets[tie.id]);
              const favLabel = wwcCountryName(tie.favKey, lang, tie.favName);
              const dogLabel = wwcCountryName(tie.dogKey, lang, tie.dogName);
              return (
                <div
                  key={tie.id}
                  className="rounded-md border border-line bg-surfaceRaised p-2.5"
                >
                  <div className="mb-1.5 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-faint">
                    <span>{firstLegShort}: {tie.dogAbbr} {tie.firstLeg} {tie.favAbbr}</span>
                    <span className={isUpset ? "text-accentText" : "wwc-emerald-text"}>
                      {isUpset ? ui.calcUpsetBadge : ui.calcFavoriteBadge}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      data-testid={`calc-fav-${tie.id}`}
                      aria-pressed={!isUpset}
                      onClick={() => {
                        if (isUpset) toggleTie(tie.id);
                      }}
                      className={`flex items-center gap-1.5 rounded border px-2 py-1.5 text-start font-heading text-[11px] font-extrabold uppercase transition ${
                        !isUpset
                          ? "border-accent bg-accent text-onAccent"
                          : "border-line bg-surface text-muted hover:text-ink"
                      }`}
                    >
                      <Flag code={tie.favCode} width={15} height={10} />
                      <span className="truncate">{favLabel}</span>
                      <span className="ms-auto text-[9px] opacity-80">#{tie.favRank}</span>
                    </button>
                    <button
                      type="button"
                      data-testid={`calc-dog-${tie.id}`}
                      aria-pressed={isUpset}
                      onClick={() => {
                        if (!isUpset) toggleTie(tie.id);
                      }}
                      className={`flex items-center gap-1.5 rounded border px-2 py-1.5 text-start font-heading text-[11px] font-extrabold uppercase transition ${
                        isUpset
                          ? "border-accent bg-accent text-onAccent"
                          : "border-line bg-surface text-muted hover:text-ink"
                      }`}
                    >
                      <Flag code={tie.dogCode} width={15} height={10} />
                      <span className="truncate">{dogLabel}</span>
                      <span className="ms-auto text-[9px] opacity-80">#{tie.dogRank}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Pot 1 + Direct 7 vs 8th Global Play-Off Output */}
        <div className="space-y-4 p-4 sm:p-5 lg:col-span-5">
          <div>
            <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
              {ui.calcPot1Heading}
            </h3>
            <ol data-testid="calc-pot1-list" className="mt-2 space-y-1.5">
              {pot1.map((team, idx) => (
                <li
                  key={team.key}
                  className={`flex items-center justify-between gap-2 rounded-md border px-3 py-1.5 text-xs ${
                    team.promoted
                      ? "border-accent bg-surfaceRaised"
                      : "border-line bg-surface"
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-2 font-heading font-extrabold uppercase text-ink">
                    <span className="w-4 text-[10px] font-bold text-faint tabular-nums">
                      {idx === 0 ? "A1" : idx + 1}
                    </span>
                    <Flag code={team.code} width={18} height={12} />
                    <span className="truncate">{wwcCountryName(team.key, lang, team.name)}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    {team.promoted ? (
                      <span className="font-heading text-[10px] font-extrabold uppercase text-accentText">
                        {ui.calcPromotedBadge}
                      </span>
                    ) : null}
                    <span className="font-heading text-[10px] font-bold text-faint tabular-nums">
                      #{team.rank}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5 text-xs">
            <p className="font-heading text-[10px] font-extrabold uppercase tracking-wider text-faint">
              {ui.calcGlobal8thLabel}
            </p>
            <p
              data-testid="calc-8th-winner"
              className="mt-1 flex items-center gap-2 font-heading text-sm font-black uppercase text-accentText"
            >
              <Flag code={eighthGlobal.code} width={18} height={12} />
              <span>{wwcCountryName(eighthGlobal.key, lang, eighthGlobal.name)}</span>
              <span className="ms-auto text-xs text-faint tabular-nums">#{eighthGlobal.rank}</span>
            </p>
            <p className="mt-2 border-t border-line pt-2 text-[11px] text-muted">
              <strong className="text-ink">{ui.calcDirect7Label}:</strong>{" "}
              {direct7.map((t) => wwcCountryName(t.key, lang, t.name)).join(" · ")}
            </p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-faint">
              {ui.calcUefaRankFootnote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
