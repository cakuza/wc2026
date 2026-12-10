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
      "Complete guide to Brazil 2027 (Jun 24–Jul 25, 2027): 32-team format, 29 of 32 confirmed teams, 8 host stadiums, and Dec 11 Final Draw countdown.",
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
    a: "The 2027 FIFA Women's World Cup runs from June 24 to July 25, 2027 in Brazil. Both host Brazil's opening match and the Final take place at Estádio do Maracanã in Rio de Janeiro.",
  },
  {
    q: "When is the 2027 Women's World Cup Final Draw and how can I watch?",
    a: "The Final Draw takes place on Friday, December 11, 2026 at 1:30 PM Brasília Time (BRT / UTC-3), which is 11:30 AM ET, 10:30 AM CT, 8:30 AM PT, 4:30 PM GMT in the UK, and 5:30 PM CET in Central Europe. It streams live globally on FIFA+.",
  },
  {
    q: "How does the 2027 format compare to the 2026 Men's World Cup?",
    a: "Brazil 2027 uses the classic 32-team format: 8 groups of 4 teams and 64 total matches, where the top two from each group go straight to the Round of 16. Unlike the expanded 48-team 2026 Men's World Cup, there is no Round of 32 and no third-place qualification tiebreaker.",
  },
  {
    q: "How many teams have qualified for Brazil 2027 so far?",
    a: "29 of 32 teams are confirmed as of December 7, 2026 (with draw pots set by the Dec 7 FIFA Ranking): host Brazil, 11 from Europe (Spain, Germany, France, Denmark, England, Netherlands, Sweden, Italy, Norway, debutants Iceland, Republic of Ireland), 4 from CONCACAF (United States, Canada, Jamaica, Mexico), 6 from Asia (AFC), 4 from Africa (CAF), 2 more from South America (CONMEBOL), and 1 from Oceania (OFC). The final 3 spots are decided in the Feb 23 – Mar 6, 2027 global play-offs (Austria, El Salvador, Ghana, Haiti, South Africa, Venezuela).",
  },
  {
    q: "Who is the official mascot of the 2027 FIFA Women's World Cup?",
    a: "The official mascot is Zanara, a colorful macaw native to Brazil's Atlantic Forest. Unveiled by Marta on December 6, 2026 at CCXP in São Paulo, Zanara also appears at the December 11 Final Draw ceremony in Rio de Janeiro.",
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
