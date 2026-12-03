"use client";

import Link from "next/link";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";

const REGION_BY_STATE: Record<string, string> = {
  RJ: "Southeast",
  SP: "Southeast",
  MG: "Southeast",
  DF: "Central-West",
  CE: "Northeast",
  PE: "Northeast",
  BA: "Northeast",
  RS: "South",
};

export function WwcStadiumsView() {
  const { lang, locale } = useLang();
  const wwc = getWwcCopy(lang);
  const totalCapacity = WWC2027_STADIUMS.reduce((sum, s) => sum + s.capacity, 0);
  const maxCapacity = Math.max(...WWC2027_STADIUMS.map((s) => s.capacity));
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: "/womens-world-cup-2027" },
    { label: wwc.crumbStadiums },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />
      <WwcSubnav />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {wwc.stadiumsEyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {wwc.stadiumsH1}
        </h1>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-muted sm:text-base">
          {wwc.stadiumsLead(totalCapacity.toLocaleString(locale))}
        </p>
      </header>

      {/* Desktop quick comparison table — hidden on narrow mobile to avoid double-stacking */}
      <section className="mt-8 hidden sm:block">
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-stadiums-caption"
          className="wwc-table-wrapper rounded-xl border border-line bg-surface"
        >
          <table className="wwc-stadiums-table w-full text-start text-sm">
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
              {WWC2027_STADIUMS.map((st) => (
                <tr key={st.slug} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-4 py-3 text-start font-heading font-extrabold text-ink">
                    {st.name}
                  </th>
                  <td className="px-4 py-3 text-muted">
                    {st.city}, {st.state}
                  </td>
                  <td className="px-4 py-3 font-heading font-bold text-ink tabular-nums">
                    {st.capacity.toLocaleString(locale)}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted">{st.keyMatches}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Rich Editorial Venue Cards with proportional capacity bar */}
      <section className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2">
        {WWC2027_STADIUMS.map((st) => {
          const capPct = Math.round((st.capacity / maxCapacity) * 100);
          const region = REGION_BY_STATE[st.state] ?? "Brazil";
          const isFinalVenue = st.slug === "maracana-rio-de-janeiro";
          return (
            <article
              key={st.slug}
              className={`overflow-hidden rounded-xl border bg-surface transition hover:border-lineStrong ${
                isFinalVenue ? "border-lineStrong shadow-sm" : "border-line"
              }`}
            >
              {isFinalVenue ? <div className="wwc-brazil-stripe" aria-hidden="true" /> : null}
              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-widest">
                      {st.city}, {st.state} · {region}
                    </p>
                    <h2 className="mt-1 font-heading text-xl font-extrabold uppercase leading-tight tracking-wide text-ink">
                      {st.name}
                    </h2>
                  </div>
                  <div className="shrink-0 rounded-lg border border-line bg-surfaceRaised px-3 py-1.5 text-end">
                    <p className="font-heading text-sm font-black leading-none text-ink tabular-nums">
                      {st.capacity.toLocaleString(locale)}
                    </p>
                    <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider text-faint">
                      {wwc.seatsLabel}
                    </p>
                  </div>
                </div>

                {/* Relative capacity scale bar */}
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surfaceSubtle" aria-hidden="true">
                  <div className="wwc-progress-fill h-full rounded-full" style={{ width: `${capPct}%` }} />
                </div>

                <p className="mt-3 text-sm leading-[1.6] text-muted">{st.description}</p>
                <p className="mt-3 rounded-lg border border-line/70 bg-surfaceRaised px-3.5 py-2.5 text-xs leading-[1.6] text-muted">
                  <strong className="text-ink">{wwc.pedigreeLabel}</strong> {st.womensFootballNote}
                </p>
                <p className="mt-3 font-heading text-xs font-bold uppercase tracking-wider text-accentText">
                  {st.keyMatches}
                </p>
              </div>
            </article>
          );
        })}
      </section>

      <div className="mt-9 flex flex-wrap gap-3">
        <Link
          href="/womens-world-cup-2027/draw"
          className="rounded-lg bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
        >
          {wwc.stadiumsCtaDraw}
        </Link>
        <Link
          href="/womens-world-cup-2027/teams"
          className="rounded-lg border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
        >
          {wwc.stadiumsCtaTeams(confirmedCount, WWC2027_META.totalTeams)}
        </Link>
      </div>
    </div>
  );
}
