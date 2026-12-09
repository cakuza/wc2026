import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-iconic-names-and-culture`;
const ARTICLE_DATE_PUBLISHED = "2026-12-10T01:05:00+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-10T01:05:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Iconic Names & Culture" },
];

export const metadata: Metadata = {
  title: "Iconic World Cup Names & Football Culture",
  description:
    "How FIFA World Cup heroes shape global football culture — from Brazilian mononyms and 2026 champions to documented birth-record shifts and Brazil 2027 stars.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Iconic World Cup Names & Football Culture",
    description:
      "From Brazilian jersey mononyms and 2026 title heroes to public birth-record trends and the stars heading toward Brazil 2027.",
    url: PAGE_URL,
    type: "website",
  },
};

const BIRTH_RECORD_MILESTONES: {
  name: string;
  player: string;
  tournament: string;
  documentedShift: string;
}[] = [
  {
    name: "Mia",
    player: "Mia Hamm (United States)",
    tournament: "1995 & 1999 Women's World Cup",
    documentedShift:
      "Rose from 861 U.S. girls in 1994 to 2,738 in 1999, eventually peaking at 14,943 in 2015 and holding top-10 status a decade later.",
  },
  {
    name: "Landon",
    player: "Landon Donovan (United States)",
    tournament: "2002 Men's World Cup",
    documentedShift:
      "Accelerated after Donovan's quarterfinal run from 1,881 U.S. boys in 2001 to a 2010 peak of 10,483.",
  },
  {
    name: "Beckham",
    player: "David Beckham (England)",
    tournament: "2002 World Cup & 2007 MLS move",
    documentedShift:
      "Climbed from 5 U.S. boys in 2001 to 2,185 in 2025 — compared with only 3 boys in England and Wales (ONS) in 2025.",
  },
  {
    name: "Iker",
    player: "Iker Casillas (Spain)",
    tournament: "2010 Men's World Cup",
    documentedShift:
      "More than 12x growth in the U.S. after Spain's first title — from 175 boys in 2009 to 2,176 in 2015.",
  },
  {
    name: "Kylian",
    player: "Kylian Mbappé (France)",
    tournament: "2018 & 2022 Men's World Cup",
    documentedShift:
      "Jumped 17x in U.S. SSA records from 55 boys in 2017 to 950 in 2023 following his teenage 2018 Final goal and 2022 Final hat-trick.",
  },
  {
    name: "Lionel",
    player: "Lionel Messi (Argentina)",
    tournament: "2022 Men's World Cup",
    documentedShift:
      "Nearly doubled in Argentina's RENAPER registry after the 2022 title (4,863 in 2022 to 9,505 in 2023, first and middle names combined).",
  },
  {
    name: "Aitana",
    player: "Aitana Bonmatí (Spain)",
    tournament: "2023 Women's World Cup",
    documentedShift:
      "U.S. registrations rose 38% in 2023 (from 990 to 1,368) and reached 1,460 in 2024 after Spain's title and Bonmatí's Golden Ball.",
  },
];

const BRAZIL_MONONYM_TRADITIONS: {
  name: string;
  era: string;
  story: string;
}[] = [
  {
    name: "Pelé",
    era: "1958, 1962, 1970 World Cup Champion",
    story:
      "Born Edson Arantes do Nascimento, he turned a childhood nickname into the single most recognizable mononym in global sport — cementing the Brazilian tradition of playing under one word on the back of a yellow shirt.",
  },
  {
    name: "Marta",
    era: "Six-Time World Cup Veteran & Brazil Icon",
    story:
      "Known worldwide simply by her first name, Marta Vieira da Silva became the all-time face of Brazilian women's football and unveiled Zanara, the official mascot of the 2027 FIFA Women's World Cup in Brazil.",
  },
  {
    name: "Formiga",
    era: "Seven Women's World Cups (1995–2019)",
    story:
      "Miraildes Maciel Mota's nickname — Portuguese for 'ant', earned for her tireless midfield work rate — shows how descriptive nicknames in Brazil often outlive formal surnames across decades of international play.",
  },
  {
    name: "Kaká",
    era: "2002 World Cup Champion",
    story:
      "Ricardo Izecson dos Santos Leite adopted the childhood shortening his younger brother used when trying to pronounce 'Ricardo', illustrating how affectionate family diminutives regularly reach the World Cup stage.",
  },
];

const FAQS = [
  {
    q: "Why do FIFA World Cup tournaments influence baby-naming trends?",
    a: "A World Cup concentrates global television, streaming, and social attention into one summer month every four years. Unlike club seasons split across domestic leagues, a breakout World Cup run repeats a player's name across millions of households simultaneously, often accelerating names that were already gaining familiarity.",
  },
  {
    q: "Do World Cup spikes prove a single match caused a naming boom?",
    a: "No. Demographic researchers treat tournament summers as timing catalysts rather than sole causes. Several documented climbers — including Mia in the 1990s and Aitana in the 2020s — were already trending upward before a World Cup victory amplified their visibility.",
  },
  {
    q: "Why do so many Brazilian footballers wear a single name on their shirts?",
    a: "Portuguese naming conventions typically include multiple family surnames, so Brazilian everyday life and football culture favor a single given name, affectionate diminutive (such as Kaká or Gabi), or descriptive nickname (such as Pelé or Formiga). That tradition will be front and center when Brazil hosts the 2027 Women's World Cup.",
  },
  {
    q: "Which 2026 World Cup stars left the biggest mark on the archive?",
    a: "Spain captured the expanded 48-team 2026 FIFA World Cup with Ferran Torres scoring the 106th-minute extra-time winner in the 1–0 Final over Argentina, while France forward Kylian Mbappé finished atop the Golden Boot table with 10 goals.",
  },
  {
    q: "Is WorldCupMatchDay affiliated with FIFA?",
    a: "No. WorldCupMatchDay is an independent football archive and tournament guide and is not affiliated with FIFA.",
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
  headline: "Iconic World Cup Names & Football Culture (1930–2027)",
  description:
    "How FIFA World Cup heroes shape global football culture — from Brazilian mononyms and 2026 champions to documented birth-record shifts and Brazil 2027 stars.",
  url: PAGE_URL,
  datePublished: ARTICLE_DATE_PUBLISHED,
  dateModified: ARTICLE_DATE_MODIFIED,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-9">
      <h2 className="mb-3 font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl">
        {title}
      </h2>
      <div className="space-y-3.5 text-sm leading-relaxed text-muted">{children}</div>
    </section>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-surface px-4 py-3">
      <div className="font-heading text-lg font-extrabold text-ink">{value}</div>
      <div className="font-heading text-[10px] font-bold uppercase tracking-widest text-faint">
        {label}
      </div>
    </div>
  );
}

export default function WorldCupIconicNamesAndCulturePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE_URL)) }}
      />

      <div className="mx-auto max-w-3xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.28em] text-accentText">
          World Cup Culture · 1930–2027
        </p>
        <h1 className="mb-3 font-heading text-3xl font-extrabold uppercase tracking-wide text-ink sm:text-4xl">
          Iconic World Cup Names &amp; Global Football Culture
        </h1>
        <p className="mb-6 max-w-2xl text-sm leading-relaxed text-muted">
          Trophies decide the history books, but the names shouted from stands and broadcast booths
          often travel much further than the final whistle. From Brazil&apos;s famous single-name
          jersey tradition to documented waves in national birth registers — and from the{" "}
          <Link
            href="/world-cup-2026"
            className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
          >
            2026 FIFA World Cup archive
          </Link>{" "}
          to the upcoming{" "}
          <Link
            href="/womens-world-cup-2027"
            className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
          >
            2027 Women&apos;s World Cup in Brazil
          </Link>{" "}
          — here is how football&apos;s biggest stage leaves a permanent mark on language and naming
          culture.
        </p>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <InfoCard label="Archive Scope" value="104 Matches" />
          <InfoCard label="2026 Goals" value="308 Scored" />
          <InfoCard label="Brazil 2027" value="32 Nations" />
          <InfoCard label="Public Registries" value="5 Countries" />
        </div>

        <Section title="Why World Cup Summers Turn Players Into Household Names">
          <p>
            Club football commands fierce loyalty, yet its audience is fragmented across leagues,
            time zones, and pay-TV subscriptions. A FIFA World Cup compresses an entire sport into
            one shared global calendar. Over four to six weeks, casual viewers and lifelong
            supporters hear the same decisive names repeated during penalty shootouts, stoppage-time
            winners, and trophy lifts.
          </p>
          <p>
            That cultural concentration explains why single tournament moments linger for decades.
            Supporters who never watched a regular-season league match still recognize the names
            behind 1958, 1986, 1999, 2010, 2022, and 2026. Over time, those names migrate from
            replica shirts and street-football nicknames into pop culture, sports journalism, and
            even official civil birth registries across multiple continents.
          </p>
        </Section>

        <Section title="How World Cup Breakthroughs Appear in Public Birth Records">
          <p>
            Public civil registries — including the U.S. Social Security Administration (SSA), the
            UK Office for National Statistics (ONS), Spain&apos;s INE, France&apos;s INSEE, and
            Argentina&apos;s RENAPER — offer a rare, measurable way to see when a football hero
            crosses from sports coverage into everyday family life.
          </p>
          <p>
            Crucially, demographic timing does not mean a single goal acted as the only cause. Names
            like <strong>Mia</strong> in the 1990s or <strong>Aitana</strong> in the early 2020s
            were already gaining momentum before major tournament runs accelerated their climb.
            Still, the year-by-year inflection points around World Cup summers are unmistakable,
            and they often diverge sharply between home countries and international markets —
            especially in the United States, where surnames such as <strong>Beckham</strong> took
            off far faster as given names than they did in England and Wales.
          </p>

          <div className="my-4 overflow-hidden rounded-xl border border-line bg-surface">
            <div className="border-b border-line bg-canvas/50 px-4 py-3">
              <span className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
                Documented World Cup Naming Shifts in Public Birth Registries
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-line font-heading text-[11px] font-bold uppercase tracking-widest text-faint">
                    <th className="px-4 py-2.5">Name</th>
                    <th className="px-4 py-2.5">Player &amp; Tournament</th>
                    <th className="px-4 py-2.5">Recorded Shift</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {BIRTH_RECORD_MILESTONES.map((row) => (
                    <tr key={row.name}>
                      <td className="whitespace-nowrap px-4 py-3 font-heading text-sm font-extrabold text-ink">
                        {row.name}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted">
                        <span className="font-semibold text-ink">{row.player}</span>
                        <br />
                        <span className="text-faint">{row.tournament}</span>
                      </td>
                      <td className="px-4 py-3 text-xs leading-relaxed text-muted">
                        {row.documentedShift}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p>
            One of the most striking patterns in those records is how women&apos;s football has
            driven both long-term classics and rapid modern surges. From Mia Hamm&apos;s 1999
            breakthrough and Carli Lloyd&apos;s 2015 Final hat-trick to Aitana Bonmatí&apos;s 2023
            Golden Ball and England forward Alessia Russo&apos;s consecutive major finals, women&apos;s
            tournaments consistently leave a clear imprint on national registries. For the full
            year-by-year U.S. Social Security birth charts, cross-Atlantic country comparisons, and
            pronunciation notes across 25 men&apos;s and women&apos;s stars, see BabyNameScore&apos;s
            data study on{" "}
            <a
              href="https://www.babynamescore.com/soccer-baby-names"
              target="_blank"
              rel="noopener"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              soccer baby names in U.S. birth records
            </a>
            .
          </p>
        </Section>

        <Section title="Brazil's Mononym Tradition & The Road to Brazil 2027">
          <p>
            No football nation shapes global naming culture quite like Brazil. Because Portuguese
            naming customs commonly combine maternal and paternal surnames into long full names,
            Brazilian players and supporters naturally distill identities down to a single given
            name, family diminutive, or vivid nickname. When the{" "}
            <Link
              href="/womens-world-cup-2027"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              2027 FIFA Women&apos;s World Cup
            </Link>{" "}
            arrives in South America for the first time (June 24 – July 25, 2027 across eight
            Brazilian host cities), that tradition will sit directly in the global spotlight.
          </p>

          <div className="grid gap-3 pt-1 sm:grid-cols-2">
            {BRAZIL_MONONYM_TRADITIONS.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-line bg-surface p-4"
              >
                <p className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                  {item.name}
                </p>
                <p className="mt-0.5 font-heading text-[11px] font-bold uppercase tracking-wider text-accentText">
                  {item.era}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">{item.story}</p>
              </div>
            ))}
          </div>

          <p>
            Ahead of the{" "}
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              Rio de Janeiro Final Draw
            </Link>{" "}
            and{" "}
            <Link
              href="/womens-world-cup-2027/teams"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              32-team tournament lineup
            </Link>
            , a new wave of women&apos;s stars is poised to define the 2027 summer across every
            confederation — from defending champions Spain (Aitana Bonmatí, Alexia Putellas, Cata
            Coll) and hosts Brazil (Gabi Portilho) to England (Alessia Russo, Chloe Kelly), the
            United States (Sophia Wilson, Naomi Girma, Trinity Rodman), Norway (Ada Hegerberg),
            Colombia (Linda Caicedo), and 2023 Golden Boot winner Hinata Miyazawa of Japan. Even
            the tournament&apos;s official mascot, <strong>Zanara</strong> — introduced in São
            Paulo by Marta — reflects how modern World Cups weave Brazilian identity into every
            detail of the event.
          </p>
        </Section>

        <Section title="Names That Defined the 2026 FIFA World Cup Archive">
          <p>
            The newly concluded 48-team 2026 FIFA World Cup across the United States, Canada, and
            Mexico added its own chapter of unforgettable names across 104 matches and 308 goals.
            Champions{" "}
            <Link
              href="/teams/spain"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              Spain
            </Link>{" "}
            built a historic defensive run — conceding just one goal across eight matches — before{" "}
            <strong>Ferran Torres</strong> struck the 106th-minute extra-time winner in{" "}
            <Link
              href="/matches/match-104"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              Spain&apos;s 1–0 Final victory over Argentina
            </Link>{" "}
            at New York New Jersey Stadium.
          </p>
          <p>
            In the individual scoring race,{" "}
            <Link
              href="/teams/france"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              France
            </Link>{" "}
            forward <strong>Kylian Mbappé</strong> extended his remarkable World Cup legacy by
            winning the{" "}
            <Link
              href="/stats/top-scorers"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              2026 Golden Boot with 10 goals
            </Link>
            , while{" "}
            <Link
              href="/teams/england"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              England
            </Link>{" "}
            and France produced the tournament&apos;s highest-scoring game — a{" "}
            <Link
              href="/matches/match-103"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              6–4 third-place thriller in Miami
            </Link>{" "}
            featuring goals from <strong>Bukayo Saka</strong> and{" "}
            <strong>Jude Bellingham</strong>. Together with{" "}
            <Link
              href="/teams/argentina"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              Argentina
            </Link>
            &apos;s run to a second consecutive Final, those headline performances ensure 2026&apos;s
            leading names will echo straight into the next World Cup cycle.
          </p>
        </Section>

        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          {[
            { href: "/world-cup-2026", label: "2026 Tournament Vault" },
            { href: "/stats/top-scorers", label: "2026 Top Scorers" },
            { href: "/teams", label: "All 48 Teams" },
            { href: "/womens-world-cup-2027", label: "2027 Women's World Cup" },
            { href: "/womens-world-cup-2027/stadiums", label: "8 Brazil Host Cities" },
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

        <section className="mt-10">
          <h2 className="mb-3 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink">
            FAQ
          </h2>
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
      </div>
    </>
  );
}
