import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Brazil2027StarsShowcase } from "@/components/Brazil2027StarsShowcase";
import { Flag } from "@/components/Flag";
import { WorldCupNamingExplorer } from "@/components/WorldCupNamingExplorer";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-iconic-names-and-culture`;
const ARTICLE_DATE_PUBLISHED = "2026-12-10T01:05:00+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-18T19:00:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Iconic Names & Culture" },
];

export const metadata: Metadata = {
  title: "Iconic World Cup Names & Cultural Impact",
  description:
    "How World Cup eras show up in civil birth records and shirt culture — from Lionel in Argentina (~2×) and Beckham (2,185 U.S. vs 3 UK) to Brazil 2027.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Iconic World Cup Names & Cultural Impact",
    description:
      "Public birth-record shifts across five national registries, 2026 breakout names, Brazil's single-name shirt heritage, and 10 Women's World Cup 2027 stars.",
    url: PAGE_URL,
    type: "article",
  },
};

const HERO_STATS = [
  {
    value: "~2× in ARG",
    label: "Lionel After Qatar '22",
    sub: "4,863 (2022) → 9,505 babies in 2023",
  },
  {
    value: "2,185 vs 3",
    label: "Beckham U.S. vs UK",
    sub: "2025 baby boys: SSA vs England & Wales",
  },
  {
    value: "17× Peak",
    label: "Kylian U.S. Surge",
    sub: "55 ('17) → 950 ('23) · 448 in 2025",
  },
  {
    value: "#6 Girl Name",
    label: "Mia 30-Year U.S. Rank",
    sub: "861 ('94) → 2,738 ('99 WWC) → 11,078 ('25)",
  },
];

const HERO_PORTRAITS = [
  { src: "/images/culture/lionel-messi.jpg", alt: "Lionel Messi", pos: "object-[50%_18%]" },
  { src: "/images/culture/david-beckham.jpg", alt: "David Beckham", pos: "object-center" },
  { src: "/images/culture/kylian-mbappe.jpg", alt: "Kylian Mbappé", pos: "object-[50%_18%]" },
  { src: "/images/culture/mia-hamm.jpg", alt: "Mia Hamm", pos: "object-center" },
  { src: "/images/culture/aitana-bonmati.jpg", alt: "Aitana Bonmatí", pos: "object-center" },
];

const BRAZIL_MONONYMS = [
  {
    name: "Pelé",
    fullName: "Edson Arantes do Nascimento",
    era: "1958 · 1962 · 1970 Champion",
    portrait: "/images/culture/pele.jpg",
    portraitPos: "object-center",
    story:
      "FIFA did not print player names on World Cup shirts until 1994 — Pelé wore a blank #10 across 1958, 1962, and 1970 — yet his boyhood nickname established Brazil's single-name football identity long before jersey lettering arrived.",
  },
  {
    name: "Marta",
    fullName: "Marta Vieira da Silva",
    era: "6 World Cups (2003–2023) · 17 Goals",
    portrait: "/images/culture/marta.jpg",
    portraitPos: "object-[50%_18%]",
    story:
      "Known worldwide by one given name, Marta played in six Women's World Cups (2003–2023) and scored across five straight editions (2003–2019) — holding the all-time Women's World Cup scoring record (17 goals) ahead of Brazil's home tournament.",
  },
  {
    name: "Formiga",
    fullName: "Miraildes Maciel Mota",
    era: "7 World Cups (1995–2019)",
    portrait: "/images/culture/formiga.jpg",
    portraitPos: "object-center",
    story:
      "Portuguese for 'ant' — earned as a teenager for her unselfish box-to-box coverage — showing how descriptive Brazilian pitch nicknames routinely eclipse legal surnames for decades.",
  },
  {
    name: "Kaká",
    fullName: "Ricardo Izecson dos Santos Leite",
    era: "2002 World Cup Champion",
    portrait: "/images/culture/kaka.jpg",
    portraitPos: "object-center",
    story:
      "Adopted his younger brother Rodrigo's toddler pronunciation of 'Ricardo', a classic example of intimate Brazilian family diminutives (Kaká, Gabi, Duda) carrying all the way to a World Cup Final.",
  },
];

type NextWaveCohort = {
  eyebrow: string;
  givenNameFocus: string;
  players: string;
  country: string;
  flag: string;
  portraits: { src: string; alt: string; pos: string }[];
  catalyst: string;
  namingThesis: string;
  href: string;
  cta: string;
};

const NEXT_WAVE_2026_COHORT: NextWaveCohort[] = [
  {
    eyebrow: "Post-Title Regional Pattern",
    givenNameFocus: "Ferran",
    players: "Ferran Torres · Spain",
    country: "Spain",
    flag: "es",
    portraits: [
      {
        src: "/images/culture/ferran-torres.jpg",
        alt: "Ferran Torres 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    catalyst: "106' 2026 Final Winner (Spain 1–0 Argentina)",
    namingThesis:
      "When Spain won in 2010, Basque Iker (12×) and Catalan Xavi (13×) surged in U.S. birth files. Torres's extra-time Final winner puts two-syllable Catalan Ferran (<50 annual U.S. births through 2025) on that same post-title watch when May 2027 registries publish.",
    href: "/matches/match-104",
    cta: "2026 Final Match 104 Report →",
  },
  {
    eyebrow: "Shirt Diminutive → Given Name",
    givenNameFocus: "Rodri",
    players: "Rodri (Rodrigo Hernández) · Spain",
    country: "Spain",
    flag: "es",
    portraits: [
      {
        src: "/images/culture/rodri-2026.jpg",
        alt: "Rodri holding the 2026 FIFA World Cup Golden Ball trophy",
        pos: "object-center",
      },
    ],
    catalyst: "2026 FIFA World Cup Golden Ball Winner",
    namingThesis:
      "After Spain's 2008–2010 era, Catalan diminutive Xavi jumped 13× (21 → 272 U.S. boys) as a standalone first name. Wearing RODRI rather than Rodrigo while winning the 2026 Golden Ball puts that same short-form crossover to the test.",
    href: "/stats",
    cta: "2026 Official Awards & Stats →",
  },
  {
    eyebrow: "Mainstream vs. Rare Name",
    givenNameFocus: "Jude & Bukayo",
    players: "Bellingham & Saka · England",
    country: "England",
    flag: "gb-eng",
    portraits: [
      {
        src: "/images/culture/jude-bellingham.jpg",
        alt: "Jude Bellingham 2026 World Cup portrait",
        pos: "object-center",
      },
      {
        src: "/images/culture/bukayo-saka.jpg",
        alt: "Bukayo Saka 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    catalyst: "10-Goal Third-Place Classic (England 6–4 France)",
    namingThesis:
      "England's 10-goal Miami thriller showcased two opposite naming profiles side by side: Jude (already an established top-200 boy name, much like Landon before 2002) and Yoruba given name Bukayo (“adds to happiness”), testing the rare-name discovery path.",
    href: "/matches/match-103",
    cta: "Match 103 6–4 Report →",
  },
];

const FAQS = [
  {
    q: "How do population differences affect U.S. vs. European birth counts?",
    a: "Raw headcounts reflect total national births alongside popularity. Annual U.S. births (~3.3 million across 1,708,076 registered boys and 1,607,267 registered girls in 2025) run roughly 11× higher than Spain's, ~6× higher than England & Wales', and ~5× higher than France's. That means 793 girls named Aitana or 501 boys named Iker in Spain (INE) represent ~6–7× higher per-capita share than their U.S. counts — whereas 2,185 boys named Beckham in the U.S. versus just 3 in England & Wales (ONS) remains more than 120× higher per capita in America.",
  },
  {
    q: "Why do some tournament naming surges last decades while others cool off quickly?",
    a: "Names that fit existing phonetic trends tend to detach from the athlete and self-sustain: Mia stayed at #6 among U.S. baby girls thirty years after Mia Hamm's 1995–1999 run, and Thiago climbed every year from 2012 to #50 among U.S. baby boys alongside wider Spanish/Portuguese-speaking adoption. By contrast, rarer names linked unmistakably to one star — such as Kylian (950 peak in 2023 → 448 in 2025) or Iker (2,176 peak in 2015 → 815 in 2025) — usually crest 1–5 years after peak broadcast exposure while staying multiples above their pre-tournament baselines.",
  },
  {
    q: "Why aren't post-2026 World Cup baby-name counts included in the charts yet?",
    a: "National civil agencies release full calendar-year baby-name tables the following spring (for example, the U.S. SSA publishes 2026 birth registrations in May 2027). Because the 2026 FIFA World Cup ran from June 11 to July 19, 2026, all historical benchmarks on this page end with verified 2025 official files, while Section 02 outlines the three 2026 storylines most likely to move 2026–2027 releases.",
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
  headline: "When World Cup Stars Reshape Baby Names & Shirt Culture",
  description:
    "How World Cup eras show up in civil birth records and shirt culture — from Lionel in Argentina (~2×) and Beckham (2,185 U.S. vs 3 UK) to Brazil 2027.",
  url: PAGE_URL,
  datePublished: ARTICLE_DATE_PUBLISHED,
  dateModified: ARTICLE_DATE_MODIFIED,
});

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

      <div className="mx-auto max-w-5xl px-4 py-8">
        <BreadcrumbNav items={breadcrumbs} />

        {/* Magazine-Grade Visual Hero + Integrated 4-Tile Almanac Strip */}
        <header className="overflow-hidden rounded-2xl border border-lineStrong bg-surface">
          <div className="relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg"
                alt="Estádio do Maracanã in Rio de Janeiro, host stadium of the 2027 Women's World Cup Final"
                width={1200}
                height={750}
                className="h-full w-full object-cover object-center opacity-25"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(105deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.88) 55%, rgba(10,22,40,0.72) 100%)",
                }}
              />
            </div>

            <div className="relative z-10 grid gap-6 p-6 sm:p-8 lg:grid-cols-[1.45fr_auto] lg:items-end">
              <div>
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.26em] text-sky-300">
                  Data Feature · World Cup Naming &amp; Shirt Culture (1994–2027)
                </p>
                <h1 className="mt-2 font-heading text-3xl font-black uppercase leading-[1.06] tracking-wide text-white sm:text-5xl">
                  When World Cup Stars Reshape Baby Names &amp; Shirt Culture
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  Some fans buy the shirt; others give the name to a child. Across five public civil
                  registries, World Cup eras featuring Lionel Messi, David Beckham, Kylian Mbappé,
                  Mia Hamm, and Aitana Bonmatí show up in real birth certificates — connecting
                  tournament summers to the single-name jersey culture heading into Brazil 2027.
                </p>
              </div>

              {/* Labeled 5-Portrait Stack Matching the 5 Named Hero Players */}
              <div className="flex flex-col items-start lg:items-end">
                <div className="flex -space-x-2.5">
                  {HERO_PORTRAITS.map((p) => (
                    <div
                      key={p.alt}
                      title={p.alt}
                      className="h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#0a1628] bg-surfaceRaised shadow-md sm:h-16 sm:w-16"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.src}
                        alt={p.alt}
                        width={128}
                        height={128}
                        className={`h-full w-full object-cover ${p.pos}`}
                      />
                    </div>
                  ))}
                </div>
                <p className="mt-2 font-heading text-[10px] font-bold uppercase tracking-wider text-slate-300">
                  Messi · Beckham · Mbappé · Hamm · Bonmatí
                </p>
              </div>
            </div>
          </div>

          {/* Integrated 4-Tile Almanac Strip */}
          <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
            {HERO_STATS.map((tile) => (
              <div key={tile.label} className="bg-surface px-4 py-3.5 sm:px-5">
                <p className="font-body text-xl font-black tabular-nums tracking-tight text-sky-300 [html[data-theme=light]_&]:text-sky-700 sm:text-2xl">
                  {tile.value}
                </p>
                <p className="mt-0.5 font-heading text-xs font-extrabold uppercase tracking-wide text-ink">
                  {tile.label}
                </p>
                <p className="mt-0.5 text-[11px] text-faint">{tile.sub}</p>
              </div>
            ))}
          </div>
        </header>

        {/* Section 01: 1994–2025 Civil Registry Benchmarks */}
        <section className="mt-10" aria-labelledby="section-birth-records-heading">
          <div className="mb-5">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
              01 · Public Civil Registries (1994–2025)
            </p>
            <h2
              id="section-birth-records-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              10 Football Naming Benchmarks Tracked in Official Birth Files
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Club football divides audiences across domestic leagues, whereas a World Cup puts the
              same names into millions of living rooms for a month. Public records from
              Argentina&apos;s RENAPER, the U.S. Social Security Administration (SSA), the UK ONS,
              Spain&apos;s INE, and France&apos;s INSEE make those shifts measurable. Using
              multi-registry figures compiled in BabyNameScore&apos;s{" "}
              <a
                href="https://www.babynamescore.com/soccer-baby-names"
                target="_blank"
                rel="noopener"
                className="font-semibold text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
              >
                1993–2025 soccer baby names dataset
              </a>
              , the benchmarks below compare pre-tournament baselines against post-tournament highs
              — treating tournaments as timing catalysts rather than sole causes.
            </p>
          </div>

          <WorldCupNamingExplorer />
        </section>

        {/* Section 02 (Chronological 2026!): Next Registry Wave From North America 2026 */}
        <section className="mt-12" aria-labelledby="section-2026-headliners-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
                02 · 2026 World Cup Cohort (May 2027 Registry Release)
              </p>
              <h2
                id="section-2026-headliners-heading"
                className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                Three 2026 Breakout Names Entering Next Year&apos;s Birth Files
              </h2>
            </div>
            <Link
              href="/world-cup-2026"
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:bg-hover"
            >
              2026 Tournament Vault →
            </Link>
          </div>

          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted">
            Because national statistical agencies publish calendar-year baby-name tables the
            following spring, any naming ripple from the June–July 2026 World Cup across the United
            States, Canada, and Mexico will first appear in 2027 releases. Judged against the
            historical patterns above, three 2026 headliners test distinct pathways:
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {NEXT_WAVE_2026_COHORT.map((card) => (
              <article
                key={card.givenNameFocus}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2.5">
                    {card.portraits.length === 1 ? (
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.portraits[0].src}
                          alt={card.portraits[0].alt}
                          width={112}
                          height={112}
                          loading="lazy"
                          className={`h-full w-full object-cover ${card.portraits[0].pos}`}
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5">
                        {card.portraits.map((p) => (
                          <div
                            key={p.src}
                            className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={p.src}
                              alt={p.alt}
                              width={112}
                              height={112}
                              loading="lazy"
                              className={`h-full w-full object-cover ${p.pos}`}
                            />
                          </div>
                        ))}
                      </div>
                    )}

                    <span className="rounded-md border border-line bg-canvas/60 px-2 py-1 text-right font-heading text-[10px] font-extrabold uppercase tracking-wider text-sky-300 [html[data-theme=light]_&]:text-sky-700">
                      {card.eyebrow}
                    </span>
                  </div>

                  <div className="mt-3.5">
                    <div className="flex items-center gap-2">
                      <Flag code={card.flag} name={`${card.country} flag`} width={18} height={13} />
                      <h3 className="font-heading text-lg font-black uppercase tracking-wide text-ink">
                        {card.givenNameFocus}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-ink">{card.players}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{card.catalyst}</p>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {card.namingThesis}
                  </p>
                </div>

                <Link
                  href={card.href}
                  className="mt-4 inline-block font-heading text-xs font-bold uppercase tracking-wider text-sky-300 hover:underline [html[data-theme=light]_&]:text-sky-700"
                >
                  {card.cta}
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Section 03 (Chronological 2027!): Brazil Single-Name Shirt Culture + 10 Active 2027 Stars */}
        <section className="mt-12" aria-labelledby="section-brazil-mononyms-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
                03 · Road to Brazil 2027
              </p>
              <h2
                id="section-brazil-mononyms-heading"
                className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                Brazil&apos;s Mononym Heritage &amp; 2027 Shirt-Name Watch
              </h2>
            </div>
            <Link
              href="/womens-world-cup-2027"
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-lineStrong hover:bg-hover"
            >
              2027 Women&apos;s World Cup Hub →
            </Link>
          </div>

          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted">
            Where North American and European fans pass football names forward on birth
            certificates, Brazil turns first names and childhood nicknames into the sport&apos;s
            visual language on the pitch. Because Portuguese legal names combine maternal and
            paternal surnames, Brazilian icons condense their identity onto the back of a shirt as a
            single word — a tradition taking center stage when South America hosts its first{" "}
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-semibold text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
            >
              FIFA Women&apos;s World Cup (June 24 – July 25, 2027)
            </Link>
            .
          </p>

          {/* 4 Brazil Mononym Legends */}
          <div className="grid gap-4 sm:grid-cols-2">
            {BRAZIL_MONONYMS.map((legend) => (
              <div
                key={legend.name}
                className="flex gap-4 rounded-xl border border-line bg-surface p-4 sm:p-5"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised sm:h-24 sm:w-24">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={legend.portrait}
                    alt={`${legend.name} (${legend.fullName})`}
                    width={192}
                    height={192}
                    loading="lazy"
                    className={`h-full w-full object-cover ${legend.portraitPos}`}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <Flag code="br" name="Brazil flag" width={20} height={14} />
                    <h3 className="font-heading text-lg font-black uppercase tracking-wide text-ink">
                      {legend.name}
                    </h3>
                  </div>
                  <p className="mt-0.5 text-[11px] font-semibold text-amber-300 [html[data-theme=light]_&]:text-amber-700">
                    {legend.era}
                  </p>
                  <p className="text-[11px] text-faint">{legend.fullName}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{legend.story}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 10 Active Brazil 2027 Stars: Shirt Identity + Name Meaning + Clear U.S. Baby-Girl Rank */}
          <Brazil2027StarsShowcase />
        </section>

        {/* Section 04: Methodology, Per-Capita Scale & Official Primary Sources */}
        <section className="mt-12" aria-labelledby="section-culture-faq-heading">
          <div className="mb-4">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
              04 · Methodology &amp; Official Sources
            </p>
            <h2
              id="section-culture-faq-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
            >
              Population Scale, Longevity &amp; Primary Registries
            </h2>
          </div>

          <div className="divide-y divide-line rounded-xl border border-line bg-surface">
            {FAQS.map((f, idx) => (
              <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  <span>{f.q}</span>
                  <span
                    className="shrink-0 text-sky-300 transition group-open:rotate-180 [html[data-theme=light]_&]:text-sky-700"
                    aria-hidden="true"
                  >
                    ▾
                  </span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-line bg-surface/80 p-4 text-xs leading-relaxed text-muted sm:p-5">
            <p className="font-heading text-xs font-extrabold uppercase tracking-wider text-ink">
              Official Civil Registries &amp; 2026 Tournament Sources
            </p>
            <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
              <li>
                <strong className="text-ink">United States (SSA):</strong>{" "}
                <a
                  href="https://www.ssa.gov/oact/babynames/"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Social Security Administration Baby Names (1880–2025)
                </a>
              </li>
              <li>
                <strong className="text-ink">Argentina (RENAPER):</strong>{" "}
                <a
                  href="https://www.argentina.gob.ar/interior/renaper/estadistica-de-poblacion"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Registro Nacional de las Personas · Population Statistics
                </a>
              </li>
              <li>
                <strong className="text-ink">United Kingdom (ONS):</strong>{" "}
                <a
                  href="https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/bulletins/babynamesenglandandwales/latest"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Office for National Statistics · England &amp; Wales Baby Names
                </a>
              </li>
              <li>
                <strong className="text-ink">Spain (INE):</strong>{" "}
                <a
                  href="https://www.ine.es/widgets/nombApell/index.shtml"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Instituto Nacional de Estadística · Nombres y Apellidos
                </a>
              </li>
              <li>
                <strong className="text-ink">France (INSEE):</strong>{" "}
                <a
                  href="https://www.insee.fr/fr/statistiques/8595130?sommaire=8595113"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Fichier des prénoms (1900–2025 · rounded to nearest 5)
                </a>
              </li>
              <li>
                <strong className="text-ink">FIFA 2026 World Cup Records:</strong>{" "}
                <a
                  href="https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026/articles/award-winners"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  2026 Official Award Winners
                </a>{" "}
                &amp;{" "}
                <a
                  href="https://www.fifa.com/en/articles/overall-tournament-review-spain-argentina"
                  target="_blank"
                  rel="noopener"
                  className="text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
                >
                  Spain–Argentina Tournament Review
                </a>
              </li>
            </ul>
          </div>
        </section>

        <footer className="mt-10 space-y-2 border-t border-line pt-4 text-[11px] leading-relaxed text-faint">
          <p>
            <strong className="font-semibold text-muted">Photo credits (Wikimedia Commons):</strong>{" "}
            Kylian Mbappé, Lionel Messi, Ferran Torres, Rodri, Jude Bellingham, Bukayo Saka, Sophia
            Wilson, Naomi Girma, Gabi Portilho, Trinity Rodman, Linda Caicedo &amp; Mallory Swanson
            — Bryan Berlin (CC BY-SA 4.0) · Aitana Bonmatí &amp; Cata Coll — MichaelEmilio (CC BY-SA
            4.0) · Alexia Putellas — EL Loko Foto (CC BY 4.0) · Alessia Russo — Katie Chan (CC BY-SA
            4.0) · Chloe Kelly (CC BY 2.0) &amp; Hinata Miyazawa (CC BY 4.0) — James Boyes · Ada
            Hegerberg — Steffen Prößdorf (CC BY-SA 4.0) · Thiago Silva — Granada (CC BY-SA 4.0) ·
            Iker Casillas — Dmitry Neymyrok (CC BY-SA 3.0) · Landon Donovan — Jarrett Campbell (CC
            BY 2.0) · David Beckham — Soccer Aid for UNICEF (CC BY 3.0) · Formiga — TV Brasil / EBC
            (CC BY 3.0) · Kaká — Reto Stauffer (CC BY-SA 2.0 de) · Marta — Hameltion (CC BY-SA 4.0)
            · Mia Hamm — Rob Poetsch (CC BY-SA 2.0) · Pelé (Public Domain).
          </p>
          <p>
            WorldCupMatchDay is an independent football archive and tournament guide and is not
            affiliated with FIFA.
          </p>
        </footer>
      </div>
    </>
  );
}
