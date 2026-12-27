import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";

const BASE_URL = "https://www.worldcupmatchday.com";

// Single source of truth — drives both the visible list and the FAQPage JSON-LD.
const FAQS: { q: string; a: string }[] = [
  {
    q: "Who won the 2026 FIFA World Cup?",
    a: "Spain won the 2026 FIFA World Cup, defeating Argentina 1–0 after extra time in the Final on 19 July 2026 at New York New Jersey Stadium (MetLife Stadium), with Ferran Torres scoring the winner in the 106th minute. England defeated France 6–4 in the third-place match.",
  },
  {
    q: "When was the 2026 World Cup played?",
    a: "The 2026 FIFA World Cup ran from 11 June to 19 July 2026 — starting with the opening match between Mexico and South Africa at Estadio Azteca in Mexico City and concluding with Spain vs Argentina in the Final at New York New Jersey Stadium (MetLife Stadium).",
  },
  {
    q: "When is the 2027 FIFA Women's World Cup in Brazil?",
    a: "The 2027 FIFA Women's World Cup runs from 24 June to 25 July 2027 across 8 Brazilian host stadiums, opening with Brazil vs. New Zealand on 24 June (16:00 BRT) and concluding with the Final on 25 July at Estádio do Maracanã in Rio de Janeiro. All 8 official Groups A–H (32 teams, 64 matches) were confirmed at the Final Draw on 11 December 2026 at MAM Rio.",
  },
  {
    q: "How many teams have qualified for the 2027 Women's World Cup?",
    a: "Following the 11 December 2026 Final Draw, 29 of the 32 teams are confirmed across Groups A–H — including host Brazil, defending champions Spain, USA, England, Germany, Japan, France, Canada, and debutants Iceland, Algeria, and Malawi. The final 3 spots (A4, D4, and E2) are decided in the single-day FIFA Play-Off Tournament finals on Friday, 26 February 2027 at the Mohammed VI Football Complex in Rabat, Morocco (Venezuela vs. South Africa at 13:00 UTC, Austria vs. El Salvador at 16:30 UTC, and Haiti vs. Ghana at 20:00 UTC).",
  },
  {
    q: "How many teams competed in the 2026 Men's World Cup?",
    a: "48 teams competed, expanded from the 32-team format used from 1998 to 2022. The expansion added 16 additional nations across 12 groups of four teams.",
  },
  {
    q: "Which countries hosted the 2026 World Cup?",
    a: "The United States, Canada, and Mexico — the first Men's World Cup hosted by three nations. The United States hosted matches across 11 of the 16 stadiums, including the Final.",
  },
  {
    q: "Where was the 2026 World Cup final played?",
    a: "New York New Jersey Stadium (MetLife Stadium) in East Rutherford, New Jersey, on 19 July 2026, where Spain beat Argentina 1–0 after extra time.",
  },
  {
    q: "How many matches were played in the 2026 World Cup?",
    a: "104 matches total: 72 group-stage matches (12 groups × 6 matches each) and 32 knockout matches. This compared to 64 matches at the 2022 World Cup in Qatar.",
  },
  {
    q: "How did the 2026 World Cup groups and format work?",
    a: "12 groups (A through L) of 4 teams each. The top 2 from each group advanced automatically to the Round of 32 (24 teams), joined by the 8 best third-placed teams across all groups (32 knockout participants total). From the Round of 32 through the Final, every match was single-leg with extra time and penalties for ties.",
  },
  {
    q: "How did the 8 best third-placed teams qualify in 2026?",
    a: "The 12 third-placed teams (one per group) were ranked by points, then goal difference, then goals scored across their three group matches. The top 8 advanced to the Round of 32, while the bottom 4 were eliminated.",
  },
  {
    q: "What tiebreakers were used in the 2026 group stage?",
    a: "Teams level on points were separated in this order: (1) head-to-head points between the tied teams, (2) head-to-head goal difference, (3) head-to-head goals scored, (4) overall goal difference, (5) overall goals scored, (6) disciplinary record (team conduct score), (7) FIFA/Coca-Cola Men's World Ranking. Head-to-head results came before overall goal difference.",
  },
  {
    q: "Which stadiums hosted 2026 World Cup matches?",
    a: "16 stadiums across the US, Canada and Mexico. US venues: New York New Jersey Stadium (New York/New Jersey), AT&T Stadium (Dallas), Los Angeles Stadium (Los Angeles), San Francisco Bay Area Stadium (San Francisco Bay Area), Mercedes-Benz Stadium (Atlanta), Gillette Stadium (Boston), Arrowhead Stadium (Kansas City), Lincoln Financial Field (Philadelphia), Seattle Stadium (Lumen Field, Seattle), Hard Rock Stadium (Miami), and NRG Stadium (Houston). Canada: BMO Field (Toronto) and BC Place (Vancouver). Mexico: Estadio Azteca (Mexico City), Estadio Akron (Guadalajara) and Estadio BBVA (Monterrey).",
  },
  {
    q: "What happens if a World Cup knockout match ends in a draw?",
    a: "Extra time is played — two additional 15-minute halves. If still level after 30 minutes of extra time, a penalty shootout decides the winner. There is no golden goal. This applies to all knockout rounds including the third-place match.",
  },
  {
    q: "Which nations have won the most Men's World Cup titles?",
    a: "Brazil lead with five titles (1958, 1962, 1970, 1994, 2002), followed by Germany (four — 1954, 1974, 1990, 2014) and Italy (four — 1934, 1938, 1982, 2006), Argentina (three — 1978, 1986, 2022), France (two — 1998, 2018), Spain (two — 2010, 2026), Uruguay (two — 1930, 1950), and England (one — 1966). Spain are the reigning 2026 world champions.",
  },
  {
    q: "Is WorldCupMatchDay affiliated with FIFA?",
    a: "No. WorldCupMatchDay is an independent, fan-made resource and is not affiliated with FIFA, any national football federation, broadcaster or official sponsor. Content is for informational and entertainment purposes only.",
  },
  {
    q: "How accurate is the data on WorldCupMatchDay?",
    a: "WorldCupMatchDay compiles canonical tournament records from documented sports-data providers and official FIFA/confederation reports. When upstream provider coverage was incomplete or contradictory, verified reconciliation and canonical corrections were applied with recorded provenance.",
  },
  {
    q: "How do I see match schedules in my local time?",
    a: "Use the Schedule page and select your timezone, or browse regional timezone pages — including Turkey Time, UK Time, Eastern Time, India Time, Japan Time, Brazil Time and Australia Time. For the 2027 Women's World Cup in Brazil, the Groups & Schedule and Draw hubs display Brasília Time (BRT, UTC-3) alongside automatic local timezone conversions.",
  },
  {
    q: "How many host nations have won the Men's World Cup on home soil?",
    a: "Six: Uruguay (1930), Italy (1934), England (1966), West Germany (1974), Argentina (1978) and France (1998). No host nation has won the Men's World Cup since 1998.",
  },
  {
    q: "How do I report a score or data error?",
    a: "Email worldcupmatchday@proton.me with the match name and the correct information. We review reports and aim to respond promptly. See the Data Sources page for full details on our methodology and correction process.",
  },
];

