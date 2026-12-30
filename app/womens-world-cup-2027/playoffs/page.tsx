import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { WwcPlayoffTripleHeader } from "@/components/wwc2027/WwcPlayoffTripleHeader";
import { articleSchema } from "@/lib/schema";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";

const BASE = "https://www.worldcupmatchday.com";
const PAGE_PATH = "/womens-world-cup-2027/playoffs";
const PAGE_URL = `${BASE}${PAGE_PATH}`;

const SEO_TITLE = "WWC 2027 Rabat Play-Off Finals: 6-Team Scouting Guide";
const SEO_DESCRIPTION =
  "Scouting guide to the Feb 26, 2027 FIFA Women's World Cup Rabat Play-Off Finals: Venezuela vs South Africa, Austria vs El Salvador, and Haiti vs Ghana.";
const PUBLISHED_ISO = "2026-12-30T00:00:00Z";

export const metadata: Metadata = {
  title: { absolute: SEO_TITLE },
  description: SEO_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    type: "article",
    images: [WWC2027_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [WWC2027_OG_IMAGE.url],
  },
};

const PLAYOFF_FAQS = [
  {
    q: "When and where are the 2027 Women's World Cup Rabat Play-Off Finals played?",
    a: "All three single-leg final-phase ties take place on Friday, 26 February 2027 at Complexe Mohammed VI de Football in Salé/Rabat, Morocco, where local time equals UTC. Path 2 (Venezuela vs South Africa) kicks off at 13:00 UTC (10:00 BRT) on Pitch 3, Path 1 (Austria vs El Salvador) follows at 16:30 UTC (13:30 BRT) on Pitch 2, and Path 3 (Haiti vs Ghana) closes the triple-header at 20:00 UTC (17:00 BRT) on Pitch 3.",
  },
  {
    q: "How were the three Rabat matchups seeded and drawn?",
    a: "South Africa and Ghana earned unseeded final-phase berths by advancing from the November 28 to December 5, 2026 preliminary round in Rabat alongside four teams that bypassed that opening stage. At the December 10, 2026 draw held at MAM Rio in Rio de Janeiro, FIFA seeded Austria (#23), Venezuela (#42), and Haiti (#45) across separate paths and enforced confederation separation so no two teams from the same confederation could meet. Each final is a single-leg knockout match with extra time and penalties if level after 90 minutes.",
  },
  {
    q: "Which Brazil 2027 groups await the three Rabat play-off winners?",
    a: "The Path 2 winner (Venezuela or South Africa) enters Group D in slot D4 alongside Canada, China PR, and Italy. The Path 1 winner (Austria or El Salvador) enters Group A in slot A4 with host nation Brazil, New Zealand, and North Korea. The Path 3 winner (Haiti or Ghana) enters Group E in slot E2 alongside Germany, South Korea, and Norway.",
  },
  {
    q: "Which Rabat finalists are chasing a Women's World Cup debut?",
    a: "Three of the six finalists — Austria, El Salvador, and Venezuela — have never appeared at a senior FIFA Women's World Cup. Because Austria and El Salvador meet directly in Path 1, the Rabat triple-header guarantees a fourth confirmed debutant for Brazil 2027 alongside Iceland, Algeria, and Malawi. If Venezuela also defeats South Africa in Path 2, the 2027 tournament will feature five first-time Women's World Cup nations.",
  },
] as const;

