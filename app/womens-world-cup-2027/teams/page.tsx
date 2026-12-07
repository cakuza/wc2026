import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcTeamsView } from "@/components/wwc2027/WwcTeamsView";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/teams`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Qualified Teams (29/32)",
  description:
    "All 29 qualified teams for Brazil 2027 (Brazil, Spain, England, USA, Germany, France, Japan, Canada, Sweden & debutants Iceland), Dec 7 pots & play-offs.",
  keywords: [
    "2027 Women's World Cup qualified teams",
    "2027 womens world cup qualified teams",
    "WWC 2027 qualification",
    "UEFA Women's World Cup play-offs results",
    "USWNT 2027 Women's World Cup",
    "England Lionesses 2027 World Cup",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/teams", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Qualified Teams (29/32 Confirmed)",
    description:
      "All 29 qualified nations for Brazil 2027 (Brazil, Spain, England, USA, Germany, France, Japan, Canada, Netherlands, Sweden & Iceland) plus global play-offs.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Qualified Teams (29/32)",
    description:
      "All 29 qualified countries for Brazil 2027, Dec 7 FIFA Ranking pots, Dec 5 UEFA play-off scores, and the 6 global play-off finalists.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Qualified Teams" },
];

export default function Wwc2027TeamsPage() {
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Confirmed Qualified Teams",
    url: URL,
    numberOfItems: WWC2027_QUALIFIED_TEAMS.length,
    itemListElement: WWC2027_QUALIFIED_TEAMS.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.name,
      description: t.note ? `${t.regionLabel} — ${t.note}` : `${t.regionLabel} (${t.confederation})`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <WwcTeamsView />
    </>
  );
}
