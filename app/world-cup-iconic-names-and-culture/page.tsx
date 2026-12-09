import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { WorldCupNamingExplorer } from "@/components/WorldCupNamingExplorer";
import { articleSchema } from "@/lib/schema";

const BASE_URL = "https://www.worldcupmatchday.com";
const PAGE_URL = `${BASE_URL}/world-cup-iconic-names-and-culture`;
const ARTICLE_DATE_PUBLISHED = "2026-12-10T01:05:00+03:00";
const ARTICLE_DATE_MODIFIED = "2026-12-10T01:35:00+03:00";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "World Cup 2026", href: "/world-cup-2026" },
  { label: "Iconic Names & Culture" },
];

export const metadata: Metadata = {
  title: "Iconic World Cup Names & Cultural Impact",
  description:
    "How World Cup breakthroughs show up in public birth records — from Mbappé (17×), Iker (12×) and Mia Hamm to Brazil's mononym legends and 2027 stars.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Iconic World Cup Names & Cultural Impact",
    description:
      "Public birth-record surges from Mbappé, Messi, Mia Hamm and Aitana Bonmatí, plus Brazil's mononym tradition ahead of 2027.",
    url: PAGE_URL,
    type: "article",
  },
};

const HERO_STATS = [
  { value: "17×", label: "Kylian U.S. Surge", sub: "55 (2017) → 950 (2023)" },
  { value: "12×", label: "Iker Post-2010 Jump", sub: "175 (2009) → 2,176 (2015)" },
  { value: "~2×", label: "Lionel in Argentina", sub: "4,863 → 9,505 after Qatar" },
  { value: "+56%", label: "Alessia & +47% Aitana", sub: "Women's WC momentum" },
];

