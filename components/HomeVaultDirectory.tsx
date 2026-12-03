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
    </div>
  );
}
