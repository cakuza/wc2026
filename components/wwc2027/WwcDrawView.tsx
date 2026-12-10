"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WwcDrawSimulator } from "@/components/wwc2027/WwcDrawSimulator";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import {
  WWC2027_META,
  WWC2027_PROJECTED_POT1,
  WWC2027_QUALIFIED_TEAMS,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import {
  getLocalizedDrawTimeZones,
  getLocalizedPot1Note,
  getLocalizedUiMisc,
} from "@/lib/wwc2027/localizedData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";

const POT1_KEY_MAP: Record<string, string> = {
  Brazil: "brazil",
  Spain: "spain",
  England: "england",
  Germany: "germany",
  "United States": "united-states",
  Japan: "japan",
  France: "france",
  Canada: "canada",
};

export function WwcDrawView({ faqs }: { faqs: WwcFaqItem[] }) {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const misc = getLocalizedUiMisc(lang);
  const drawTimeZones = getLocalizedDrawTimeZones(lang);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbDraw },
  ];

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {wwc.drawEyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {wwc.drawH1}
        </h1>
        <p className="mt-3 max-w-[65ch] text-[15px] leading-[1.65] text-muted sm:text-base">
          {wwc.drawLead}
        </p>
      </header>

      {/* Interactive FIFA-Rule Draw Simulator */}
      <WwcDrawSimulator />

      {/* Countdown + Watch + Global Start Times */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <WwcCountdown
            dateIso={WWC2027_META.drawDateIso}
            timeLocal={WWC2027_META.drawTimeBrt}
            eventTimeZone={WWC2027_META.hostTimeZone}
            utcIso={WWC2027_META.drawUtcIso}
            fallbackDateLabel={misc.cdDrawFallback}
            label={wwc.drawCdLabel}
            expiredLabel={wwc.drawCdExpired}
          />
          <div className="rounded-lg border border-line bg-surface p-5">
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {wwc.drawWatchHeading}
            </p>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{wwc.drawWatchBody}</p>
            <ul className="mt-3 space-y-1.5 border-t border-line/70 pt-3 text-xs leading-[1.6] text-muted">
              <li>{wwc.drawWatchBroadcasts}</li>
              <li>{wwc.drawWatchCeremony}</li>
            </ul>
          </div>
        </div>

        <div className="min-w-0 rounded-lg border border-line bg-surface p-5">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-accentText">
            {wwc.drawTimesHeading}
          </p>
          <p className="mt-1 text-xs text-faint">{wwc.drawTimesNote}</p>
          <dl className="mt-4 space-y-2.5 text-sm">
            {drawTimeZones.map((row) => (
              <div
                key={row.zone}
                className="flex items-center justify-between border-b border-line/60 pb-2 last:border-0 last:pb-0"
              >
                <dt className="text-muted">{row.zone}</dt>
                <dd className="font-heading font-extrabold text-ink tabular-nums">{row.time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Draw Rules & Confederation Separation */}
      <section className="mt-9 rounded-lg border border-line bg-surface p-5">
        <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl">
          {wwc.drawRulesHeading}
        </h2>
        <ul className="mt-4 space-y-2.5 text-sm leading-[1.65] text-muted">
          {wwc.drawRules.map((item) => (
            <li key={item.title}>
              <strong className="text-ink">{item.title}</strong> {item.body}
            </li>
          ))}
        </ul>
      </section>

      {/* 4 Seeding Pots */}
      <section className="mt-9">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.drawPotsHeading}
        </h2>
        <p className="mt-2 max-w-[66ch] text-sm leading-[1.65] text-muted">
          {wwc.drawPotsLead}
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {wwc.drawPots.map((item) => (
            <div key={item.pot} className="rounded-lg border border-line bg-surface p-4 sm:p-5">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
                {item.pot}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-muted">{item.rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projected Pot 1 Watchlist */}
      <section className="mt-9">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
            {wwc.drawProjectedHeading}
          </h2>
          <span className="font-heading text-xs font-bold uppercase tracking-wider text-accentText">
            {wwc.drawProjectedBadge}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-[1.6] text-muted">{wwc.drawProjectedLead}</p>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {WWC2027_PROJECTED_POT1.map((entry) => {
            const key = POT1_KEY_MAP[entry.team] ?? entry.team.toLowerCase();
            const localizedName = wwcCountryName(key, lang, entry.team);
            const localizedStatus =
              entry.status === "Host · Locked A1"
                ? wwc.tagHostGroupA
                : wwc.statusQualified;
            return (
              <div
                key={entry.team}
                className="flex min-w-0 flex-wrap items-center justify-between gap-2 overflow-hidden rounded-lg border border-line bg-surface px-4 py-3 sm:flex-nowrap sm:gap-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Flag code={entry.code} width={28} height={20} />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                      {localizedName}
                    </p>
                    <p className="truncate text-xs text-muted">
                      {getLocalizedPot1Note(entry.team, lang, entry.note)}
                    </p>
                  </div>
                </div>
                <span className="wwc-status-ok shrink-0 font-heading text-[11px] font-extrabold uppercase tracking-wider">
                  {localizedStatus}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Single unified board note (replaces redundant second A–H board) */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surfaceRaised/70 px-5 py-3.5">
        <p className="text-xs leading-relaxed text-muted sm:text-sm">
          <strong className="text-ink">{wwc.drawBoardHeading}:</strong> {wwc.drawBoardLead}
        </p>
        <a
          href="#draw-simulator"
          className="shrink-0 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
        >
          {misc.groupsBoardJump}
        </a>
      </div>

      {/* Dec 10 Play-Off Draw */}
      <section className="mt-9 rounded-lg border border-line bg-surface p-5">
        <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
          {wwc.drawPlayoffHeading}
        </h2>
        <p className="mt-2 text-sm leading-[1.65] text-muted">{wwc.drawPlayoffBody}</p>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href={wwcHref("/womens-world-cup-2027/teams")}
            className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {wwc.drawCtaTeams(WWC2027_QUALIFIED_TEAMS.length)}
          </Link>
          <Link
            href={wwcHref("/womens-world-cup-2027/stadiums")}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {wwc.drawCtaStadiums}
          </Link>
          <Link
            href={wwcHref("/womens-world-cup-2027/tickets")}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {wwc.drawCtaTickets}
          </Link>
          {!routeLang && lang === "en" ? (
            <Link
              href="/world-cup-iconic-names-and-culture"
              className="rounded-md border border-line bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
            >
              Brazil&apos;s Shirt &amp; Naming Culture →
            </Link>
          ) : null}
        </div>
      </section>

      {/* FAQ — Collapsible native accordions */}
      <section aria-labelledby="wwc-draw-faq-heading" className="mt-9">
        <h2
          id="wwc-draw-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {wwc.drawFaqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {faqs.map((f, idx) => (
            <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                <span>{f.q}</span>
                <span className="shrink-0 text-accentText transition group-open:rotate-180" aria-hidden="true">▾</span>
              </summary>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/draw" />
    </div>
  );
}
