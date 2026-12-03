"use client";

import Link from "next/link";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";

/**
 * Above-the-fold hybrid homepage banner promoting the upcoming
 * 2027 FIFA Women's World Cup (Brazil) with subtle emerald-gold atmosphere,
 * full 8-language support, and a clean chapter divider above the 2026 Vault.
 */
export function HomeWwcSpotlight() {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);

  return (
    <>
      <section
        aria-labelledby="wwc2027-spotlight-heading"
        className="relative overflow-hidden border-b border-line bg-surface"
      >
        <div className="wwc-brazil-stripe" aria-hidden="true" />
        <div className="wwc-hero-atmosphere pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="relative mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-9">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded bg-accent px-2.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-onAccent">
                  {wwc.spotBadge}
                </span>
                <span className="wwc-emerald-text inline-flex items-center gap-1.5 font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
                  <Flag code="br" width={20} height={14} />
                  {wwc.spotMeta}
                </span>
              </div>

              <h2
                id="wwc2027-spotlight-heading"
                className="mt-2.5 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]"
              >
                {wwc.spotTitle}
              </h2>

              <p className="mt-2.5 max-w-[65ch] text-[15px] leading-[1.6] text-muted">
                {wwc.spotDesc(confirmedCount, WWC2027_META.totalTeams)}
              </p>

              {/* Qualification progress bar */}
              <div className="mt-4 max-w-md">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-faint">
                  <span>{wwc.spotProgressLabel}</span>
                  <span className="font-heading text-xs font-extrabold text-ink tabular-nums">
                    {wwc.spotProgressCount(confirmedCount, WWC2027_META.totalTeams, pct)}
                  </span>
                </div>
                <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surfaceSubtle">
                  <div
                    className="wwc-progress-fill h-full rounded-full transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                <Link
                  href="/womens-world-cup-2027"
                  className="rounded-lg bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent shadow-sm transition hover:opacity-90"
                >
                  {wwc.spotCtaHub}
                </Link>
                <Link
                  href="/womens-world-cup-2027/draw"
                  className="rounded-lg border border-lineStrong bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
                >
                  {wwc.spotCtaDraw}
                </Link>
                <Link
                  href="/womens-world-cup-2027/teams"
                  className="rounded-lg border border-line bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
                >
                  {wwc.spotCtaTeams(confirmedCount, WWC2027_META.totalTeams)}
                </Link>
                <Link
                  href="/womens-world-cup-2027/stadiums"
                  className="px-2 py-2 font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
                >
                  {wwc.spotCtaStadiums}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4">
              <WwcCountdown
                dateIso={WWC2027_META.drawDateIso}
                timeLocal={WWC2027_META.drawTimeBrt}
                eventTimeZone={WWC2027_META.hostTimeZone}
                utcIso={WWC2027_META.drawUtcIso}
                fallbackDateLabel="Dec 11, 2026 · 1:30 PM BRT"
                label={wwc.spotCdLabel}
                expiredLabel={wwc.spotCdExpired}
                compact
              />
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-line bg-surfaceSubtle px-4 py-2.5 text-center">
        <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.22em] text-faint">
          {wwc.spotVaultDivider}
        </p>
      </div>
    </>
  );
}
