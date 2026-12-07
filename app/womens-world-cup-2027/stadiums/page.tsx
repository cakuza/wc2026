import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcStadiumsView } from "@/components/wwc2027/WwcStadiumsView";
import { WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/stadiums`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Stadiums & 8 Host Cities",
  description:
    "All 8 Brazil host cities & stadiums for the 2027 Women's World Cup: Maracanã (Rio), Arena Itaquera (São Paulo), Brasília, Belo Horizonte, Fortaleza & more.",
  keywords: [
    "2027 Women's World Cup stadiums",
    "Brazil 2027 host cities",
    "Maracana 2027 Women's World Cup Final",
    "Arena Itaquera Sao Paulo 2027",
    "2027 Women's World Cup venues",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/stadiums", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Stadiums — All 8 Brazil Host Cities & Venues",
    description:
      "All 8 official Brazil host cities, stadium capacities, June–July climate data, and knockout match roles for the 2027 FIFA Women's World Cup.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Stadiums & 8 Host Cities",
    description:
      "Capacities, climate guide, women's football history, and key matches for all 8 Brazil 2027 Women's World Cup stadiums.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Host Stadiums" },
];

export default function Wwc2027StadiumsPage() {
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
      <WwcStadiumsView />
    </>
  );
}
