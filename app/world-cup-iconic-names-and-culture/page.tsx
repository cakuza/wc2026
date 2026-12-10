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
const ARTICLE_DATE_MODIFIED = "2026-12-10T03:20:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Iconic Names & Culture" },
];

export const metadata: Metadata = {
  title: "Iconic World Cup Names & Cultural Impact",
  description:
    "How World Cup breakthroughs show up in public birth records — from Thiago (31×), Kylian (17×), Iker (12×) and Mia Hamm to 10 Brazil 2027 women's stars.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Iconic World Cup Names & Cultural Impact",
    description:
      "Public birth-record trajectories for 10 World Cup icons, 10 illustrated Brazil 2027 women's stars, and Brazil's single-name jersey heritage.",
    url: PAGE_URL,
    type: "article",
  },
};

const HERO_STATS = [
  { value: "31×", label: "Thiago U.S. Climb", sub: "188 (2011) → 5,835 (#50 U.S.)" },
  { value: "17×", label: "Kylian U.S. Surge", sub: "55 (2017) → 950 (2023 peak)" },
  { value: "12×", label: "Iker Post-2010 Jump", sub: "175 (2009) → 2,176 (2015)" },
  { value: "+138%", label: "Catalina 10-Yr Rise", sub: "Fastest-rising Brazil 2027 star" },
];

const HERO_PORTRAITS = [
  { src: "/images/culture/kylian-mbappe.jpg", alt: "Kylian Mbappé", pos: "object-[50%_18%]" },
  { src: "/images/culture/lionel-messi.jpg", alt: "Lionel Messi", pos: "object-[50%_18%]" },
  { src: "/images/culture/thiago-silva.jpg", alt: "Thiago Silva", pos: "object-center" },
  { src: "/images/culture/aitana-bonmati.jpg", alt: "Aitana Bonmatí", pos: "object-center" },
  { src: "/images/culture/alessia-russo.jpg", alt: "Alessia Russo", pos: "object-[50%_16%]" },
];

const BRAZIL_MONONYMS = [
  {
    name: "Pelé",
    fullName: "Edson Arantes do Nascimento",
    era: "1958 · 1962 · 1970 Champion",
    portrait: "/images/culture/pele.jpg",
    portraitPos: "object-[50%_15%]",
    story:
      "Turned a childhood nickname into football's defining mononym — cementing Brazil's tradition of wearing a single word on the back of the yellow shirt.",
  },
  {
    name: "Marta",
    fullName: "Marta Vieira da Silva",
    era: "6 World Cups · Brazil Icon",
    portrait: "/images/culture/marta.jpg",
    portraitPos: "object-[50%_18%]",
    story:
      "Known globally by a single given name, Marta carried Brazilian women's football across six World Cups and set the standard for a generation of single-name shirts.",
  },
  {
    name: "Formiga",
    fullName: "Miraildes Maciel Mota",
    era: "7 World Cups (1995–2019)",
    portrait: "/images/culture/formiga.png",
    portraitPos: "object-[50%_15%]",
    story:
      "Portuguese for 'ant' — earned for her relentless midfield stamina — showing how descriptive Brazilian nicknames routinely outlive formal surnames.",
  },
  {
    name: "Kaká",
    fullName: "Ricardo Izecson dos Santos Leite",
    era: "2002 World Cup Champion",
    portrait: "/images/culture/kaka.jpg",
    portraitPos: "object-center",
    story:
      "Adopted his younger brother's childhood attempt to say 'Ricardo', illustrating how affectionate family diminutives reach the World Cup stage.",
  },
];

type ArchiveHeadliner = {
  eyebrow: string;
  title: string;
  flag: string;
  portraits: { src: string; alt: string; pos: string }[];
  stat: string;
  body: string;
  href: string;
  cta: string;
};