export const metadata: Metadata = {
  title: "FAQ — World Cup 2026 Archive & 2027 Brazil",
  description:
    "Frequently asked questions about the completed 2026 FIFA World Cup (Spain champions, 104 results, 48-team format) and the 2027 FIFA Women's World Cup in Brazil.",
  alternates: { canonical: `${BASE_URL}/faq` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "FAQ — World Cup 2026 Archive & 2027 Brazil",
    description:
      "Answers to common questions about the completed 2026 FIFA World Cup archive and the 2027 Women's World Cup in Brazil.",
    url: `${BASE_URL}/faq`,
    type: "website",
  },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.a,
    },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />

      <div className="mx-auto max-w-2xl px-4 py-12">
        <p className="mb-2 font-heading text-sm font-bold uppercase tracking-[0.3em] text-accentText">
          2026 Archive &amp; 2027 Brazil
        </p>
        <h1 className="mb-8 font-heading text-3xl font-extrabold uppercase tracking-tight text-ink sm:text-4xl">
          Frequently Asked Questions
        </h1>

        <div className="space-y-3">
          {FAQS.map((f) => (
            <div
              key={f.q}
              className="rounded-xl border border-line bg-surface p-5 transition hover:border-lineStrong"
            >
              <h2 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink sm:text-lg">
                {f.q}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
