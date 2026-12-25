import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcDrawView } from "@/components/wwc2027/WwcDrawView";
import { buildWwcAlternates } from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const URL = `${BASE}/womens-world-cup-2027/draw`;

export const metadata: Metadata = {
  title: "2027 Women's World Cup Draw: Official Pots & Time",
  description:
    "Official Dec 11 MAM Rio Draw results: Groups A–H confirmed (Brazil vs New Zealand Jun 24 opener, Spain in C, England in B, USA vs Sweden in H) + knockout simulator.",
  keywords: [
    "2027 Women's World Cup draw",
    "2027 Women's World Cup groups",
    "Women's World Cup 2027 draw results",
    "Women's World Cup 2027 official pots",
    "2027 Women's World Cup draw simulator",
    "Brazil vs New Zealand June 24 2027",
    "USA Sweden Women's World Cup Group H",
  ],
  alternates: buildWwcAlternates("/womens-world-cup-2027/draw", "en"),
  openGraph: {
    images: [WWC2027_OG_IMAGE],
    title: "2027 Women's World Cup Draw — Official Groups A–H, Pots & Knockout Simulator",
    description:
      "Official Dec 11 MAM Rio Final Draw results: complete Groups A–H (Brazil vs New Zealand opener, Spain, England, Germany, France, Japan, Canada, USA vs Sweden) & bracket simulator.",
    url: URL,
    type: "website",
  },
  twitter: {
    images: [WWC2027_OG_IMAGE.url],
    card: "summary_large_image",
    title: "2027 Women's World Cup Draw: Official Pots & Time",
    description:
      "Official Groups A–H confirmed in Rio on Dec 11: Brazil open vs New Zealand (Jun 24), USA meet Sweden in Group H (Jul 8), Spain lead Group C. Run the knockout simulator.",
  },
};

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "2027 Women's World Cup", href: "/womens-world-cup-2027" },
  { label: "Final Draw" },
];

const DRAW_FAQS = [
  {
    q: "What are the official 2027 FIFA Women's World Cup groups (Groups A–H)?",
    a: "Drawn on December 11, 2026 at MAM Rio: Group A: Brazil, New Zealand, North Korea, Play-Off Path 1 (Austria/El Salvador). Group B: England, Morocco, Colombia, Denmark. Group C: Spain, Australia, Malawi, Argentina. Group D: Canada, China PR, Italy, Play-Off Path 2 (Venezuela/South Africa). Group E: Germany, Play-Off Path 3 (Haiti/Ghana), South Korea, Norway. Group F: France, Iceland, Cameroon, Jamaica. Group G: Japan, Mexico, Netherlands, Algeria. Group H: United States, Philippines, Republic of Ireland, Sweden.",
  },
  {
    q: "Who plays in the 2027 Women's World Cup opening match and key group fixtures?",
    a: "Hosts Brazil (A1) face New Zealand (A2) in the official opening match on Thursday, June 24, 2027 at 16:00 BRT at Estádio do Maracanã in Rio de Janeiro, before playing North Korea on June 29 in São Paulo and Play-Off Path 1 on July 4 in Brasília. In Group H, the United States and Sweden meet for a record eighth Women's World Cup match on July 8, 2027 at Estádio Nacional Mané Garrincha in Brasília.",
  },
  {
    q: "When did the 2027 Women's World Cup Final Draw take place and where can I watch the replay?",
    a: "The Final Draw took place on Friday, December 11, 2026 at 1:30 PM BRT (11:30 AM ET / 4:30 PM GMT) at the Museum of Modern Art (MAM Rio) in Rio de Janeiro, hosted by Julie Ertz and Dame Sarai Bareman. Replays and highlights are available free worldwide on FIFA+, with US broadcast coverage on Netflix and Australian coverage on Network 10 and Paramount+.",
  },
  {
    q: "Can two teams from the same confederation be in the same group?",
    a: "No, except for Europe (UEFA). FIFA separates confederations so no group holds more than one team from AFC, CAF, CONCACAF, CONMEBOL, or OFC, while UEFA can place up to two European nations in a single group (as in Groups B, E, F, and H).",
  },
  {
    q: "Which teams were in the four official seeding pots and when do ticket sales reopen?",
    a: "Seeded by the December 7, 2026 FIFA Women's World Ranking: Pot 1 held Brazil (#7, A1), Spain (#1), England (#2), Germany (#3), USA (#4), Japan (#5), France (#6), and Canada (#8); Pot 2 held Netherlands, Sweden, Denmark, North Korea, Norway, Italy, Australia, and Iceland; Pot 3 held Republic of Ireland, China PR, South Korea, Colombia, Mexico, Argentina, New Zealand, and Jamaica; Pot 4 held Philippines, Cameroon, Morocco, Algeria, Malawi, plus the 3 global play-off paths decided on Friday, February 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco. Following 1,097,053 seats sold, Phase 3 General Public Sales (through March 23, 2027) and PMA Supporter Tickets (through January 27, 2027) are open on FIFA.com/tickets starting at BRL 30 (~$5 USD).",
  },
  {
    q: "What is the 2027 Women's World Cup Inter-Confederation Play-Off schedule in Rabat?",
    a: "FIFA confirmed that all three single-leg final play-offs take place as a triple-header on Friday, February 26, 2027 at the Mohammed VI Football Complex in Rabat, Morocco (Rabat is on UTC+0): Venezuela vs. South Africa at 13:00 local / 08:00 ET on Pitch 3 (winner enters Group D, D4); Austria vs. El Salvador at 16:30 local / 11:30 ET on Pitch 2 (winner enters Group A, A4); and Haiti vs. Ghana at 20:00 local / 15:00 ET on Pitch 3 (winner enters Group E, E2).",
  },
];

export default function Wwc2027DrawPage() {
  const webPageLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "2027 FIFA Women's World Cup Final Draw — Official Groups A–H & Knockout Simulator",
    description:
      "Official December 11, 2026 MAM Rio Final Draw results (Groups A–H), seeding pots 1–4, confederation rules, Brazil vs. New Zealand opening match details, and interactive knockout simulator.",
    url: URL,
    inLanguage: "en",
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: WWC2027_OG_IMAGE.url,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcDrawView faqs={DRAW_FAQS} />
    </>
  );
}
