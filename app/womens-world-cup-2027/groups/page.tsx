import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcGroupsView } from "@/components/wwc2027/WwcGroupsView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { getOfficialWwcDraw } from "@/lib/wwc2027/drawSimulator";
import { getWwcGroupsPageCopy } from "@/lib/wwc2027/groupsScheduleData";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/groups`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Groups A–H: Official Draw",
  description:
    "Official 2027 FIFA Women's World Cup Groups A–H from the Rio Final Draw: all 32 group slots, group-stage matchdays, local kickoff times & Group of Death guide.",
  keywords: [
    "2027 Women's World Cup groups",
    "2027 Women's World Cup match schedule",
    "2027 Women's World Cup bracket predictor",
    "FIFA Women's World Cup 2027 fixtures Brazil",
    "USWNT 2027 World Cup group H schedule",
    "Brazil 2027 Women's World Cup path to the final",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/groups", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Groups A–H — Official Rio Final Draw & Matchdays",
    description:
      "All 8 official Groups A–H from the Dec 11 Rio Final Draw, 48 group-stage matchups (Jun 24–Jul 8), and 16 knockout fixtures (Jul 10–25) across Brazil's 8 stadiums.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Groups A–H: Official Draw",
    description:
      "Official Groups A–H, all 48 group matchups, and the 16-match knockout bracket calendar for Brazil 2027.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Groups & Schedule" },
];

export default function Wwc2027GroupsPage() {
  const gp = getWwcGroupsPageCopy("en");
  const officialDraw = getOfficialWwcDraw();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Official Groups A–H",
    url: URL,
    numberOfItems: officialDraw.groups.length,
    itemListElement: officialDraw.groups.map((grp, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `Group ${grp.group}: ${grp.teams.map((t) => t.name).join(", ")}`,
      url: `${URL}#group-${grp.group.toLowerCase()}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: gp.faqs.map((f) => ({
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
      <WwcGroupsView />
    </>
  );
}
