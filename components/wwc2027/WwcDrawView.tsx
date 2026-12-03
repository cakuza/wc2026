"use client";

import Link from "next/link";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import {
  WWC2027_META,
  WWC2027_PROJECTED_POT1,
  WWC2027_QUALIFIED_TEAMS,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import type { WwcFaqItem } from "@/components/wwc2027/WwcHubView";

const DRAW_GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

const POT1_KEY_MAP: Record<string, string> = {
  Brazil: "brazil",
  Spain: "spain",
  "United States": "united-states",
  Germany: "germany",
  Japan: "japan",
  France: "france",
  England: "england",
  Sweden: "sweden",
};

export function WwcDrawView({ faqs }: { faqs: WwcFaqItem[] }) {
  const { lang } = useLang();
  const wwc = getWwcCopy(lang);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: "/womens-world-cup-2027" },
    { label: wwc.crumbDraw },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />
      <WwcSubnav />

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

      {/* Countdown + Watch + Global Start Times */}
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <WwcCountdown
            dateIso={WWC2027_META.drawDateIso}
            timeLocal={WWC2027_META.drawTimeBrt}
            eventTimeZone={WWC2027_META.hostTimeZone}
            utcIso={WWC2027_META.drawUtcIso}
            fallbackDateLabel="Dec 11, 2026 · 1:30 PM BRT"
            label={wwc.drawCdLabel}
            expiredLabel={wwc.drawCdExpired}
          />
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {wwc.drawWatchHeading}
            </p>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{wwc.drawWatchBody}</p>
          </div>
        </div>

        <div className="min-w-0 rounded-xl border border-line bg-surface p-5 sm:p-6">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-accentText">
            {wwc.drawTimesHeading}
          </p>
          <p className="mt-1 text-xs text-faint">{wwc.drawTimesNote}</p>
          <dl className="mt-4 space-y-2.5 text-sm">
            {[
              { zone: "Rio de Janeiro (BRT)", time: "1:30 PM" },
              { zone: "New York / Toronto (ET)", time: "11:30 AM" },
              { zone: "Chicago / Dallas (CT)", time: "10:30 AM" },
              { zone: "Los Angeles (PT)", time: "8:30 AM" },
              { zone: "London (GMT)", time: "4:30 PM" },
              { zone: "Central Europe (CET)", time: "5:30 PM" },
              { zone: "Istanbul (TRT)", time: "7:30 PM" },
              { zone: "Tokyo (JST)", time: "1:30 AM (+1)" },
              { zone: "Sydney (AEDT)", time: "3:30 AM (+1)" },
            ].map((row) => (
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
      <section className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6">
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
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.drawPotsHeading}
        </h2>
        <p className="mt-2 max-w-[66ch] text-sm leading-[1.65] text-muted">
          {wwc.drawPotsLead}
        </p>

        <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
          {wwc.drawPots.map((item) => (
            <div key={item.pot} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
                {item.pot}
              </h3>
              <p className="mt-2 text-sm leading-[1.6] text-muted">{item.rule}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projected Pot 1 Watchlist */}
      <section className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
            {wwc.drawProjectedHeading}
          </h2>
          <span className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText">
            {wwc.drawProjectedBadge}
          </span>
        </div>
        <p className="mt-1.5 text-sm leading-[1.6] text-muted">{wwc.drawProjectedLead}</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {WWC2027_PROJECTED_POT1.map((entry) => {
            const key = POT1_KEY_MAP[entry.team] ?? entry.team.toLowerCase();
            const localizedName = wwcCountryName(key, lang, entry.team);
            const localizedStatus =
              entry.status === "Host · Locked A1"
                ? wwc.tagHostGroupA
                : entry.status === "UEFA Dec 5 Play-Off"
                  ? wwc.statusUefaPlayoff
                  : wwc.statusQualified;
            return (
              <div
                key={entry.team}
                className="flex min-w-0 flex-wrap items-center justify-between gap-2 overflow-hidden rounded-xl border border-line bg-surface px-4 py-3.5 sm:flex-nowrap sm:gap-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Flag code={entry.code} width={28} height={20} />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                      {localizedName}
                    </p>
                    <p className="truncate text-xs text-muted">{entry.note}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded border border-line bg-surfaceRaised px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider ${
                    entry.status === "UEFA Dec 5 Play-Off" ? "text-accentText" : "wwc-status-ok"
                  }`}
                >
                  {localizedStatus}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Groups A–H Draw Board */}
      <section className="mt-10">
        <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.drawBoardHeading}
        </h2>
        <p className="mt-1.5 text-sm text-muted">{wwc.drawBoardLead}</p>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DRAW_GROUPS.map((group) => (
            <div
              key={group}
              className={`overflow-hidden rounded-xl border bg-surface ${
                group === "A" ? "border-lineStrong shadow-sm" : "border-line"
              }`}
            >
              {group === "A" ? <div className="wwc-brazil-stripe" aria-hidden="true" /> : null}
              <div className="p-3.5">
                <p className="border-b border-line pb-1.5 font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
                  {wwc.drawGroupLabel(group)}
                </p>
                <ol className="mt-2.5 space-y-2 text-xs">
                  {[1, 2, 3, 4].map((slot) => {
                    const isBrazil = group === "A" && slot === 1;
                    return (
                      <li key={slot} className="flex items-center gap-2">
                        <span className="inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-[10px] font-bold text-faint">
                          {group}
                          {slot}
                        </span>
                        {isBrazil ? (
                          <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                            <Flag code="br" width={18} height={12} />
                            {wwcCountryName("brazil", lang, "Brazil")}
                          </span>
                        ) : (
                          <span className="text-faint">{wwc.drawSlotPending}</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dec 10 Play-Off Draw */}
      <section className="mt-10 rounded-xl border border-line bg-surface p-5 sm:p-6">
        <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
          {wwc.drawPlayoffHeading}
        </h2>
        <p className="mt-2 text-sm leading-[1.65] text-muted">{wwc.drawPlayoffBody}</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/womens-world-cup-2027/teams"
            className="rounded-lg bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {wwc.drawCtaTeams(WWC2027_QUALIFIED_TEAMS.length)}
          </Link>
          <Link
            href="/womens-world-cup-2027/stadiums"
            className="rounded-lg border border-lineStrong bg-surfaceRaised px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            {wwc.drawCtaStadiums}
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-10">
        <h2 className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.drawFaqHeading}
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-xl border border-line bg-surface p-5">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                {f.q}
              </h3>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
