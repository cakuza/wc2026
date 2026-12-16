"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import { COMMON_TIMEZONES, formatTimeZoneLabel } from "@/lib/timezone";
import { WwcBrazilMap } from "@/components/wwc2027/WwcBrazilMap";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { getBracketPredictorCopy } from "@/lib/wwc2027/bracketPredictor";
import { getOfficialWwcDraw, type SimTeam } from "@/lib/wwc2027/drawSimulator";
import {
  BRAZIL_HOST_TIMEZONE,
  WWC2027_GROUP_FIXTURES,
  WWC2027_KNOCKOUT_FIXTURES,
  formatScheduleDate,
  formatViewerLocalKickoff,
  getWwcGroupsPageCopy,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import {
  getBrazilRegionLabel,
  getLocalizedStadiumCopy,
  getWwcInteractiveCopy,
} from "@/lib/wwc2027/interactiveI18n";
import { getLocalizedUiMisc } from "@/lib/wwc2027/localizedData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

type StadiumMatchItem =
  | {
      kind: "group";
      matchNumber: number;
      dateIso: string;
      kickoffBrt: string;
      stageLabel: string;
      home: SimTeam;
      away: SimTeam;
      isFinal: false;
    }
  | {
      kind: "knockout";
      matchNumber: number;
      dateIso: string;
      kickoffBrt: string;
      stageLabel: string;
      homeCode: string;
      awayCode: string;
      isFinal: boolean;
    };

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(a)));
}

function formatFlightTime(km: number, formatDuration: (h: number, m: number) => string): string {
  if (km === 0) return formatDuration(0, 0);
  const totalMinutes = Math.round((km / 780) * 60 + 35);
  const hours = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return formatDuration(hours, mins);
}