const ARCHIVE_2026_HEADLINERS: ArchiveHeadliner[] = [
  {
    eyebrow: "2026 Final Winner · 106'",
    title: "Ferran Torres & Spain",
    flag: "es",
    portraits: [
      {
        src: "/images/culture/ferran-torres.jpg",
        alt: "Ferran Torres 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    stat: "1–0 AET vs Argentina",
    body: "Spain conceded only one goal across all eight matches of the expanded 48-team World Cup, lifting their second title via Ferran Torres's 106th-minute strike in New York/New Jersey.",
    href: "/matches/match-104",
    cta: "Read Match 104 Final Report →",
  },
  {
    eyebrow: "2026 Golden Boot Winner",
    title: "Kylian Mbappé",
    flag: "fr",
    portraits: [
      {
        src: "/images/culture/kylian-mbappe.jpg",
        alt: "Kylian Mbappé 2026 World Cup portrait",
        pos: "object-[50%_18%]",
      },
    ],
    stat: "10 Goals for France",
    body: "Already responsible for a 17× U.S. naming surge after 2018 and 2022, Mbappé kept his name atop world football by leading all 2026 scorers with 10 goals.",
    href: "/stats/top-scorers",
    cta: "View 2026 Top Scorers →",
  },
  {
    eyebrow: "Highest-Scoring 2026 Match",
    title: "Bukayo Saka & Jude Bellingham",
    flag: "gb-eng",
    portraits: [
      {
        src: "/images/culture/bukayo-saka.jpg",
        alt: "Bukayo Saka 2026 World Cup portrait",
        pos: "object-center",
      },
      {
        src: "/images/culture/jude-bellingham.jpg",
        alt: "Jude Bellingham 2026 World Cup portrait",
        pos: "object-center",
      },
    ],
    stat: "England 6–4 France",
    body: "England and France closed the penultimate day in Miami with a 10-goal third-place thriller led by Bukayo Saka and Jude Bellingham — the scoring peak of the 104-match archive.",
    href: "/matches/match-103",
    cta: "Read Match 103 Report →",
  },
];

const FAQS = [
  {
    q: "How do population differences affect U.S. vs. European birth counts?",
    a: "Raw headcounts reflect national birth volume alongside popularity. Annual U.S. births run roughly 11× higher than Spain's, ~6× higher than England & Wales', and ~5× higher than France's. That means 793 girls named Aitana or 501 boys named Iker in Spain (INE) represent far higher per-capita adoption than their raw U.S. totals — whereas 2,185 boys named Beckham in the U.S. versus just 3 in England & Wales (ONS) remains more than 120× higher per capita in America.",
  },
  {
    q: "Why do some World Cup naming surges last decades while others fade quickly?",
    a: "Names that already fit a country's phonetic habits tend to compound long after a tournament ends: Mia stayed at #6 in the U.S. thirty years after Mia Hamm's 1995 run, and Thiago climbed every year from 2012 to #50 in 2025. By contrast, more distinctive names tied tightly to a single athlete — such as Kylian (peaking at 950 in 2023 before settling at 448) or Iker (peaking at 2,176 in 2015 before settling at 815) — typically cool off once peak broadcast exposure passes, while still holding well above their pre-tournament baselines.",
  },
  {
    q: "How do official civil registries handle rare names and middle names?",
    a: "Public agencies follow different reporting rules. The U.S. Social Security Administration suppresses any name given to fewer than five babies in a calendar year for privacy — which is why rare entries like Beckham only appear once they cross five births. Argentina's RENAPER registry, meanwhile, counts both first and middle names in its official Lionel tally, capturing the full jump from 4,863 in 2022 to 9,505 in 2023.",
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
    "How World Cup breakthroughs show up in public birth records — from Thiago (31×), Kylian (17×), Iker (12×) and Mia Hamm to 10 Brazil 2027 women's stars.",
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
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.26em] text-accentText">
                  Data Feature · World Cup Culture (1993–2027)
                </p>
                <h1 className="mt-2 font-heading text-3xl font-black uppercase leading-[1.06] tracking-wide text-white sm:text-5xl">
                  When World Cup Stars Reshape Baby Names &amp; Football Culture
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                  Some fans buy the shirt; others give the name to a child. Across five national
                  civil registries, World Cup breakthroughs from Mia Hamm and Iker Casillas to
                  Thiago Silva, Kylian Mbappé, Lionel Messi, and Aitana Bonmatí show up as
                  unmistakable curves — setting the stage for Brazil&apos;s iconic single-name
                  jersey culture ahead of the 2027 Women&apos;s World Cup.
                </p>
              </div>

              {/* Overlapping Featured Section 01 Portrait Stack */}
              <div className="flex flex-col items-start lg:items-end">
                <div className="flex -space-x-3">
                  {HERO_PORTRAITS.map((p) => (
                    <div
                      key={p.alt}
                      className="h-14 w-14 overflow-hidden rounded-full border-2 border-[#0a1628] bg-surfaceRaised shadow-md sm:h-16 sm:w-16"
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
                  5 Civil Registries · 1993–2025 Data + Brazil 2027
                </p>
              </div>
            </div>
          </div>

          {/* Integrated 4-Tile Story-Specific Stat Strip */}
          <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
            {HERO_STATS.map((tile) => (
              <div key={tile.label} className="bg-surface px-4 py-3.5 sm:px-5">
                <p className="font-heading text-2xl font-black tabular-nums text-accentText sm:text-3xl">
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

        {/* Section 01: Interactive 10-Star Portrait & SVG Trajectory Explorer */}
        <section className="mt-10" aria-labelledby="section-birth-records-heading">
          <div className="mb-5">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-accentText">
              01 · Public Civil Registries
            </p>
            <h2
              id="section-birth-records-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              10 World Cup Breakthroughs Tracked in Birth Records
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Club football splits attention across domestic leagues, whereas a World Cup puts one
              tournament into millions of homes for a full month. Public records from the U.S.
              Social Security Administration (SSA), Argentina RENAPER, UK ONS, Spain INE, and France
              INSEE capture that ripple — as documented in BabyNameScore&apos;s{" "}
              <a
                href="https://www.babynamescore.com/soccer-baby-names"
                target="_blank"
                rel="noopener"
                className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
              >
                soccer baby names birth-record study
              </a>{" "}
              — though researchers treat tournaments as timing catalysts rather than sole causes,
              since names like Mia and Aitana were already rising before their biggest summers.
            </p>
          </div>

          <WorldCupNamingExplorer />
        </section>

        {/* Section 02: Brazil's Mononym Heritage + 10 Illustrated Brazil 2027 Stars */}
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
                Brazil&apos;s Single-Name Heritage &amp; 10 Stars for 2027
              </h2>
            </div>
            <Link
              href="/womens-world-cup-2027"
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              2027 Women&apos;s World Cup Hub →
            </Link>
          </div>

          <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted">
            No football culture shapes naming identity quite like Brazil. Because Portuguese full
            names routinely combine multiple family surnames, Brazilian footballers condense
            themselves onto the back of a shirt as a single given name, affectionate diminutive, or
            vivid nickname — a heritage that returns to center stage when South America hosts its
            first{" "}
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-semibold text-accentText underline underline-offset-2 hover:text-ink"
            >
              Women&apos;s World Cup (June 24 – July 25, 2027)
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
                  <p className="mt-0.5 text-[11px] font-semibold text-accentText">{legend.era}</p>
                  <p className="text-[11px] text-faint">{legend.fullName}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{legend.story}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 10 Illustrated Brazil 2027 Stars Interactive Showcase */}
          <Brazil2027StarsShowcase />
        </section>

        {/* Section 03: 2026 Archive Headliners (with Dual Saka + Bellingham 2026 Portraits) */}
        <section className="mt-12" aria-labelledby="section-2026-headliners-heading">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-accentText">
                03 · 2026 Archive Legacy
              </p>
              <h2
                id="section-2026-headliners-heading"
                className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
              >
                The Names That Defined the 2026 FIFA World Cup
              </h2>
            </div>
            <Link
              href="/world-cup-2026"
              className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
            >
              Explore 2026 Vault →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {ARCHIVE_2026_HEADLINERS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-5"
              >
                <div>
                  <div className="flex items-start gap-3.5">
                    {card.portraits.length === 1 ? (
                      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.portraits[0].src}
                          alt={card.portraits[0].alt}
                          width={128}
                          height={128}
                          loading="lazy"
                          className={`h-full w-full object-cover ${card.portraits[0].pos}`}
                        />
                      </div>
                    ) : (
                      <div className="flex shrink-0 -space-x-3">
                        {card.portraits.map((p) => (
                          <div
                            key={p.src}
                            className="h-14 w-14 overflow-hidden rounded-xl border-2 border-surface bg-surfaceRaised shadow-sm"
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

                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-accentText">
                        {card.eyebrow}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <Flag code={card.flag} alt="" width={18} height={13} />
                        <h3 className="font-heading text-base font-extrabold uppercase leading-tight tracking-wide text-ink">
                          {card.title}
                        </h3>
                      </div>
                      <p className="mt-1 font-heading text-xs font-bold uppercase tracking-wider text-faint">
                        {card.stat}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-muted sm:text-[13px]">
                    {card.body}
                  </p>
                </div>
                <Link
                  href={card.href}
                  className="mt-4 inline-block font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
                >
                  {card.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Section 04: 3 Genuinely Non-Repetitive FAQs */}
        <section className="mt-12" aria-labelledby="section-culture-faq-heading">
          <h2
            id="section-culture-faq-heading"
            className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
          >
            Data Notes &amp; Methodology FAQ
          </h2>
          <div className="divide-y divide-line rounded-xl border border-line bg-surface">
            {FAQS.map((f, idx) => (
              <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                  <span>{f.q}</span>
                  <span
                    className="shrink-0 text-accentText transition group-open:rotate-180"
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
            Kylian Mbappé, Lionel Messi, Ferran Torres, Jude Bellingham, Bukayo Saka, Sophia Wilson,
            Naomi Girma, Gabi Portilho, Trinity Rodman, Linda Caicedo &amp; Mallory Swanson — Bryan
            Berlin (CC BY-SA 4.0) · Aitana Bonmatí, Cata Coll &amp; Alexia Putellas — MichaelEmilio
            (CC BY-SA 4.0) · Alessia Russo — Katie Chan (CC BY-SA 4.0) · Chloe Kelly — Raph_PH (CC
            BY 4.0) · Ada Hegerberg — Steffen Prößdorf (CC BY-SA 4.0) · Hinata Miyazawa — James
            Boyes (CC BY 4.0) · Thiago Silva — Granada (CC BY-SA 4.0) · Iker Casillas — Dmitry
            Neymyrok (CC BY-SA 3.0) · David Beckham (CC BY-SA 3.0) &amp; Landon Donovan (CC BY 3.0)
            — Regular Daddy · Kaká — Reto Stauffer (CC BY-SA 2.0 de) · Marta — Hameltion (CC BY-SA
            4.0) · Formiga — TV Brasil / EBC (CC BY 3.0) · Mia Hamm — Rob Poetsch (CC BY-SA 2.0) ·
            Pelé (Public Domain).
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
