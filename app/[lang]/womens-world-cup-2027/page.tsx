import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcHubView } from "@/components/wwc2027/WwcHubView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_META, WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import {
  buildWwcAlternates,
  isLocalizedLang,
  LOCALIZED_HUB_FAQS,
  LOCALIZED_LANGS,
  LOCALIZED_OG_LOCALE,
  LOCALIZED_WWC_KEYWORDS,
  LOCALIZED_WWC_SEO,
  localizedWwcHref,
} from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const SECTION_PATH = "/womens-world-cup-2027" as const;

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALIZED_LANGS.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) return {};
  const seo = LOCALIZED_WWC_SEO[lang][SECTION_PATH];
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  return {
    title: seo.title,
    description: seo.description,
    keywords: LOCALIZED_WWC_KEYWORDS[lang],
    alternates: buildWwcAlternates(SECTION_PATH, lang),
    openGraph: {
      images: [WWC2027_OG_IMAGE],
      title: seo.title,
      description: seo.description,
      url,
      locale: LOCALIZED_OG_LOCALE[lang],
      type: "website",
    },
    twitter: {
      images: [WWC2027_OG_IMAGE.url],
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
  };
}

export default async function LocalizedWwc2027HubPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const seo = LOCALIZED_WWC_SEO[lang][SECTION_PATH];
  const wwc = getWwcCopy(lang);
  const faqs = LOCALIZED_HUB_FAQS[lang];
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub },
  ];

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: seo.title,
    url,
    description: seo.description,
    inLanguage: lang,
  };

  const eventLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: "2027 FIFA Women's World Cup",
    description: seo.description,
    startDate: WWC2027_META.startDateIso,
    endDate: WWC2027_META.endDateIso,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    sport: "Soccer",
    url,
    inLanguage: lang,
    image: [WWC2027_OG_IMAGE.url],
    performer: WWC2027_QUALIFIED_TEAMS.map((team) => ({
      "@type": "SportsTeam",
      name: wwcCountryName(team.key, lang, team.name),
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
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({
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
      <WwcHubView faqs={faqs} />
    </>
  );
}
