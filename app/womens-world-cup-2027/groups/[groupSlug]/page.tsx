import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { articleSchema } from "@/lib/schema";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import {
  SIM_GROUP_LETTERS,
  getOfficialWwcDraw,
  type SimGroupLetter,
} from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_GROUP_FIXTURES,
  WWC2027_KNOCKOUT_FIXTURES,
  formatScheduleDate,
  toBrazilKickoffIso,
} from "@/lib/wwc2027/groupsScheduleData";
import {
  ALL_WWC_GROUP_SLUGS,
  GROUP_SLUG_TO_LETTER,
  WWC2027_GROUP_SCOUTING_GUIDES,
} from "@/lib/wwc2027/groupScoutingGuides";

const BASE = "https://www.worldcupmatchday.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_WWC_GROUP_SLUGS.map((groupSlug) => ({ groupSlug }));
}

function toUtcClock(dateIso: string, kickoffBrt: string): string {
  const [hStr, mStr] = kickoffBrt.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return `${kickoffBrt} BRT`;
  const totalUtcHours = h + 3;
  const wrappedHours = totalUtcHours % 24;
  const nextDayNote = totalUtcHours >= 24 ? " +1d" : "";
  const hh = String(wrappedHours).padStart(2, "0");
  const mm = String(m).padStart(2, "0");
  return `${hh}:${mm} UTC${nextDayNote}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ groupSlug: string }>;
}): Promise<Metadata> {
  const { groupSlug } = await params;
  const letter = GROUP_SLUG_TO_LETTER[groupSlug];
  if (!letter) return {};
  const guide = WWC2027_GROUP_SCOUTING_GUIDES[letter];
  const pageUrl = `${BASE}/womens-world-cup-2027/groups/${guide.slug}`;

  return {
    title: { absolute: guide.seoTitle },
    description: guide.seoDescription,
    alternates: { canonical: pageUrl },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: pageUrl,
      type: "article",
      images: [WWC2027_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.seoDescription,
      images: [WWC2027_OG_IMAGE.url],
    },
  };
}

export default async function Wwc2027GroupScoutingPage({
  params,
}: {
  params: Promise<{ groupSlug: string }>;
}) {
  const { groupSlug } = await params;
  const letter = GROUP_SLUG_TO_LETTER[groupSlug];
  if (!letter) notFound();

  const guide = WWC2027_GROUP_SCOUTING_GUIDES[letter];
  const pageUrl = `${BASE}/womens-world-cup-2027/groups/${guide.slug}`;

  const officialDraw = getOfficialWwcDraw();
  const officialGroup = officialDraw.groups.find((g) => g.group === letter);
  if (!officialGroup) notFound();

  const groupFixtures = WWC2027_GROUP_FIXTURES.filter((f) => f.group === letter);
  const topSeed = officialGroup.teams[0];
  const r16First = WWC2027_KNOCKOUT_FIXTURES.find(
    (k) => k.round === "r16" && (k.homeCode === `1${letter}` || k.awayCode === `1${letter}`),
  );
  const r16Second = WWC2027_KNOCKOUT_FIXTURES.find(
    (k) => k.round === "r16" && (k.homeCode === `2${letter}` || k.awayCode === `2${letter}`),
  );

  const letterIndex = SIM_GROUP_LETTERS.indexOf(letter);
  const prevLetter: SimGroupLetter | null =
    letterIndex > 0 ? SIM_GROUP_LETTERS[letterIndex - 1] : null;
  const nextLetter: SimGroupLetter | null =
    letterIndex < SIM_GROUP_LETTERS.length - 1 ? SIM_GROUP_LETTERS[letterIndex + 1] : null;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
    { label: "Groups A–H", href: "/womens-world-cup-2027/groups" },
    { label: `Group ${letter} Preview` },
  ];

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `2027 FIFA Women's World Cup Group ${letter} Drawn Teams`,
    url: pageUrl,
    numberOfItems: officialGroup.teams.length,
    itemListElement: officialGroup.teams.map((team, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${letter}${idx + 1}: ${team.name}`,
      url: `${pageUrl}#slot-${letter.toLowerCase()}${idx + 1}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  const articleLd = articleSchema({
    headline: guide.headline,
    description: guide.seoDescription,
    url: pageUrl,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <BreadcrumbNav items={breadcrumbs} />

      {/* Group A–H Quick Switcher Nav */}
      <nav
        aria-label="2027 Women's World Cup Group Previews"
        className="mt-4 flex flex-wrap items-center gap-1.5"
      >
        <Link
          href="/womens-world-cup-2027/groups"
          className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
        >
          All Groups Hub
        </Link>
        {SIM_GROUP_LETTERS.map((g) => {
          const isCurrent = g === letter;
          return (
            <Link
              key={g}
              href={`/womens-world-cup-2027/groups/group-${g.toLowerCase()}`}
              aria-current={isCurrent ? "page" : undefined}
              className={`rounded-md border px-2.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider transition ${
                isCurrent
                  ? "border-accent bg-accent text-onAccent"
                  : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
              }`}
            >
              Group {g}
            </Link>
          );
        })}
      </nav>

      {/* Editorial Hero Card */}
      <header className="mt-5 overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-6 sm:px-7 sm:py-7">
          <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
            {guide.eyebrow}
          </p>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.96] tracking-tight text-ink sm:text-5xl">
            {guide.headline}
          </h1>
          <p className="mt-3 max-w-[74ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            {guide.dek}
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-faint">
            <span>
              By{" "}
              <Link href="/about" className="font-semibold text-ink underline underline-offset-2 hover:text-accentText">
                WorldCupMatchDay Editorial Desk
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={guide.dateModified}>Updated 30 Dec 2026</time>
            <span aria-hidden="true">·</span>
            <span>Official MAM Rio Draw &amp; Schedule</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Group Elo Power
            </p>
            <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
              {officialGroup.groupPower}
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Top-3 weighted strength</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Top Seed ({letter}1)
            </p>
            <p className="mt-1 font-heading text-2xl font-black leading-none text-ink sm:text-2xl">
              {topSeed?.name}
            </p>
            <p className="mt-1.5 text-[11px] text-faint">FIFA #{topSeed?.rank} · Pot 1</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Marquee Match
            </p>
            <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
              #{guide.marqueeMatchup.matchNumber}
            </p>
            <p className="mt-1.5 truncate text-[11px] text-faint">{guide.marqueeMatchup.title}</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Round of 16
            </p>
            <p className="mt-1 font-heading text-2xl font-black leading-none text-ink sm:text-2xl">
              Jul 10–13
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Top 2 advance automatically</p>
          </div>
        </div>
      </header>

      {/* Drawn Standings & Elo Top-2 Probability */}
      <section
        aria-labelledby="group-odds-heading"
        className="mt-7 overflow-hidden rounded-xl border border-line bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3">
          <h2
            id="group-odds-heading"
            className="font-heading text-base font-black uppercase tracking-wide text-ink"
          >
            Official Group {letter} Draw &amp; Model Advancement Odds
          </h2>
          <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-faint">
            Dec 7, 2026 FIFA Rankings · Top-2 Probability
          </span>
        </div>
        <ol className="divide-y divide-line/60 px-5 py-2">
          {officialGroup.teams.map((team, idx) => {
            const odds = officialGroup.advancementOdds[team.key] ?? 50;
            return (
              <li
                key={team.key}
                className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-12 sm:items-center sm:gap-4"
              >
                <div className="flex min-w-0 items-center gap-2.5 sm:col-span-5">
                  <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-xs font-extrabold text-muted tabular-nums">
                    {letter}
                    {idx + 1}
                  </span>
                  {team.code ? (
                    <Flag code={team.code} width={24} height={16} className="shrink-0" />
                  ) : (
                    <span className="inline-flex h-4 w-6 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[9px] font-bold text-faint">
                      PO
                    </span>
                  )}
                  <span className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                    {team.name}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-faint sm:col-span-2">
                  <span>{team.isPlaceholder ? `Pot ${team.pot}` : `FIFA #${team.rank} · Pot ${team.pot}`}</span>
                </div>
                <div className="flex items-center gap-3 sm:col-span-5">
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-surfaceRaised">
                    <div
                      className="wwc-progress-fill h-full rounded-full"
                      style={{ width: `${Math.min(100, Math.max(2, odds))}%` }}
                    />
                  </div>
                  <span className="wwc-emerald-text w-11 text-end font-heading text-sm font-extrabold tabular-nums">
                    {odds}%
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Group Tactical Verdict */}
      <section aria-labelledby="tactical-verdict-heading" className="mt-8">
        <h2
          id="tactical-verdict-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Group {letter} Tactical Verdict
        </h2>
        <div className="mt-3 space-y-3.5 text-[15px] leading-[1.7] text-muted">
          {guide.tacticalOverview.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Team-by-Team Tactical, Coach & Availability Dossiers */}
      <section aria-labelledby="team-dossiers-heading" className="mt-9">
        <h2
          id="team-dossiers-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Team-by-Team Tactical, Coach &amp; Availability Dossiers
        </h2>
        <div className="mt-4 grid gap-5 lg:grid-cols-2">
          {guide.teamDossiers.map((dossier) => (
            <article
              key={dossier.slotCode}
              id={`slot-${dossier.slotCode.toLowerCase()}`}
              className="flex flex-col rounded-xl border border-line bg-surface p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded bg-accent font-heading text-xs font-extrabold text-onAccent">
                    {dossier.slotCode}
                  </span>
                  {dossier.flagCode ? (
                    <Flag code={dossier.flagCode} width={24} height={16} className="shrink-0" />
                  ) : (
                    <span className="inline-flex h-4 w-6 shrink-0 items-center justify-center rounded-sm bg-surfaceRaised font-heading text-[9px] font-bold text-faint">
                      PO
                    </span>
                  )}
                  <h3 className="font-heading text-lg font-black uppercase text-ink">
                    {dossier.displayName}
                  </h3>
                </div>
              </div>

              <dl className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                <div className="rounded-md bg-surfaceRaised px-3 py-2">
                  <dt className="font-heading text-[10px] font-extrabold uppercase tracking-wider text-faint">
                    Head Coach
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">{dossier.headCoach}</dd>
                </div>
                <div className="rounded-md bg-surfaceRaised px-3 py-2">
                  <dt className="font-heading text-[10px] font-extrabold uppercase tracking-wider text-faint">
                    Base Shape
                  </dt>
                  <dd className="mt-0.5 font-semibold text-ink">{dossier.tacticalShape}</dd>
                </div>
                <div className="rounded-md bg-surfaceRaised px-3 py-2 sm:col-span-2">
                  <dt className="font-heading text-[10px] font-extrabold uppercase tracking-wider text-faint">
                    Path to Brazil
                  </dt>
                  <dd className="mt-0.5 text-muted">{dossier.qualifyingPath}</dd>
                </div>
              </dl>

              <div className="mt-3 rounded-lg border border-accent/30 bg-accent/5 px-3.5 py-3">
                <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.16em] text-accentText">
                  Form, Squad &amp; Availability Watch
                </p>
                <p className="mt-1 text-sm leading-[1.6] text-ink">{dossier.availabilityAndForm}</p>
              </div>

              <p className="mt-3 text-sm leading-[1.68] text-muted">{dossier.tacticalProfile}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Players to Watch */}
      <section aria-labelledby="players-watch-heading" className="mt-9">
        <h2
          id="players-watch-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Key Players to Watch in Group {letter}
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {guide.playersToWatch.map((player) => (
            <article
              key={`${player.teamName}-${player.name}`}
              className="rounded-xl border border-line bg-surface p-4"
            >
              <div className="flex items-center gap-2">
                {player.flagCode ? (
                  <Flag code={player.flagCode} width={20} height={13} className="shrink-0" />
                ) : null}
                <h3 className="font-heading text-base font-extrabold text-ink">{player.name}</h3>
              </div>
              <p className="wwc-emerald-text mt-1 font-heading text-[11px] font-bold uppercase tracking-wider">
                {player.teamName} · {player.roleAndClub}
              </p>
              <p className="mt-2 text-sm leading-[1.62] text-muted">{player.scoutingNote}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Marquee Fixture & Full 6-Match Schedule */}
      <section aria-labelledby="group-fixtures-heading" className="mt-9">
        <h2
          id="group-fixtures-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Marquee Fixture &amp; Full Group {letter} Schedule
        </h2>

        <div className="mt-4 rounded-xl border border-accent/40 bg-surface p-5">
          <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.18em] text-accentText">
            Headline Fixture · Match #{guide.marqueeMatchup.matchNumber}
          </p>
          <h3 className="mt-1 font-heading text-xl font-black uppercase text-ink">
            {guide.marqueeMatchup.title}
          </h3>
          <p className="mt-0.5 text-xs font-semibold text-faint">{guide.marqueeMatchup.venueAndDate}</p>
          <p className="mt-2.5 text-sm leading-[1.68] text-muted">{guide.marqueeMatchup.analysis}</p>
        </div>

        <ul className="mt-4 space-y-2 text-xs sm:text-sm">
          {groupFixtures.map((fx) => {
            const home = officialGroup.teams[fx.homeSlot];
            const away = officialGroup.teams[fx.awaySlot];
            const dateStr = formatScheduleDate(fx.dateIso, fx.dateEndIso, "en");
            const isoKickoff = toBrazilKickoffIso(fx.dateIso, fx.kickoffBrt);
            const utcClock = toUtcClock(fx.dateIso, fx.kickoffBrt);
            const venueText = [fx.lockedStadium, fx.lockedVenueCity].filter(Boolean).join(", ");
            return (
              <li
                key={fx.id}
                className="flex flex-col justify-between gap-2 rounded-lg border border-line bg-surface px-4 py-3 sm:flex-row sm:items-center"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-surfaceRaised px-1.5 py-0.5 font-heading text-[11px] font-extrabold text-faint tabular-nums">
                    #{fx.matchNumber}
                  </span>
                  <time
                    dateTime={isoKickoff}
                    className="rounded bg-surfaceRaised px-2 py-0.5 font-heading text-[11px] font-extrabold uppercase text-accentText tabular-nums"
                  >
                    {dateStr} · {fx.kickoffBrt} BRT ({utcClock})
                  </time>
                  <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                    {home.code ? <Flag code={home.code} width={16} height={11} /> : null}
                    <span>{home.name}</span>
                  </span>
                  <span className="text-faint">vs</span>
                  <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                    {away.code ? <Flag code={away.code} width={16} height={11} /> : null}
                    <span>{away.name}</span>
                  </span>
                </div>
                <div className="text-xs text-muted">
                  MD{fx.matchday} ·{" "}
                  <Link
                    href="/womens-world-cup-2027/stadiums"
                    className="underline underline-offset-2 hover:text-ink"
                  >
                    {venueText}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Advancement Expectations & Round of 16 Crossovers */}
      <section aria-labelledby="verdict-heading" className="mt-9">
        <h2
          id="verdict-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Advancement Outlook &amp; Round of 16 Crossovers
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
              Group Winner Projection
            </h3>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{guide.advancementVerdict.favoriteNote}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
              Runner-Up Battle
            </h3>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{guide.advancementVerdict.runnerUpRace}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink">
              Dark-Horse Scenario
            </h3>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{guide.advancementVerdict.darkHorseScenario}</p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-5">
            <h3 className="wwc-emerald-text font-heading text-sm font-extrabold uppercase tracking-wider">
              Knockout Bracket Consequences
            </h3>
            <p className="mt-2 text-sm leading-[1.65] text-muted">{guide.advancementVerdict.knockoutPathNote}</p>
            <ul className="mt-3 space-y-1.5 text-xs text-ink">
              {r16First ? (
                <li>
                  <strong className="font-heading uppercase">Winner (1{letter}):</strong> Match #{r16First.matchNumber} ({r16First.homeCode} vs {r16First.awayCode}) · {formatScheduleDate(r16First.dateIso, undefined, "en")}, {r16First.kickoffBrt} BRT · {r16First.city}
                </li>
              ) : null}
              {r16Second ? (
                <li>
                  <strong className="font-heading uppercase">Runner-up (2{letter}):</strong> Match #{r16Second.matchNumber} ({r16Second.homeCode} vs {r16Second.awayCode}) · {formatScheduleDate(r16Second.dateIso, undefined, "en")}, {r16Second.kickoffBrt} BRT · {r16Second.city}
                </li>
              ) : null}
            </ul>
            <Link
              href="/womens-world-cup-2027/bracket"
              className="mt-3 inline-flex font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
            >
              Simulate Knockout Bracket →
            </Link>
          </div>
        </div>
      </section>

      {/* Open FAQ Section (Zero Collapsed <details>) */}
      <section aria-labelledby="group-faq-heading" className="mt-9">
        <h2
          id="group-faq-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Group {letter} Frequently Asked Questions
        </h2>
        <dl className="mt-4 space-y-3">
          {guide.faqs.map((item) => (
            <div key={item.q} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <dt className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.65] text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Adjacent Group & Hub Navigation */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <div className="flex flex-wrap gap-2">
          {prevLetter ? (
            <Link
              href={`/womens-world-cup-2027/groups/group-${prevLetter.toLowerCase()}`}
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              ← Group {prevLetter} Preview
            </Link>
          ) : null}
          {nextLetter ? (
            <Link
              href={`/womens-world-cup-2027/groups/group-${nextLetter.toLowerCase()}`}
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              Group {nextLetter} Preview →
            </Link>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider text-muted">
          <Link href="/womens-world-cup-2027/groups" className="hover:text-ink">
            All Groups A–H
          </Link>
          <Link href="/womens-world-cup-2027/bracket" className="hover:text-ink">
            Bracket
          </Link>
          <Link href="/womens-world-cup-2027/tickets" className="hover:text-ink">
            Tickets
          </Link>
        </div>
      </footer>
    </div>
  );
}
