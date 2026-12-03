import type { Metadata } from "next";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import {
  WWC2027_META,
  WWC2027_PROJECTED_POT1,
  WWC2027_QUALIFIED_TEAMS,
} from "@/lib/wwc2027/data";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/draw`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Draw: Dec 11 & Pots",
  description:
    "2027 FIFA Women's World Cup Draw is Dec 11, 2026 in Rio at 1:30 PM BRT (11:30 AM ET / 4:30 PM GMT). Live stream on FIFA+, Pots 1–4, Brazil A1 & draw rules.",
  alternates: { canonical: URL },
  openGraph: {
    title: "2027 Women's World Cup Draw — Dec 11 Time, How to Watch & Pots",
    description:
      "Friday, December 11, 2026 at MAM Rio. Local start times (ET, CT, PT, GMT, CET, BRT), FIFA+ stream, seeding pots (Dec 7 FIFA Ranking), and confederation rules.",
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 Women's World Cup Draw: Dec 11 & Pots",
    description:
      "Complete guide to the Brazil 2027 Final Draw: Dec 11, 2026 at MAM Rio, how to watch on FIFA+, Pots 1–4, and draw rules.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Final Draw" },
];

const DRAW_GROUPS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

const DRAW_FAQS = [
  {
    q: "What date and time is the 2027 FIFA Women's World Cup Final Draw?",
    a: "The Final Draw begins on Friday, December 11, 2026 at 1:30 PM Brasília Time (BRT / UTC-3) — which is 11:30 AM ET, 10:30 AM CT, 8:30 AM PT, 4:30 PM GMT in the UK, and 5:30 PM CET in Central Europe.",
  },
  {
    q: "How can I watch the 2027 Women's World Cup Draw live?",
    a: "FIFA streams the Final Draw live worldwide on FIFA+ (web and app), alongside FIFA's official regional broadcast partners in the US, UK, Europe, Brazil, and Asia-Pacific.",
  },
  {
    q: "Can two teams from the same confederation be drawn into the same group?",
    a: "No — except for Europe (UEFA). FIFA separates confederations so no group contains two teams from the same region, while UEFA's 11–12 qualified teams mean up to two European nations can share a group.",
  },
  {
    q: "How are the four seeding pots decided and what about the 3 play-off winners?",
    a: "Pots 1 through 4 (8 teams per pot) lock using the FIFA/Coca-Cola Women's World Ranking published December 7, 2026. Host Brazil automatically take Pot 1, Group A (Position A1). The 3 winners of the February 23 – March 6, 2027 global play-offs go into Pot 4 as three placeholders during the December 11 ceremony.",
  },
];

export default function Wwc2027DrawPage() {
  const drawEventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "2027 FIFA Women's World Cup Final Draw",
    startDate: WWC2027_META.drawUtcIso,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: URL,
    location: {
      "@type": "Place",
      name: "Museum of Modern Art (MAM Rio)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Infante Dom Henrique, 85 — Parque do Flamengo",
        addressLocality: "Rio de Janeiro",
        addressRegion: "RJ",
        postalCode: "20021-140",
        addressCountry: "BR",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "FIFA",
      url: "https://www.fifa.com/en/tournaments/womens/womensworldcup/brazil-2027",
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: DRAW_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(drawEventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <div className="mx-auto max-w-4xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <WwcSubnav />

        <p className="font-heading text-xs font-bold uppercase tracking-[0.26em] text-accentText">
          2027 FIFA Women&apos;s World Cup · Rio de Janeiro
        </p>
        <h1 className="mt-1 font-heading text-3xl font-black uppercase tracking-tight text-ink sm:text-4xl">
          Final Group Stage Draw — December 11, 2026
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          All 32 nations for Brazil 2027 will be placed into{" "}
          <strong className="text-ink">8 groups of 4 (Groups A–H)</strong> on{" "}
          <strong className="text-ink">Friday, December 11, 2026</strong> at{" "}
          {WWC2027_META.drawVenue}, unlocking the full 64-match fixture calendar immediately afterward.
        </p>

        {/* Countdown + Global Start Times */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-4">
            <WwcCountdown
              dateIso={WWC2027_META.drawDateIso}
              timeLocal={WWC2027_META.drawTimeBrt}
              eventTimeZone={WWC2027_META.hostTimeZone}
              utcIso={WWC2027_META.drawUtcIso}
              fallbackDateLabel="Dec 11, 2026 · 1:30 PM BRT"
              label="Time Until Final Draw"
              expiredLabel="Draw Ceremony Underway / Complete"
            />
            <div className="rounded-xl border border-line bg-surface p-5">
              <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-accentText">
                How to Watch Live
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Stream the ceremony live and free worldwide on{" "}
                <strong className="text-ink">FIFA+</strong> (website and mobile/TV apps). Regional
                FIFA broadcast partners will also carry live coverage across the Americas, Europe,
                and Asia-Pacific.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-accentText">
              Draw Start Times Worldwide
            </p>
            <p className="mt-1 text-xs text-faint">
              BRT = Brasília Time (UTC-3), Rio de Janeiro local time.
            </p>
            <dl className="mt-3 space-y-2 text-sm">
              {[
                { zone: "Rio de Janeiro (BRT)", time: "1:30 PM" },
                { zone: "New York / Toronto (ET)", time: "11:30 AM" },
                { zone: "Chicago / Dallas (CT)", time: "10:30 AM" },
                { zone: "Los Angeles (PT)", time: "8:30 AM" },
                { zone: "London (GMT)", time: "4:30 PM" },
                { zone: "Central Europe (CET)", time: "5:30 PM" },
                { zone: "Istanbul (TRT)", time: "7:30 PM" },
                { zone: "Tokyo (JST)", time: "1:30 AM (+1 day)" },
                { zone: "Sydney (AEDT)", time: "3:30 AM (+1 day)" },
              ].map((row) => (
                <div key={row.zone} className="flex items-center justify-between border-b border-line/60 pb-1.5 last:border-0 last:pb-0">
                  <dt className="text-muted">{row.zone}</dt>
                  <dd className="font-heading font-extrabold text-ink tabular-nums">{row.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Draw Rules & Confederation Separation */}
        <section className="mt-8 rounded-xl border border-line bg-surface p-5">
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
            Draw Procedure &amp; Confederation Separation Rules
          </h2>
          <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted">
            <li>
              <strong className="text-ink">Host pre-assignment:</strong> Brazil are automatically
              placed in <strong className="text-ink">Pot 1, Group A (Position A1)</strong> so they
              kick off the tournament at the Maracanã on June 24, 2027.
            </li>
            <li>
              <strong className="text-ink">Sequential pot emptying:</strong> FIFA empties Pot 1
              first (placing the other seven top seeds into Groups B–H), then empties Pots 2, 3, and
              4 in order.
            </li>
            <li>
              <strong className="text-ink">One team per confederation (UEFA max 2):</strong> No
              group may contain more than one nation from the same regional confederation — except
              Europe (UEFA), which can place up to two teams in the same group.
            </li>
            <li>
              <strong className="text-ink">Pot 4 global play-off placeholders:</strong> The three
              February–March 2027 play-off winners are drawn as Pot 4 placeholders, respecting
              regional separation rules for the confederations represented in each play-off path.
            </li>
          </ul>
        </section>

        {/* How the 4 Pots work */}
        <section className="mt-8">
          <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            How the 4 Seeding Pots Work
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Official pots lock on <strong className="text-ink">Monday, December 7, 2026</strong>{" "}
            using the FIFA/Coca-Cola Women&apos;s World Ranking — two days after UEFA Round 2
            play-offs finish and lock 29 of 32 nations.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              {
                pot: "Pot 1 (8 Teams)",
                rule: "Host Brazil (locked in Group A, Position A1) plus the 7 highest-ranked qualified teams on the December 7 FIFA Women's World Ranking.",
              },
              {
                pot: "Pot 2 (8 Teams)",
                rule: "The next 8 highest-ranked confirmed qualifiers on the December 7 ranking.",
              },
              {
                pot: "Pot 3 (8 Teams)",
                rule: "Ranks 16–23 among the non-host qualified teams on the December 7 ranking.",
              },
              {
                pot: "Pot 4 (8 Teams)",
                rule: "The 5 lowest-ranked confirmed qualifiers plus 3 placeholders for the winners of the Feb 23 – Mar 6, 2027 global play-off tournament.",
              },
            ].map((item) => (
              <div key={item.pot} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
                  {item.pot}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.rule}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projected Pot 1 Watchlist */}
        <section className="mt-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
              Projected Pot 1 Watchlist
            </h2>
            <span className="rounded-md border border-line bg-surfaceRaised px-2.5 py-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText">
              Projected · Locks Dec 7
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Based on late-2026 FIFA Women&apos;s World Rankings ahead of the December 5 UEFA second
            legs and official December 7 ranking publication.
          </p>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {WWC2027_PROJECTED_POT1.map((entry) => (
              <div
                key={entry.team}
                className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface px-3.5 py-3"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <Flag code={entry.code} width={26} height={18} />
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-extrabold uppercase text-ink">
                      {entry.team}
                    </p>
                    <p className="truncate text-xs text-muted">{entry.note}</p>
                  </div>
                </div>
                <span
                  className={`shrink-0 rounded border border-line bg-surfaceRaised px-2 py-0.5 font-heading text-[10px] font-bold uppercase tracking-wider ${
                    entry.status === "UEFA Dec 5 Play-Off" ? "text-accentText" : "wwc-status-ok"
                  }`}
                >
                  {entry.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Groups A–H Draw Board (ready for Dec 11) */}
        <section className="mt-8">
          <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            Groups A–H Draw Board
          </h2>
          <p className="mt-1 text-sm text-muted">
            Host Brazil are pre-placed in Group A (Position A1). All remaining 31 positions will
            populate live following the December 11 ceremony.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DRAW_GROUPS.map((group) => (
              <div key={group} className="rounded-xl border border-line bg-surface p-3.5">
                <p className="border-b border-line pb-1.5 font-heading text-sm font-extrabold uppercase tracking-wider text-accentText">
                  Group {group}
                </p>
                <ol className="mt-2 space-y-1.5 text-xs">
                  {[1, 2, 3, 4].map((slot) => {
                    const isBrazil = group === "A" && slot === 1;
                    return (
                      <li key={slot} className="flex items-center gap-2">
                        <span className="w-5 font-heading text-[11px] font-bold text-faint">
                          {group}{slot}
                        </span>
                        {isBrazil ? (
                          <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase text-ink">
                            <Flag code="br" width={18} height={12} />
                            Brazil
                          </span>
                        ) : (
                          <span className="text-faint">Drawn Dec 11</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Inter-Confederation Play-Off Draw (Dec 10) */}
        <section className="mt-8 rounded-xl border border-line bg-surface p-5">
          <h2 className="font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
            One Day Earlier: Global Play-Off Draw (Dec 10)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            On <strong className="text-ink">Thursday, December 10, 2026 at 11:00 AM BRT (9:00 AM ET / 2:00 PM GMT)</strong>,
            FIFA conducts the draw for the final phase of the global Play-Off Tournament
            (February 23 – March 6, 2027). The 3 winners fill the three Pot 4 play-off placeholders
            drawn into Groups A–H on December 11.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/womens-world-cup-2027/teams"
              className="rounded-lg bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              See All {WWC2027_QUALIFIED_TEAMS.length} Confirmed Teams
            </Link>
            <Link
              href="/womens-world-cup-2027/stadiums"
              className="rounded-lg border border-line bg-surfaceRaised px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
            >
              Explore 8 Host Stadiums
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-8">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            Draw FAQ
          </h2>
          <div className="space-y-3">
            {DRAW_FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  {f.q}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
