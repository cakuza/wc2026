"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcBrazilMap } from "@/components/wwc2027/WwcBrazilMap";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { getBracketPredictorCopy } from "@/lib/wwc2027/bracketPredictor";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import {
  getBrazilRegionLabel,
  getLocalizedStadiumCopy,
  getWwcInteractiveCopy,
} from "@/lib/wwc2027/interactiveI18n";
import { getLocalizedUiMisc } from "@/lib/wwc2027/localizedData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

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
  const misc = getLocalizedUiMisc(lang);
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

      {/* Editorial Venue Cards with Real Wikimedia Stadium Photographs */}
      <section className="mt-8 grid gap-5 sm:mt-9 sm:grid-cols-2">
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
