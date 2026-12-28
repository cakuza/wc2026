import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcTeamsView } from "@/components/wwc2027/WwcTeamsView";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/teams`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Teams: 29/32 Country List",
  description:
    "Full 29/32 qualified country list for the 2027 Women's World Cup in Brazil: official Groups A–H (USWNT, Lionesses, Spain, Matildas) & Feb 26 Rabat play-offs.",
  keywords: [
    "2027 Women's World Cup qualified teams",
    "2027 womens world cup qualified teams",
    "women's world cup 2027 country list",
    "did usa qualify for women's world cup 2027",
    "USWNT 2027 Women's World Cup qualification",
    "England Lionesses 2027 World Cup",
    "matildas 2027 women's world cup group",
    "2027 women's world cup play-offs",
    "2027 women's world cup intercontinental playoff schedule",
    "Rabat Women's World Cup playoffs February 26 2027",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/teams", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Qualified Teams — Full 29/32 Country List",
    description:
      "Complete 29/32 country list for Brazil 2027 with official Groups A–H (USA, England, Spain, Brazil, Australia Matildas) & Feb 26, 2027 Rabat play-off triple-header.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Teams: 29/32 Country List",
    description:
      "Full 29/32 country list for Brazil 2027 with official Dec 11 Groups A–H, FIFA seeding pots, and the Feb 26, 2027 Rabat inter-confederation play-off triple-header.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Qualified Teams" },
];

export default function Wwc2027TeamsPage() {
  const enCopy = getWwcCopy("en");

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
      url: `${URL}#team-${t.key}`,
      description: t.note ? `${t.regionLabel} — ${t.note}` : `${t.regionLabel} (${t.confederation})`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: enCopy.teamsFaqs.map((f) => ({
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
      <WwcTeamsView />
    </>
  );
}
