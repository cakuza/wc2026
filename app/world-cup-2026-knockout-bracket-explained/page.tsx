import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-2026-knockout-bracket-explained`;
// Dates from real git history (git log --follow -- app/world-cup-2026-knockout-bracket-explained/page.tsx), not invented.
const ARTICLE_DATE_PUBLISHED = "2026-06-27T04:05:15+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-06T18:50:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Knockout Bracket Explained" },
];

export const metadata: Metadata = {
  title: "World Cup 2026 Knockout Bracket Explained",
  description:
    "How the 2026 World Cup knockout bracket worked: Round of 32, Round of 16, quarter-finals, semi-finals, extra time, penalties, and key tournament dates.",
  alternates: { canonical: `${BASE_URL}/world-cup-2026-knockout-bracket-explained` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "World Cup 2026 Knockout Bracket Explained",
    description:
      "Simple guide to the 2026 World Cup knockout stage: Round of 32 through the Final, extra time, and penalty shootout rules.",
    url: `${BASE_URL}/world-cup-2026-knockout-bracket-explained`,
    type: "website",
  },
};

const FAQS = [
  {
    q: "When did the 2026 World Cup knockout stage take place?",
    a: "The Round of 32 began on 28 June 2026, right after the group stage concluded on 27 June 2026. The 16 Round of 32 matches ran across six days (28 June to 3 July 2026), leading to the Final on 19 July 2026.",
  },
  {
    q: "How many rounds were in the 2026 World Cup knockout stage?",
    a: "Five rounds: Round of 32, Round of 16, Quarter-finals, Semi-finals, and the Final — plus the Third-Place match between the two losing semi-finalists (England 6–4 France).",
  },
  {
    q: "What happens if a knockout match is tied after 90 minutes?",
    a: "The match goes to extra time — two 15-minute halves (30 minutes total). If still level after extra time, a penalty shootout decides the winner. In the 2026 Final, Spain beat Argentina 1–0 after extra time via Ferran Torres's 106th-minute winner.",
  },
  {
    q: "When and where was the 2026 World Cup final played?",
    a: "19 July 2026 at New York New Jersey Stadium (MetLife Stadium) in East Rutherford, New Jersey, where Spain defeated Argentina 1–0 after extra time.",
  },
  {
    q: "How were knockout bracket fixtures determined?",
    a: "All 32 bracket slots were set by group finishing positions once the group stage concluded on 27 June 2026 — pairing the 24 top-two group finishers and the 8 best third-placed teams according to FIFA's pre-set bracket matrix.",
  },
  {
    q: "Was there a third-place match at the 2026 World Cup?",
    a: "Yes. England defeated France 6–4 in the third-place match on 18 July 2026 at Hard Rock Stadium in Miami, one day before the Final.",
  },
  {
    q: "How are bracket matchups assigned from the groups?",
    a: "Each Round of 32 slot maps directly to specific group finishing positions (for example, 1st in Group A vs a specified runner-up or third-placed qualifier). FIFA sets the pairing table before kickoff so every matchup locks immediately once group play finishes.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const articleLd = articleSchema({
  headline: "World Cup 2026 Knockout Bracket Explained",
  description:
    "Guide to the 2026 World Cup knockout bracket: rounds, dates, extra time rules, and how matchups are determined.",
  url: PAGE_URL,
  datePublished: ARTICLE_DATE_PUBLISHED,
  dateModified: ARTICLE_DATE_MODIFIED,
});

const ROUNDS = [
  {
    round: "Round of 32",
    matches: "16 matches",
    dates: "28 June – 3 July 2026",
    teams: "32 teams",
    body: "The first knockout round — new for 2026. All 24 group winners and runners-up plus the 8 best third-placed teams enter. The bracket pairings are determined by group finishing position and are set by FIFA before the tournament begins.",
  },
  {
    round: "Round of 16",
    matches: "8 matches",
    dates: "4–7 July 2026",
    teams: "16 teams",
    body: "Winners of the Round of 32 advance. Matches continue to follow the pre-set bracket, so the two halves of the bracket remain separate until the final.",
  },
  {
    round: "Quarter-finals",
    matches: "4 matches",
    dates: "9–11 July 2026",
    teams: "8 teams",
    body: "The last eight nations in the tournament. Each match produces one semi-finalist.",
  },
  {
    round: "Semi-finals",
    matches: "2 matches",
    dates: "14–15 July 2026",
    teams: "4 teams",
    body: "Winners go to the final. Losers play the third-place match on 18 July.",
  },
  {
    round: "Third-Place Match",
    matches: "1 match",
    dates: "18 July 2026",
    teams: "2 teams",
    body: "The two losing semi-finalists compete on 18 July 2026, one day before the final. The match carries significant national prestige and determines the tournament's bronze medal position.",
  },
  {
    round: "Final",
    matches: "1 match",
    dates: "19 July 2026",
    teams: "2 teams",
    body: "New York New Jersey Stadium (commercially known as MetLife Stadium), East Rutherford, New Jersey. The designated final venue hosts the deciding match of the biggest World Cup in history.",
  },
];

export default function KnockoutBracketExplainedPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }} />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          FIFA World Cup 2026
        </p>
        <h1 className="mb-3 font-heading text-4xl font-extrabold uppercase tracking-wide text-ink">
          Knockout Bracket Explained
        </h1>
        <p className="mb-8 max-w-2xl text-sm text-muted">
          After the group stage concluded on 27 June 2026, 32 teams entered the first-ever Round of 32
          knockout bracket — culminating in Spain&apos;s 1–0 extra-time win over Argentina in the 19 July
          Final. Here is how the bracket structure, rounds, and tiebreak rules worked.
        </p>

        {/* Quick facts */}
        <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {[
            { k: "Knockout teams", v: "32" },
            { k: "Knockout matches", v: "32" },
            { k: "Rounds", v: "5 + 3rd place" },
            { k: "Start", v: "28 Jun 2026" },
            { k: "Final", v: "19 Jul 2026" },
            { k: "Final venue", v: "New York New Jersey Stadium" },
          ].map((f) => (
            <div key={f.k} className="rounded-xl border border-line bg-surface px-4 py-3">
              <div className="font-heading text-base font-extrabold text-ink">{f.v}</div>
              <div className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">{f.k}</div>
            </div>
          ))}
        </div>

        {/* How 32 teams qualify */}
        <section className="mb-8">
          <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
            How 32 Teams Qualify for the Knockout Stage
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-muted">
            <p>
              The 32 knockout-stage participants come from the group stage in three categories: the
              24 automatic qualifiers (first and second place from each of the 12 groups) and the
              8 best third-placed teams ranked across all groups.
            </p>
            <p>
              Third-placed teams were ranked by points, then goal difference, then goals scored in their
              three group matches. Once the final group-stage matches finished on 27 June 2026, all 32
              knockout bracket slots were confirmed simultaneously.
            </p>
          </div>
        </section>

        {/* Rounds */}
        <h2 className="mb-4 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
          Knockout Rounds
        </h2>
        <div className="space-y-3">
          {ROUNDS.map((r) => (
            <div key={r.round} className="rounded-xl border border-line bg-surface p-4">
              <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                  {r.round}
                </h3>
                <span className="font-heading text-xs font-bold text-accentText">{r.matches}</span>
                <span className="font-heading text-xs font-bold text-faint">{r.dates}</span>
              </div>
              <p className="text-sm leading-relaxed text-muted">{r.body}</p>
            </div>
          ))}
        </div>

        {/* Extra time and penalties */}
        <section className="mt-8">
          <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
            Extra Time and Penalty Shootouts
          </h2>
          <div className="space-y-3 text-sm leading-relaxed text-muted">
            <p>
              All knockout matches at the 2026 World Cup use the same rules: if the score is level after
              90 minutes, the match goes to extra time — two additional 15-minute halves. If still tied
              after 30 minutes of extra time, the winner is decided by a penalty shootout.
            </p>
            <p>
              A penalty shootout is taken from the penalty spot (12 yards from goal). Each team takes
              five kicks alternately; if still level, it continues as sudden death with one kick per team.
              The team that scores more penalty kicks advances.
            </p>
            <p>
              There is no golden goal or silver goal rule — a team cannot win in extra time by scoring first.
              Both halves of extra time are played regardless of who scores.
            </p>
          </div>
        </section>

        {/* Completed bracket archive note */}
        <section className="mt-8 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
            Complete 2026 Knockout Archive
          </h2>
          <p className="text-sm leading-relaxed text-muted">
            Every Round of 32, Round of 16, Quarter-final, Semi-final, Third-Place (England 6–4 France),
            and Final (Spain 1–0 Argentina AET) result is preserved in the{" "}
            <Link href="/bracket" className="text-accentText hover:underline">
              completed knockout bracket
            </Link>{" "}
            alongside full match reports and statistics.
          </p>
        </section>

        {/* Internal links */}
        <div className="mt-8 flex flex-wrap gap-3">
          {[
            { href: "/bracket", label: "Final Bracket" },
            { href: "/world-cup-2026-format-explained", label: "Format Explained" },
            { href: "/world-cup-third-place-qualification", label: "Third-Place Table" },
            { href: "/groups", label: "Group Standings" },
            { href: "/world-cup-2026-prize-money", label: "Prize Money" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-lg border border-line bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:border-lineStrong hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">FAQ</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-xl border border-line bg-surface p-4">
                <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-xl border border-line bg-surface px-4 py-4">
          <h2 className="mb-2 font-heading text-xs font-bold uppercase tracking-widest text-faint">
            Official Sources
          </h2>
          <ul className="space-y-1 text-xs leading-relaxed text-faint">
            <li>
              <a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/matches" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">
                FIFA 2026 Match Schedule
              </a>{" "}— official round-by-round dates
            </li>
            <li>
              <a href="https://www.fifa.com/en/tournaments/mens/worldcup/canada-mexico-usa-2026/host-cities" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-muted transition">
                FIFA 2026 Host Cities &amp; Stadiums
              </a>{" "}— official 16-venue list
            </li>
          </ul>
        </section>
        <p className="mt-6 text-xs leading-relaxed text-faint">
          WorldCupMatchDay is an independent, fan-made resource and is not affiliated with FIFA. Always verify
          specific match dates and venues with official FIFA sources.
        </p>
      </div>
    </>
  );
}
