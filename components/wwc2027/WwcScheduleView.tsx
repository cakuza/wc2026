"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { WwcCalendarWallchartBar } from "@/components/wwc2027/WwcCalendarWallchartBar";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { getOfficialWwcDraw, type SimTeam } from "@/lib/wwc2027/drawSimulator";
import {
  BRAZIL_HOST_TIMEZONE,
  WWC2027_GROUP_FIXTURES,
  WWC2027_KNOCKOUT_FIXTURES,
  formatKnockoutSeedCode,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
  type KnockoutFixtureSpec,
} from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";
import { getScheduleCopy } from "@/lib/wwc2027/scheduleBracketCopy";

type StageFilter = "all" | "group" | "r16" | "qf" | "sf" | "finals";

interface ScheduleRow {
  matchNumber: number;
  stage: "group" | KnockoutFixtureSpec["round"];
  dateIso: string;
  kickoffBrt: string;
  badge: string;
  homeTeam?: SimTeam;
  awayTeam?: SimTeam;
  homeFallback: string;
  awayFallback: string;
  stadium: string;
  city: string;
  stadiumSlug: string;
}

export function WwcScheduleView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const sc = getScheduleCopy(lang);
  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);
  const { timeZone, setTimeZone } = useTimezone();
  const [mounted, setMounted] = useState(false);

  const [stageFilter, setStageFilter] = useState<StageFilter>("all");
  const [teamFilter, setTeamFilter] = useState<string>("all");
  const [cityFilter, setCityFilter] = useState<string>("all");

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

  const formatSimTeam = useCallback(
    (team: SimTeam) => {
      if (team.isPlaceholder) {
        return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
      }
      if (team.key === "north-korea" && lang === "en") return "North Korea";
      if (team.key === "south-korea" && lang === "en") return "South Korea";
      if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
      if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
      return wwcCountryName(team.key, lang, team.name);
    },
    [lang, ui.simPlayoffWinnerPrefix],
  );

  const stadiumSlugByCity = useMemo(() => {
    const map = new Map<string, string>();
    for (const st of WWC2027_STADIUMS) {
      map.set(st.city, st.slug);
    }
    return map;
  }, []);

  const allMatches = useMemo<ScheduleRow[]>(() => {
    const groupLookup = new Map(officialDraw.groups.map((g) => [g.group, g.teams]));
    const rows: ScheduleRow[] = [];

    for (const gf of WWC2027_GROUP_FIXTURES) {
      const grpTeams = groupLookup.get(gf.group);
      if (!grpTeams || !gf.lockedStadium || !gf.lockedVenueCity) continue;
      const home = grpTeams[gf.homeSlot];
      const away = grpTeams[gf.awaySlot];
      rows.push({
        matchNumber: gf.matchNumber,
        stage: "group",
        dateIso: gf.dateIso,
        kickoffBrt: gf.kickoffBrt,
        badge: `${ui.simGroupLabel(gf.group)} · ${gp.matchdayLabel(gf.matchday)}`,
        homeTeam: home,
        awayTeam: away,
        homeFallback: formatSimTeam(home),
        awayFallback: formatSimTeam(away),
        stadium: gf.lockedStadium,
        city: gf.lockedVenueCity,
        stadiumSlug: stadiumSlugByCity.get(gf.lockedVenueCity) ?? "maracana-rio-de-janeiro",
      });
    }

    for (const kf of WWC2027_KNOCKOUT_FIXTURES) {
      rows.push({
        matchNumber: kf.matchNumber,
        stage: kf.round,
        dateIso: kf.dateIso,
        kickoffBrt: kf.kickoffBrt,
        badge: gp.roundLabels[kf.round],
        homeFallback: formatKnockoutSeedCode(kf.homeCode, lang),
        awayFallback: formatKnockoutSeedCode(kf.awayCode, lang),
        stadium: kf.stadium,
        city: kf.city,
        stadiumSlug: kf.stadiumSlug,
      });
    }

    rows.sort((a, b) => {
      const cmp = `${a.dateIso}T${a.kickoffBrt}`.localeCompare(`${b.dateIso}T${b.kickoffBrt}`);
      return cmp !== 0 ? cmp : a.matchNumber - b.matchNumber;
    });
    return rows;
  }, [officialDraw, gp, ui, stadiumSlugByCity, formatSimTeam, lang]);

  const sortedTeams = useMemo(() => {
    return [...WWC2027_QUALIFIED_TEAMS].sort((a, b) =>
      wwcCountryName(a.key, lang, a.name).localeCompare(wwcCountryName(b.key, lang, b.name)),
    );
  }, [lang]);

  const filteredMatches = useMemo(() => {
    return allMatches.filter((m) => {
      if (stageFilter === "group" && m.stage !== "group") return false;
      if (stageFilter === "r16" && m.stage !== "r16") return false;
      if (stageFilter === "qf" && m.stage !== "qf") return false;
      if (stageFilter === "sf" && m.stage !== "sf") return false;
      if (stageFilter === "finals" && m.stage !== "third" && m.stage !== "final") return false;
      if (teamFilter !== "all") {
        if (m.homeTeam?.key !== teamFilter && m.awayTeam?.key !== teamFilter) return false;
      }
      if (cityFilter !== "all" && m.city !== cityFilter) return false;
      return true;
    });
  }, [allMatches, stageFilter, teamFilter, cityFilter]);

  const groupedDays = useMemo(() => {
    const map = new Map<string, ScheduleRow[]>();
    for (const m of filteredMatches) {
      const existing = map.get(m.dateIso);
      if (existing) existing.push(m);
      else map.set(m.dateIso, [m]);
    }
    return [...map.entries()];
  }, [filteredMatches]);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbSchedule },
  ];

  const isFiltered = stageFilter !== "all" || teamFilter !== "all" || cityFilter !== "all";

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header className="overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {sc.eyebrow}
          </p>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {sc.h1}
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            {sc.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <Link
              href={wwcHref("/womens-world-cup-2027/bracket")}
              className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {sc.ctaBracket}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/groups")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {sc.ctaGroups}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/teams")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.subTeams(WWC2027_QUALIFIED_TEAMS.length, 32)}
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/how-to-watch")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.crumbWatch} →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          {sc.stats.map((st) => (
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

      {/* 1-Click .ics Sync & Printable A4 Wallchart Bar */}
      <WwcCalendarWallchartBar asSectionHeading />

      {/* Interactive Filter Strip */}
      <section aria-label={sc.filterStageLabel} className="wwc-no-print mt-6 rounded-lg border border-line bg-surface p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="me-1 font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
            {sc.filterStageLabel}
          </span>
          {(
            [
              ["all", sc.stageAll],
              ["group", sc.stageGroup],
              ["r16", sc.stageR16],
              ["qf", sc.stageQf],
              ["sf", sc.stageSf],
              ["finals", sc.stageFinals],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={stageFilter === key}
              onClick={() => setStageFilter(key)}
              className={`rounded-md border px-2.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                stageFilter === key
                  ? "border-accent bg-accent text-onAccent"
                  : "border-line bg-surfaceRaised text-muted hover:border-lineStrong hover:text-ink"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-3 grid gap-3 border-t border-line/70 pt-3 sm:grid-cols-3">
          <label className="flex flex-col gap-1 text-xs">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
              {sc.filterTeamLabel}
            </span>
            <select
              value={teamFilter}
              onChange={(e) => setTeamFilter(e.target.value)}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">{sc.allTeamsOption}</option>
              {sortedTeams.map((t) => (
                <option key={t.key} value={t.key}>
                  {wwcCountryName(t.key, lang, t.name)}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs">
            <span className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
              {sc.filterCityLabel}
            </span>
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 text-xs font-semibold text-ink focus:border-accent focus:outline-none"
            >
              <option value="all">{sc.allCitiesOption}</option>
              {WWC2027_STADIUMS.map((st) => (
                <option key={st.slug} value={st.city}>
                  {localizeBrazilCity(st.city, lang)} ({st.name})
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1 text-xs">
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

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-faint">
          <span>{sc.matchCountLabel(filteredMatches.length, allMatches.length)}</span>
          {isFiltered && (
            <button
              type="button"
              onClick={() => {
                setStageFilter("all");
                setTeamFilter("all");
                setCityFilter("all");
              }}
              className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
            >
              {sc.filterClear}
            </button>
          )}
        </div>
      </section>

      {/* Day-by-Day Chronological Match Grid */}
      <section aria-label={sc.h1} className="mt-7 space-y-5">
        {groupedDays.length === 0 ? (
          <p className="rounded-lg border border-line bg-surface p-6 text-center text-sm text-muted">
            {sc.noMatches}
          </p>
        ) : (
          groupedDays.map(([dateIso, matches]) => (
            <article key={dateIso} className="overflow-hidden rounded-lg border border-line bg-surface">
              <header className="flex items-center justify-between border-b border-line bg-surfaceRaised px-4 py-2.5">
                <h2 className="font-heading text-sm font-black uppercase tracking-wider text-ink sm:text-base">
                  {formatScheduleDate(dateIso, undefined, lang)} · {dateIso}
                </h2>
                <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                  {matches.length}
                </span>
              </header>

              <ul className="divide-y divide-line/60">
                {matches.map((m) => {
                  const localKickoff = mounted
                    ? formatViewerLocalKickoff(m.dateIso, m.kickoffBrt, timeZone, lang)
                    : null;
                  const isoKickoff = toBrazilKickoffIso(m.dateIso, m.kickoffBrt);
                  return (
                    <li
                      key={m.matchNumber}
                      className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5">
                        <span className="rounded bg-surfaceRaised px-1.5 py-0.5 font-heading text-[10px] font-extrabold text-faint tabular-nums">
                          #{m.matchNumber}
                        </span>
                        <time
                          dateTime={isoKickoff}
                          className="rounded bg-surfaceRaised px-2 py-0.5 font-heading text-[11px] font-extrabold uppercase text-accentText tabular-nums"
                        >
                          {m.kickoffBrt} BRT
                        </time>
                        {localKickoff ? (
                          <span
                            dir="ltr"
                            className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-heading text-[10px] font-bold text-emerald-400 tabular-nums"
                          >
                            {localKickoff}
                          </span>
                        ) : null}

                        <div className="flex flex-wrap items-center gap-1.5 text-sm">
                          <span className="inline-flex items-center gap-1 font-heading font-extrabold uppercase text-ink">
                            {m.homeTeam?.code ? <Flag code={m.homeTeam.code} width={18} height={12} /> : null}
                            <span>{m.homeTeam ? formatSimTeam(m.homeTeam) : m.homeFallback}</span>
                          </span>
                          <span className="font-heading text-xs font-bold text-faint">vs</span>
                          <span className="inline-flex items-center gap-1 font-heading font-extrabold uppercase text-ink">
                            {m.awayTeam?.code ? <Flag code={m.awayTeam.code} width={18} height={12} /> : null}
                            <span>{m.awayTeam ? formatSimTeam(m.awayTeam) : m.awayFallback}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-wrap items-center gap-2 text-xs text-muted">
                        <span className="rounded border border-line/80 bg-surfaceRaised px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider">
                          {m.badge}
                        </span>
                        <Link
                          href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${m.stadiumSlug}`}
                          className="hover:text-ink hover:underline"
                        >
                          {m.stadium}, {localizeBrazilCity(m.city, lang)}
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </article>
          ))
        )}
      </section>

      {/* Tournament Phases & Official Rest-Day Windows */}
      <section aria-labelledby="wwc-phases-heading" className="mt-10">
        <h2 id="wwc-phases-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {sc.phasesHeading}
        </h2>
        <p className="mt-1 text-sm text-muted">{sc.phasesLead}</p>

        <div className="wwc-table-wrapper mt-4 overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-start text-xs sm:text-sm">
            <thead className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-extrabold uppercase tracking-wider text-faint">
              <tr>
                <th className="px-4 py-3 text-start">{sc.phaseColStage}</th>
                <th className="px-4 py-3 text-start">{sc.phaseColDates}</th>
                <th className="px-4 py-3 text-start">{sc.phaseColMatches}</th>
                <th className="px-4 py-3 text-start">{sc.phaseColNotes}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {sc.phaseRows.map((row) => (
                <tr key={row.stage}>
                  <td className="px-4 py-2.5 font-heading font-extrabold uppercase text-ink">{row.stage}</td>
                  <td className="px-4 py-2.5 font-semibold text-accentText tabular-nums">{row.dates}</td>
                  <td className="px-4 py-2.5 font-semibold text-ink">{row.matches}</td>
                  <td className="px-4 py-2.5 text-muted">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs */}
      <section aria-labelledby="wwc-schedule-faq-heading" className="wwc-no-print mt-10">
        <h2 id="wwc-schedule-faq-heading" className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
          {sc.faqHeading}
        </h2>
        <dl className="mt-4 divide-y divide-line rounded-lg border border-line bg-surface">
          {sc.faqs.map((item) => (
            <div key={item.q} className="p-4 sm:px-5">
              <dt className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-xs leading-[1.65] text-muted sm:text-sm">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/schedule" />
    </div>
  );
}
