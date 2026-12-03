import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbNav, breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcSubnav } from "@/components/wwc2027/WwcSubnav";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS, WWC2027_STADIUMS } from "@/lib/wwc2027/data";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/stadiums`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup: 8 Brazil Stadiums",
  description:
    "All 8 Brazil host stadiums for the 2027 Women's World Cup: Maracanã (Opener & Final), São Paulo (Semi-final), Brasília, Belo Horizonte, Fortaleza & more.",
  alternates: { canonical: URL },
  openGraph: {
    title: "2027 Women's World Cup Stadiums — All 8 Brazil Host Cities & Venues",
    description:
      "All 8 official Brazil host cities, stadium capacities, and marquee matches for the 2027 FIFA Women's World Cup.",
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 Women's World Cup: 8 Brazil Stadiums",
    description:
      "Capacities, women's football history, and marquee matches for all 8 Brazil 2027 Women's World Cup stadiums.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Host Stadiums" },
];

export default function Wwc2027StadiumsPage() {
  const totalCapacity = WWC2027_STADIUMS.reduce((sum, s) => sum + s.capacity, 0);
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Official Host Stadiums (Brazil)",
    url: URL,
    numberOfItems: WWC2027_STADIUMS.length,
    itemListElement: WWC2027_STADIUMS.map((st, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "StadiumOrArena",
        name: st.name,
        maximumAttendeeCapacity: st.capacity,
        address: {
          "@type": "PostalAddress",
          streetAddress: st.streetAddress,
          addressLocality: st.city,
          addressRegion: st.state,
          postalCode: st.postalCode,
          addressCountry: "BR",
        },
      },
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
          2027 FIFA Women&apos;s World Cup · {WWC2027_META.displayDates}
        </p>
        <h1 className="mt-1 font-heading text-3xl font-black uppercase tracking-tight text-ink sm:text-4xl">
          8 Official Brazil Host Stadiums
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          Brazil&apos;s 8 host arenas span {totalCapacity.toLocaleString("en-US")} combined seats
          across every region of the country, anchored by{" "}
          <strong className="text-ink">Estádio do Maracanã</strong> in Rio de Janeiro (Opening Match
          &amp; Final) and <strong className="text-ink">Arena Itaquera</strong> in São Paulo
          (Semi-final &amp; Third-place Match). Exact match assignments per stadium unlock right
          after the December 11 Final Draw.
        </p>

        {/* Desktop quick comparison table — hidden on narrow mobile to avoid double-stacking with the rich venue cards below */}
        <section className="mt-7 hidden sm:block">
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="wwc-stadiums-caption"
            className="wwc-table-wrapper rounded-xl border border-line bg-surface"
          >
            <table className="wwc-stadiums-table w-full text-left text-sm">
              <caption
                id="wwc-stadiums-caption"
                className="border-b border-line bg-surfaceRaised px-4 py-3 text-left font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
              >
                Brazil 2027 Host Stadium Directory
              </caption>
              <thead>
                <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                  <th scope="col" className="px-4 py-3">Stadium</th>
                  <th scope="col" className="px-4 py-3">Host City</th>
                  <th scope="col" className="px-4 py-3">Capacity</th>
                  <th scope="col" className="px-4 py-3">Key Tournament Role</th>
                </tr>
              </thead>
              <tbody>
                {WWC2027_STADIUMS.map((st) => (
                  <tr key={st.slug} className="border-b border-line/60 last:border-0">
                    <th scope="row" className="px-4 py-3 font-heading font-extrabold text-ink">
                      {st.name}
                    </th>
                    <td className="px-4 py-3 text-muted">
                      {st.city}, {st.state}
                    </td>
                    <td className="px-4 py-3 font-heading font-bold text-ink tabular-nums">
                      {st.capacity.toLocaleString("en-US")}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted">{st.keyMatches}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Detailed Venue Cards */}
        <section className="mt-7 grid gap-4 sm:mt-9 sm:grid-cols-2">
          {WWC2027_STADIUMS.map((st) => (
            <article key={st.slug} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-heading text-[11px] font-bold uppercase tracking-widest text-accentText">
                    {st.city}, {st.state} · Brazil
                  </p>
                  <h2 className="mt-1 font-heading text-xl font-extrabold uppercase tracking-wide text-ink">
                    {st.name}
                  </h2>
                </div>
                <span className="shrink-0 rounded-md border border-line bg-surfaceRaised px-2.5 py-1 font-heading text-xs font-extrabold text-ink tabular-nums">
                  {st.capacity.toLocaleString("en-US")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{st.description}</p>
              <p className="mt-2.5 rounded-lg border border-line/70 bg-surfaceRaised px-3 py-2 text-xs leading-relaxed text-muted">
                <strong className="text-ink">Women&apos;s football pedigree:</strong>{" "}
                {st.womensFootballNote}
              </p>
              <p className="mt-3 text-xs font-semibold text-accentText">{st.keyMatches}</p>
            </article>
          ))}
        </section>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/womens-world-cup-2027/draw"
            className="rounded-lg bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            Dec 11 Final Draw Guide
          </Link>
          <Link
            href="/womens-world-cup-2027/teams"
            className="rounded-lg border border-line bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-lineStrong hover:text-ink"
          >
            Qualified Teams ({confirmedCount}/{WWC2027_META.totalTeams})
          </Link>
        </div>
      </div>
    </>
  );
}
