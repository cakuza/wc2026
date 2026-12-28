import { DEFAULT_OG_IMAGE } from "@/lib/seoOg";
import type { Metadata } from "next";

const BASE_URL = "https://www.worldcupmatchday.com";
const DESCRIPTION =
  "Privacy policy for WorldCupMatchDay, covering Vercel hosting, Vercel Web Analytics & Speed Insights, browser local storage, and Google AdSense cookies.";

export const metadata: Metadata = {
  title: "Privacy Policy — WorldCupMatchDay",
  description: DESCRIPTION,
  alternates: { canonical: `${BASE_URL}/privacy` },
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: "Privacy Policy — WorldCupMatchDay",
    description: DESCRIPTION,
    url: `${BASE_URL}/privacy`,
    type: "website",
  },
  twitter: {
    images: [DEFAULT_OG_IMAGE.url],
    card: "summary_large_image",
    title: "Privacy Policy — WorldCupMatchDay",
    description: DESCRIPTION,
  },
};

const SECTIONS = [
  {
    heading: "WHO WE ARE",
    body: "WorldCupMatchDay is an independent fan-operated website covering both our complete 2026 FIFA World Cup archive and the upcoming 2027 FIFA Women's World Cup in Brazil. We are not affiliated with FIFA or any national football federation.",
  },
  {
    heading: "DATA WE COLLECT",
    body: "We do not operate user accounts, comment forms, or newsletters, and we do not directly collect personal profile information. Our hosting, analytics, and advertising providers (Vercel and Google AdSense) process standard technical request data such as IP addresses, browser and device metadata, page URLs, cookies, and similar identifiers to deliver pages, measure aggregate usage, and serve advertisements. If you email us directly at worldcupmatchday@proton.me, your email address and message are used solely to respond to your inquiry.",
  },
  {
    heading: "COOKIES & LOCAL STORAGE",
    body: "WorldCupMatchDay stores interface preferences locally in your browser's localStorage (such as light or dark theme, language, edition, and selected timezone) without creating a user profile. In addition, third-party vendors, including Google, use cookies and similar identifiers to serve ads on this site, cap ad frequency, and measure ad performance. Visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland can manage advertising consent choices through the site's Google-certified consent message where applicable.",
  },
  {
    heading: "GOOGLE ADSENSE & PERSONALIZED ADVERTISING",
    body: "WorldCupMatchDay uses Google AdSense to display advertisements. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this website or other websites on the internet. Google's use of advertising cookies enables Google and its partners to serve ads to our visitors based on their visit to WorldCupMatchDay and/or other sites on the internet. You can opt out of personalized advertising by visiting Google Ads Settings at adssettings.google.com (or myadcenter.google.com). Alternatively, you can opt out of third-party vendors' use of cookies for personalized advertising by visiting www.aboutads.info (aboutads.info/choices). For more information on how Google uses information from sites that use its services, visit policies.google.com/technologies/partner-sites.",
  },
  {
    heading: "ANALYTICS",
    body: "WorldCupMatchDay uses Vercel Web Analytics and Vercel Speed Insights on worldcupmatchday.com to measure aggregate page views, outbound reference link clicks, and Core Web Vitals performance. Common ad-click tracking query parameters (such as gclid, fbclid, and msclkid) are stripped before telemetry events are sent, and these analytics tools do not use third-party cross-site tracking cookies.",
  },
  {
    heading: "THIRD-PARTY LINKS",
    body: "Our site contains links to external websites including FIFA.com and football data providers. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any external site you visit.",
  },
  {
    heading: "CHILDREN'S PRIVACY",
    body: "This site is not directed at children under the age of 13 and we do not knowingly collect data from children.",
  },
  {
    heading: "CHANGES TO THIS POLICY",
    body: "We update this privacy policy when our site practices or third-party services change. Any updates will be posted on this page with a revised effective date.",
  },
  {
    heading: "CONTACT",
    body: "If you have any questions about this privacy policy, please contact us at worldcupmatchday@proton.me.",
  },
  {
    heading: "NOTE",
    body: "This page is an operational disclosure about how the site is run and is not legal advice.",
  },
];

export default function PrivacyPage() {
  const sections = SECTIONS;

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <p className="mb-2 font-heading text-sm font-bold tracking-[0.3em] text-accentText">
        LEGAL
      </p>
      <h1 className="mb-2 font-heading text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
        PRIVACY POLICY
      </h1>
      <p className="mb-8 font-heading text-xs font-bold tracking-widest text-faint">
        EFFECTIVE: 28 DECEMBER 2026
      </p>

      <div className="space-y-7">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="mb-2 font-heading text-sm font-extrabold tracking-widest text-ink">
              {s.heading}
            </h2>
            <p className="text-sm leading-relaxed text-muted">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
