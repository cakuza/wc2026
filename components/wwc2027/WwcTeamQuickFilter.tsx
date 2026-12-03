"use client";

import { useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";

const QUICK_KEYS = [
  { key: "united-states", fallback: "USA" },
  { key: "england", fallback: "England" },
  { key: "brazil", fallback: "Brazil" },
  { key: "spain", fallback: "Spain" },
  { key: "canada", fallback: "Canada" },
  { key: "sweden", fallback: "Sweden" },
  { key: "netherlands", fallback: "Netherlands" },
  { key: "japan", fallback: "Japan" },
];

export function WwcTeamQuickFilter() {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const uefaKeyMap: Record<string, string> = {
      England: "england",
      Ukraine: "ukraine",
      Netherlands: "netherlands",
      Slovenia: "slovenia",
      Sweden: "sweden",
      Scotland: "scotland",
      Italy: "italy",
      Finland: "finland",
      Norway: "norway",
      Wales: "wales",
      Iceland: "iceland",
      Portugal: "portugal",
      Austria: "austria",
      Switzerland: "switzerland",
      "Republic of Ireland": "ireland",
      Poland: "poland",
    };

    const qualified = WWC2027_QUALIFIED_TEAMS.map((t) => {
      const localName = wwcCountryName(t.key, lang, t.name);
      return {
        id: `q-${t.key}`,
        name: localName,
        code: t.code,
        status: "qualified" as const,
        statusLabel: wwc.statusQualified,
        detail: t.note ? `${t.regionLabel} · ${t.note}` : `${t.regionLabel} (${t.confederation})`,
        searchText: `${t.name} ${localName} ${t.key} ${t.confederation} ${t.regionLabel} ${t.note ?? ""}`.toLowerCase(),
      };
    });

    const uefa = WWC2027_UEFA_PLAYOFF_TIES.flatMap((tie) => {
      const hk = uefaKeyMap[tie.homeSecondLeg] ?? tie.homeSecondLeg.toLowerCase();
      const ak = uefaKeyMap[tie.awaySecondLeg] ?? tie.awaySecondLeg.toLowerCase();
      const homeLocal = wwcCountryName(hk, lang, tie.homeSecondLeg);
      const awayLocal = wwcCountryName(ak, lang, tie.awaySecondLeg);
      return [
        {
          id: `uefa-${tie.id}-h`,
          name: homeLocal,
          code: tie.homeCode,
          status: "uefa_playoff" as const,
          statusLabel: wwc.statusUefaPlayoff,
          detail: `vs ${awayLocal} · ${wwc.uefaFirstLeg} ${tie.firstLegResult} · ${wwc.uefaSecondLeg} ${tie.secondLegDate}`,
          searchText: `${tie.homeSecondLeg} ${homeLocal} ${tie.awaySecondLeg} ${awayLocal} uefa europe playoff`.toLowerCase(),
        },
        {
          id: `uefa-${tie.id}-a`,
          name: awayLocal,
          code: tie.awayCode,
          status: "uefa_playoff" as const,
          statusLabel: wwc.statusUefaPlayoff,
          detail: `vs ${homeLocal} · ${wwc.uefaFirstLeg} ${tie.firstLegResult} · ${wwc.uefaSecondLeg} ${tie.secondLegDate}`,
          searchText: `${tie.awaySecondLeg} ${awayLocal} ${tie.homeSecondLeg} ${homeLocal} uefa europe playoff`.toLowerCase(),
        },
      ];
    });

    const globalPo = (WWC2027_CONFEDERATIONS.find((c) => c.id === "PLAYOFF")?.activeContenders ?? [])
      .filter((name) => !name.includes("UEFA"))
      .map((name) => {
        const clean = name.replace(/\s*\(.*?\)/g, "");
        return {
          id: `gp-${name}`,
          name: clean,
          code: undefined,
          status: "global_playoff" as const,
          statusLabel: wwc.statusGlobalPlayoff,
          detail: name.includes("final phase")
            ? "Feb–Mar 2027 Global Play-Off final phase (Dec 10 draw)"
            : "Rabat preliminary round through Dec 5 for Feb–Mar 2027 play-off",
          searchText: `${name} playoff global inter-confederation rabat`.toLowerCase(),
        };
      });

    return [...qualified, ...uefa, ...globalPo];
  }, [lang, wwc]);

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    const alias =
      trimmed === "usa" || trimmed === "uswnt" || trimmed === "abd" || trimmed === "eua" || trimmed === "ee. uu." || trimmed === "eeuu"
        ? "united states"
        : trimmed === "uk"
          ? "england"
          : trimmed;
    return entries
      .filter((entry) => entry.searchText.includes(alias) || entry.searchText.includes(trimmed))
      .slice(0, 8);
  }, [trimmed, entries]);

  return (
    <section
      aria-label={wwc.filterHeading}
      className="mt-7 rounded-xl border border-lineStrong bg-surface p-5 shadow-sm"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
            {wwc.filterHeading}
          </h2>
          <p className="mt-0.5 text-xs text-faint">{wwc.filterSub}</p>
        </div>
        <div className="relative w-full sm:w-80">
          <label htmlFor="wwc-team-search" className="sr-only">
            {wwc.filterHeading}
          </label>
          <input
            id="wwc-team-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={wwc.filterPlaceholder}
            className="w-full rounded-lg border border-lineStrong bg-surfaceRaised px-3.5 py-2.5 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-faint">
          {wwc.filterQuickCheck}
        </span>
        {QUICK_KEYS.map((pick) => {
          const display = pick.key === "united-states" && lang === "en" ? "USA" : wwcCountryName(pick.key, lang, pick.fallback);
          return (
            <button
              key={pick.key}
              type="button"
              onClick={() => setQuery(display)}
              className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wide text-muted transition hover:border-accent hover:text-ink"
            >
              {display}
            </button>
          );
        })}
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="ms-1 text-xs font-semibold text-accentText hover:underline"
          >
            {wwc.filterClear}
          </button>
        ) : null}
      </div>

      {trimmed ? (
        <div className="mt-4 space-y-2 border-t border-line pt-4">
          {matches.length === 0 ? (
            <p className="text-sm text-muted">{wwc.filterNoMatch(query.trim())}</p>
          ) : (
            matches.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surfaceRaised px-3.5 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  {item.code ? <Flag code={item.code} width={24} height={17} /> : null}
                  <div>
                    <p className="font-heading text-sm font-extrabold uppercase text-ink">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted">{item.detail}</p>
                  </div>
                </div>
                <span
                  className={`rounded-md border border-line bg-surface px-2.5 py-1 font-heading text-[11px] font-extrabold uppercase tracking-wider ${
                    item.status === "qualified" ? "wwc-status-ok" : "text-accentText"
                  }`}
                >
                  {item.statusLabel}
                </span>
              </div>
            ))
          )}
        </div>
      ) : null}
    </section>
  );
}
