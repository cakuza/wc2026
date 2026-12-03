"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/components/LanguageProvider";

export type CountdownPhase = "before" | "during" | "after";
type Parts = { days: number; hours: number; minutes: number; seconds: number };
type CountdownState = { phase: CountdownPhase; parts: Parts };

function diff(target: number): Parts {
  const ms = Math.max(0, target - Date.now());
  return {
    days: Math.floor(ms / 86400000),
    hours: Math.floor((ms / 3600000) % 24),
    minutes: Math.floor((ms / 60000) % 60),
    seconds: Math.floor((ms / 1000) % 60)
  };
}

function computeState(target: number | null): CountdownState {
  if (target === null || !Number.isFinite(target)) return { phase: "after", parts: diff(Date.now()) };
  return Date.now() < target ? { phase: "during", parts: diff(target) } : { phase: "after", parts: diff(target) };
}

/**
 * Phase-based countdown:
 *  - "before"  → counting down to the opening kickoff
 *  - "during"  → tournament is live, counting down to the final matchday
 *  - "after"   → tournament has concluded
 *
 * Computed from Date.now() on both server and client, so the initial render already
 * reflects the correct phase (no placeholder/zero state).
 */
export function useCountdown(targetIso: string | null): CountdownState {
  const target = targetIso ? Date.parse(targetIso) : null;
  const [state, setState] = useState<CountdownState>(() => computeState(target));
  useEffect(() => {
    setState(computeState(target));
    const id = setInterval(() => setState(computeState(target)), 1000);
    return () => clearInterval(id);
  }, [target]);
  return state;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function singularizeUnit(unit: string, count: number, lang: string): string {
  if (count !== 1) return unit;
  if (lang === "en") {
    if (unit === "Days") return "Day";
    if (unit === "Hours") return "Hour";
    if (unit === "Minutes") return "Minute";
    if (unit === "Seconds") return "Second";
  }
  if (lang === "es" || lang === "pt" || lang === "fr") {
    if (unit.endsWith("s")) return unit.slice(0, -1);
  }
  if (lang === "de") {
    if (unit === "Tage") return "Tag";
    if (unit === "Stunden") return "Stunde";
    if (unit === "Minuten") return "Minute";
    if (unit === "Sekunden") return "Sekunde";
  }
  return unit;
}

export function CountdownTimer({ target }: { target: string | null }) {
  const { t, lang } = useLang();
  const { parts } = useCountdown(target);
  const cells: { value: string; label: string }[] = [
    { value: pad(parts.days), label: singularizeUnit(t("cd_days"), parts.days, lang) },
    { value: pad(parts.hours), label: singularizeUnit(t("cd_hrs"), parts.hours, lang) },
    { value: pad(parts.minutes), label: singularizeUnit(t("cd_min"), parts.minutes, lang) },
    { value: pad(parts.seconds), label: singularizeUnit(t("cd_sec"), parts.seconds, lang) }
  ];

  return (
    /* suppressHydrationWarning: numbers tick immediately after hydration */
    <div className="flex gap-1 sm:gap-3" suppressHydrationWarning>
      {cells.map((c, i) => (
        <div key={i} className="flex-1 min-w-0 rounded-lg border border-line bg-surface px-1 py-0.5 text-center sm:py-2 sm:px-3 sm:min-w-[80px]">
          <div className="font-heading text-xl font-extrabold tabular-nums text-ink sm:text-4xl">{c.value}</div>
          <div className="mt-0.5 text-[10px] font-medium uppercase tracking-tight text-faint sm:text-xs">{c.label}</div>
        </div>
      ))}
    </div>
  );
}
