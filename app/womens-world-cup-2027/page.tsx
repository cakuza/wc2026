import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcHubView } from "@/components/wwc2027/WwcHubView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Brazil: Dates & Guide",
  description:
    "2027 FIFA Women's World Cup in Brazil (Jun 24–Jul 25, 2027): tournament dates, 32-team format, 29 of 32 teams confirmed, 8 host cities & key milestones.",
  keywords: [
    "2027 FIFA Women's World Cup",
    "Women's World Cup 2027 Brazil",
    "WWC 2027",
    "2027 Women's World Cup dates",
    "2027 Women's World Cup format",
    "Brazil 2027 host cities",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027", "en"),
  openGraph: {
    title: "2027 Women's World Cup Brazil — Dates, Format, Teams & Host Cities",
    description:
      "Complete guide to Brazil 2027 (Jun 24–Jul 25, 2027): official Groups A–H from the Dec 11 Rio Draw, 64-match schedule, 29 of 32 confirmed teams & 8 host stadiums.",
    url: URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "2027 Women's World Cup Brazil: Dates & Guide",
    description:
      "June 24 – July 25, 2027 across 8 Brazil host cities. Explore the 32-team format, 29 confirmed teams, stadiums, and Dec 11 Rio Draw.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup" },
];

const FAQS = [
  {
    q: "When is the 2027 FIFA Women's World Cup?",
    a: "The 2027 FIFA Women's World Cup runs from June 24 to July 25, 2027 in Brazil. Host nation Brazil open the tournament against New Zealand on Thursday, June 24 at 16:00 BRT at Estádio do Maracanã in Rio de Janeiro, which also stages the July 25 Final.",
  },
  {
    q: "What were the results of the December 11, 2026 Women's World Cup Final Draw?",
    a: "Drawn on Friday, December 11, 2026 at MAM Rio in Rio de Janeiro: Group A: Brazil, New Zealand, North Korea, Play-Off Path 1 (Austria/El Salvador). Group B: England, Morocco, Colombia, Denmark. Group C: Spain, Australia, Malawi, Argentina. Group D: Canada, China PR, Italy, Path 2 (Venezuela/South Africa). Group E: Germany, Path 3 (Haiti/Ghana), South Korea, Norway. Group F: France, Iceland, Cameroon, Jamaica. Group G: Japan, Mexico, Netherlands, Algeria. Group H: United States, Philippines, Republic of Ireland, Sweden.",
  },
  {
    q: "How does the 2027 format compare to the 2026 Men's World Cup?",
    a: "Brazil 2027 uses the classic 32-team format: 8 groups of 4 teams and 64 total matches, where the top two from each group go straight to the Round of 16. Unlike the expanded 48-team 2026 Men's World Cup, there is no Round of 32 and no third-place qualification tiebreaker.",
  },
  {
    q: "How many teams have qualified for Brazil 2027 so far?",
    a: "Following the December 11, 2026 Final Draw, 29 of 32 teams are confirmed across Groups A–H: host Brazil, 11 from Europe (Spain, Germany, France, Denmark, England, Netherlands, Sweden, Italy, Norway, debutants Iceland, Republic of Ireland), 4 from CONCACAF (United States, Canada, Jamaica, Mexico), 6 from Asia (AFC), 4 from Africa (CAF), 2 more from South America (CONMEBOL), and 1 from Oceania (OFC). The final 3 spots (A4, D4, and E2) are decided in a single-day triple-header on Friday, February 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco: 13:00 UTC Venezuela vs. South Africa (D4), 16:30 UTC Austria vs. El Salvador (A4), and 20:00 UTC Haiti vs. Ghana (E2).",
  },
  {
    q: "Who is the official mascot of the 2027 FIFA Women's World Cup?",
    a: "The official mascot is Zanara, a vibrant red-and-green macaw native to Brazil's Atlantic Forest. Unveiled by Marta on December 6, 2026 at CCXP in São Paulo, Zanara appeared onstage at the December 11 Final Draw ceremony in Rio de Janeiro before ticket sales surpassed 1,097,053 seats entering Phase 3 General Public Sales on FIFA.com/tickets.",
  },
];

export default function WomensWorldCup2027HubPage() {
  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "2027 FIFA Women's World Cup Brazil Hub",
    url: URL,
    description:
      "Guide and tournament tracker for the 10th FIFA Women's World Cup hosted in Brazil from June 24 to July 25, 2027.",
    inLanguage: "en",
  };

  const eventLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: "2027 FIFA Women's World Cup",
    description:
      "The 10th FIFA Women's World Cup featuring 32 national teams across 8 host stadiums in Brazil, opening and concluding at Estádio do Maracanã in Rio de Janeiro.",
    startDate: WWC2027_META.startDateIso,
    endDate: WWC2027_META.endDateIso,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    sport: "Soccer",
    url: URL,
    image: [WWC2027_OG_IMAGE.url],
    performer: WWC2027_QUALIFIED_TEAMS.map((team) => ({
      "@type": "SportsTeam",
      name: team.name,
    })),
    location: {
      "@type": "Place",
      name: "Estádio do Maracanã",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Pres. Castelo Branco, Portão 3 — Maracanã",
        addressLocality: "Rio de Janeiro",
        addressRegion: "RJ",
        postalCode: "20271-130",
        addressCountry: "BR",
      },
    },
    offers: {
      "@type": "Offer",
      url: "https://www.fifa.com/tickets",
      price: 30,
      priceCurrency: "BRL",
      availability: "https://schema.org/PreOrder",
      validFrom: "2026-12-14T10:00:00-03:00",
    },
    organizer: {
      "@type": "Organization",
      name: "FIFA",
      url: "https://www.fifa.com/en/tournaments/womens/womensworldcup/brazil-2027",
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcHubView faqs={FAQS} />
    </>
  );
}
