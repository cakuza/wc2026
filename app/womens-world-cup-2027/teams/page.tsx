import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import { WwcTeamQuickFilter } from "@/components/wwc2027/WwcTeamQuickFilter";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_UEFA_PLAYOFF_TIES,
} from "@/lib/wwc2027/data";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/teams`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Teams (22/32)",
  description:
    "22 of 32 teams confirmed for Brazil 2027 — Brazil, Spain, USA, Canada, Germany, France & Japan — plus Dec 5 UEFA play-offs (England, Sweden, Netherlands).",
  alternates: { canonical: URL },
  openGraph: {
    title: "2027 Women's World Cup Qualified Teams (22/32 Confirmed)",
    description:
      "22 of 32 teams confirmed for Brazil 2027 (USA, Canada, Spain, Germany, France, Japan & host Brazil) plus all 8 Dec 5 UEFA Round 2 play-off ties.",
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 Women's World Cup Teams (22/32)",
    description:
      "Check which countries qualified for Brazil 2027, plus all 8 Dec 5 UEFA play-off deciders and global play-off paths.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Qualified Teams" },
];

export default function Wwc2027TeamsPage() {
  const confirmed = WWC2027_QUALIFIED_TEAMS.length;
  const remaining = WWC2027_META.totalTeams - confirmed;

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Confirmed Qualified Teams",
    url: URL,
    numberOfItems: confirmed,
    itemListElement: WWC2027_QUALIFIED_TEAMS.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.name,
      description: t.note ? `${t.regionLabel} — ${t.note}` : `${t.regionLabel} (${t.confederation})`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />

      <div className="mx-auto max-w-5xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <WwcSubnav />

        <p className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-accentText">
          2027 FIFA Women&apos;s World Cup · Brazil
        </p>
        <h1 className="mt-1 font-heading text-3xl font-black uppercase tracking-tight text-ink sm:text-4xl">
          Qualified Teams ({confirmed} of {WWC2027_META.totalTeams} Confirmed)
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Updated <strong className="text-ink">{WWC2027_META.registryUpdatedDisplay}</strong>:{" "}
          <strong className="text-ink">{confirmed} nations</strong> have booked their ticket to
          Brazil — including hosts Brazil, defending champions Spain, and all four CONCACAF
          qualifiers (USA, Canada, Jamaica, Mexico).{" "}
          <strong className="text-ink">{remaining} places</strong> remain: 7 direct European spots
          finish on <strong className="text-ink">December 5, 2026</strong> ahead of the{" "}
          <Link href="/womens-world-cup-2027/draw" className="text-accentText underline underline-offset-2">
            December 11 Final Draw
          </Link>
          , and the final 3 spots are won in the February–March 2027 global play-offs.
        </p>

        {/* Instant country status lookup */}
        <WwcTeamQuickFilter />

        {/* Dec 5 UEFA Round 2 Play-Off Deciders */}
        <section className="mt-8 rounded-xl border border-line bg-surface p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
                Dec 5 UEFA Round 2 Play-Offs (7 Direct Spots)
              </h2>
              <p className="mt-1 text-sm text-muted">
                First legs were played December 1; decisive second legs kick off{" "}
                <strong className="text-ink">Saturday, December 5, 2026</strong>. The 7 highest-ranked
                aggregate winners qualify directly for Brazil 2027; the 8th winner enters the global
                play-offs.
              </p>
            </div>
            <span className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider text-accentText">
              8 Two-Legged Ties
            </span>
          </div>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {WWC2027_UEFA_PLAYOFF_TIES.map((tie) => (
              <div
                key={tie.id}
                className="rounded-lg border border-line bg-surfaceRaised p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-heading text-sm font-extrabold uppercase text-ink">
                    <Flag code={tie.homeCode} width={20} height={14} />
                    <span>{tie.homeSecondLeg}</span>
                    <span className="text-xs font-normal text-faint">vs</span>
                    <Flag code={tie.awayCode} width={20} height={14} />
                    <span>{tie.awaySecondLeg}</span>
                  </div>
                </div>
                <p className="mt-1.5 text-xs font-semibold text-accentText">
                  1st leg (Dec 1): {tie.firstLegResult}
                </p>
                <p className="mt-0.5 text-xs text-faint">
                  2nd leg: {tie.secondLegDate}
                  {tie.secondLegVenue ? ` · ${tie.secondLegVenue}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Semantic responsive confederation table (modern-web-guidance: responsive-table) */}
        <section className="mt-8">
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="wwc-confed-caption"
            className="wwc-table-wrapper rounded-xl border border-line bg-surface"
          >
            <table className="wwc-confed-table w-full text-left text-sm">
              <caption
                id="wwc-confed-caption"
                className="border-b border-line bg-surfaceRaised px-4 py-3 text-left font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
              >
                2027 Slot Allocation by Region (32 Total)
              </caption>
              <thead>
                <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                  <th scope="col" className="px-4 py-3">Confederation</th>
                  <th scope="col" className="px-4 py-3">Region</th>
                  <th scope="col" className="px-4 py-3">Slots</th>
                  <th scope="col" className="px-4 py-3">Confirmed</th>
                  <th scope="col" className="px-4 py-3">Status / Date</th>
                </tr>
              </thead>
              <tbody>
                {WWC2027_CONFEDERATIONS.map((c) => (
                  <tr key={c.id} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-4 py-3 font-heading font-extrabold uppercase text-ink">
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
        <section className="mt-9">
          <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            All Confirmed Nations by Region
          </h2>
          <div className="mt-4 space-y-5">
            {WWC2027_CONFEDERATIONS.map((conf) => {
              const confTeams = WWC2027_QUALIFIED_TEAMS.filter((t) => t.confederation === conf.id);
              return (
                <div key={conf.id} className="rounded-xl border border-line bg-surface p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
                      {conf.region} ({conf.label})
                    </h3>
                    <span
                      className={`rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-xs font-bold uppercase tracking-wider ${
                        conf.pendingCount === 0 ? "wwc-status-ok" : "text-accentText"
                      }`}
                    >
                      {conf.confirmedCount} / {conf.totalSlots} Confirmed · {conf.decisionDateLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{conf.details}</p>

                  {confTeams.length > 0 ? (
                    <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
                      {confTeams.map((team) => (
                        <div
                          key={team.key}
                          className="flex items-center gap-2.5 rounded-lg border border-line bg-surfaceRaised px-3 py-2.5"
                        >
                          <Flag code={team.code} width={28} height={20} />
                          <div className="min-w-0">
                            <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                              {team.name}
                            </p>
                            {team.note ? (
                              <p className="truncate text-[11px] text-accentText">{team.note}</p>
                            ) : (
                              <p className="text-[11px] text-faint">Qualified</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {conf.id === "PLAYOFF" && conf.activeContenders && conf.activeContenders.length > 0 ? (
                    <p className="mt-3 text-xs leading-relaxed text-faint">
                      <strong className="text-muted">Teams in play-off pathway:</strong>{" "}
                      {conf.activeContenders.join(" · ")}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
