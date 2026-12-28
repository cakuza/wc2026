import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcBracketView } from "@/components/wwc2027/WwcBracketView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { WWC2027_KNOCKOUT_FIXTURES, getWwcGroupsPageCopy } from "@/lib/wwc2027/groupsScheduleData";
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
import { getBracketCopy } from "@/lib/wwc2027/scheduleBracketCopy";

const BASE = "https://www.worldcupmatchday.com";
const SECTION_PATH = "/womens-world-cup-2027/bracket" as const;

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

export default async function LocalizedWwc2027BracketPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const wwc = getWwcCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const bc = getBracketCopy(lang);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: localizedWwcHref("/womens-world-cup-2027", lang) },
    { label: wwc.crumbBracket },
  ];

  const pageUrl = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;
  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: lang,
    name: bc.h1,
    url: pageUrl,
    numberOfItems: WWC2027_KNOCKOUT_FIXTURES.length,
    itemListElement: WWC2027_KNOCKOUT_FIXTURES.map((kf, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `#${kf.matchNumber} (${gp.roundLabels[kf.round]}): ${kf.homeCode} vs ${kf.awayCode}`,
      url: `${pageUrl}#match-${kf.matchNumber}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: bc.faqs.map((f) => ({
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
      <WwcBracketView />
    </>
  );
}
