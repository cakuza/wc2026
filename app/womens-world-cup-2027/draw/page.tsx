import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcDrawView } from "@/components/wwc2027/WwcDrawView";
import { WWC2027_META } from "@/lib/wwc2027/data";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/draw`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Draw: Official Pots & Time",
  description:
    "Official Pots 1–4 set by Dec 7 FIFA Ranking for the Dec 11 Rio Draw (1:30 PM BRT / 11:30 AM ET / 4:30 PM GMT). Interactive simulator, FIFA+ stream & rules.",
  keywords: [
    "2027 Women's World Cup draw",
    "when is the women's world cup 2027 draw",
    "Women's World Cup 2027 official pots",
    "2027 Women's World Cup draw simulator",
    "Women's World Cup 2027 draw date time",
    "MAM Rio draw",
    "how to watch Women's World Cup draw FIFA+",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/draw", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Draw — Official Pots, Dec 11 Time & Simulator",
    description:
      "Friday, December 11, 2026 at MAM Rio. Official Dec 7 FIFA Ranking Pots 1–4 (Brazil A1, Spain, England, Germany, USA, Japan, France, Canada), FIFA+ stream & simulator.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Draw: Official Pots & Time",
    description:
      "Official Pots 1–4 confirmed from the Dec 7 FIFA Ranking. Simulate the Dec 11 MAM Rio Draw, check global start times, and watch live on FIFA+.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Final Draw" },
];

const DRAW_FAQS = [
  {
    q: "What date and time is the 2027 FIFA Women's World Cup Final Draw?",
    a: "The Final Draw begins on Friday, December 11, 2026 at 1:30 PM Brasília Time (BRT / UTC-3), which is 11:30 AM ET, 10:30 AM CT, 8:30 AM PT, 4:30 PM GMT in the UK, and 5:30 PM CET in Central Europe.",
  },
  {
    q: "How can I watch the 2027 Women's World Cup Draw live?",
    a: "FIFA streams the Final Draw live worldwide on FIFA+ (web and app), alongside FIFA's official regional broadcast partners in the US, UK, Europe, Brazil, and Asia-Pacific.",
  },
  {
    q: "Can two teams from the same confederation be drawn into the same group?",
    a: "No, except for Europe (UEFA). FIFA separates confederations so no group contains two teams from the same region, while UEFA's 11–12 qualified teams mean up to two European nations can share a group.",
  },
  {
    q: "Which teams are in the four official seeding pots (Dec 7 FIFA Ranking)?",
    a: "Set by the December 7, 2026 FIFA/Coca-Cola Women's World Ranking: Pot 1 holds host Brazil (#7, Group A Position A1), Spain (#1), England (#2), Germany (#3), USA (#4), Japan (#5), France (#6), and Canada (#8). Pot 2 features Netherlands (#9), Sweden (#10), Denmark, North Korea, Norway, Italy, Australia, and Iceland. Pot 3 contains Republic of Ireland, China PR, South Korea, Colombia, Mexico, Argentina, New Zealand, and Jamaica. Pot 4 holds Philippines, Cameroon, Morocco, Algeria, Malawi, plus 3 placeholders for the Feb 23 – Mar 6, 2027 global play-off winners.",
  },
];

export default function Wwc2027DrawPage() {
  const drawEndDate = new Date(
    new Date(WWC2027_META.drawUtcIso).getTime() + 120 * 60 * 1000,
  )
    .toISOString()
    .replace(".000Z", "Z");

  const drawEventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: "2027 FIFA Women's World Cup Final Draw",
    description:
      "Official Final Draw ceremony assigning the 32 nations (including host Brazil in Group A, Position A1) into eight four-team groups for the 2027 FIFA Women's World Cup.",
    startDate: WWC2027_META.drawUtcIso,
    endDate: drawEndDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url: URL,
    image: [WWC2027_OG_IMAGE.url],
    performer: {
      "@type": "PerformingGroup",
      name: "FIFA",
    },
    location: {
      "@type": "Place",
      name: "Museum of Modern Art (MAM Rio)",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Av. Infante Dom Henrique, 85 — Parque do Flamengo",
        addressLocality: "Rio de Janeiro",
        addressRegion: "RJ",
        postalCode: "20021-140",
        addressCountry: "BR",
      },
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
    mainEntity: DRAW_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(drawEventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcDrawView faqs={DRAW_FAQS} />
    </>
  );
}
