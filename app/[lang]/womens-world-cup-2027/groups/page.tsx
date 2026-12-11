import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { breadcrumbLd } from "@/components/BreadcrumbNav";
import { WwcGroupsView } from "@/components/wwc2027/WwcGroupsView";
import { WWC2027_OG_IMAGE } from "@/lib/seoOg";
import { getOfficialWwcDraw } from "@/lib/wwc2027/drawSimulator";
import { getWwcGroupsPageCopy } from "@/lib/wwc2027/groupsScheduleData";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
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
const SECTION_PATH = "/womens-world-cup-2027/groups" as const;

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

export default async function LocalizedWwc2027GroupsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocalizedLang(lang)) notFound();

  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const gp = getWwcGroupsPageCopy(lang);
  const officialDraw = getOfficialWwcDraw();
  const url = `${BASE}${localizedWwcHref(SECTION_PATH, lang)}`;

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: localizedWwcHref("/womens-world-cup-2027", lang) },
    { label: gp.crumbGroups },
  ];

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    inLanguage: lang,
    name: gp.h1,
    url,
    numberOfItems: officialDraw.groups.length,
    itemListElement: officialDraw.groups.map((grp, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${ui.simGroupLabel(grp.group)}: ${grp.teams
        .map((t) =>
          t.isPlaceholder
            ? t.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix)
            : wwcCountryName(t.key, lang, t.name),
        )
        .join(", ")}`,
      url: `${url}#group-${grp.group.toLowerCase()}`,
    })),
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: gp.faqs.map((f) => ({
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
      <WwcGroupsView />
    </>
  );
}
