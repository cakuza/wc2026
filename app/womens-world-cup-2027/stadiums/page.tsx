import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcStadiumsView } from "@/components/wwc2027/WwcStadiumsView";
import { WWC2027_STADIUMS } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/stadiums`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Stadiums & Match Dates",
  description:
    "All 64 Brazil 2027 matches mapped by stadium & host city (Maracanã, São Paulo, Brasília, Belo Horizonte & 4 more), with local kickoff times & June–July weather.",
  keywords: [
    "2027 Women's World Cup stadiums",
    "FIFA Women's World Cup 2027 venues",
    "Estadio Itaquera Arena Sao Paulo 2027",
    "Maracana 2027 Women's World Cup Final",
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

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which 8 stadiums and cities host the 2027 FIFA Women's World Cup in Brazil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The eight official Brazil 2027 host venues are Estádio do Maracanã (Rio de Janeiro, 78,838), Estádio Nacional Mané Garrincha (Brasília, 72,788), Arena Castelão (Fortaleza, 63,903), Estádio Mineirão (Belo Horizonte, 61,927), Estádio Beira-Rio (Porto Alegre, 50,842), Arena Itaquera / Neo Química Arena (São Paulo, 49,205), Arena Fonte Nova (Salvador, 47,915), and Arena de Pernambuco (Recife, 44,300).",
        },
      },
      {
        "@type": "Question",
        name: "Where does host nation Brazil play its Group A matches in 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Locked into Position A1, host nation Brazil plays its three group-stage matches on June 24, 2027 at Estádio do Maracanã in Rio de Janeiro (Opening Match), June 29 at Arena Itaquera in São Paulo, and July 4 at Estádio Nacional Mané Garrincha in Brasília.",
        },
      },
      {
        "@type": "Question",
        name: "Which stadiums host the 2027 Women's World Cup Semi-Finals, Third-Place Match, and Final?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Estádio do Maracanã in Rio de Janeiro hosts one Semi-Final and the July 25, 2027 Final, while Arena Itaquera (São Paulo Stadium) hosts the other Semi-Final and the Third-Place Bronze Final.",
        },
      },
      {
        "@type": "Question",
        name: "What is the June and July weather like across Brazil's 8 World Cup stadiums?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "June–July is Brazilian winter: Fortaleza (24–31°C), Recife (22–29°C, coastal rainy season), and Salvador (22–28°C, coastal showers) stay tropical; Rio de Janeiro (20–26°C), Brasília (15–26°C, dry 1,120m altitude), Belo Horizonte (15–25°C), and São Paulo (14–23°C) are mild and dry; and Porto Alegre in the south is the coldest venue at 10–19°C.",
        },
      },
    ],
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