export function WwcStadiumsView() {
  const { lang, locale } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const misc = getLocalizedUiMisc(lang);
  const officialDraw = useMemo(() => getOfficialWwcDraw(), []);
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

  const stadiumFixturesBySlug = useMemo(() => {
    const groupTeamLookup = new Map(officialDraw.groups.map((g) => [g.group, g.teams]));
    const bySlug: Record<string, StadiumMatchItem[]> = {};
    for (const st of WWC2027_STADIUMS) {
      const items: StadiumMatchItem[] = [];
      for (const gf of WWC2027_GROUP_FIXTURES) {
        if (gf.lockedVenueCity !== st.city) continue;
        const teams = groupTeamLookup.get(gf.group);
        if (!teams) continue;
        items.push({
          kind: "group",
          matchNumber: gf.matchNumber,
          dateIso: gf.dateIso,
          kickoffBrt: gf.kickoffBrt,
          stageLabel: ui.simGroupLabel(gf.group),
          home: teams[gf.homeSlot],
          away: teams[gf.awaySlot],
          isFinal: false,
        });
      }
      for (const kf of WWC2027_KNOCKOUT_FIXTURES) {
        if (kf.stadiumSlug !== st.slug) continue;
        items.push({
          kind: "knockout",
          matchNumber: kf.matchNumber,
          dateIso: kf.dateIso,
          kickoffBrt: kf.kickoffBrt,
          stageLabel: gp.roundLabels[kf.round],
          homeCode: kf.homeCode,
          awayCode: kf.awayCode,
          isFinal: kf.round === "final",
        });
      }
      items.sort((a, b) =>
        `${a.dateIso}T${a.kickoffBrt}`.localeCompare(`${b.dateIso}T${b.kickoffBrt}`),
      );
      bySlug[st.slug] = items;
    }
    return bySlug;
  }, [officialDraw, gp.roundLabels, ui]);

  const predictorCta = getBracketPredictorCopy(lang).jumpCta.replace("↓", lang === "ar" ? "←" : "→");
  const totalCapacity = WWC2027_STADIUMS.reduce((sum, s) => sum + s.capacity, 0);
  const maxCapacity = Math.max(...WWC2027_STADIUMS.map((s) => s.capacity));
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;

  // Interactive Travel & Climate Matrix defaults to the most extreme north-south corridor
  const [fromSlug, setFromSlug] = useState<string>("beira-rio-porto-alegre");
  const [toSlug, setToSlug] = useState<string>("arena-castelao-fortaleza");

  const fromVenue = WWC2027_STADIUMS.find((s) => s.slug === fromSlug) ?? WWC2027_STADIUMS[5];
  const toVenue = WWC2027_STADIUMS.find((s) => s.slug === toSlug) ?? WWC2027_STADIUMS[4];
  const distKm = haversineKm(fromVenue.lat, fromVenue.lon, toVenue.lat, toVenue.lon);
  const tempSwing = toVenue.avgTempC - fromVenue.avgTempC;
  const elevDelta = toVenue.elevationM - fromVenue.elevationM;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbStadiums },
  ];

  const stadiumTableVars = {
    "--wwc-col-2": JSON.stringify(wwc.colCity),
    "--wwc-col-3": JSON.stringify(wwc.colCapacity),
    "--wwc-col-4": JSON.stringify(wwc.colRole),
  } as CSSProperties;

  const climateTableVars = {
    "--wwc-col-2": JSON.stringify(ui.climateColRegion),
    "--wwc-col-3": JSON.stringify(ui.climateColTemp),
    "--wwc-col-4": JSON.stringify(ui.climateColHumidity),
    "--wwc-col-5": JSON.stringify(ui.climateColElev),
  } as CSSProperties;

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {wwc.stadiumsEyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {wwc.stadiumsH1}
        </h1>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-muted sm:text-base" suppressHydrationWarning>
          {wwc.stadiumsLead(new Intl.NumberFormat(locale).format(totalCapacity))}
        </p>
      </header>

      {/* Authentic 27-state IBGE Brazil 8-Host-City Map with primary stadium photo */}
      <WwcBrazilMap />

      {/* Brazil 4-Region Travel Distance & June-July Climate Stress Matrix */}
      <section
        id="climate-matrix"
        aria-labelledby="climate-matrix-heading"
        className="mt-8 overflow-hidden rounded-lg border border-lineStrong bg-surface"
      >
        <div className="border-b border-line bg-surfaceRaised px-5 py-4">
          <h2
            id="climate-matrix-heading"
            className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl"
          >
            {ui.climateHeading}
          </h2>
          <p className="mt-1 max-w-[70ch] text-xs leading-[1.6] text-muted sm:text-sm">
            {ui.climateSub}
          </p>
        </div>

        <div className="p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                {ui.climateFrom}
              </span>
              <select
                data-testid="climate-from-select"
                value={fromSlug}
                onChange={(e) => setFromSlug(e.target.value)}
                className="mt-1 w-full rounded-md border border-lineStrong bg-surfaceRaised px-3 py-2 text-sm font-semibold text-ink focus:border-accent focus:outline-none"
              >
                {WWC2027_STADIUMS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.city} ({s.state}) · {s.avgTempC}°C
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                {ui.climateTo}
              </span>
              <select
                data-testid="climate-to-select"
                value={toSlug}
                onChange={(e) => setToSlug(e.target.value)}
                className="mt-1 w-full rounded-md border border-lineStrong bg-surfaceRaised px-3 py-2 text-sm font-semibold text-ink focus:border-accent focus:outline-none"
              >
                {WWC2027_STADIUMS.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.city} ({s.state}) · {s.avgTempC}°C
                  </option>
                ))}
              </select>
            </label>
          </div>

          <dl
            data-testid="climate-matrix-readout"
            className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                {ui.climateDistance}
              </dt>
              <dd className="mt-1 font-heading text-xl font-black text-ink tabular-nums">
                {distKm.toLocaleString(locale)} km
              </dd>
            </div>
            <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                {ui.climateFlightEst}
              </dt>
              <dd className="mt-1 font-heading text-xl font-black text-ink tabular-nums">
                {formatFlightTime(distKm, misc.flightDuration)}
              </dd>
            </div>
            <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                {ui.climateTempSwing}
              </dt>
              <dd className="mt-1 font-heading text-xl font-black text-accentText tabular-nums">
                <span dir="ltr" className="inline-block">
                  {tempSwing > 0 ? `+${tempSwing}°C` : `${tempSwing}°C`}
                </span>
              </dd>
            </div>
            <div className="rounded-md border border-line bg-surfaceRaised px-3.5 py-2.5">
              <dt className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
                {ui.climateElevDelta}
              </dt>
              <dd className="mt-1 font-heading text-xl font-black text-ink tabular-nums">
                <span dir="ltr" className="inline-block">
                  {elevDelta > 0 ? `+${elevDelta.toLocaleString(locale)} m` : `${elevDelta.toLocaleString(locale)} m`}
                </span>
              </dd>
            </div>
          </dl>

          {/* Compact 8-City Climate Table (responsive-table with localized CSS vars) */}
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="climate-table-caption"
            className="wwc-table-wrapper mt-4 rounded-md border border-line bg-surface"
          >
            <table
              className="wwc-confed-table w-full text-start text-xs sm:text-sm"
              style={climateTableVars}
            >
              <caption
                id="climate-table-caption"
                className="border-b border-line bg-surfaceRaised px-3.5 py-2.5 text-start font-heading text-xs font-extrabold uppercase tracking-wider text-ink"
              >
                {ui.climateColCity} · {ui.climateColTemp}
              </caption>
              <thead>
                <tr className="border-b border-line bg-surfaceRaised font-heading text-[11px] font-bold uppercase tracking-wider text-faint">
                  <th scope="col" className="px-3.5 py-2.5 text-start">{ui.climateColCity}</th>
                  <th scope="col" className="px-3.5 py-2.5 text-start">{ui.climateColRegion}</th>
                  <th scope="col" className="px-3.5 py-2.5 text-start">{ui.climateColTemp}</th>
                  <th scope="col" className="px-3.5 py-2.5 text-start">{ui.climateColHumidity}</th>
                  <th scope="col" className="px-3.5 py-2.5 text-start">{ui.climateColElev}</th>
                </tr>
              </thead>
              <tbody>
                {WWC2027_STADIUMS.map((st) => (
                  <tr key={st.slug} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-3.5 py-2.5 text-start font-heading font-extrabold text-ink">
                      <span lang="pt-BR">{st.city}</span>, {st.state}
                    </th>
                    <td className="px-3.5 py-2.5 text-muted">
                      {getBrazilRegionLabel(st.regionId, lang)}
                    </td>
                    <td className="px-3.5 py-2.5 font-heading font-bold text-ink tabular-nums">
                      <span dir="ltr" className="inline-block">
                        {st.avgTempC}°C ({st.avgLowC}–{st.avgHighC}°)
                      </span>
                    </td>
                    <td className="px-3.5 py-2.5 text-muted tabular-nums">{st.humidityPct}%</td>
                    <td className="px-3.5 py-2.5 text-muted tabular-nums">
                      {st.elevationM.toLocaleString(locale)} m
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Desktop quick comparison table — hidden on narrow mobile to avoid double-stacking */}
      <section className="mt-8 hidden sm:block">
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-stadiums-caption"
          className="wwc-table-wrapper rounded-lg border border-line bg-surface"
        >
          <table
            className="wwc-stadiums-table w-full text-start text-sm"
            style={stadiumTableVars}
          >
            <caption
              id="wwc-stadiums-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3.5 text-start font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
            >
              {wwc.stadiumsTableCaption}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-3 text-start">{wwc.colStadium}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colCity}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colCapacity}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colRole}</th>
              </tr>
            </thead>
            <tbody>
              {WWC2027_STADIUMS.map((st) => {
                const stCopy = getLocalizedStadiumCopy(st.slug, lang, {
                  keyMatches: st.keyMatches,
                  description: st.description,
                  womensFootballNote: st.womensFootballNote,
                  climateNote: st.climateNote,
                });
                return (
                  <tr key={st.slug} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-4 py-3 text-start font-heading font-extrabold text-ink">
                      {st.name}
                    </th>
                    <td className="px-4 py-3 text-muted">
                      <span lang="pt-BR">{st.city}</span>, {st.state}
                    </td>
                    <td className="px-4 py-3 font-heading font-bold text-ink tabular-nums">
                      {st.capacity.toLocaleString(locale)}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">{stCopy.keyMatches}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Editorial Venue Cards with Real Wikimedia Stadium Photographs & Confirmed Match Schedules */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-xs sm:mt-9">
        <label
          htmlFor="wwc-stadiums-tz-select"
          className="font-heading text-[11px] font-extrabold uppercase tracking-wider text-muted"
        >
          {gp.tzSelectLabel}
        </label>
        <select
          id="wwc-stadiums-tz-select"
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

      <section className="mt-5 grid gap-5 sm:grid-cols-2">
        {WWC2027_STADIUMS.map((st) => {
          const capPct = Math.round((st.capacity / maxCapacity) * 100);
          const region = getBrazilRegionLabel(st.regionId, lang);
          const isFinalVenue = st.slug === "maracana-rio-de-janeiro";
          const stCopy = getLocalizedStadiumCopy(st.slug, lang, {
            keyMatches: st.keyMatches,
            description: st.description,
            womensFootballNote: st.womensFootballNote,
            climateNote: st.climateNote,
          });
          const venueMatches = stadiumFixturesBySlug[st.slug] ?? [];
          return (
            <article
              key={st.slug}
              id={st.slug}
              className={`scroll-mt-24 overflow-hidden rounded-lg border bg-surface transition hover:border-lineStrong ${
                isFinalVenue ? "border-lineStrong border-t-2 border-t-accent" : "border-line"
              }`}
            >
              {/* Below-the-fold card image: loading="lazy" alone (per optimize-image-priority) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-line bg-surfaceRaised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={st.image}
                  alt={`${st.name}, ${st.city}`}
                  width={800}
                  height={450}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-2 end-2 rounded bg-canvas/85 px-2 py-0.5 text-[10px] font-medium text-muted backdrop-blur-sm">
                  {st.imageCredit} · {st.imageLicense}
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-widest">
                      <span lang="pt-BR">{st.city}</span>, {st.state} · {region}
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-extrabold uppercase leading-tight tracking-wide text-ink">
                      {st.name}
                    </h2>
                  </div>
                  <div className="shrink-0 text-end">
                    <p className="font-heading text-base font-black leading-none text-ink tabular-nums">
                      {st.capacity.toLocaleString(locale)}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
                      {wwc.seatsLabel}
                    </p>
                  </div>
                </div>

                {/* Relative capacity scale bar */}
                <div className="mt-3 h-1 overflow-hidden rounded-sm bg-surfaceSubtle" aria-hidden="true">
                  <div className="wwc-progress-fill h-full" style={{ width: `${capPct}%` }} />
                </div>

                <p className="mt-3 text-sm leading-[1.6] text-muted">{stCopy.description}</p>
                <p className="mt-3 border-t border-line pt-3 text-xs leading-[1.6] text-muted">
                  <strong className="text-ink">{wwc.pedigreeLabel}</strong> {stCopy.womensFootballNote}
                </p>
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-heading text-xs font-bold uppercase tracking-wider text-accentText">
                    {stCopy.keyMatches}
                  </p>
                  <span className="text-[11px] font-semibold text-faint">{stCopy.climateNote}</span>
                </div>

                {/* Confirmed Match-by-Match Schedule at This Stadium */}
                <div className="mt-4 border-t border-line pt-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                      {ui.stadiumMatchesHeading(venueMatches.length)}
                    </h3>
                    <span className="text-[11px] text-faint">{ui.stadiumMatchesHint}</span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs">
                    {venueMatches.map((m) => {
                      const isoKickoff = toBrazilKickoffIso(m.dateIso, m.kickoffBrt);
                      const dateStr = formatScheduleDate(m.dateIso, undefined, lang);
                      const localKickoff = mounted
                        ? formatViewerLocalKickoff(m.dateIso, m.kickoffBrt, timeZone, lang)
                        : null;
                      return (
                        <li
                          key={m.matchNumber}
                          className={`flex flex-col gap-1 rounded border px-2.5 py-2 ${
                            m.isFinal
                              ? "border-accent/45 bg-accent/5"
                              : "border-line/70 bg-surfaceRaised/60"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-surface px-1.5 py-0.5 font-heading text-[10px] font-extrabold text-faint tabular-nums">
                                #{m.matchNumber}
                              </span>
                              <time
                                dateTime={isoKickoff}
                                className="font-heading text-[11px] font-extrabold uppercase text-accentText tabular-nums"
                              >
                                {dateStr} · {m.kickoffBrt} BRT
                              </time>
                              {localKickoff ? (
                                <span
                                  dir="ltr"
                                  title={timeZone}
                                  className="rounded border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 font-heading text-[10px] font-bold text-emerald-400 tabular-nums"
                                >
                                  {localKickoff}
                                </span>
                              ) : null}
                            </div>
                            <span
                              className={`font-heading text-[10px] font-extrabold uppercase tracking-wider ${
                                m.isFinal ? "text-accentText" : "text-faint"
                              }`}
                            >
                              {m.stageLabel}
                            </span>
                          </div>
                          {m.kind === "group" ? (
                            <div className="flex flex-wrap items-center gap-1.5 font-heading text-xs font-extrabold uppercase text-ink">
                              <span className="inline-flex items-center gap-1">
                                {m.home.code ? <Flag code={m.home.code} width={15} height={10} /> : null}
                                <span>{formatTeam(m.home)}</span>
                              </span>
                              <span className="text-[10px] font-bold text-faint">–</span>
                              <span className="inline-flex items-center gap-1">
                                {m.away.code ? <Flag code={m.away.code} width={15} height={10} /> : null}
                                <span>{formatTeam(m.away)}</span>
                              </span>
                            </div>
                          ) : (
                            <div className="font-heading text-xs font-extrabold uppercase text-ink">
                              <span dir="ltr" className="inline-block">
                                {m.homeCode} – {m.awayCode}
                              </span>
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      <section aria-labelledby="wwc-stadiums-faq-heading" className="mt-9">
        <h2
          id="wwc-stadiums-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {wwc.stadiumsFaqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {wwc.stadiumsFaqs.map((f, idx) => (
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

      <div className="mt-8 flex flex-wrap gap-2.5">
        <Link
          href={`${wwcHref("/womens-world-cup-2027/groups")}#bracket-predictor`}
          className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
        >
          {predictorCta}
        </Link>
        <Link
          href={wwcHref("/womens-world-cup-2027/draw")}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {wwc.stadiumsCtaDraw}
        </Link>
        <Link
          href={wwcHref("/womens-world-cup-2027/teams")}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {wwc.stadiumsCtaTeams(confirmedCount, WWC2027_META.totalTeams)}
        </Link>
        <Link
          href={wwcHref("/womens-world-cup-2027/tickets")}
          className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
        >
          {wwc.drawCtaTickets}
        </Link>
      </div>

      <WwcLanguageBar basePath="/womens-world-cup-2027/stadiums" />
    </div>
  );
}
