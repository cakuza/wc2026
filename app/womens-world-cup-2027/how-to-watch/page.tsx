import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcHowToWatchView } from "@/components/wwc2027/WwcHowToWatchView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { VERIFIED_BROADCASTERS, getWatchPageCopy } from "@/lib/wwc2027/howToWatchData";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/how-to-watch`;

export const metadata: Metadata = {
  title: "How to Watch 2027 Women's World Cup: TV & Stream",
  description:
    "Official 2027 Women's World Cup TV channels & live streams: Netflix (US & Canada), BBC & ITV (UK free), TV Globo/SporTV/CazéTV (Brazil), Network 10/Paramount+ (Australia), RTVE (Spain) & M6 (France).",
  keywords: [
    "how to watch 2027 Women's World Cup",
    "2027 Women's World Cup Netflix US Canada",
    "2027 Women's World Cup BBC ITV free to air",
    "where to watch FIFA Women's World Cup 2027 Brazil",
    "Matildas 2027 World Cup TV Australia",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/how-to-watch", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "How to Watch 2027 Women's World Cup: TV & Live Streams",
    description:
      "Verified FIFA media rights directory across Netflix, BBC/ITV, Globo/CazéTV, Paramount+/10, RTVE & M6, plus contender local kickoff times.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "How to Watch 2027 Women's World Cup: TV & Stream",
    description:
      "Verified official TV channels, free-to-air options, and local timezone kickoff matrices for Brazil 2027.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "How to Watch" },
];

export default function Wwc2027HowToWatchPage() {
  const wc = getWatchPageCopy("en");

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Verified 2027 FIFA Women's World Cup Official Broadcasters",
    url: URL,
    numberOfItems: VERIFIED_BROADCASTERS.length,
    itemListElement: VERIFIED_BROADCASTERS.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${b.territory.en}: ${b.broadcasters} — ${b.matchesScope.en}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: wc.faqs.map((f) => ({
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
      <WwcHowToWatchView />
    </>
  );
}
