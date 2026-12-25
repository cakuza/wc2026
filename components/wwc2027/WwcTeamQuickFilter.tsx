"use client";

import { useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_QUALIFIED_TEAMS,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import {
  getLocalizedConfederation,
  getLocalizedRegionLabel,
  getLocalizedTeamNote,
  localizePlayoffContender,
} from "@/lib/wwc2027/localizedData";

function normalizeSearch(value: string): string {
  return value
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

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

const GLOBAL_PO_META: Record<string, { code: string; confed: string }> = {
  Austria: { code: "at", confed: "UEFA" },
  "El Salvador": { code: "sv", confed: "CONCACAF" },
  Ghana: { code: "gh", confed: "CAF" },
  Haiti: { code: "ht", confed: "CONCACAF" },
  "South Africa": { code: "za", confed: "CAF" },
  Venezuela: { code: "ve", confed: "CONMEBOL" },
};

export function WwcTeamQuickFilter() {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const [query, setQuery] = useState("");

  const entries = useMemo(() => {
    const qualified = WWC2027_QUALIFIED_TEAMS.map((t) => {
      const localName = wwcCountryName(t.key, lang, t.name);
      const localRegion = getLocalizedRegionLabel(t.regionLabel, lang);
      const localNote = getLocalizedTeamNote(t.note, lang);
      return {
        id: `q-${t.key}`,
        name: localName,
        code: t.code,
        status: "qualified" as const,
        statusLabel: wwc.statusQualified,
        detail: localNote ? `${localRegion} · ${localNote}` : `${localRegion} (${t.confederation})`,
        searchText: normalizeSearch(`${t.name} ${localName} ${t.key} ${t.confederation} ${t.regionLabel} ${localRegion} ${t.note ?? ""}`),
      };
    });

    const rawPlayoffConf = WWC2027_CONFEDERATIONS.find((c) => c.id === "PLAYOFF");
    const localizedPlayoffConf = rawPlayoffConf ? getLocalizedConfederation(rawPlayoffConf, lang) : null;
    const playoffDateLabel = localizedPlayoffConf?.decisionDateLabel ?? "Feb 26, 2027 · Rabat";

    const globalPo = (rawPlayoffConf?.activeContenders ?? [])
      .map((name) => {
        const localized = localizePlayoffContender(name, lang);
        const meta = GLOBAL_PO_META[name];
        return {
          id: `gp-${name}`,
          name: localized,
          code: meta?.code,
          status: "global_playoff" as const,
          statusLabel: wwc.statusGlobalPlayoff,
          detail: meta ? `${meta.confed} · ${playoffDateLabel}` : playoffDateLabel,
          searchText: normalizeSearch(`${name} ${localized} ${meta?.confed ?? ""} playoff global inter-confederation rabat morocco`),
        };
      });

    return [...qualified, ...globalPo];
  }, [lang, wwc]);

  const trimmed = normalizeSearch(query.trim());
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
      className="mt-7 rounded-lg border border-lineStrong bg-surface p-5"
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
