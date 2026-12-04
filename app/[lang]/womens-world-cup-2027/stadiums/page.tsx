import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcStadiumsView } from "@/components/wwc2027/WwcStadiumsView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_STADIUMS } from "@/lib/wwc2027/data";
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
const SECTION_PATH = "/womens-world-cup-2027/stadiums" as const;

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

export default async function LocalizedWwc2027StadiumsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const seo = LOCALIZED_WWC_SEO[lang][SECTION_PATH];
  const wwc = getWwcCopy(lang);
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: localizedWwcHref("/womens-world-cup-2027", lang) },
    { label: wwc.crumbStadiums },
  ];

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: seo.title,
    url,
    inLanguage: lang,
    numberOfItems: WWC2027_STADIUMS.length,
    itemListElement: WWC2027_STADIUMS.map((st, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      item: {
        "@type": "StadiumOrArena",
        name: st.name,
        maximumAttendeeCapacity: st.capacity,
        address: {
          "@type": "PostalAddress",
          streetAddress: st.streetAddress,
          addressLocality: st.city,
          addressRegion: st.state,
          postalCode: st.postalCode,
          addressCountry: "BR",
        },
      },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd(breadcrumbs, BASE)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }} />
      <WwcStadiumsView />
    </>
  );
}
