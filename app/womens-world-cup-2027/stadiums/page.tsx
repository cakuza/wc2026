import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcStadiumsView } from "@/components/wwc2027/WwcStadiumsView";
import { WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/stadiums`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Stadiums & 8 Host Cities",
  description:
    "All 8 official Brazil 2027 Women's World Cup host cities & stadiums (Maracanã, São Paulo, Brasília, Belo Horizonte & 4 more): capacities, match dates & weather.",
  keywords: [
    "2027 Women's World Cup stadiums",
    "FIFA Women's World Cup 2027 venues",
    "Estadio Itaquera Arena Sao Paulo 2027",
    "Maracana 2027 Women's World Cup Final",
    "Estádio Jornalista Mário Filho Maracanã 2027",
    "Porto Alegre 2027 Women's World Cup matches",
    "Belo Horizonte Mineirao 2027 matches",
    "Brazil 2027 host cities weather June July",
    "where does Brazil play Women's World Cup 2027",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/stadiums", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Stadiums — All 8 Brazil Host Cities, Weather & Venues",
    description:
      "All 8 official Brazil host cities, stadium capacities, June–July winter climate matrix, and confirmed Brazil Group A & knockout match venues.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Stadiums & 8 Host Cities",
    description:
      "Capacities, June–July climate guide, confirmed Brazil Group A venues (Rio, São Paulo, Brasília), and knockout roles for all 8 stadiums.",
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

  const enCopy = getWwcCopy("en");
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: enCopy.stadiumsFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcStadiumsView />
    </>
  );
}
