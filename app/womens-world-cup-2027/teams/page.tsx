import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcTeamsView } from "@/components/wwc2027/WwcTeamsView";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/teams`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Teams (22/32)",
  description:
    "22 of 32 teams confirmed for Brazil 2027 — Brazil, Spain, USA, Canada, Germany, France & Japan — plus Dec 5 UEFA play-offs (England, Sweden, Netherlands).",
  keywords: [
    "2027 Women's World Cup qualified teams",
    "WWC 2027 qualification",
    "UEFA Women's World Cup play-offs December 5",
    "USWNT 2027 Women's World Cup",
    "England Lionesses 2027 qualification",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/teams", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Qualified Teams (22/32 Confirmed)",
    description:
      "22 of 32 teams confirmed for Brazil 2027 (USA, Canada, Spain, Germany, France, Japan & host Brazil) plus all 8 Dec 5 UEFA Round 2 play-off ties.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Teams (22/32)",
    description:
      "Check which countries qualified for Brazil 2027, plus all 8 Dec 5 UEFA play-off deciders and global play-off paths.",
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
