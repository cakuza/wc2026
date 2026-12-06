import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";
import { AboutContent } from "@/components/AboutContent";

const BASE_URL = "https://www.worldcupmatchday.com";

export const metadata: Metadata = {
  title: "About — 2027 Women's World Cup & 2026 Vault",
  description:
    "WorldCupMatchDay is an independent, fan-made guide covering the 2027 FIFA Women's World Cup in Brazil and the complete 2026 FIFA World Cup archive. Not affiliated with FIFA.",
  alternates: { canonical: `${BASE_URL}/about` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "About — 2027 Women's World Cup & 2026 Vault",
    description:
      "An independent, fan-made guide to the 2027 FIFA Women's World Cup in Brazil and the complete 2026 World Cup archive. Not affiliated with FIFA.",
    url: `${BASE_URL}/about`,
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
