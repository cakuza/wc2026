"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { WwcPlayoffTripleHeader } from "@/components/wwc2027/WwcPlayoffTripleHeader";
import { WwcTeamPathInspector } from "@/components/wwc2027/WwcTeamPathInspector";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";
import { WWC2027_SIM_TEAMS, getTeamOfficialGroup } from "@/lib/wwc2027/drawSimulator";
import { getBracketPredictorCopy } from "@/lib/wwc2027/bracketPredictor";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import {
  getLocalizedConfederation,
  getLocalizedTeamNote,
  localizePlayoffContender,
  localizeUefaSecondLegDate,
  localizeUefaVenue,
} from "@/lib/wwc2027/localizedData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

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
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const predictorCta = getBracketPredictorCopy(lang).jumpCta.replace("↓", lang === "ar" ? "←" : "→");
  const [expandedTieId, setExpandedTieId] = useState<string | null>(null);
  const confirmed = WWC2027_QUALIFIED_TEAMS.length;
  const remaining = WWC2027_META.totalTeams - confirmed;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbTeams },
  ];

  const confedTableVars = {
    "--wwc-col-2": JSON.stringify(wwc.colRegion),
    "--wwc-col-3": JSON.stringify(wwc.colSlots),
    "--wwc-col-4": JSON.stringify(wwc.colConfirmed),
    "--wwc-col-5": JSON.stringify(wwc.colStatusDate),
  } as CSSProperties;

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      <header>
        <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
          {wwc.teamsEyebrow}
        </p>
        <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl">
          {wwc.teamsH1(confirmed, WWC2027_META.totalTeams)}
        </h1>
        <p className="mt-3 max-w-[68ch] text-[15px] leading-[1.65] text-muted sm:text-base">
          {wwc.teamsLeadBeforeLink(confirmed, remaining)}
          <Link href={wwcHref("/womens-world-cup-2027/draw")} className="font-semibold text-accentText underline underline-offset-2">
            {wwc.teamsLeadLink}
          </Link>
          {wwc.teamsLeadAfterLink}
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Link
            href={wwcHref("/womens-world-cup-2027/bracket")}
            className="rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {predictorCta}
          </Link>
          <Link
            href={wwcHref("/womens-world-cup-2027/groups")}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {wwc.spotCtaDraw}
          </Link>
        </div>
      </header>

      {/* Single Unified Team-by-Team Schedule & Knockout Path Inspector (duplicate QuickFilter removed) */}
      <WwcTeamPathInspector />

      {/* Semantic responsive confederation table — immediate slot overview */}
      <section className="mt-8">
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-confed-caption"
          className="wwc-table-wrapper rounded-lg border border-line bg-surface"
        >
          <table
            className="wwc-confed-table w-full text-start text-sm"
            style={confedTableVars}
          >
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
              {WWC2027_CONFEDERATIONS.map((rawC) => {
                const c = getLocalizedConfederation(rawC, lang);
                return (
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
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* A–Z Alphabetical Country List (29/32 Confirmed) — Collapsible to prevent repeating 29 teams twice */}
      <details className="group mt-8 rounded-lg border border-line bg-surface p-5">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3">
          <div>
            <h2
              id="wwc-teams-az-heading"
              className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl"
            >
              {wwc.teamsAzHeading(confirmed, WWC2027_META.totalTeams)}
            </h2>
            <p className="mt-1 max-w-[70ch] text-xs leading-[1.6] text-muted">
              {wwc.teamsAzSub}
            </p>
          </div>
          <span className="shrink-0 font-heading text-sm font-extrabold text-accentText transition group-open:rotate-180" aria-hidden="true">
            ▾
          </span>
        </summary>

        <ol className="mt-4 grid grid-cols-1 gap-2 border-t border-line pt-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...WWC2027_QUALIFIED_TEAMS]
            .map((team) => {
              const sim = WWC2027_SIM_TEAMS.find((s) => s.key === team.key);
              const official = getTeamOfficialGroup(team.key);
              const localizedName = wwcCountryName(team.key, lang, team.name);
              const potNum = sim?.pot ?? 4;
              const potLabel =
                wwc.drawPots[potNum - 1]?.pot.split(" (")[0].split("（")[0] ?? `Pot ${potNum}`;
              return { team, localizedName, potLabel, rank: sim?.rank, officialSlot: official?.slot };
            })
            .sort((a, b) => a.localizedName.localeCompare(b.localizedName, lang))
            .map((entry, idx) => (
              <li
                key={entry.team.key}
                className="flex items-center justify-between gap-3 rounded-md border border-line bg-surfaceRaised px-3 py-2"
              >
                <span className="flex min-w-0 flex-1 items-center gap-2">
                  <span className="w-5 shrink-0 font-heading text-[11px] font-bold text-faint tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <Flag code={entry.team.code} width={22} height={15} className="shrink-0" />
                  <span className="truncate font-heading text-[13px] font-extrabold text-ink sm:text-sm">
                    {entry.localizedName}
                  </span>
                </span>
                <span className="shrink-0 rounded bg-surface px-1.5 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider text-muted tabular-nums">
                  {entry.officialSlot ? (
                    <>
                      <span className="font-extrabold text-accentText">{entry.officialSlot}</span>
                      {" · "}
                    </>
                  ) : null}
                  {entry.potLabel}
                  {entry.rank ? ` · #${entry.rank}` : ""}
                </span>
              </li>
            ))}
        </ol>

        <p className="mt-4 border-t border-line pt-3 text-xs leading-[1.6] text-muted">
          {wwc.teamsAzPlayoffNote}
        </p>
      </details>

      {/* Broadcast-Grade Rabat Feb 26, 2027 Single-Day Triple-Header Match Center */}
      <WwcPlayoffTripleHeader />

      {/* Confirmed Teams grouped by region — delivered immediately as promised by H1 */}
      <section className="mt-9">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.confirmedByRegionHeading}
        </h2>
        <div className="mt-4 space-y-4">
          {WWC2027_CONFEDERATIONS.map((rawConf) => {
            const conf = getLocalizedConfederation(rawConf, lang);
            const confTeams = WWC2027_QUALIFIED_TEAMS.filter((t) => t.confederation === conf.id);
            return (
              <div key={conf.id} className="rounded-lg border border-line bg-surface p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
                    {conf.region} ({conf.label})
                  </h3>
                  <span
                    className={`font-heading text-xs font-extrabold uppercase tracking-wider ${
                      conf.pendingCount === 0 ? "wwc-status-ok" : "text-accentText"
                    }`}
                  >
                    {wwc.confirmedCountLabel(conf.confirmedCount, conf.totalSlots, conf.decisionDateLabel)}
                  </span>
                </div>
                <p className="mt-1.5 max-w-[70ch] text-sm leading-[1.6] text-muted">{conf.details}</p>

                {confTeams.length > 0 ? (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                    {confTeams.map((team) => {
                      const localizedNote = getLocalizedTeamNote(team.note, lang);
                      const official = getTeamOfficialGroup(team.key);
                      const groupBadge = official
                        ? `${wwc.drawGroupLabel(official.group)} · ${official.slot}`
                        : null;
                      return (
                        <div
                          key={team.key}
                          className="flex items-center gap-3 rounded-md border border-line bg-surfaceRaised px-3 py-2.5"
                        >
                          <Flag code={team.code} width={28} height={20} />
                          <div className="min-w-0">
                            <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                              {wwcCountryName(team.key, lang, team.name)}
                            </p>
                            {groupBadge ? (
                              <p className="truncate text-[11px] text-accentText">
                                <span className="font-heading font-bold uppercase">{groupBadge}</span>
                                {localizedNote ? (
                                  <span className="text-muted"> · {localizedNote}</span>
                                ) : null}
                              </p>
                            ) : localizedNote ? (
                              <p className="truncate text-[11px] text-accentText">{localizedNote}</p>
                            ) : (
                              <p className="text-[11px] text-faint">{wwc.tagQualified}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {conf.id === "PLAYOFF" && conf.activeContenders && conf.activeContenders.length > 0 ? (
                  <p className="mt-3.5 text-xs leading-relaxed text-faint">
                    <strong className="text-muted">{wwc.playoffPathwayLabel}</strong>{" "}
                    {conf.activeContenders.map((entry) => localizePlayoffContender(entry, lang)).join(" · ")}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </section>

      {/* Dec 5 UEFA Round 2 Play-Off Deciders — Completed 3 weeks ago, neatly collapsed by default */}
      <details
        id="uefa-playoffs"
        className="group mt-9 overflow-hidden rounded-lg border border-line bg-surface"
      >
        <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-2 bg-surfaceRaised px-5 py-4">
          <div>
            <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl">
              {wwc.uefaHeading}
            </h2>
            <p className="mt-1 max-w-[68ch] text-xs leading-[1.6] text-muted">{wwc.uefaLead}</p>
          </div>
          <span className="inline-flex items-center gap-2 font-heading text-xs font-extrabold uppercase tracking-wider text-accentText">
            <span>{wwc.uefaBadge}</span>
            <span className="transition group-open:rotate-180" aria-hidden="true">▾</span>
          </span>
        </summary>

        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2">
          {WWC2027_UEFA_PLAYOFF_TIES.map((tie) => {
            const homeName = wwcCountryName(UEFA_KEY_MAP[tie.homeSecondLeg] ?? tie.homeSecondLeg, lang, tie.homeSecondLeg);
            const awayName = wwcCountryName(UEFA_KEY_MAP[tie.awaySecondLeg] ?? tie.awaySecondLeg, lang, tie.awaySecondLeg);
            const localizedFirstLeg =
              lang === "en"
                ? tie.firstLegResult
                : `${awayName} ${tie.firstLegAwayGoals}–${tie.firstLegHomeGoals} ${homeName}`;
            const localizedSecondLeg = `${homeName} ${tie.secondLegHomeGoals}–${tie.secondLegAwayGoals} ${awayName}`;
            const localizedSecondLegDate = localizeUefaSecondLegDate(tie.secondLegDate, lang);
            const isOpen = expandedTieId === tie.id;
            const isDirect = tie.outcome === "qualified_direct";

            return (
              <div key={tie.id} className="bg-surface">
                <button
                  type="button"
                  data-testid={`uefa-tie-btn-${tie.id}`}
                  aria-expanded={isOpen}
                  onClick={() => setExpandedTieId(isOpen ? null : tie.id)}
                  className="w-full px-5 py-4 text-start transition hover:bg-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 flex-wrap items-center gap-2 font-heading text-sm font-extrabold uppercase text-ink">
                      <Flag code={tie.homeCode} width={22} height={15} />
                      <span>{homeName}</span>
                      <span dir="ltr" className="rounded bg-surfaceRaised px-1.5 py-0.5 text-xs font-black text-ink tabular-nums">
                        {tie.secondLegHomeGoals}–{tie.secondLegAwayGoals}
                      </span>
                      <Flag code={tie.awayCode} width={22} height={15} />
                      <span>{awayName}</span>
                    </div>
                    <span
                      className="shrink-0 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText"
                      aria-hidden="true"
                    >
                      {isOpen ? ui.uefaClose : ui.uefaOpen}
                    </span>
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs tabular-nums">
                    <span
                      className={`rounded px-1.5 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider ${
                        isDirect ? "bg-surfaceRaised wwc-status-ok" : "bg-accent/15 text-accentText"
                      }`}
                    >
                      {isDirect ? wwc.statusQualified : wwc.statusGlobalPlayoff}
                    </span>
                    <span dir="ltr" className="font-bold text-ink">
                      {tie.aggregateResult}
                    </span>
                    <span className="text-lineStrong" aria-hidden="true">·</span>
                    <span className="text-muted">
                      {wwc.uefaFirstLeg}{" "}
                      <span dir="ltr" className="inline-block">
                        {localizedFirstLeg}
                      </span>
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-faint">
                    {wwc.uefaSecondLeg} {localizedSecondLegDate}
                    {tie.secondLegVenue ? ` · ${localizeUefaVenue(tie.secondLegVenue, lang)}` : ""}
                  </p>
                </button>

                {isOpen ? (
                  <div
                    data-testid={`uefa-tie-panel-${tie.id}`}
                    className="border-t border-line bg-surfaceRaised px-5 py-3.5 text-xs leading-[1.6] text-muted"
                  >
                    <p>
                      <strong className="text-ink">{ui.uefaEqLabel}</strong>{" "}
                      {ui.uefaEqSentence(homeName, awayName, tie.aggregateResult, localizedSecondLeg, isDirect)}
                    </p>
                    <p className="mt-1.5 text-[11px] text-faint">{ui.uefaRuleNote}</p>
                    <Link
                      href={`${wwcHref("/womens-world-cup-2027/draw")}#draw-simulator`}
                      className="mt-2 inline-block font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText hover:underline"
                    >
                      {ui.uefaTestSimCta}
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </details>

      {/* FAQ — Collapsible native accordions matching FAQPage JSON-LD */}
      <section aria-labelledby="wwc-teams-faq-heading" className="mt-9">
        <h2
          id="wwc-teams-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {wwc.teamsFaqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {wwc.teamsFaqs.map((f, idx) => (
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

      <WwcLanguageBar basePath="/womens-world-cup-2027/teams" />
    </div>
  );
}