const HERO_PORTRAITS = [
  { src: "/images/culture/kylian-mbappe.jpg", alt: "Kylian Mbappé", pos: "object-[50%_18%]" },
  { src: "/images/culture/lionel-messi.jpg", alt: "Lionel Messi", pos: "object-[50%_18%]" },
  { src: "/images/culture/aitana-bonmati.jpg", alt: "Aitana Bonmatí", pos: "object-center" },
  { src: "/images/culture/alessia-russo.jpg", alt: "Alessia Russo", pos: "object-[50%_16%]" },
  { src: "/images/culture/pele.jpg", alt: "Pelé", pos: "object-[50%_15%]" },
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
      "Known globally by one given name, Marta carried Brazilian women's football across six tournaments and unveiled Zanara, the official mascot of Brazil 2027.",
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

const BRAZIL_2027_STARS = [
  { name: "Sophia", player: "Sophia Wilson", country: "United States", flag: "us", note: "2024 Olympic Gold · U.S. #5" },
  { name: "Chloe", player: "Chloe Kelly", country: "England", flag: "gb-eng", note: "Euro Champions · U.S. #23" },
  { name: "Naomi", player: "Naomi Girma", country: "United States", flag: "us", note: "Olympic Gold · +22% 10-yr" },
  { name: "Catalina", player: "Cata Coll", country: "Spain", flag: "es", note: "Defending Champions · +138%" },
  { name: "Ada", player: "Ada Hegerberg", country: "Norway", flag: "no", note: "1st Women's Ballon d'Or" },
  { name: "Gabriela", player: "Gabi Portilho", country: "Brazil", flag: "br", note: "2027 Host Nation Star" },
  { name: "Trinity", player: "Trinity Rodman", country: "United States", flag: "us", note: "2024 Olympic Gold" },
  { name: "Linda", player: "Linda Caicedo", country: "Colombia", flag: "co", note: "2023 Goal of the Tournament" },
  { name: "Alexia", player: "Alexia Putellas", country: "Spain", flag: "es", note: "2× World Player of the Year" },
  { name: "Hinata", player: "Hinata Miyazawa", country: "Japan", flag: "jp", note: "2023 World Cup Golden Boot" },
];

const ARCHIVE_2026_HEADLINERS = [
  {
    eyebrow: "2026 Final Winner · 106'",
    title: "Ferran Torres & Spain",
    flag: "es",
    portrait: "/images/culture/ferran-torres.jpg",
    portraitPos: "object-center",
    stat: "1–0 AET vs Argentina",
    body: "Spain conceded only one goal across all eight matches of the expanded 48-team World Cup, lifting their second title via Ferran Torres's 106th-minute strike in New York/New Jersey.",
    href: "/matches/match-104",
    cta: "Read Match 104 Final Report →",
  },
  {
    eyebrow: "2026 Golden Boot Winner",
    title: "Kylian Mbappé",
    flag: "fr",
    portrait: "/images/culture/kylian-mbappe.jpg",
    portraitPos: "object-[50%_18%]",
    stat: "10 Goals for France",
    body: "Already responsible for a 17× U.S. naming surge after 2018 and 2022, Mbappé kept his name atop world football by leading all 2026 scorers with 10 goals.",
    href: "/stats/top-scorers",
    cta: "View 2026 Top Scorers →",
  },
  {
    eyebrow: "Highest-Scoring 2026 Match",
    title: "Jude Bellingham & England",
    flag: "gb-eng",
    portrait: "/images/culture/jude-bellingham.jpg",
    portraitPos: "object-center",
    stat: "England 6–4 France",
    body: "England and France closed the penultimate day in Miami with a 10-goal third-place thriller featuring Jude Bellingham and Bukayo Saka — the scoring peak of the 104-match archive.",
    href: "/matches/match-103",
    cta: "Read Match 103 Report →",
  },
];

const FAQS = [
  {
    q: "Why do FIFA World Cup tournaments show up in national birth records?",
    a: "A World Cup concentrates global broadcast and social attention into one summer month every four years. Unlike club seasons split across domestic leagues, a breakout tournament repeats a player's name across millions of households at once, often accelerating names that were already gaining familiarity.",
  },
  {
    q: "Do tournament spikes prove a single match caused a naming boom?",
    a: "No. Demographic researchers treat tournament summers as timing catalysts rather than sole causes. Several documented climbers — including Mia in the 1990s and Aitana in the 2020s — were already trending upward before a World Cup victory amplified their visibility.",
  },
  {
    q: "Why did Beckham surge in the United States but barely register in England?",
    a: "Naming conventions differ sharply across countries. American parents frequently adopt surnames as given names, helping Beckham climb from 5 U.S. boys in 2001 to 2,185 in 2025, whereas UK ONS records listed just 3 boys named Beckham in England and Wales in 2025.",
  },
  {
    q: "Why do so many Brazilian footballers go by a single name on their shirts?",
    a: "Portuguese naming customs typically combine multiple family surnames, so Brazilian everyday life and football culture favor a single given name (Marta), family diminutive (Kaká, Gabi), or descriptive nickname (Pelé, Formiga).",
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
  headline: "When World Cup Stars Reshape Baby Names & Football Culture",
  description:
    "How World Cup breakthroughs show up in public birth records — from Mbappé (17×), Iker (12×) and Mia Hamm to Brazil's mononym legends and 2027 stars.",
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

        {/* Magazine-Grade Visual Hero + Integrated Almanac Strip */}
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
                  Kylian Mbappé, Lionel Messi, and Aitana Bonmatí show up as unmistakable spikes —
                  echoing Brazil&apos;s iconic single-name jersey culture ahead of the 2027
                  Women&apos;s World Cup.
                </p>
              </div>

              {/* Overlapping Featured Player Portrait Stack */}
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

        {/* Section 01: Interactive Portrait & Growth Multiplier Explorer */}
        <section className="mt-10" aria-labelledby="section-birth-records-heading">
          <div className="mb-5">
            <p className="font-heading text-xs font-extrabold uppercase tracking-[0.22em] text-accentText">
              01 · Public Civil Registries
            </p>
            <h2
              id="section-birth-records-heading"
              className="mt-1 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
            >
              8 World Cup Breakthroughs Tracked in Birth Records
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
              Club football splits attention across domestic leagues, whereas a World Cup puts one
              tournament into millions of homes for a full month. Public records from the U.S.
              Social Security Administration (SSA), UK ONS, Spain INE, France INSEE, and Argentina
              RENAPER capture that ripple — as documented in BabyNameScore&apos;s{" "}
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

        {/* Section 02: Brazil's Mononym Tradition & 10 Stars for Brazil 2027 */}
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
                Brazil&apos;s Single-Name Jersey Tradition &amp; 2027 Stars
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
            vivid nickname — a tradition that takes center stage when South America hosts its first{" "}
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

          {/* 10 Brazil 2027 Stars Multi-Flag Showcase Grid */}
          <div className="mt-6 rounded-xl border border-line bg-surface p-5">
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-heading text-sm font-extrabold uppercase tracking-wider text-ink sm:text-base">
                10 Women&apos;s World Cup Stars Heading Toward Brazil 2027
              </h3>
              <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint">
                Mascot: Zanara · Unveiled by Marta
              </span>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-muted sm:text-sm">
              Alongside Aitana Bonmatí and Alessia Russo above, ten headline names across seven
              contending nations will carry the global spotlight across Brazil&apos;s eight host
              stadiums in 2027:
            </p>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {BRAZIL_2027_STARS.map((s) => (
                <div
                  key={s.player}
                  className="rounded-lg border border-line/80 bg-canvas/50 px-3 py-2.5"
                >
                  <div className="flex items-center gap-1.5">
                    <Flag code={s.flag} alt="" width={18} height={12} />
                    <span className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                      {s.name}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-xs font-semibold text-muted">{s.player}</p>
                  <p className="mt-0.5 text-[11px] text-faint">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 03: 2026 Archive Headliners */}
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
                    <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-lineStrong bg-surfaceRaised">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.portrait}
                        alt={`${card.title} 2026 World Cup portrait`}
                        width={128}
                        height={128}
                        loading="lazy"
                        className={`h-full w-full object-cover ${card.portraitPos}`}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-[10px] font-extrabold uppercase tracking-[0.2em] text-accentText">
                        {card.eyebrow}
                      </p>
                      <div className="mt-1 flex items-center gap-2">
                        <Flag code={card.flag} alt="" width={18} height={13} />
                        <h3 className="font-heading text-base font-extrabold uppercase leading-tight tracking-wide text-ink sm:text-lg">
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

        {/* Section 04: Collapsible FAQ Accordions */}
        <section className="mt-12" aria-labelledby="section-culture-faq-heading">
          <h2
            id="section-culture-faq-heading"
            className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink"
          >
            Frequently Asked Questions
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

        {/* Compact, Legally Complete Wikimedia Commons Attribution Footer */}
        <footer className="mt-10 border-t border-line pt-4 text-[11px] leading-relaxed text-faint">
          <p>
            <strong className="font-semibold text-muted">Photo credits (Wikimedia Commons):</strong>{" "}
            Kylian Mbappé, Lionel Messi, Ferran Torres &amp; Jude Bellingham — Bryan Berlin (CC
            BY-SA 4.0) · Aitana Bonmatí — MichaelEmilio (CC BY-SA 4.0) · Alessia Russo — Katie Chan
            (CC BY-SA 4.0) · Iker Casillas — Dmitry Neymyrok (CC BY-SA 3.0) · David Beckham (CC
            BY-SA 3.0) &amp; Landon Donovan (CC BY 3.0) — Regular Daddy · Kaká — Reto Stauffer (CC
            BY-SA 2.0 de) · Marta — Hameltion (CC BY-SA 4.0) · Formiga — TV Brasil / EBC (CC BY 3.0)
            · Mia Hamm — Rob Poetsch (CC BY-SA 2.0) · Pelé (Public Domain).
          </p>
        </footer>
      </div>
    </>
  );
}
