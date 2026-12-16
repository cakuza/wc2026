import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcTicketsView } from "@/components/wwc2027/WwcTicketsView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";
import { getWwcTicketsCopy } from "@/lib/wwc2027/ticketsData";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/tickets`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Tickets & Dec 21 Sale",
  description:
    "1M+ tickets sold! Dec 14–21 Visa Presale & Dec 21 Phase 3 General Sale for all 64 Brazil 2027 matches (from BRL 30 / ~$5), PIX, mobile app, and $80.90 e-Visa guide.",
  keywords: [
    "2027 Women's World Cup tickets",
    "Women's World Cup 2027 Visa presale December 14",
    "Brazil 2027 tickets price BRL 30",
    "Brazil e-Visa 2027 Women's World Cup",
    "FIFA Women's World Cup Tickets mobile app",
    "2027 Women's World Cup Brazil travel weather flights",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/tickets", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Tickets — Dec 14–21 Visa Presale & Brazil Travel Guide",
    description:
      "Official Dec 14–21 Visa Presale for all 64 matches (from BRL 30 / ~$5), mobile ticket app rule, $80.90 Brazil e-Visa, June–July climate & domestic flight tips.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Tickets & Brazil Travel",
    description:
      "Dec 14–21 Visa Presale (all 64 matches from BRL 30 / ~$5), mobile app entry rule, $80.90 e-Visa & 8-city winter travel guide.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Tickets & Travel" },
];

export default function Wwc2027TicketsPage() {
  const tk = getWwcTicketsCopy("en");

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: tk.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcTicketsView />
    </>
  );
}
