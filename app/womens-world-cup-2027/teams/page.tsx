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
    "Full list of 29/32 qualified teams for the 2027 Women's World Cup (Brazil, USA, England, Spain, Germany, France, Japan, Canada), Dec 7 pots & Feb play-offs.",
  keywords: [
    "2027 Women's World Cup qualified teams",
    "2027 womens world cup qualified teams",
    "women's world cup 2027 country list",
    "did usa qualify for women's world cup 2027",
    "USWNT 2027 Women's World Cup qualification",
    "England Lionesses 2027 World Cup",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/teams", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Qualified Teams — Full 29/32 Country List",
    description:
      "Complete 29/32 country list for Brazil 2027 (USA, England, Spain, Brazil, Germany, France, Japan, Canada, Sweden & debutants Iceland, Algeria, Malawi) + Feb play-offs.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Qualified Teams (29/32)",
    description:
      "Full 29/32 country list for Brazil 2027, official Dec 7 FIFA Ranking pots, and the 3 February 2027 inter-confederation play-off finals.",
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

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which 29 countries have qualified for the 2027 FIFA Women's World Cup so far?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "As of December 10, 2026, 29 of 32 nations are confirmed for Brazil 2027: host Brazil; Spain, England, Germany, France, Denmark, Netherlands, Sweden, Italy, Norway, Iceland, and Republic of Ireland (UEFA); United States, Canada, Jamaica, and Mexico (CONCACAF); Japan, Australia, China PR, North Korea, South Korea, and Philippines (AFC); Algeria, Cameroon, Malawi, and Morocco (CAF); Argentina and Colombia (CONMEBOL); and New Zealand (OFC).",
        },
      },
      {
        "@type": "Question",
        name: "Did the USA (USWNT) and England qualify for the 2027 Women's World Cup?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Both the United States (USWNT, FIFA #4 via the 2026 CONCACAF W Championship) and England (FIFA #2 after defeating Ukraine 7–0 on aggregate in the December 5 UEFA play-offs) have qualified directly for Brazil 2027 and are seeded in Pot 1.",
        },
      },
      {
        "@type": "Question",
        name: "How are the final 3 spots for the 2027 Women's World Cup decided?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The final 3 berths will be decided in single-match Inter-Confederation Play-Off Finals scheduled for February 23 – March 6, 2027, following the December 10 draw in Rio: Path 1 Austria vs. El Salvador, Path 2 Venezuela vs. South Africa, and Path 3 Haiti vs. Ghana.",
        },
      },
      {
        "@type": "Question",
        name: "Which nations are making their Women's World Cup debut in Brazil 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Three confirmed teams are making their first-ever FIFA Women's World Cup appearance in 2027: Iceland (UEFA), Algeria (CAF), and Malawi (CAF), with El Salvador also still in contention via Play-Off Path 1.",
        },
      },
    ],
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
