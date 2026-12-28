import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcHowToWatchView } from "@/components/wwc2027/WwcHowToWatchView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { VERIFIED_BROADCASTERS, getWatchPageCopy } from "@/lib/wwc2027/howToWatchData";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import {
  buildWwcAlternates,
  isLocalizedLang,
  LOCALIZED_LANGS,
  LOCALIZED_OG_LOCALE,
  LOCALIZED_WWC_KEYWORDS,
  LOCALIZED_WWC_SEO,
  localizedWwcHref,
} from "@/lib/wwc2027/multilingualSeo";

const BASE = "https://www.worldcupmatchday.com";
const SECTION_PATH = "/womens-world-cup-2027/how-to-watch" as const;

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

export default async function LocalizedWwc2027HowToWatchPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const wwc = getWwcCopy(lang);
  const wc = getWatchPageCopy(lang);
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: localizedWwcHref("/womens-world-cup-2027", lang) },
    { label: wwc.crumbWatch },
  ];

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: lang,
    name: wc.h1,
    url,
    numberOfItems: VERIFIED_BROADCASTERS.length,
    itemListElement: VERIFIED_BROADCASTERS.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${b.territory[lang] ?? b.territory.en}: ${b.broadcasters}`,
      url: `${url}#broadcaster-${b.id}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: wc.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <WwcHowToWatchView />
    </>
  );
}
