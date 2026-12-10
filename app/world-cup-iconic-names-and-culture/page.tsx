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
const ARTICLE_DATE_MODIFIED = "2026-12-10T03:45:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Iconic Names & Culture" },
];

export const metadata: Metadata = {
  title: "Iconic World Cup Names & Cultural Impact",
  description:
    "How World Cup stars show up in civil birth records — from Mia Hamm (17×), Kylian Mbappé (17×) and Beckham (2,185 U.S. vs 3 UK) to Brazil 2027 stars.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Iconic World Cup Names & Cultural Impact",
    description:
      "Public birth-record benchmarks across five national registries, Brazil's single-name shirt heritage, and 10 Women's World Cup 2027 naming profiles.",
    url: PAGE_URL,
    type: "article",
  },
};

const HERO_STATS = [
  { value: "31×", label: "Thiago U.S. Climb", sub: "188 (2011) → 5,835 (#50 U.S.)" },
  { value: "17×", label: "Kylian U.S. Surge", sub: "55 (2017) → 950 after 2 WC Finals" },
  { value: "#6 U.S.", label: "Mia 30-Year Classic", sub: "861 ('94) → 2,738 ('99 WWC) → 14,943" },
  { value: "2,185 vs 3", label: "Beckham U.S. vs UK", sub: "2025 births: SSA vs England & Wales" },
];

const HERO_PORTRAITS = [
  { src: "/images/culture/mia-hamm.jpg", alt: "Mia Hamm", pos: "object-center" },
  { src: "/images/culture/kylian-mbappe.jpg", alt: "Kylian Mbappé", pos: "object-[50%_18%]" },
  { src: "/images/culture/lionel-messi.jpg", alt: "Lionel Messi", pos: "object-[50%_18%]" },
  { src: "/images/culture/aitana-bonmati.jpg", alt: "Aitana Bonmatí", pos: "object-center" },
  { src: "/images/culture/thiago-silva.jpg", alt: "Thiago Silva", pos: "object-center" },
];

