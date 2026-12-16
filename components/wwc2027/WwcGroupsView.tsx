"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { WwcBracketPredictor } from "@/components/wwc2027/WwcBracketPredictor";
import { WwcCalendarWallchartBar } from "@/components/wwc2027/WwcCalendarWallchartBar";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { getBracketPredictorCopy } from "@/lib/wwc2027/bracketPredictor";
import {
  SIM_GROUP_LETTERS,
  getOfficialWwcDraw,
  type SimGroupLetter,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import {
  BRAZIL_HOST_TIMEZONE,
  WWC2027_GROUP_FIXTURES,
  WWC2027_KNOCKOUT_FIXTURES,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  localizeBrazilCity,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import {
  extractLangFromPathname,
  localizedWwcHref,
  type WwcSectionPath,
} from "@/lib/wwc2027/multilingualSeo";

function normalizeQuery(v: string): string {
  return v
    .replace(/İ/g, "i")
    .replace(/I/g, "i")
    .replace(/ı/g, "i")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function WwcGroupsView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) =>
    routeLang ? localizedWwcHref(path, routeLang) : path;

  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const bp = getBracketPredictorCopy(lang);
  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);

  const [selectedGroup, setSelectedGroup] = useState<SimGroupLetter | "ALL">("ALL");
  const [teamQuery, setTeamQuery] = useState<string>("");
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

  const formatTeam = (team: SimTeam) => {
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const normalizedQ = normalizeQuery(teamQuery);
  const resolvedAlias =
    normalizedQ === "usa" ||
    normalizedQ === "uswnt" ||
    normalizedQ === "abd" ||
    normalizedQ === "eua" ||
    normalizedQ === "eeuu"
      ? "united states"
      : normalizedQ;

  const visibleGroups = useMemo(() => {
    return officialDraw.groups.filter((grp) => {
      if (selectedGroup !== "ALL" && grp.group !== selectedGroup) return false;
      if (!resolvedAlias) return true;
      return grp.teams.some((t) => {
        const local = formatTeam(t);
        const hay = normalizeQuery(`${t.name} ${local} ${t.key} ${grp.group}`);
        return hay.includes(resolvedAlias) || hay.includes(normalizedQ);
      });
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [officialDraw, selectedGroup, resolvedAlias, normalizedQ, lang]);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: gp.crumbGroups },
  ];

  const koTableVars = {
    "--wwc-col-2": JSON.stringify(gp.koColRound),
    "--wwc-col-3": JSON.stringify(gp.koColDate),
    "--wwc-col-4": JSON.stringify(gp.koColPairing),
    "--wwc-col-5": JSON.stringify(gp.koColVenue),
  } as CSSProperties;

  return (
    <div
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto max-w-6xl px-4 py-8 sm:py-10"
    >
      <BreadcrumbNav items={breadcrumbs} />

      {/* Editorial Hero with 4-column summary strip */}
      <header className="overflow-hidden rounded-lg border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {gp.eyebrow}
          </p>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
            {gp.h1}
          </h1>
          <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            {gp.lead}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <a
              href="#bracket-predictor"
              className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {bp.jumpCta}
            </a>
            <Link
              href={wwcHref("/womens-world-cup-2027/schedule")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.crumbSchedule} →
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/bracket")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.crumbBracket} →
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/tickets")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {gp.ctaTickets}
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          {gp.stats.map((st) => (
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

      {/* Post-Draw Group Storylines & Headline Matchups */}
      <section aria-labelledby="wwc-group-storylines-heading" className="mt-7">
        <h2
          id="wwc-group-storylines-heading"
          className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
        >
          {ui.groupStorylinesHeading}
        </h2>
        <p className="mt-1 max-w-[70ch] text-xs leading-[1.6] text-muted sm:text-sm">
          {ui.groupStorylinesSub}
        </p>
        <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2">
          {ui.groupStorylines.map((story) => (
            <article
              key={`${story.anchorGroup}-${story.title}`}
              className="flex flex-col justify-between rounded-lg border border-line bg-surface p-4"
            >
              <div>
                <p className="wwc-emerald-text font-heading text-[10px] font-extrabold uppercase tracking-[0.16em]">
                  {story.badge}
                </p>
                <h3 className="mt-1 font-heading text-base font-extrabold leading-snug text-ink">
                  {story.title}
                </h3>
                <p className="mt-1.5 text-xs leading-[1.6] text-muted">{story.body}</p>
              </div>
              <a
                href={`#group-${story.anchorGroup.toLowerCase()}`}
                onClick={() => {
                  setSelectedGroup("ALL");
                  setTeamQuery("");
                }}
                className="mt-3 inline-flex w-fit font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
              >
                {ui.storylineJumpLabel}
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Group & Country Filter Bar */}
      <section
        aria-label={gp.filterGroupLabel}
        className="mt-6 rounded-lg border border-line bg-surface p-4"
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="me-1 font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted">
              {gp.filterGroupLabel}
            </span>
            <button
              type="button"
              aria-pressed={selectedGroup === "ALL"}
              onClick={() => setSelectedGroup("ALL")}
              className={`rounded-md border px-2.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                selectedGroup === "ALL"
                  ? "border-accent bg-accent text-onAccent"
                  : "border-line bg-surfaceRaised text-muted hover:border-lineStrong hover:text-ink"
              }`}
            >
              {gp.filterAllGroups}
            </button>
            {SIM_GROUP_LETTERS.map((letter) => (
              <button
                key={letter}
                type="button"
                aria-pressed={selectedGroup === letter}
                onClick={() =>
                  setSelectedGroup(selectedGroup === letter ? "ALL" : letter)
                }
                className={`rounded-md border px-2.5 py-1 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                  selectedGroup === letter
                    ? "border-accent bg-accent text-onAccent"
                    : "border-line bg-surfaceRaised text-muted hover:border-lineStrong hover:text-ink"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              type="search"
              value={teamQuery}
              onChange={(e) => setTeamQuery(e.target.value)}
              placeholder={gp.filterTeamPlaceholder}
              aria-label={gp.filterTeamPlaceholder}
              className="w-full rounded-md border border-lineStrong bg-surfaceRaised px-3 py-1.5 text-xs text-ink placeholder:text-faint focus:border-accent focus:outline-none sm:w-72"
            />
            {(selectedGroup !== "ALL" || teamQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedGroup("ALL");
                  setTeamQuery("");
                }}
                className="shrink-0 font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
              >
                {gp.filterClear}
              </button>
            )}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line/70 pt-3 text-xs">
          <label
            htmlFor="wwc-groups-tz-select"
            className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted"
          >
            {gp.tzSelectLabel}
          </label>
          <select
            id="wwc-groups-tz-select"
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
        </div>
      </section>

      {/* All 8 Official Groups A–H + All 48 Group Stage Matchups */}
      <section aria-label={gp.fixturesHeading} className="mt-7 grid gap-5 lg:grid-cols-2">
        {visibleGroups.map((grp) => {
          const groupFixtures = WWC2027_GROUP_FIXTURES.filter(
            (f) => f.group === grp.group,
          );

          return (
            <article
              key={grp.group}
              id={`group-${grp.group.toLowerCase()}`}
              className="overflow-hidden rounded-xl border border-line bg-surface"
            >
              {/* Group Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <h2 className="font-heading text-lg font-black uppercase tracking-wide text-ink">
                    {ui.simGroupLabel(grp.group)}
                  </h2>
                </div>
                <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                  {gp.colAdvOdds}
                </span>
              </div>

              {/* 4 Drawn Positions (1..4) */}
              <ol className="divide-y divide-line/60 px-4 py-2 sm:px-5">
                {grp.teams.map((team, idx) => {
                  const odds = grp.advancementOdds[team.key] ?? 50;
                  const potLabel =
                    wwc.drawPots[team.pot - 1]?.pot.split(" (")[0].split("（")[0] ??
                    `P${team.pot}`;
                  return (
                    <li
                      key={team.key}
                      className="flex items-center justify-between gap-2 py-2 text-sm"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-[11px] font-extrabold text-muted tabular-nums">
                          {grp.group}
                          {idx + 1}
                        </span>
                        {team.code ? (
                          <Flag code={team.code} width={22} height={15} className="shrink-0" />
                        ) : (
                          <span className="inline-flex h-4 w-5 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[9px] font-bold text-faint">
                            PO
                          </span>
                        )}
                        <span className="truncate font-heading font-extrabold uppercase text-ink">
                          {formatTeam(team)}
                        </span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2.5 text-xs tabular-nums">
                        <span className="hidden text-[11px] text-faint sm:inline">
                          {team.isPlaceholder ? potLabel : `#${team.rank} · ${potLabel}`}
                        </span>
                        <span className="wwc-emerald-text min-w-[2.5rem] text-end font-heading font-extrabold">
                          {odds}%
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>

              {/* 6 Official Group Stage Fixtures (Matchdays 1–3) */}
              <div className="border-t border-line bg-surfaceRaised/50 px-4 py-3 sm:px-5">
                <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-faint">
                  {gp.fixturesHeading}
                </p>
                <ul className="mt-2 space-y-1.5 text-xs">
                  {groupFixtures.map((fx) => {
                    const home = grp.teams[fx.homeSlot];
                    const away = grp.teams[fx.awaySlot];
                    const dateStr = formatScheduleDate(fx.dateIso, fx.dateEndIso, lang);
                    const isoKickoff = toBrazilKickoffIso(fx.dateIso, fx.kickoffBrt);
                    const localKickoff = mounted
                      ? formatViewerLocalKickoff(fx.dateIso, fx.kickoffBrt, timeZone, lang)
                      : null;
                    const venueStr = fx.lockedVenueCity
                      ? `${fx.lockedStadium ? `${fx.lockedStadium}, ` : ""}${localizeBrazilCity(fx.lockedVenueCity, lang)}`
                      : fx.candidateCities
                        ? `${localizeBrazilCity(fx.candidateCities[0], lang)} / ${localizeBrazilCity(fx.candidateCities[1], lang)}`
                        : "";

                    return (
                      <li
                        key={fx.id}
                        className="flex flex-col justify-between gap-1 rounded-md border border-line/80 bg-surface px-3 py-2 sm:flex-row sm:items-center sm:gap-2"
                      >
                        <div className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-1">
                          <span className="shrink-0 rounded bg-surfaceRaised px-1.5 py-0.5 font-heading text-[10px] font-extrabold text-faint tabular-nums">
                            #{fx.matchNumber}
                          </span>
                          <time
                            dateTime={isoKickoff}
                            className="shrink-0 rounded bg-surfaceRaised px-1.5 py-0.5 font-heading text-[10px] font-extrabold uppercase text-accentText tabular-nums"
                          >
                            {dateStr} · {fx.kickoffBrt} BRT
                          </time>
                          {localKickoff ? (
                            <span
                              dir="ltr"
                              title={timeZone}
                              className="shrink-0 rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-heading text-[10px] font-bold text-emerald-400 tabular-nums"
                            >
                              {localKickoff}
                            </span>
                          ) : null}
                          <span className="inline-flex items-center gap-1 whitespace-nowrap font-heading font-extrabold uppercase text-ink">
                            {home.code ? <Flag code={home.code} width={15} height={10} /> : null}
                            <span>{formatTeam(home)}</span>
                          </span>
                          <span className="font-heading text-[10px] font-bold text-faint">
                            –
                          </span>
                          <span className="inline-flex items-center gap-1 whitespace-nowrap font-heading font-extrabold uppercase text-ink">
                            {away.code ? <Flag code={away.code} width={15} height={10} /> : null}
                            <span>{formatTeam(away)}</span>
                          </span>
                        </div>
                        <span className="shrink-0 text-[11px] text-muted">
                          {gp.matchdayLabel(fx.matchday)} · {venueStr}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </article>
          );
        })}
      </section>

      <p className="mt-4 rounded-lg border border-line bg-surfaceRaised/70 px-4 py-3 text-xs leading-relaxed text-muted">
        {gp.venueAllocationNote}
      </p>

      {/* 1-Click .ics Calendar Sync & Printable A4 Wallchart */}
      <WwcCalendarWallchartBar />

      {/* Interactive 16-Match Knockout Bracket & Champion Predictor */}
      <WwcBracketPredictor />

      {/* Complete 16-Match Knockout Stage Schedule (Matches 49–64) */}
      <section aria-labelledby="wwc-ko-schedule-heading" className="mt-10">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2
              id="wwc-ko-schedule-heading"
              className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              {gp.koSectionHeading}
            </h2>
            <p className="mt-1 max-w-[70ch] text-sm leading-[1.6] text-muted">
              {gp.koSectionLead}
            </p>
          </div>
          <Link
            href={`${wwcHref("/womens-world-cup-2027/draw")}#draw-simulator`}
            className="rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {gp.ctaSimulator}
          </Link>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-ko-table-caption"
          className="wwc-table-wrapper mt-4 rounded-lg border border-line bg-surface"
        >
          <table
            className="wwc-confed-table w-full text-start text-sm"
            style={koTableVars}
          >
            <caption
              id="wwc-ko-table-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3 text-start font-heading text-xs font-extrabold uppercase tracking-wider text-ink"
            >
              {gp.koTableCaption}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-3 text-start">{gp.koColMatch}</th>
                <th scope="col" className="px-4 py-3 text-start">{gp.koColRound}</th>
                <th scope="col" className="px-4 py-3 text-start">{gp.koColDate}</th>
                <th scope="col" className="px-4 py-3 text-start">{gp.koColPairing}</th>
                <th scope="col" className="px-4 py-3 text-start">{gp.koColVenue}</th>
              </tr>
            </thead>
            <tbody>
              {WWC2027_KNOCKOUT_FIXTURES.map((km) => {
                const isFinal = km.round === "final";
                const koIso = toBrazilKickoffIso(km.dateIso, km.kickoffBrt);
                const koLocal = mounted
                  ? formatViewerLocalKickoff(km.dateIso, km.kickoffBrt, timeZone, lang)
                  : null;
                return (
                  <tr
                    key={km.matchNumber}
                    className={`border-b border-line/60 last:border-0 ${
                      isFinal ? "bg-accent/5" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-4 py-2.5 text-start font-heading font-extrabold text-ink tabular-nums"
                    >
                      #{km.matchNumber}
                    </th>
                    <td
                      className={`px-4 py-2.5 font-heading text-xs font-extrabold uppercase ${
                        isFinal ? "text-accentText" : "text-ink"
                      }`}
                    >
                      {gp.roundLabels[km.round]}
                    </td>
                    <td className="px-4 py-2.5 font-heading text-xs font-bold text-ink tabular-nums">
                      <time dateTime={koIso}>
                        {formatScheduleDate(km.dateIso, undefined, lang)} · {km.kickoffBrt} BRT
                      </time>
                      {koLocal ? (
                        <span
                          dir="ltr"
                          title={timeZone}
                          className="ms-1.5 inline-block rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[10.5px] font-bold text-emerald-400 tabular-nums"
                        >
                          {koLocal}
                        </span>
                      ) : null}
                    </td>
                    <td className="px-4 py-2.5 font-heading text-xs font-extrabold uppercase text-accentText">
                      <span dir="ltr" className="inline-block">
                        {km.homeCode} – {km.awayCode}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-xs text-muted">
                      <Link
                        href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${km.stadiumSlug}`}
                        className="hover:text-ink hover:underline"
                      >
                        {km.stadium}, {localizeBrazilCity(km.city, lang)}
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Action Links Bar */}
      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link
          href={wwcHref("/womens-world-cup-2027/tickets")}
          className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
        >
          {gp.ctaTickets}
        </Link>
        <Link
          href={`${wwcHref("/womens-world-cup-2027/draw")}#draw-simulator`}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {gp.ctaSimulator}
        </Link>
        <Link
          href={wwcHref("/womens-world-cup-2027/teams")}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {gp.ctaTeams}
        </Link>
        <Link
          href={wwcHref("/womens-world-cup-2027/stadiums")}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {gp.ctaStadiums}
        </Link>
      </div>

      {/* Collapsible FAQ Accordions */}
      <section aria-labelledby="wwc-groups-faq-heading" className="mt-10">
        <h2
          id="wwc-groups-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {gp.faqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {gp.faqs.map((f, idx) => (
            <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                <span>{f.q}</span>
                <span
                  className="shrink-0 text-accentText transition group-open:rotate-180"
                  aria-hidden="true"
                >
                  ▾
                </span>
              </summary>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/groups" />
    </div>
  );
}
