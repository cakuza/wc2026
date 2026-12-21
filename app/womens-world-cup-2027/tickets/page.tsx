import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcTicketsView } from "@/components/wwc2027/WwcTicketsView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";
import { getWwcTicketsCopy } from "@/lib/wwc2027/ticketsData";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/tickets`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Tickets: Prices & Sale",
  description:
    "1,097,053 tickets sold! Phase 3 General Sale & PMA Supporter Tickets open Dec 21 across all 64 Brazil 2027 matches (from BRL 30 / ~$5) + $80.90 Brazil e-Visa.",
  keywords: [
    "2027 Women's World Cup tickets",
    "2027 Women's World Cup ticket prices",
    "how much are FIFA Women's World Cup tickets",
    "Women's World Cup 2027 Final tickets",
    "PMA Supporter Tickets Brazil 2027",
    "Brazil e-Visa application",
    "FIFA Women's World Cup Tickets mobile app",
    "Brazil 2027 tickets price BRL 30",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/tickets", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Tickets — Prices, Phase 3 Sale & Brazil Guide",
    description:
      "1,097,053 sold! Phase 3 General Sale (till Mar 23) & PMA Supporter Tickets (till Jan 27) open across all 64 matches from BRL 30 (~$5), plus $80.90 Brazil e-Visa application guide.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Tickets: Prices & Sale",
    description:
      "Phase 3 General Sale & PMA Supporter Tickets open now (1,097,053 sold, from BRL 30 / ~$5), mobile app entry rule & $80.90 Brazil e-Visa application guide.",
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
