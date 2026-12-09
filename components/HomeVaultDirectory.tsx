"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { getVaultHomeCopy } from "@/lib/wwc2027/interactiveI18n";

export function HomeVaultDirectory({
  championKey,
  runnerUpKey,
  championFallback,
  runnerUpFallback,
  finalScore,
}: {
  championKey: string;
  runnerUpKey: string;
  championFallback: string;
  runnerUpFallback: string;
  finalScore: { homeScore: number; awayScore: number } | null;
}) {
  const { lang, country } = useLang();
  const vault = getVaultHomeCopy(lang);
  const champLabel = championKey ? country(championKey) : championFallback;
  const runnerLabel = runnerUpKey ? country(runnerUpKey) : runnerUpFallback;

  const links = [
    { href: "/world-cup-2026", label: vault.dirHub },
    {
      href: "/matches/match-104",
      label: finalScore
        ? vault.dirFinalLabel(champLabel, finalScore.homeScore, finalScore.awayScore, runnerLabel)
        : vault.dirFinalFallback,
    },
    { href: "/world-cup-2026/results", label: vault.dirFullResults },
    { href: "/bracket", label: vault.dirBracket },
    { href: "/stats", label: vault.dirStats },
    { href: "/stats/top-scorers", label: vault.dirTopScorers },
    { href: "/teams", label: vault.dirTeams },
    { href: "/groups", label: vault.dirGroups },
    { href: "/schedule", label: vault.dirSchedule },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-8">
      <h2 className="mb-3 font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
        {vault.vaultDirectoryHeading}
      </h2>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-md border border-line bg-surface px-4 py-3 text-center font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
          >
            {link.label}
          </Link>
        ))}
      </div>
      {lang === "en" && (
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md border border-line bg-surface/80 px-4 py-2.5 text-xs">
          <span className="text-muted">
            <strong className="font-heading uppercase tracking-wide text-ink">Data Feature:</strong>{" "}
            How World Cup stars from Pelé and Mia Hamm to Mbappé and Aitana reshape baby-naming records.
          </span>
          <Link
            href="/world-cup-iconic-names-and-culture"
            className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
          >
            Read Naming Culture Guide →
          </Link>
        </div>
      )}
    </div>
  );
}
