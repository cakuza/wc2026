"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { triggerIcsDownload } from "@/components/wwc2027/WwcCalendarWallchartBar";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { buildWwcIcsCalendar, getTeamTournamentPath } from "@/lib/wwc2027/calendarIcs";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import {
  BRAZIL_HOST_TIMEZONE,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import {
  TIMEZONE_MATRIX_ROWS,
  VERIFIED_BROADCASTERS,
  getWatchPageCopy,
  type WatchRegion,
} from "@/lib/wwc2027/howToWatchData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

const CONTENDER_KEYS = [
  "united-states",
  "brazil",
  "england",
  "spain",
  "australia",
  "germany",
  "france",
  "japan",
] as const;

export function WwcHowToWatchView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const wc = getWatchPageCopy(lang);
  const { timeZone, setTimeZone } = useTimezone();
  const [mounted, setMounted] = useState(false);

  const [regionFilter, setRegionFilter] = useState<"all" | WatchRegion>("all");
  const [freeOnly, setFreeOnly] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const tzOptions = useMemo(() => {
    const list: { value: string; label: string }[] = [
      { value: BRAZIL_HOST_TIMEZONE, label: gp.tzBrazilOption },
    ];
    if (
      mounted &&
      timeZone &&
      timeZone !== BRAZIL_HOST_TIMEZONE &&
      !COMMON_TIMEZONES.includes(timeZone)
    ) {
      list.push({ value: timeZone, label: formatTimeZoneLabel(timeZone) });
    }
    for (const tz of COMMON_TIMEZONES) {
      list.push({ value: tz, label: formatTimeZoneLabel(tz) });
    }
    return list;
  }, [gp.tzBrazilOption, mounted, timeZone]);

  const filteredBroadcasters = useMemo(() => {
    return VERIFIED_BROADCASTERS.filter((b) => {
      if (regionFilter !== "all" && b.region !== regionFilter) return false;
      if (freeOnly && !b.freeToAir) return false;
      return true;
    });
  }, [regionFilter, freeOnly]);

  const contenderPaths = useMemo(() => {
    return CONTENDER_KEYS.map((key) => getTeamTournamentPath(key));
  }, []);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbWatch },
  ];

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header className="overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {wc.eyebrow}
          </p>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {wc.h1}
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            {wc.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              href={wwcHref("/womens-world-cup-2027/schedule")}
              className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {wc.ctaSchedule}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/groups")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wc.ctaGroups}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/teams")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.subTeams(WWC2027_QUALIFIED_TEAMS.length, 32)}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          {wc.stats.map((st) => (
            <div key={st.label} className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                {st.label}
              </p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink sm:text-3xl">
                {st.value}
              </p>
              <p className="mt-2 text-[11px] text-faint">{st.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Official Broadcasters Directory */}
      <section aria-labelledby="wwc-broadcasters-heading" className="mt-9">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="wwc-broadcasters-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
              {wc.directoryHeading}
            </h2>
            <p className="mt-1 max-w-[70ch] text-sm text-muted">{wc.directoryLead}</p>
          </div>
        </div>

        {/* Region + Free-to-Air Filter Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-line bg-surface p-3.5">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ["all", wc.filterAll],
                ["americas", wc.filterAmericas],
                ["europe", wc.filterEurope],
                ["apac_global", wc.filterApac],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                aria-pressed={regionFilter === key}
                onClick={() => setRegionFilter(key)}
                className={`rounded-md border px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                  regionFilter === key
                    ? "border-accent bg-accent text-onAccent"
                    : "border-line bg-surfaceRaised text-muted hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={freeOnly}
            onClick={() => setFreeOnly((prev) => !prev)}
            className={`rounded-md border px-3 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
              freeOnly
                ? "border-emerald-500 bg-emerald-500/20 text-emerald-300"
                : "border-lineStrong bg-surfaceRaised text-muted hover:text-ink"
            }`}
          >
            {wc.filterFreeOnly}
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {filteredBroadcasters.map((b) => {
            const isPending = b.id === "ebu-and-global";
            return (
              <article key={b.id} className="flex flex-col justify-between rounded-lg border border-line bg-surface p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {b.flagCode !== "un" ? <Flag code={b.flagCode} width={24} height={16} /> : null}
                      <h3 className="font-heading text-base font-black uppercase tracking-wide text-ink">
                        {b.territory[lang] ?? b.territory.en}
                      </h3>
                    </div>
                    <span
                      className={`rounded px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider ${
                        isPending
                          ? "border border-amber-500/40 bg-amber-500/10 text-amber-300"
                          : b.freeToAir
                            ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                            : "border border-lineStrong bg-surfaceRaised text-accentText"
                      }`}
                    >
                      {isPending ? wc.pendingBadge : b.freeToAir ? wc.freeBadge : wc.subBadge}
                    </span>
                  </div>

                  <p className="mt-2 font-heading text-xl font-black text-accentText">{b.broadcasters}</p>

                  <dl className="mt-3 space-y-1.5 text-xs">
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="font-bold text-faint">{wc.labelMatches}:</dt>
                      <dd className="text-ink">{b.matchesScope[lang] ?? b.matchesScope.en}</dd>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="font-bold text-faint">{wc.labelLanguages}:</dt>
                      <dd className="text-muted">{b.languages[lang] ?? b.languages.en}</dd>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="font-bold text-faint">{wc.labelAccess}:</dt>
                      <dd className="text-muted">{b.accessType[lang] ?? b.accessType.en}</dd>
                    </div>
                  </dl>
                </div>

                <p className="mt-3 border-t border-line/60 pt-2.5 text-xs leading-[1.6] text-muted">
                  {b.notes[lang] ?? b.notes.en}
                </p>
              </article>
            );
          })}
        </div>
        <p className="mt-3 text-xs text-faint">{wc.sourceDisclaimer}</p>
      </section>

      {/* Contender Group Kickoff Quick-Cards */}
      <section aria-labelledby="wwc-contenders-watch-heading" className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="wwc-contenders-watch-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
              {wc.contendersHeading}
            </h2>
            <p className="mt-1 max-w-[70ch] text-sm text-muted">{wc.contendersLead}</p>
          </div>

          <label className="flex items-center gap-2 text-xs">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
              {gp.tzSelectLabel}
            </span>
            <select
              value={mounted ? timeZone : BRAZIL_HOST_TIMEZONE}
              onChange={(e) => setTimeZone(e.target.value)}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
            >
              {tzOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {contenderPaths.map((p) => {
            const teamName = wwcCountryName(p.team.key, lang, p.team.name);
            return (
              <article key={p.team.key} className="rounded-lg border border-line bg-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line/70 pb-3">
                  <div className="flex items-center gap-2.5">
                    {p.team.code ? <Flag code={p.team.code} width={24} height={16} /> : null}
                    <h3 className="font-heading text-base font-black uppercase text-ink">
                      {teamName} · {ui.simGroupLabel(p.group)} ({p.slotCode})
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const { filename, icsContent } = buildWwcIcsCalendar({
                        filter: { type: "team", teamKey: p.team.key },
                        lang,
                      });
                      triggerIcsDownload(filename, icsContent);
                    }}
                    className="rounded border border-lineStrong bg-surfaceRaised px-2.5 py-1 font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText transition hover:border-accent"
                  >
                    .ics (3)
                  </button>
                </div>

                <ul className="mt-3 space-y-2 text-xs">
                  {p.groupMatches.map((m) => {
                    const oppLabel = m.opponent.isPlaceholder
                      ? m.opponent.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix)
                      : wwcCountryName(m.opponent.key, lang, m.opponent.name);
                    const localKickoff = mounted
                      ? formatViewerLocalKickoff(m.dateIso, m.kickoffBrt, timeZone, lang)
                      : null;
                    return (
                      <li key={m.matchNumber} className="flex flex-col justify-between gap-1 rounded border border-line/70 bg-surfaceRaised/60 px-3 py-2 sm:flex-row sm:items-center">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="font-heading font-extrabold text-faint">#{m.matchNumber}</span>
                          <time dateTime={toBrazilKickoffIso(m.dateIso, m.kickoffBrt)} className="font-heading font-bold text-accentText tabular-nums">
                            {formatScheduleDate(m.dateIso, undefined, lang)} · {m.kickoffBrt} BRT
                          </time>
                          {localKickoff ? (
                            <span dir="ltr" className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400 tabular-nums">
                              {localKickoff}
                            </span>
                          ) : null}
                        </div>
                        <span className="font-heading font-extrabold uppercase text-ink">
                          vs {oppLabel} · {localizeBrazilCity(m.stadium.city, lang)}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      {/* Global Timezone Kickoff Matrix */}
      <section aria-labelledby="wwc-tz-matrix-heading" className="mt-10">
        <h2 id="wwc-tz-matrix-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {wc.matrixHeading}
        </h2>
        <p className="mt-1 text-sm text-muted">{wc.matrixLead}</p>

        <div className="wwc-table-wrapper mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-start text-xs">
            <thead className="border-b border-line bg-surfaceRaised font-heading text-[10px] font-extrabold uppercase tracking-wider text-faint">
              <tr>
                <th className="px-3 py-2.5 text-start">{wc.matrixColBrt}</th>
                <th className="px-3 py-2.5 text-start">US East (ET)</th>
                <th className="px-3 py-2.5 text-start">US Pacific (PT)</th>
                <th className="px-3 py-2.5 text-start">UK (BST)</th>
                <th className="px-3 py-2.5 text-start">Europe (CEST)</th>
                <th className="px-3 py-2.5 text-start">Turkey (TSİ)</th>
                <th className="px-3 py-2.5 text-start">Japan (JST)</th>
                <th className="px-3 py-2.5 text-start">Sydney (AEST)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60 tabular-nums">
              {TIMEZONE_MATRIX_ROWS.map((row) => (
                <tr key={row.brt}>
                  <td className="px-3 py-2.5 font-heading font-extrabold text-accentText">{row.brt}</td>
                  <td className="px-3 py-2.5 font-semibold text-ink">{row.et}</td>
                  <td className="px-3 py-2.5 text-muted">{row.pt}</td>
                  <td className="px-3 py-2.5 text-ink">{row.uk}</td>
                  <td className="px-3 py-2.5 text-muted">{row.cet}</td>
                  <td className="px-3 py-2.5 text-ink">{row.trt}</td>
                  <td className="px-3 py-2.5 text-muted">{row.jst}</td>
                  <td className="px-3 py-2.5 text-muted">{row.aest}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="wwc-watch-faq-heading" className="mt-10">
        <h2 id="wwc-watch-faq-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {wc.faqHeading}
        </h2>
        <dl className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          {wc.faqs.map((item) => (
            <div key={item.q} className="p-4 sm:px-5">
              <dt className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-xs leading-[1.65] text-muted sm:text-sm">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/how-to-watch" />
    </div>
  );
}
