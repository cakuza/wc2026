"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { WwcBracketPredictor } from "@/components/wwc2027/WwcBracketPredictor";
import { WwcCalendarWallchartBar } from "@/components/wwc2027/WwcCalendarWallchartBar";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import {
  BRAZIL_HOST_TIMEZONE,
  WWC2027_KNOCKOUT_FIXTURES,
  formatKnockoutSeedCode,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";
import { getBracketCopy } from "@/lib/wwc2027/scheduleBracketCopy";

export function WwcBracketView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const bc = getBracketCopy(lang);
  const { timeZone, setTimeZone } = useTimezone();
  const [mounted, setMounted] = useState(false);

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

  const codeByKey = useMemo(() => {
    const map = new Map<string, { code: string; name: string }>();
    for (const t of WWC2027_QUALIFIED_TEAMS) {
      map.set(t.key, { code: t.code, name: t.name });
    }
    return map;
  }, []);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbBracket },
  ];

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header className="overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {bc.eyebrow}
          </p>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {bc.h1}
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            {bc.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              href={wwcHref("/womens-world-cup-2027/schedule")}
              className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {bc.ctaSchedule}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/groups")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {bc.ctaGroups}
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
          {bc.stats.map((st) => (
            <div key={st.label} className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                {st.label}
              </p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
                {st.value}
              </p>
              <p className="mt-2 text-[11px] text-faint">{st.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Interactive 16-Match Knockout Bracket Predictor */}
      <WwcBracketPredictor />

      {/* 1-Click .ics Sync & Printable A4 Wallchart Bar */}
      <WwcCalendarWallchartBar />

      {/* Top-4 Seed Quadrant Protection */}
      <section aria-labelledby="wwc-quadrants-heading" className="mt-10">
        <h2 id="wwc-quadrants-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {bc.quadrantsHeading}
        </h2>
        <p className="mt-1 max-w-[72ch] text-sm leading-[1.6] text-muted">{bc.quadrantsLead}</p>

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          {bc.quadrants.map((q) => (
            <article key={q.title} className="rounded-lg border border-line bg-surface p-4 sm:p-5">
              <p className="wwc-emerald-text font-heading text-[10px] font-extrabold uppercase tracking-[0.16em]">
                {q.sfLink}
              </p>
              <h3 className="mt-1 font-heading text-base font-black uppercase tracking-wide text-ink">
                {q.title}
              </h3>
              <p className="mt-1.5 font-heading text-xs font-bold text-accentText">{q.paths}</p>
              <p className="mt-1.5 text-xs leading-[1.6] text-muted">{q.seedNote}</p>
              <p className="mt-2 text-[11px] font-semibold text-faint">{q.venue}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 2023 vs. 2027 Tournament Landscape Comparison */}
      <section aria-labelledby="wwc-2023-vs-2027-heading" className="mt-10">
        <h2 id="wwc-2023-vs-2027-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {bc.compareHeading}
        </h2>
        <p className="mt-1 max-w-[72ch] text-sm text-muted">{bc.compareLead}</p>

        <div className="wwc-table-wrapper mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-start text-xs sm:text-sm">
            <thead className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
              <tr>
                <th className="px-4 py-3 text-start">{bc.compareColTeam}</th>
                <th className="px-4 py-3 text-start">{bc.compareCol2023}</th>
                <th className="px-4 py-3 text-start">{bc.compareCol2027}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {bc.compareRows.map((row) => {
                const info = codeByKey.get(row.teamKey);
                const label = wwcCountryName(row.teamKey, lang, info?.name ?? row.teamKey);
                return (
                  <tr key={row.teamKey}>
                    <td className="px-4 py-2.5">
                      <span className="inline-flex items-center gap-2 font-heading font-extrabold uppercase text-ink">
                        {info?.code ? <Flag code={info.code} width={20} height={14} /> : null}
                        <span>{label}</span>
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-muted">{row.res2023}</td>
                    <td className="px-4 py-2.5 font-semibold text-accentText">{row.res2027}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Complete 16-Match Knockout Schedule Table */}
      <section aria-labelledby="wwc-bracket-ko-heading" className="mt-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="wwc-bracket-ko-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
              {bc.koTableHeading}
            </h2>
            <p className="mt-1 text-sm text-muted">{bc.koTableLead}</p>
          </div>

          <label className="wwc-no-print flex items-center gap-2 text-xs">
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

        <div className="wwc-table-wrapper mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-start text-xs sm:text-sm">
            <caption className="sr-only">{gp.koTableCaption}</caption>
            <thead className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
              <tr>
                <th className="px-3 py-2.5 text-start">{gp.koColMatch}</th>
                <th className="px-3 py-2.5 text-start">{gp.koColRound}</th>
                <th className="px-3 py-2.5 text-start">{gp.koColDate}</th>
                <th className="px-3 py-2.5 text-start">{gp.koColPairing}</th>
                <th className="px-3 py-2.5 text-start">{gp.koColVenue}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {WWC2027_KNOCKOUT_FIXTURES.map((kf) => {
                const localKickoff = mounted
                  ? formatViewerLocalKickoff(kf.dateIso, kf.kickoffBrt, timeZone, lang)
                  : null;
                return (
                  <tr key={kf.matchNumber}>
                    <td className="px-3 py-2.5 font-heading font-extrabold text-faint tabular-nums">
                      #{kf.matchNumber}
                    </td>
                    <td className="px-3 py-2.5 font-heading font-bold uppercase text-ink">
                      {gp.roundLabels[kf.round]}
                    </td>
                    <td className="px-3 py-2.5">
                      <time dateTime={toBrazilKickoffIso(kf.dateIso, kf.kickoffBrt)} className="font-semibold text-accentText tabular-nums">
                        {formatScheduleDate(kf.dateIso, undefined, lang)} · {kf.kickoffBrt} BRT
                      </time>
                      {localKickoff ? (
                        <span
                          dir="ltr"
                          className="ms-1.5 inline-block rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-emerald-400 tabular-nums"
                        >
                          {localKickoff}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-3 py-2.5 font-heading font-extrabold text-ink">
                      {formatKnockoutSeedCode(kf.homeCode, lang)} –{" "}
                      {formatKnockoutSeedCode(kf.awayCode, lang)}
                    </td>
                    <td className="px-3 py-2.5 text-muted">
                      <Link
                        href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${kf.stadiumSlug}`}
                        className="hover:text-ink hover:underline"
                      >
                        {kf.stadium}, {localizeBrazilCity(kf.city, lang)}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="wwc-bracket-faq-heading" className="wwc-no-print mt-10">
        <h2 id="wwc-bracket-faq-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {bc.faqHeading}
        </h2>
        <dl className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          {bc.faqs.map((item) => (
            <div key={item.q} className="p-4 sm:px-5">
              <dt className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-xs leading-[1.65] text-muted sm:text-sm">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/bracket" />
    </div>
  );
}
