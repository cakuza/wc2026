import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcBracketView } from "@/components/wwc2027/WwcBracketView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_KNOCKOUT_FIXTURES, getWwcGroupsPageCopy } from "@/lib/wwc2027/groupsScheduleData";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";
import { getBracketCopy } from "@/lib/wwc2027/scheduleBracketCopy";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/bracket`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Bracket & Wallchart",
  description:
    "Interactive 2027 Women's World Cup knockout bracket (R16 to July 25 Maracanã Final), Top-4 seed quadrants, 2023 vs. 2027 paths & printable A4 wallchart.",
  keywords: [
    "2027 Women's World Cup bracket",
    "2027 Women's World Cup knockout bracket predictor",
    "2027 Women's World Cup printable wallchart",
    "Brazil 2027 Round of 16 path",
    "Spain vs England 2027 Women's World Cup bracket",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/bracket", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Knockout Bracket & Wallchart",
    description:
      "Simulate the Round of 16, Quarter-Finals, Semi-Finals, and July 25 Maracanã Final with official FIFA Dec 11 pairings.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Bracket & Wallchart",
    description:
      "Top-4 seed quadrants, 2023 vs. 2027 finalists paths, PNG export and A4 printable knockout bracket.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Knockout Bracket" },
];

export default function Wwc2027BracketPage() {
  const gp = getWwcGroupsPageCopy("en");
  const bc = getBracketCopy("en");

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Knockout Bracket Matches (#49–#64)",
    url: URL,
    numberOfItems: WWC2027_KNOCKOUT_FIXTURES.length,
    itemListElement: WWC2027_KNOCKOUT_FIXTURES.map((kf, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `Match #${kf.matchNumber} (${gp.roundLabels[kf.round]}): ${kf.homeCode} vs ${kf.awayCode} at ${kf.stadium}, ${kf.city}`,
      url: `${URL}#match-${kf.matchNumber}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: bc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <WwcBracketView />
    </>
  );
}
