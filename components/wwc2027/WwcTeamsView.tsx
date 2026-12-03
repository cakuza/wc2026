"use client";

import Link from "next/link";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import { WwcTeamQuickFilter } from "@/components/wwc2027/WwcTeamQuickFilter";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";

const UEFA_KEY_MAP: Record<string, string> = {
  England: "england",
  Ukraine: "ukraine",
  Netherlands: "netherlands",
  Slovenia: "slovenia",
  Sweden: "sweden",
  Scotland: "scotland",
  Italy: "italy",
  Finland: "finland",
  Norway: "norway",
  Wales: "wales",
  Iceland: "iceland",
  Portugal: "portugal",
  Austria: "austria",
  Switzerland: "switzerland",
  "Republic of Ireland": "ireland",
  Poland: "poland",
};

export function WwcTeamsView() {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);
  const confirmed = WWC2027_QUALIFIED_TEAMS.length;
  const remaining = WWC2027_META.totalTeams - confirmed;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: "/womens-world-cup-2027" },
    { label: wwc.crumbTeams },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />
      <WwcSubnav />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {wwc.teamsEyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {wwc.teamsH1(confirmed, WWC2027_META.totalTeams)}
        </h1>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-muted sm:text-base">
          {wwc.teamsLeadBeforeLink(confirmed, remaining)}
          <Link href="/womens-world-cup-2027/draw" className="font-semibold text-accentText underline underline-offset-2">
            {wwc.teamsLeadLink}
          </Link>
          {wwc.teamsLeadAfterLink}
        </p>
      </header>

      {/* Instant country status lookup */}
      <WwcTeamQuickFilter />

      {/* Dec 5 UEFA Round 2 Play-Off Deciders */}
      <section className="mt-9 rounded-xl border border-lineStrong bg-surface p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl">
              {wwc.uefaHeading}
            </h2>
            <p className="mt-1.5 max-w-[68ch] text-sm leading-[1.6] text-muted">{wwc.uefaLead}</p>
          </div>
          <span className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-accentText">
            {wwc.uefaBadge}
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {WWC2027_UEFA_PLAYOFF_TIES.map((tie) => {
            const homeName = wwcCountryName(UEFA_KEY_MAP[tie.homeSecondLeg] ?? tie.homeSecondLeg, lang, tie.homeSecondLeg);
            const awayName = wwcCountryName(UEFA_KEY_MAP[tie.awaySecondLeg] ?? tie.awaySecondLeg, lang, tie.awaySecondLeg);
            return (
              <div
                key={tie.id}
                className="rounded-xl border border-line bg-surfaceRaised p-4 transition hover:border-lineStrong"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase text-ink">
                    <Flag code={tie.homeCode} width={22} height={15} />
                    <span>{homeName}</span>
                    <span className="text-xs font-normal text-faint">vs</span>
                    <Flag code={tie.awayCode} width={22} height={15} />
                    <span>{awayName}</span>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="rounded bg-surface px-2 py-0.5 text-xs font-bold text-accentText tabular-nums">
                    {wwc.uefaFirstLeg} {tie.firstLegResult}
                  </span>
                </div>
                <p className="mt-2 text-xs text-faint">
                  {wwc.uefaSecondLeg} {tie.secondLegDate}
                  {tie.secondLegVenue ? ` · ${tie.secondLegVenue}` : ""}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Semantic responsive confederation table (modern-web-guidance: responsive-table) */}
      <section className="mt-9">
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-confed-caption"
          className="wwc-table-wrapper rounded-xl border border-line bg-surface"
        >
          <table className="wwc-confed-table w-full text-start text-sm">
            <caption
              id="wwc-confed-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3.5 text-start font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
            >
              {wwc.tableCaption}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-3 text-start">{wwc.colConfed}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colRegion}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colSlots}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colConfirmed}</th>
                <th scope="col" className="px-4 py-3 text-start">{wwc.colStatusDate}</th>
              </tr>
            </thead>
            <tbody>
              {WWC2027_CONFEDERATIONS.map((c) => (
                <tr key={c.id} className="border-b border-line/60 last:border-0">
                  <th scope="row" className="px-4 py-3 text-start font-heading font-extrabold uppercase text-ink">
                    {c.label}
                  </th>
                  <td className="px-4 py-3 text-muted">{c.region}</td>
                  <td className="px-4 py-3 font-heading font-bold text-ink tabular-nums">{c.totalSlots}</td>
                  <td className="px-4 py-3 font-heading font-bold tabular-nums">
                    <span className={c.pendingCount === 0 ? "wwc-status-ok" : "text-accentText"}>
                      {c.confirmedCount} / {c.totalSlots}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold text-muted">{c.decisionDateLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Confirmed Teams grouped by region */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.confirmedByRegionHeading}
        </h2>
        <div className="mt-5 space-y-5">
          {WWC2027_CONFEDERATIONS.map((conf) => {
            const confTeams = WWC2027_QUALIFIED_TEAMS.filter((t) => t.confederation === conf.id);
            return (
              <div key={conf.id} className="rounded-xl border border-line bg-surface p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
                    {conf.region} ({conf.label})
                  </h3>
                  <span
                    className={`rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider ${
                      conf.pendingCount === 0 ? "wwc-status-ok" : "text-accentText"
                    }`}
                  >
                    {wwc.confirmedCountLabel(conf.confirmedCount, conf.totalSlots, conf.decisionDateLabel)}
                  </span>
                </div>
                <p className="mt-2 max-w-[70ch] text-sm leading-[1.6] text-muted">{conf.details}</p>

                {confTeams.length > 0 ? (
                  <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    {confTeams.map((team) => (
                      <div
                        key={team.key}
                        className="flex items-center gap-3 rounded-lg border border-line bg-surfaceRaised px-3 py-2.5"
                      >
                        <Flag code={team.code} width={28} height={20} />
                        <div className="min-w-0">
                          <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                            {wwcCountryName(team.key, lang, team.name)}
                          </p>
                          {team.note ? (
                            <p className="truncate text-[11px] text-accentText">{team.note}</p>
                          ) : (
                            <p className="text-[11px] text-faint">{wwc.tagQualified}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {conf.id === "PLAYOFF" && conf.activeContenders && conf.activeContenders.length > 0 ? (
                  <p className="mt-3.5 text-xs leading-relaxed text-faint">
                    <strong className="text-muted">{wwc.playoffPathwayLabel}</strong>{" "}
                    {conf.activeContenders.join(" · ")}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