const WATCHLIST = [
  {
    name: "Melchie Dumornay",
    team: "Haiti",
    flagCode: "ht",
    role: "Attacking Midfield / Forward · Path 3",
    note: "The centerpiece of Haiti's transition game, Dumornay enters Rabat already seasoned by the 2023 Women's World Cup after coming through the previous inter-confederation play-off route. Under head coach Pia Sundhage, her ability to carry the ball through central pressure sets up Brittany Raphino and Batcheba Louis on the break against a high-scoring Ghana defense.",
  },
  {
    name: "Eileen Campbell",
    team: "Austria",
    flagCode: "at",
    role: "Forward · Path 1",
    note: "Campbell delivered the decisive finishing touch of Austria's European play-off campaign by scoring both goals in the 2–1 aggregate win over Switzerland, including the 81st-minute equalizer in Vienna on December 5. Against a compact El Salvador defensive shell, her movement between center-backs and penalty-box timing offer Austria's clearest route to an early breakthrough.",
  },
  {
    name: "Deyna Castellanos",
    team: "Venezuela",
    flagCode: "ve",
    role: "Forward / Second Striker · Path 2",
    note: "A standout from her youth international days with 11 goals across Venezuela's back-to-back fourth-place U-17 World Cup runs in 2014 and 2016, Castellanos co-led Venezuela with three goals during the 2025–26 CONMEBOL Women's Nations League. Her combination play with Gabriela García gives Ricardo Belli's side proven firepower inside the box.",
  },
  {
    name: "Kaylin Swart",
    team: "South Africa",
    flagCode: "za",
    role: "Goalkeeper · Path 2",
    note: "South Africa swept all three November–December Rabat preliminary fixtures without conceding a single goal, leaning on a disciplined defensive spine anchored by Swart. Carrying experience from Banyana Banyana's 2023 Round of 16 run and direct familiarity with the Mohammed VI complex surfaces, she provides calm distribution and tournament poise in a tight midday knockout.",
  },
  {
    name: "Ajegipina Zakaria",
    team: "Ghana",
    flagCode: "gh",
    role: "Forward · Path 3",
    note: "Zakaria erupted during the Rabat preliminary phase with a five-goal haul against Papua New Guinea as Ghana rolled through three straight victories totaling 13 goals scored and just one conceded. Even against far stiffer opposition in Haiti, her penalty-area instincts and speed running behind recovering full-backs make her a dangerous threat on vertical counters.",
  },
  {
    name: "Riley Melendez",
    team: "El Salvador",
    flagCode: "sv",
    role: "Goalkeeper · Path 1",
    note: "El Salvador reached Rabat by upsetting World Cup regulars Costa Rica in a dramatic penalty shootout on December 2 in Mansfield, Texas, where Melendez saved two spot-kicks. As the lowest-ranked team remaining in the play-offs facing top seed Austria, her shot-stopping, aerial command, and shootout confidence are central to Las Cuscatlecas' upset blueprint.",
  },
] as const;

