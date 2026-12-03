"use client";

import Link from "next/link";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import {
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";

const RAIL_UEFA_MAP: Record<string, string> = {
  England: "england",
  Ukraine: "ukraine",
  Netherlands: "netherlands",
  Slovenia: "slovenia",
  Sweden: "sweden",
  Scotland: "scotland",
  Italy: "italy",
  Finland: "finland",
};

/**
 * Active-first 2027 FIFA Women's World Cup (Brazil) lead desk on the homepage.
 * Leads with editorial Maracanã photography, Rio Dec 11 Draw countdown,
 * 22/32 qualification progress, Draw Simulator CTA, and Dec 5 UEFA Play-Off wire.
 */
export function HomeWwcSpotlight() {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);
  const featuredTies = WWC2027_UEFA_PLAYOFF_TIES.slice(0, 4);
  const maracana = WWC2027_STADIUMS[0];

  return (
    <div className="space-y-4">
      {/* Primary Active 2027 Tournament Lead Card */}
      <section
        aria-labelledby="wwc2027-spotlight-heading"
        className="overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface"
      >
        {/* Editorial Hero Image — LCP candidate on active homepage (fetchPriority="high", no lazy) */}
        <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-line bg-surfaceRaised">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={maracana.image}
            alt={`${maracana.name}, ${maracana.city}`}
            width={800}
            height={400}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/45 to-transparent"
            aria-hidden="true"
          />
          <div className="absolute inset-x-4 bottom-3 flex flex-wrap items-end justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded bg-accent px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-[0.14em] text-onAccent">
              {ui.activeLeadTag}
            </span>
            <span className="rounded bg-canvas/80 px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-ink backdrop-blur-sm">
              {ui.activeDeskCaption}
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
            <span className="text-accentText">{wwc.spotBadge}</span>
            <span className="text-lineStrong" aria-hidden="true">/</span>
            <span className="wwc-emerald-text inline-flex items-center gap-1.5">
              <Flag code="br" width={18} height={12} />
              {wwc.spotMeta}
            </span>
          </div>

          <h2
            id="wwc2027-spotlight-heading"
            className="mt-2 font-heading text-2xl font-black uppercase leading-[0.98] tracking-tight text-ink sm:text-[1.7rem]"
          >
            {wwc.spotTitle}
          </h2>

          <p className="mt-2 text-xs leading-[1.6] text-muted sm:text-[13px]">
            {wwc.spotDesc(confirmedCount, WWC2027_META.totalTeams)}
          </p>

          <div className="mt-3.5">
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

          {/* Qualification progress bar */}
          <div className="mt-3.5">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-faint">
              <span>{wwc.spotProgressLabel}</span>
              <span className="font-heading text-xs font-extrabold text-ink tabular-nums">
                {wwc.spotProgressCount(confirmedCount, WWC2027_META.totalTeams, pct)}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-sm bg-surfaceSubtle">
              <div className="wwc-progress-fill h-full" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <div className="mt-4">
            <Link
              href="/womens-world-cup-2027/draw#draw-simulator"
              className="block w-full rounded-md bg-accent px-4 py-2.5 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {ui.simDrawCta}
            </Link>
          </div>
        </div>

        {/* ESPN-style Quick Links inside lead desk */}
        <nav aria-label="2027 Brazil quick links" className="grid grid-cols-2 divide-y divide-line border-t border-line bg-surfaceRaised sm:grid-cols-2">
          {[
            { href: "/womens-world-cup-2027", label: wwc.spotCtaHub },
            { href: "/womens-world-cup-2027/draw", label: wwc.spotCtaDraw },
            { href: "/womens-world-cup-2027/teams", label: wwc.spotCtaTeams(confirmedCount, WWC2027_META.totalTeams) },
            { href: "/womens-world-cup-2027/stadiums", label: wwc.spotCtaStadiums.replace(/\s*[→←]$/, "") },
          ].map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3.5 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-hover ${
                idx % 2 === 0 ? "border-e border-line" : ""
              }`}
            >
              <span className="truncate">{item.label}</span>
              <span className="ms-1 text-accentText" aria-hidden="true">→</span>
            </Link>
          ))}
        </nav>
      </section>

      {/* Dec 5 UEFA Play-Off Headline Wire */}
      <section
        aria-label={wwc.uefaHeading}
        className="overflow-hidden rounded-lg border border-line bg-surface"
      >
        <div className="flex items-center justify-between border-b border-line bg-surfaceRaised px-4 py-2.5">
          <h3 className="font-heading text-xs font-extrabold uppercase tracking-[0.14em] text-ink">
            {ui.uefaWireTitle}
          </h3>
          <Link
            href="/womens-world-cup-2027/teams#uefa-playoffs"
            className="font-heading text-[11px] font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {ui.uefaAllTies}
          </Link>
        </div>
        <div className="divide-y divide-line">
          {featuredTies.map((tie) => {
            const hName = wwcCountryName(RAIL_UEFA_MAP[tie.homeSecondLeg] ?? tie.homeSecondLeg, lang, tie.homeSecondLeg);
            const aName = wwcCountryName(RAIL_UEFA_MAP[tie.awaySecondLeg] ?? tie.awaySecondLeg, lang, tie.awaySecondLeg);
            return (
              <Link
                key={tie.id}
                href="/womens-world-cup-2027/teams#uefa-playoffs"
                className="block px-4 py-2.5 transition hover:bg-hover"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="flex min-w-0 items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                    <Flag code={tie.homeCode} width={18} height={12} />
                    <span className="truncate">{hName}</span>
                    <span className="font-normal text-faint">vs</span>
                    <Flag code={tie.awayCode} width={18} height={12} />
                    <span className="truncate">{aName}</span>
                  </span>
                </div>
                <div className="mt-1 flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-bold text-accentText tabular-nums">
                    {wwc.uefaFirstLeg} {tie.firstLegResult}
                  </span>
                  <span className="truncate text-faint">{tie.secondLegDate}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
