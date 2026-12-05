import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcDrawView } from "@/components/wwc2027/WwcDrawView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_META } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import {
  buildWwcAlternates,
  isLocalizedLang,
  LOCALIZED_DRAW_FAQS,
  LOCALIZED_LANGS,
  LOCALIZED_OG_LOCALE,
  LOCALIZED_WWC_KEYWORDS,
  LOCALIZED_WWC_SEO,
  localizedWwcHref,
} from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const SECTION_PATH = "/womens-world-cup-2027/draw" as const;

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

export default async function LocalizedWwc2027DrawPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const seo = LOCALIZED_WWC_SEO[lang][SECTION_PATH];
  const wwc = getWwcCopy(lang);
  const faqs = LOCALIZED_DRAW_FAQS[lang];
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: localizedWwcHref("/womens-world-cup-2027", lang) },
    { label: wwc.crumbDraw },
  ];

  const drawEndDate = new Date(
    new Date(WWC2027_META.drawUtcIso).getTime() + 120 * 60 * 1000,
  )
    .toISOString()
    .replace(".000Z", "Z");

  const drawEventLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: seo.title,
    description: seo.description,
    startDate: WWC2027_META.drawUtcIso,
    endDate: drawEndDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    url,
    inLanguage: lang,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(drawEventLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <WwcDrawView faqs={faqs} />
    </>
  );
}