export default function Wwc2027PlayoffsScoutingPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
    { label: "Rabat Play-Off Finals" },
  ];

  const articleLd = articleSchema({
    headline:
      "2027 Women's World Cup Rabat Play-Off Finals: 6-Team Tactical & Player Scouting Guide",
    description: SEO_DESCRIPTION,
    url: PAGE_URL,
    datePublished: PUBLISHED_ISO,
    dateModified: PUBLISHED_ISO,
  });

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Rabat Play-Off Finals (26 February 2027)",
    url: PAGE_URL,
    numberOfItems: 3,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Path 2 Final (13:00 UTC): Venezuela vs South Africa — Winner to Group D (D4)",
        url: `${PAGE_URL}#path-2`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Path 1 Final (16:30 UTC): Austria vs El Salvador — Winner to Group A (A4)",
        url: `${PAGE_URL}#path-1`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Path 3 Final (20:00 UTC): Haiti vs Ghana — Winner to Group E (E2)",
        url: `${PAGE_URL}#path-3`,
      },
    ],
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PLAYOFF_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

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

      {/* Quick Cross-Navigation Bar */}
      <nav
        aria-label="2027 Women's World Cup Play-Offs & Group Guides"
        className="mt-4 flex flex-wrap items-center gap-1.5"
      >
        <Link
          href="/womens-world-cup-2027/teams"
          className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
        >
          All 29/32 Teams
        </Link>
        <Link
          href="/womens-world-cup-2027/groups"
          className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
        >
          Groups A–H Hub
        </Link>
        <Link
          href="/womens-world-cup-2027/groups/group-a"
          className="rounded-md border border-line bg-surface px-2.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
        >
          Group A Guide
        </Link>
        <Link
          href="/womens-world-cup-2027/groups/group-d"
          className="rounded-md border border-line bg-surface px-2.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
        >
          Group D Guide
        </Link>
        <Link
          href="/womens-world-cup-2027/groups/group-e"
          className="rounded-md border border-line bg-surface px-2.5 py-1.5 font-heading text-xs font-extrabold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
        >
          Group E Guide
        </Link>
        <Link
          href="/womens-world-cup-2027/bracket"
          className="rounded-md border border-line bg-surfaceRaised px-2.5 py-1.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
        >
          Knockout Bracket
        </Link>
      </nav>

      {/* Editorial Masthead */}
      <header className="mt-5 overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface">
        <div className="px-5 py-6 sm:px-7 sm:py-7">
          <div className="flex flex-wrap items-center gap-2">
            <Flag code="ma" name="Morocco" width={22} height={15} />
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              FIFA Inter-Confederation Play-Off Tournament · Salé / Rabat
            </p>
          </div>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.96] tracking-tight text-ink sm:text-5xl">
            2027 Women&apos;s World Cup Rabat Play-Off Finals: 6-Team Scouting Guide
          </h1>
          <p className="mt-3 max-w-[76ch] text-[15px] leading-[1.65] text-muted sm:text-base">
            Three single-leg knockout finals inside seven hours on Friday, 26 February 2027 decide
            the last three tickets to Brazil. Here is how Venezuela, South Africa, Austria, El
            Salvador, Haiti, and Ghana arrived in Morocco — and what waits in Groups D, A, and E.
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-faint">
            <span>
              By{" "}
              <Link
                href="/about"
                className="font-semibold text-ink underline underline-offset-2 hover:text-accentText"
              >
                WorldCupMatchDay Editorial Desk
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={PUBLISHED_ISO}>Updated 30 Dec 2026</time>
            <span aria-hidden="true">·</span>
            <span>Official Dec 10 MAM Rio Draw &amp; Rabat Schedule</span>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Decision Day
            </p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink sm:text-2xl">
              Fri, Feb 26, 2027
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Three kickoffs inside 7 hours</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Format
            </p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink sm:text-2xl">
              6 Teams → 3 Berths
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Single-leg knockout finals</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Venue &amp; Clock
            </p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink sm:text-2xl">
              Rabat · UTC+0
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Complexe Mohammed VI</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              Brazil 2027 Slots
            </p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink sm:text-2xl">
              D4 · A4 · E2
            </p>
            <p className="mt-1.5 text-[11px] text-faint">Berths 30, 31, and 32</p>
          </div>
        </div>
      </header>

      {/* Interactive Triple-Header Schedule & Destination Preview */}
      <WwcPlayoffTripleHeader />

      {/* Format & Road to Rabat Overview */}
      <section aria-labelledby="playoff-format-heading" className="mt-10">
        <h2
          id="playoff-format-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          How the Rabat Final Phase Works
        </h2>
        <div className="mt-3 space-y-3.5 text-[15px] leading-[1.7] text-muted">
          <p>
            Completing the expanded 32-team field for Brazil 2027 comes down to a two-stage global
            repechage hosted at Complexe Mohammed VI de Football in Salé, just outside Rabat,
            Morocco. During the preliminary phase between November 28 and December 5, 2026, six
            hopefuls battled for the right to stay alive in North Africa. South Africa and Ghana
            dominated those mini-tournaments, eliminating Chinese Taipei, Ecuador, Papua New Guinea,
            and Uzbekistan to claim the two unseeded progression spots into the decisive February
            finals.
          </p>
          <p>
            When FIFA conducted the final-phase play-off draw on December 10, 2026 at the Museum of
            Modern Art (MAM Rio), the six remaining contenders were organized into three single-leg
            finals using FIFA ranking seeds and confederation separation rules. Austria (#23),
            Venezuela (#42), and Haiti (#45) were seeded into Paths 1, 2, and 3 respectively, while
            El Salvador (#77) joined unseeded preliminary survivors South Africa (#49) and Ghana
            (#55). Because no two teams from the same confederation could be paired, every fixture
            on February 26 pits contrasting regional football traditions against each other with
            extra time and a penalty shootout waiting if scores stand level after 90 minutes.
          </p>
          <p>
            Notice also that the kickoff schedule does not follow numerical path order. Path 2
            opens the day at 13:00 UTC on Pitch 3, Path 1 occupies the afternoon window at 16:30 UTC
            on Pitch 2, and Path 3 headlines the evening at 20:00 UTC back on Pitch 3. Each winner
            moves immediately into a pre-assigned Brazil 2027 slot revealed at the December 11
            Final Draw — giving all six coaching staffs more than two months to scout confirmed
            group-stage opponents, travel corridors, and kickoff temperatures across Northeast,
            Central-West, and Southeast Brazil.
          </p>
        </div>
      </section>

      {/* Match 1 — Path 2 Final (13:00 UTC) */}
      <article
        id="path-2"
        aria-labelledby="path-2-heading"
        className="mt-10 scroll-mt-24 overflow-hidden rounded-xl border border-lineStrong bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-accent px-2.5 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-onAccent">
              Match 1 · Path 2 Final
            </span>
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
              13:00 UTC / 10:00 BRT · Pitch 3
            </span>
          </div>
          <Link
            href="/womens-world-cup-2027/groups/group-d"
            className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
          >
            Winner → Group D (D4) →
          </Link>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="ve" name="Venezuela" width={28} height={19} />
              Venezuela
            </span>
            <span className="font-heading text-sm font-bold uppercase text-faint">vs</span>
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="za" name="South Africa" width={28} height={19} />
              South Africa
            </span>
          </div>
          <h2 id="path-2-heading" className="sr-only">
            Path 2 Final: Venezuela vs South Africa for Group D Slot D4
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  Venezuela (CONMEBOL · #42)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-accentText">
                  Seeded · Debut Bid
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Ricardo Belli · Prior WWC Appearances: 0
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                Venezuela bypassed the preliminary round after placing third behind Colombia and
                Argentina in the 2025–26 CONMEBOL Women&apos;s Nations League. Across eight taxing
                South American qualifiers, La Vinotinto suffered just two defeats — both narrow 1–2
                losses to Colombia and Argentina — and took the direct final-phase berth ahead of
                fourth-placed Ecuador by holding a higher FIFA ranking. Attacking leaders Deyna
                Castellanos and Gabriela García scored three goals apiece during qualifying, giving
                Ricardo Belli&apos;s side a crisp vertical transition spine and genuine penalty-box
                conviction in their pursuit of a first senior Women&apos;s World Cup appearance in
                neighboring Brazil.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  South Africa (CAF · #49)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-muted">
                  2023 Round of 16
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Desiree Ellis · Prior WWC Appearances: 2 (2019, 2023)
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                Banyana Banyana took the long road back to global contention — and looked sharper at
                every hurdle. After exiting the 2026 WAFCON quarter-finals against hosts Morocco,
                Desiree Ellis&apos;s squad knocked out perennial World Cup qualifiers Nigeria in the
                CAF Play-In, then swept all three preliminary matches at Complexe Mohammed VI
                against Chinese Taipei, Ecuador, and Uzbekistan without conceding a single goal.
                Anchored by goalkeeper Kaylin Swart alongside Gabriela Salgado, Ronnel Donnelly, and
                Kebotseng Moletsane, South Africa combine unmatched familiarity with these exact
                Rabat pitches and the poise gained from reaching the 2023 knockout stage.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-4 text-sm leading-[1.68] text-muted">
            <strong className="font-heading text-xs uppercase tracking-wider text-accentText">
              Tactical Clash &amp; Group D Prize:{" "}
            </strong>
            This opening midday tie contrasts Venezuela&apos;s aggressive central progression
            through Castellanos and García against South Africa&apos;s shutout-tested defensive
            organization and rapid wide counters. Staying compact without conceding cheap set-piece
            entries favors Banyana Banyana, who already proved in December that they can control
            knockout tempo in Rabat. Whoever emerges on top takes slot D4 in Brazil alongside
            Canada, China PR, and Italy — opening against Italy in Fortaleza on June 26 (12:30
            BRT, Match #7), meeting China PR in Recife on July 1 (20:00 BRT, Match #23), and closing
            against Canada back in Fortaleza on July 6 (20:00 BRT, Match #39). Read the complete{" "}
            <Link
              href="/womens-world-cup-2027/groups/group-d"
              className="font-semibold text-ink underline underline-offset-2 hover:text-accentText"
            >
              Group D tactical preview
            </Link>{" "}
            for full opponent scouting.
          </div>
        </div>
      </article>

      {/* Match 2 — Path 1 Final (16:30 UTC) */}
      <article
        id="path-1"
        aria-labelledby="path-1-heading"
        className="mt-8 scroll-mt-24 overflow-hidden rounded-xl border border-lineStrong bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-accent px-2.5 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-onAccent">
              Match 2 · Path 1 Final
            </span>
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
              16:30 UTC / 13:30 BRT · Pitch 2
            </span>
            <span className="wwc-emerald-text rounded border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider">
              Guarantees 4th WWC Debutant
            </span>
          </div>
          <Link
            href="/womens-world-cup-2027/groups/group-a"
            className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
          >
            Winner → Group A (A4) →
          </Link>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="at" name="Austria" width={28} height={19} />
              Austria
            </span>
            <span className="font-heading text-sm font-bold uppercase text-faint">vs</span>
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="sv" name="El Salvador" width={28} height={19} />
              El Salvador
            </span>
          </div>
          <h2 id="path-1-heading" className="sr-only">
            Path 1 Final: Austria vs El Salvador for Group A Slot A4
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  Austria (UEFA · #23)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-accentText">
                  Top Seed · Debut Bid
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Lars Søndergaard · Prior WWC Appearances: 0
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                As the highest-ranked side in the entire play-off field, Austria carry unmistakable
                status as Path 1 favorites. Drawn into a ferocious UEFA League A group alongside
                former world champions Germany and Norway, Lars Søndergaard&apos;s team finished
                third before dispatching Kosovo 6–1 on aggregate in Round 1 and neighbors
                Switzerland 2–1 on aggregate in Round 2 (winning 1–0 away and drawing 1–1 in Vienna
                on December 5). Ranked eighth among Europe&apos;s eight play-off winners, Austria
                landed in Rabat rather than claiming an automatic berth — powered by Eileen
                Campbell, who struck both goals against Switzerland including the equalizer nine
                minutes from time in Vienna.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  El Salvador (CONCACAF · #77)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-muted">
                  Underdog · Debut Bid
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Eric Acuña · Prior WWC Appearances: 0
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                No qualifier arrives in Rabat riding a more fearless storyline than Las
                Cuscatlecas. After running into four-time world champions the United States in the
                2026 CONCACAF W Championship quarter-finals, Eric Acuña&apos;s squad refused to
                fold against World Cup regulars Costa Rica in the December 2 Play-In in Mansfield,
                Texas. Dragging the regional derby all the way to spot-kicks, El Salvador advanced
                in a tense penalty shootout behind two decisive saves from goalkeeper Riley
                Melendez. Separated from Austria by 54 places in the FIFA rankings, they hold zero
                expectation pressure and genuine knockout belief.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-4 text-sm leading-[1.68] text-muted">
            <strong className="font-heading text-xs uppercase tracking-wider text-accentText">
              Tactical Clash &amp; Group A Prize:{" "}
            </strong>
            Because neither finalist has ever reached a senior Women&apos;s World Cup, this Pitch 2
            battle guarantees a fourth debutant in Brazil 2027 alongside Iceland, Algeria, and
            Malawi. Expect Austria to pin El Salvador back with disciplined European pressing,
            patient wide circulation, and relentless box pressure around Campbell; El Salvador&apos;s
            path runs through defensive compactness, disruption of rhythm, and forcing anxiety into
            the final quarter-hour where Melendez thrives. The prize is slot A4 alongside host
            Brazil, New Zealand, and North Korea: Match #2 against North Korea in Salvador on June
            25 (20:00 BRT), Match #17 versus New Zealand in Recife on June 29 (13:00 BRT), and a
            headline Match #34 date against host Brazil at Estádio Nacional Mané Garrincha in
            Brasília on July 4 (19:00 BRT). Explore the full{" "}
            <Link
              href="/womens-world-cup-2027/groups/group-a"
              className="font-semibold text-ink underline underline-offset-2 hover:text-accentText"
            >
              Group A host-group breakdown
            </Link>
            .
          </div>
        </div>
      </article>

      {/* Match 3 — Path 3 Final (20:00 UTC) */}
      <article
        id="path-3"
        aria-labelledby="path-3-heading"
        className="mt-8 scroll-mt-24 overflow-hidden rounded-xl border border-lineStrong bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded bg-accent px-2.5 py-0.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-onAccent">
              Match 3 · Path 3 Final
            </span>
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-muted">
              20:00 UTC / 17:00 BRT · Pitch 3
            </span>
          </div>
          <Link
            href="/womens-world-cup-2027/groups/group-e"
            className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
          >
            Winner → Group E (E2) →
          </Link>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="ht" name="Haiti" width={28} height={19} />
              Haiti
            </span>
            <span className="font-heading text-sm font-bold uppercase text-faint">vs</span>
            <span className="inline-flex items-center gap-2 font-heading text-2xl font-black uppercase text-ink">
              <Flag code="gh" name="Ghana" width={28} height={19} />
              Ghana
            </span>
          </div>
          <h2 id="path-3-heading" className="sr-only">
            Path 3 Final: Haiti vs Ghana for Group E Slot E2
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  Haiti (CONCACAF · #45)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-accentText">
                  Seeded · 2023 Veterans
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Pia Sundhage · Prior WWC Appearances: 1 (2023)
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                Haiti storm into the evening finale knowing exactly how to navigate an
                inter-confederation play-off — having defeated Senegal and Chile to qualify for
                2023, where they tested England (0–1), China PR (0–1), and Denmark (0–2) in tight
                group matches. On December 2, 2026 in Mansfield, Texas, Les Grenadières dismantled
                Panama 6–0 in the CONCACAF Play-In as Brittany Raphino struck a hat-trick alongside
                Melchie Dumornay and Batcheba Louis. With veteran tournament coach Pia Sundhage
                directing their tactical organization, Haiti pair explosive attacking transitions
                with genuine big-match composure.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surfaceRaised/50 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-heading text-base font-black uppercase text-ink">
                  Ghana (CAF · #55)
                </h3>
                <span className="rounded border border-lineStrong bg-surface px-2 py-0.5 font-heading text-[10px] font-bold uppercase text-muted">
                  3× WWC Appearances
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold text-faint">
                Head Coach: Kim Björkegren · Prior WWC Appearances: 3 (1999, 2003, 2007)
              </p>
              <p className="mt-2.5 text-sm leading-[1.65] text-muted">
                Chasing a first Women&apos;s World Cup return in 20 years, the Black Queens built
                tremendous momentum during the opening week in Rabat. After a 2026 WAFCON
                quarter-final exit to runners-up Malawi, Kim Björkegren&apos;s squad edged Côte
                d&apos;Ivoire 2–1 in the CAF Play-In and then produced three consecutive wins in the
                November 28 – December 5 preliminary round against Ecuador, Uzbekistan, and Papua
                New Guinea — scoring 13 goals while conceding just one. Ajegipina Zakaria grabbed
                five goals against Papua New Guinea, while Bénédicte Simon delivered vital strikes
                against Ecuador and Uzbekistan.
              </p>
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-4 text-sm leading-[1.68] text-muted">
            <strong className="font-heading text-xs uppercase tracking-wider text-accentText">
              Tactical Clash &amp; Group E Prize:{" "}
            </strong>
            The nightcap doubles as a fascinating coaching duel between two Swedish tacticians,
            Sundhage and Björkegren, with both attacks arriving off statement blowouts. Whichever
            midfield wins second balls and denies open-field recovery runs to Dumornay or Zakaria
            will dictate whether this swings into a controlled tactical battle or an end-to-end
            shootout under the Rabat lights. The winner claims slot E2 in a brutal Group E
            featuring two-time champions Germany, Norway, and South Korea: Match #9 versus Germany
            in Recife on June 27 (12:30 BRT), Match #26 against Norway in Salvador on July 2 (19:00
            BRT), and Match #41 facing South Korea back in Recife on July 7 (14:00 BRT). See how the
            winner reshapes the bracket in our{" "}
            <Link
              href="/womens-world-cup-2027/groups/group-e"
              className="font-semibold text-ink underline underline-offset-2 hover:text-accentText"
            >
              Group E tactical scouting report
            </Link>
            .
          </div>
        </div>
      </article>

      {/* Six Rabat Finalists Player Watchlist */}
      <section aria-labelledby="rabat-watchlist-heading" className="mt-10">
        <h2
          id="rabat-watchlist-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Six Players Who Can Decide Rabat
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WATCHLIST.map((player) => (
            <article
              key={`${player.team}-${player.name}`}
              className="rounded-xl border border-line bg-surface p-4"
            >
              <div className="flex items-center gap-2">
                <Flag code={player.flagCode} name={player.team} width={20} height={13} />
                <h3 className="font-heading text-base font-extrabold text-ink">{player.name}</h3>
              </div>
              <p className="wwc-emerald-text mt-1 font-heading text-[11px] font-bold uppercase tracking-wider">
                {player.team} · {player.role}
              </p>
              <p className="mt-2 text-sm leading-[1.62] text-muted">{player.note}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Open FAQ Section (Zero Collapsed <details>) */}
      <section aria-labelledby="playoff-faq-heading" className="mt-10">
        <h2
          id="playoff-faq-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
        >
          Rabat Play-Off Finals Frequently Asked Questions
        </h2>
        <dl className="mt-4 space-y-3">
          {PLAYOFF_FAQS.map((item) => (
            <div key={item.q} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <dt className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                {item.q}
              </dt>
              <dd className="mt-1.5 text-sm leading-[1.65] text-muted">{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Bottom Hub Navigation */}
      <footer className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/womens-world-cup-2027/groups/group-a"
            className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            Group A Preview →
          </Link>
          <Link
            href="/womens-world-cup-2027/groups/group-d"
            className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            Group D Preview →
          </Link>
          <Link
            href="/womens-world-cup-2027/groups/group-e"
            className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
          >
            Group E Preview →
          </Link>
        </div>
        <div className="flex flex-wrap gap-3 font-heading text-xs font-bold uppercase tracking-wider text-muted">
          <Link href="/womens-world-cup-2027" className="hover:text-ink">
            2027 Hub
          </Link>
          <Link href="/womens-world-cup-2027/teams" className="hover:text-ink">
            29/32 Teams
          </Link>
          <Link href="/womens-world-cup-2027/draw" className="hover:text-ink">
            Final Draw
          </Link>
          <Link href="/womens-world-cup-2027/tickets" className="hover:text-ink">
            Tickets
          </Link>
        </div>
      </footer>
    </div>
  );
}
