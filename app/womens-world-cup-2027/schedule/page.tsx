import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcScheduleView } from "@/components/wwc2027/WwcScheduleView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_GROUP_FIXTURES, WWC2027_KNOCKOUT_FIXTURES } from "@/lib/wwc2027/groupsScheduleData";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";
import { getScheduleCopy } from "@/lib/wwc2027/scheduleBracketCopy";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/schedule`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Schedule: All 64 Dates",
  description:
    "Full 2027 FIFA Women's World Cup Brazil schedule (June 24 – July 25): all 64 matches by day, team/city filters, local times, .ics sync & A4 wallchart.",
  keywords: [
    "2027 Women's World Cup schedule",
    "FIFA Women's World Cup 2027 Brazil dates",
    "2027 Women's World Cup printable schedule",
    "Women's World Cup 2027 kickoff times ET BST",
    "2027 Women's World Cup calendar ics",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/schedule", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Schedule: All 64 Matches & Dates",
    description:
      "Every matchday from Brazil vs. New Zealand on June 24 to the July 25 Maracanã Final, converted to your local timezone with 1-click .ics export.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Schedule: All 64 Dates",
    description:
      "Chronological 64-match guide for Brazil 2027 with filters, local timezones, .ics download and printable A4 format.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "64-Match Schedule" },
];

export default function Wwc2027SchedulePage() {
  const sc = getScheduleCopy("en");

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "2027 FIFA Women's World Cup Full 64-Match Schedule",
    url: URL,
    numberOfItems: WWC2027_GROUP_FIXTURES.length + WWC2027_KNOCKOUT_FIXTURES.length,
    itemListElement: sc.phaseRows.map((row, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${row.stage}: ${row.dates} (${row.matches})`,
      url: `${URL}#phase-${idx + 1}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: sc.faqs.map((f) => ({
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
      <WwcScheduleView />
    </>
  );
}
