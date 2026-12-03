"use client";

import { useMemo, useState } from "react";
import { Flag } from "@/components/Flag";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";

interface SearchableEntry {
  id: string;
  name: string;
  code?: string;
  status: "qualified" | "uefa_playoff" | "global_playoff";
  statusLabel: string;
  detail: string;
  searchText: string;
}

const ALL_ENTRIES: SearchableEntry[] = [
  ...WWC2027_QUALIFIED_TEAMS.map((t) => ({
    id: `q-${t.key}`,
    name: t.name,
    code: t.code,
    status: "qualified" as const,
    statusLabel: "Qualified",
    detail: t.note ? `${t.regionLabel} · ${t.note}` : `${t.regionLabel} (${t.confederation})`,
    searchText: `${t.name} ${t.key} ${t.confederation} ${t.regionLabel} ${t.note ?? ""}`.toLowerCase(),
  })),
  ...WWC2027_UEFA_PLAYOFF_TIES.flatMap((tie) => [
    {
      id: `uefa-${tie.id}-h`,
      name: tie.homeSecondLeg,
      code: tie.homeCode,
      status: "uefa_playoff" as const,
      statusLabel: "Dec 5 UEFA Play-Off",
      detail: `vs ${tie.awaySecondLeg} · 1st leg: ${tie.firstLegResult} · 2nd leg: ${tie.secondLegDate}`,
      searchText: `${tie.homeSecondLeg} ${tie.awaySecondLeg} uefa europe playoff`.toLowerCase(),
    },
    {
      id: `uefa-${tie.id}-a`,
      name: tie.awaySecondLeg,
      code: tie.awayCode,
      status: "uefa_playoff" as const,
      statusLabel: "Dec 5 UEFA Play-Off",
      detail: `at ${tie.homeSecondLeg} · 1st leg: ${tie.firstLegResult} · 2nd leg: ${tie.secondLegDate}`,
      searchText: `${tie.awaySecondLeg} ${tie.homeSecondLeg} uefa europe playoff`.toLowerCase(),
    },
  ]),
  ...(WWC2027_CONFEDERATIONS.find((c) => c.id === "PLAYOFF")?.activeContenders ?? [])
    .filter((name) => !name.includes("UEFA"))
    .map((name) => ({
      id: `gp-${name}`,
      name: name.replace(/\s*\(.*?\)/g, ""),
      status: "global_playoff" as const,
      statusLabel: "Global Play-Offs",
      detail: name.includes("final phase")
        ? "Qualified for Feb–Mar 2027 Global Play-Off final phase (Dec 10 draw)"
        : "Competing in Rabat preliminary round through Dec 5 for a Feb–Mar 2027 play-off spot",
      searchText: `${name} playoff global inter-confederation rabat`.toLowerCase(),
    })),
];

const QUICK_PICKS = ["USA", "England", "Brazil", "Spain", "Canada", "Sweden", "Netherlands", "Japan"];

export function WwcTeamQuickFilter() {
  const [query, setQuery] = useState("");

  const trimmed = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!trimmed) return [];
    const alias = trimmed === "usa" || trimmed === "uswnt" ? "united states" : trimmed === "uk" ? "england" : trimmed;
    return ALL_ENTRIES.filter((entry) => entry.searchText.includes(alias) || entry.name.toLowerCase().includes(alias)).slice(0, 8);
  }, [trimmed]);

  return (
    <section
      aria-label="Check your country's 2027 qualification status"
      className="mt-6 rounded-xl border border-line bg-surface p-4 sm:p-5"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
            Check Your Country&apos;s Status
          </h2>
          <p className="text-xs text-faint">
            Search any confirmed nation, Dec 5 UEFA play-off team, or global play-off contender.
          </p>
        </div>
        <div className="relative w-full sm:w-72">
          <label htmlFor="wwc-team-search" className="sr-only">
            Search country name
          </label>
          <input
            id="wwc-team-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. England, USA, Sweden, Spain..."
            className="w-full rounded-lg border border-lineStrong bg-surfaceRaised px-3.5 py-2 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold uppercase tracking-wider text-faint">Quick check:</span>
        {QUICK_PICKS.map((pick) => (
          <button
            key={pick}
            type="button"
            onClick={() => setQuery(pick)}
            className="rounded-md border border-line bg-surfaceRaised px-2 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wide text-muted transition hover:border-accent hover:text-ink"
          >
            {pick}
          </button>
        ))}
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="ml-1 text-[11px] font-semibold text-accentText hover:underline"
          >
            Clear
          </button>
        ) : null}
      </div>

      {trimmed ? (
        <div className="mt-3 space-y-2 border-t border-line pt-3">
          {matches.length === 0 ? (
            <p className="text-sm text-muted">
              No active 2027 qualifier or play-off contender matched &ldquo;{query.trim()}&rdquo;.
            </p>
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