const BRAZIL_MONONYMS = [
  {
    name: "Pelé",
    fullName: "Edson Arantes do Nascimento",
    era: "1958 · 1962 · 1970 Champion",
    portrait: "/images/culture/pele.jpg",
    portraitPos: "object-center",
    story:
      "Turned a boyhood schoolyard nickname into football's defining mononym — cementing Brazil's custom of wearing a single personal identifier rather than a formal surname on the yellow shirt.",
  },
  {
    name: "Marta",
    fullName: "Marta Vieira da Silva",
    era: "6 World Cups · 17 Tournament Goals",
    portrait: "/images/culture/marta.jpg",
    portraitPos: "object-[50%_18%]",
    story:
      "Known worldwide by one given name, Marta scored across five consecutive Women's World Cups (2003–2019) — holding the all-time men's or women's World Cup scoring record ahead of Brazil's home tournament.",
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
  flag: string;
  portraits: { src: string; alt: string; pos: string }[];
  catalyst: string;
  namingThesis: string;
  href: string;
  cta: string;
};

const NEXT_WAVE_2026_COHORT: NextWaveCohort[] = [
  {
    eyebrow: "Regional Breakout Template",
    givenNameFocus: "Ferran",
    players: "Ferran Torres · Spain",
    flag: "es",
    portraits: [
      {
        src: "/images/culture/ferran-torres.jpg",
        alt: "Ferran Torres 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    catalyst: "106' 2026 Final Winner (1–0 vs Argentina)",
    namingThesis:
      "When Spain won in 2010, Basque Iker (12×) and Catalan Xavi (13×) surged in U.S. birth files. Torres's extra-time title winner puts two-syllable Catalan Ferran (<50 annual U.S. births through 2025) on that same post-championship watch when 2026–2027 registries publish.",
    href: "/matches/match-104",
    cta: "2026 Final Match 104 Report →",
  },
  {
    eyebrow: "Second-Wave Rebound Test",
    givenNameFocus: "Kylian",
    players: "Kylian Mbappé · France #10",
    flag: "fr",
    portraits: [
      {
        src: "/images/culture/kylian-mbappe-back10.jpg",
        alt: "Kylian Mbappé France 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    catalyst: "2026 Golden Boot (10 Goals in North America)",
    namingThesis:
      "After peaking at 950 U.S. boys in 2023 and cooling to 448 in 2025, Kylian offers a rare demographic test: whether leading a North American World Cup in scoring triggers a second birth-record wave or confirms a one-peak cycle.",
    href: "/stats/top-scorers",
    cta: "2026 Golden Boot Standings →",
  },
  {
    eyebrow: "Staple vs. Rare Discovery",
    givenNameFocus: "Jude & Bukayo",
    players: "Bellingham & Saka · England",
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
      "England's 10-goal Miami showcase paired two opposite naming profiles: Jude (already an established top-200 English-language staple suited to a Mia/Landon boost) alongside Yoruba given name Bukayo (“adds to happiness”), which tests the rare-name discovery curve.",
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
    q: "Why do some World Cup naming surges last decades while others cool off quickly?",
    a: "Names that fit existing phonetic trends tend to detach from the athlete and self-sustain: Mia stayed at #6 in the U.S. thirty years after Mia Hamm's 1995 run, and Thiago climbed every year from 2012 to #50 in 2025 alongside broader Spanish/Portuguese-speaking adoption. By contrast, rarer names linked unmistakably to one star — such as Kylian (950 peak in 2023 → 448 in 2025) or Iker (2,176 peak in 2015 → 815 in 2025) — usually crest 1–5 years after peak broadcast exposure while remaining multiples above their pre-tournament baselines.",
  },
  {
    q: "Why aren't post-2026 World Cup baby-name counts included in the charts yet?",
    a: "National civil agencies release full calendar-year baby-name tables the following spring (for example, the U.S. SSA publishes 2026 birth registrations in May 2027). Because the 2026 FIFA World Cup ran from June 11 to July 19, 2026, all historical benchmarks on this page end with verified 2025 official files, while Section 03 outlines the three 2026 storylines most likely to move 2026–2027 releases.",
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
  headline: "When World Cup Stars Reshape Baby Names & Football Culture",
  description:
    "How World Cup stars show up in civil birth records — from Mia Hamm (17×), Kylian Mbappé (17×) and Beckham (2,185 U.S. vs 3 UK) to Brazil 2027 stars.",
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
            {/* Background Stadium Photo + Dark Scrim */}
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg"
                alt=""
                width={1200}
                height={750}
                className="h-full w-full object-cover object-center opacity-25"
              />
              <div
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
                  Data Feature · World Cup Naming &amp; Shirt Culture (1993–2027)
                </p>
                <h1 className="mt-2 font-heading text-3xl font-black uppercase leading-[1.06] tracking-wide text-white sm:text-5xl">
                  When World Cup Stars Reshape Baby Names &amp; Shirt Culture
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  Some fans buy the shirt; others give the name to a child. Across five public civil
                  registries, tournament eras featuring Mia Hamm, Kylian Mbappé, Lionel Messi,
                  Aitana Bonmatí, and Thiago Silva align with sharp shifts in baby registrations —
                  connecting global broadcast moments to Brazil&apos;s single-name jersey tradition
                  ahead of the 2027 Women&apos;s World Cup.
                </p>
              </div>

              {/* Overlapping 5-Portrait Stack (Exact 1-to-1 Match With Named Hero Players) */}
              <div className="flex flex-col items-start lg:items-end">
                <div className="flex -space-x-2.5">
                  {HERO_PORTRAITS.map((p) => (
                    <div
                      key={p.alt}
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
                <p className="mt-2 font-heading text-[10px] font-bold uppercase tracking-widest text-slate-300">
                  SSA · RENAPER · ONS · INE · INSEE (1993–2025)
                </p>
              </div>
            </div>
          </div>

          {/* Integrated 4-Tile Almanac Strip (Crisp Non-Condensed Numbers) */}
          <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
            {HERO_STATS.map((tile) => (
              <div key={tile.label} className="bg-surface px-4 py-3.5 sm:px-5">
                <p className="font-body text-2xl font-black tabular-nums tracking-tight text-sky-300 [html[data-theme=light]_&]:text-sky-700 sm:text-[26px]">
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

        {/* Section 01: Interactive 10-Star Zero-Based Benchmark Explorer */}
        <section className="mt-10" aria-labelledby="section-birth-records-heading">
          <div className="mb-5">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
              01 · Public Civil Registries
            </p>
            <h2
              id="section-birth-records-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              10 Football Naming Benchmarks Tracked in Public Records
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Club football divides audiences across domestic leagues, whereas a World Cup puts the
              same names into millions of living rooms for a month. Public birth files from the U.S.
              Social Security Administration (SSA), Argentina&apos;s RENAPER, the UK ONS,
              Spain&apos;s INE, and France&apos;s INSEE make those shifts measurable. Drawing on
              multi-registry tallies compiled in BabyNameScore&apos;s{" "}
              <a
                href="https://www.babynamescore.com/soccer-baby-names"
                target="_blank"
                rel="noopener"
                className="font-semibold text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
              >
                1993–2025 soccer baby names dataset
              </a>
              , the cards below compare pre-tournament baselines against post-tournament peaks —
              treating major summers as timing catalysts rather than sole causes, since names like
              Mia and Aitana were already rising beforehand.
            </p>
          </div>

          <WorldCupNamingExplorer />
        </section>

        {/* Section 02: Brazil's Mononym Heritage + 10 Illustrated Brazil 2027 Naming Profiles */}
        <section className="mt-12" aria-labelledby="section-brazil-mononyms-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.22em]">
                02 · Road to Brazil 2027
              </p>
              <h2
                id="section-brazil-mononyms-heading"
                className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                Brazil&apos;s Single-Name Shirt Culture &amp; 10 Profiles for 2027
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
            If North American and European fans pass football names forward on birth certificates,
            Brazil turns first names and childhood nicknames into the sport&apos;s visual language.
            Because Lusophone legal names combine maternal and paternal family surnames, Brazilian
            players distil their identity onto the shirt as a single given name, diminutive, or
            earned moniker — a tradition returning to center stage when South America hosts its
            first{" "}
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-semibold text-sky-300 underline underline-offset-2 hover:text-ink [html[data-theme=light]_&]:text-sky-700"
            >
              FIFA Women&apos;s World Cup (June 24 – July 25, 2027)
            </Link>
            .
          </p>

          {/* 4 Brazil Mononym Portrait Cards */}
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
                    <Flag code="br" alt="" width={20} height={14} />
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

          {/* 10 Illustrated Brazil 2027 Active Stars with Sociological Notes */}
          <Brazil2027StarsShowcase />
        </section>

        {/* Section 03: Next Registry Wave (2026 Breakthroughs -> 2026-2027 Birth Releases) */}
        <section className="mt-12" aria-labelledby="section-2026-headliners-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
                03 · Next Registry Wave (2026 → 2027 Releases)
              </p>
              <h2
                id="section-2026-headliners-heading"
                className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                Which 2026 World Cup Names Fit the Breakout Pattern Next?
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
            Because civil registries publish full calendar-year tables the following spring, any
            naming ripple from the June–July 2026 World Cup across the United States, Canada, and
            Mexico will appear first in 2027 releases. Judged against thirty years of prior
            tournament surges, three 2026 storylines test distinct demographic pathways:
          </p>

          <div className="grid gap-4 md:grid-cols-3">
            {NEXT_WAVE_2026_COHORT.map((card) => (
              <article
                key={card.givenNameFocus}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5"
              >
                <div>
                  {/* Top Visual Row: Uniform Height Across Single & Dual Portraits (Zero Squishing!) */}
                  <div className="flex items-center justify-between gap-3">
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
                      <div className="flex items-center -space-x-2">
                        {card.portraits.map((p) => (
                          <div
                            key={p.src}
                            className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-surface bg-surfaceRaised shadow-sm ring-1 ring-lineStrong"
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

                    <span className="rounded-md border border-line bg-canvas/60 px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-wider text-sky-300 [html[data-theme=light]_&]:text-sky-700">
                      {card.eyebrow}
                    </span>
                  </div>

                  {/* Consistent Aligned Title Block Across All 3 Columns */}
                  <div className="mt-3.5">
                    <div className="flex items-center gap-2">
                      <Flag code={card.flag} alt="" width={18} height={13} />
                      <h3 className="font-heading text-lg font-black uppercase tracking-wide text-ink">
                        {card.givenNameFocus}
                      </h3>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-ink">{card.players}</p>
                    <p className="mt-0.5 text-[11px] text-faint">{card.catalyst}</p>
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

        {/* Section 04: Numbered Eyebrow + 3 Non-Repetitive Methodology FAQs */}
        <section className="mt-12" aria-labelledby="section-culture-faq-heading">
          <div className="mb-4">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-sky-300 [html[data-theme=light]_&]:text-sky-700">
              04 · Methodology &amp; Registry Notes
            </p>
            <h2
              id="section-culture-faq-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
            >
              Data Scale, Longevity &amp; Release Timing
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
        </section>

        {/* Compact, Legally Complete Wikimedia Commons Attribution & Independence Footer */}
        <footer className="mt-10 space-y-2 border-t border-line pt-4 text-[11px] leading-relaxed text-faint">
          <p>
            <strong className="font-semibold text-muted">Photo credits (Wikimedia Commons):</strong>{" "}
            Kylian Mbappé (2), Lionel Messi, Ferran Torres, Jude Bellingham, Bukayo Saka, Sophia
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
