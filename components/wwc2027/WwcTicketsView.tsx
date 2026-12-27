"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import { WwcTripBudgetPlanner } from "@/components/wwc2027/WwcTripBudgetPlanner";
import type { Lang } from "@/lib/i18n";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getWwcTicketsCopy } from "@/lib/wwc2027/ticketsData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

type TicketsVisualMeta = {
  stadiumAlt: string;
  buyersLabel: string;
  eVisaLabel: string;
  visaFreeLabel: string;
  kpiSoldLabel: string;
  kpiSoldVal: string;
  kpiSoldSub: string;
  kpiPriceLabel: string;
  kpiPriceVal: string;
  kpiPriceSub: string;
  kpiPhase3Label: string;
  kpiPhase3Val: string;
  kpiPhase3Sub: string;
  kpiPayLabel: string;
  kpiPayVal: string;
  kpiPaySub: string;
};

const TICKETS_VISUAL_META: Record<Lang, TicketsVisualMeta> = {
  en: {
    stadiumAlt: "Estádio do Maracanã in Rio de Janeiro, host stadium for the Brazil 2027 Opening Match and Final",
    buyersLabel: "Top Buyer Nations (1M+)",
    eVisaLabel: "$80.90 Brazil e-Visa",
    visaFreeLabel: "90-Day Visa-Free",
    kpiSoldLabel: "Tickets Sold",
    kpiSoldVal: "1,097,053",
    kpiSoldSub: "Phase 1 (596.5k) + Visa + Hospitality",
    kpiPriceLabel: "Category 3 Start",
    kpiPriceVal: "BRL 30 (~$5)",
    kpiPriceSub: "BRL 15+ meia-entrada (BR residents)",
    kpiPhase3Label: "Phase 3 & Fan Sections",
    kpiPhase3Val: "Open Now",
    kpiPhase3Sub: "Till Mar 23 · PMA Fan Quota Jan 27",
    kpiPayLabel: "Order Limit & Cards",
    kpiPayVal: "Max 10",
    kpiPaySub: "10/match · 100/home · Visa/MC/PIX",
  },
  tr: {
    stadiumAlt: "2027 Brezilya Açılış ve Final stadyumu Rio de Janeiro Maracanã",
    buyersLabel: "İlk 5 Alıcı Ülke (1M+)",
    eVisaLabel: "80,90 $ e-Vize Gerekli",
    visaFreeLabel: "90 Gün Vizesiz Giriş",
    kpiSoldLabel: "Resmi Satış",
    kpiSoldVal: "1.097.053",
    kpiSoldSub: "1. Aşama (596,5B) + Visa + Hospitality",
    kpiPriceLabel: "3. Kategori Başlangıç",
    kpiPriceVal: "R$ 30 (~5 $)",
    kpiPriceSub: "R$ 15+ meia-entrada (Brezilya ikametli)",
    kpiPhase3Label: "3. Aşama & Milli Tribün",
    kpiPhase3Val: "Şu An Açık",
    kpiPhase3Sub: "23 Mar'a dek (PMA 27 Oca) · Tüm kartlar",
    kpiPayLabel: "Bilet Sınırı ve Ödeme",
    kpiPayVal: "Maks. 10",
    kpiPaySub: "10/maç · 100/hane · Visa/MC/PIX",
  },
  pt: {
    stadiumAlt: "Estádio do Maracanã no Rio de Janeiro, palco da Abertura e Final de 2027",
    buyersLabel: "Maiores Compradores (1M+)",
    eVisaLabel: "e-Visa US$ 80,90",
    visaFreeLabel: "Isento até 90 Dias",
    kpiSoldLabel: "Ingressos Vendidos",
    kpiSoldVal: "1.097.053",
    kpiSoldSub: "Fase 1 (596,5 mil) + Visa + Hospitalidade",
    kpiPriceLabel: "Categoria 3 a Partir de",
    kpiPriceVal: "R$ 30",
    kpiPriceSub: "Meia-entrada R$ 15+ (residentes BR)",
    kpiPhase3Label: "Fase 3 e Torcida PMA",
    kpiPhase3Val: "Aberta Agora",
    kpiPhase3Sub: "Até 23 Mar (PMA 27 Jan) · Cartões/PIX",
    kpiPayLabel: "Limite e Pagamento",
    kpiPayVal: "Até 10",
    kpiPaySub: "10/jogo · 100/família · Visa/MC/PIX",
  },
  es: {
    stadiumAlt: "Estádio do Maracanã en Río de Janeiro, sede del debut y la Final 2027",
    buyersLabel: "Países Líderes (1M+)",
    eVisaLabel: "e-Visa US$ 80,90",
    visaFreeLabel: "Sin Visa hasta 90 Días",
    kpiSoldLabel: "Entradas Vendidas",
    kpiSoldVal: "1.097.053",
    kpiSoldSub: "Fase 1 (596,5k) + Visa + Hospitalidad",
    kpiPriceLabel: "Categoría 3 Desde",
    kpiPriceVal: "BRL 30 (~$5)",
    kpiPriceSub: "Meia-entrada BRL 15+ (residentes BR)",
    kpiPhase3Label: "Fase 3 y PMA",
    kpiPhase3Val: "Abierta",
    kpiPhase3Sub: "Hasta 23 Mar (PMA 27 Ene) · Todas",
    kpiPayLabel: "Límite y Pagos",
    kpiPayVal: "Máx. 10",
    kpiPaySub: "10/partido · 100/hogar · Visa/MC/PIX",
  },
  fr: {
    stadiumAlt: "Estádio do Maracanã à Rio de Janeiro, stade d'ouverture et de la finale 2027",
    buyersLabel: "Top Pays Acheteurs (1M+)",
    eVisaLabel: "e-Visa 80,90 $ US",
    visaFreeLabel: "Sans Visa (90 Jours)",
    kpiSoldLabel: "Billets Vendus",
    kpiSoldVal: "1 097 053",
    kpiSoldSub: "Phase 1 (596,5k) + Visa + Hospitalité",
    kpiPriceLabel: "Catégorie 3 Dès",
    kpiPriceVal: "30 BRL (~5 $)",
    kpiPriceSub: "Demi-tarif 15 BRL+ (résidents BR)",
    kpiPhase3Label: "Phase 3 & PMA",
    kpiPhase3Val: "Ouverte",
    kpiPhase3Sub: "Jusqu'au 23 mars (PMA 27 janv.)",
    kpiPayLabel: "Plafond & Paiements",
    kpiPayVal: "Max 10",
    kpiPaySub: "10/match · 100/foyer · Visa/MC/PIX",
  },
  de: {
    stadiumAlt: "Estádio do Maracanã in Rio de Janeiro, Stadion für Eröffnung und Finale 2027",
    buyersLabel: "Top-Käuferländer (1 Mio.+)",
    eVisaLabel: "80,90 $ e-Visum",
    visaFreeLabel: "90 Tage Visafrei",
    kpiSoldLabel: "Verkaufte Tickets",
    kpiSoldVal: "1.097.053",
    kpiSoldSub: "Phase 1 (596,5k) + Visa + Hospitality",
    kpiPriceLabel: "Kategorie 3 ab",
    kpiPriceVal: "30 BRL (~5 $)",
    kpiPriceSub: "Halbpreis ab 15 BRL (BR-Einwohner)",
    kpiPhase3Label: "Phase 3 & PMA",
    kpiPhase3Val: "Jetzt Offen",
    kpiPhase3Sub: "Bis 23. Mär (PMA 27. Jan) · Alle Karten",
    kpiPayLabel: "Limit & Zahlung",
    kpiPayVal: "Max. 10",
    kpiPaySub: "10/Spiel · 100/Haushalt · Visa/MC/PIX",
  },
  ar: {
    stadiumAlt: "ملعب ماراكانا في ريو دي جانيرو، مستضيف الافتتاح ونهائي 2027",
    buyersLabel: "أكثر الدول شراءً (أكثر من مليون)",
    eVisaLabel: "تأشيرة إلكترونية 80.90$",
    visaFreeLabel: "إعفاء 90 يوماً",
    kpiSoldLabel: "التذاكر المباعة",
    kpiSoldVal: "1,097,053",
    kpiSoldSub: "المرحلة 1 (596.5 ألف) + فيزا + ضيافة",
    kpiPriceLabel: "تبدأ الفئة الثالثة من",
    kpiPriceVal: "30 BRL (~5$)",
    kpiPriceSub: "خصم 15 BRL+ (للمقيمين بالبرازيل)",
    kpiPhase3Label: "المرحلة 3 وPMA",
    kpiPhase3Val: "مفتوح الآن",
    kpiPhase3Sub: "حتى 23 مارس (PMA 27 يناير)",
    kpiPayLabel: "الحد الأقصى والدفع",
    kpiPayVal: "10 تذاكر",
    kpiPaySub: "10 للمباراة / 100 للأسرة · Visa/MC",
  },
  ja: {
    stadiumAlt: "2027年女子W杯の開幕戦・決勝会場エスタジオ・ド・マラカナン",
    buyersLabel: "主要購入国 (100万枚超)",
    eVisaLabel: "電子ビザ $80.90",
    visaFreeLabel: "90日間ビザ免除",
    kpiSoldLabel: "累計販売枚数",
    kpiSoldVal: "1,097,053",
    kpiSoldSub: "第1期 59.6万 + Visa + ホスピタリティ",
    kpiPriceLabel: "カテゴリー3最安",
    kpiPriceVal: "BRL 30 (~$5)",
    kpiPriceSub: "半額BRL 15〜（ブラジル居住者対象）",
    kpiPhase3Label: "第3期・PMA販売",
    kpiPhase3Val: "販売中",
    kpiPhase3Sub: "3/23まで（PMA 1/27）全カード対応",
    kpiPayLabel: "購入上限・決済",
    kpiPayVal: "最大10枚",
    kpiPaySub: "1試合10枚・1世帯100枚 · Visa/MC",
  },
};

type FlagDescriptor = {
  code: string;
  key?: string;
  fallback: string;
};

const EXTRA_COUNTRY_NAMES: Record<string, Record<Lang, string>> = {
  "united-kingdom": {
    en: "United Kingdom",
    tr: "Birleşik Krallık",
    es: "Reino Unido",
    fr: "Royaume-Uni",
    de: "Vereinigtes Königreich",
    pt: "Reino Unido",
    ar: "المملكة المتحدة",
    ja: "イギリス",
  },
  turkey: {
    en: "Turkey",
    tr: "Türkiye",
    es: "Turquía",
    fr: "Turquie",
    de: "Türkei",
    pt: "Turquia",
    ar: "تركيا",
    ja: "トルコ",
  },
};

function localizedFlagName(flag: FlagDescriptor, lang: Lang): string {
  if (flag.key && EXTRA_COUNTRY_NAMES[flag.key]?.[lang]) {
    return EXTRA_COUNTRY_NAMES[flag.key][lang];
  }
  return wwcCountryName(flag.key ?? flag.fallback.toLowerCase(), lang, flag.fallback);
}

const TOP_BUYER_FLAGS: readonly FlagDescriptor[] = [
  { code: "br", key: "brazil", fallback: "Brazil" },
  { code: "us", key: "united-states", fallback: "United States" },
  { code: "gb", key: "united-kingdom", fallback: "United Kingdom" },
  { code: "mx", key: "mexico", fallback: "Mexico" },
  { code: "fr", key: "france", fallback: "France" },
];

const EVISA_FLAGS: readonly FlagDescriptor[] = [
  { code: "us", key: "united-states", fallback: "United States" },
  { code: "ca", key: "canada", fallback: "Canada" },
  { code: "au", key: "australia", fallback: "Australia" },
];

const VISA_FREE_FLAGS: readonly FlagDescriptor[] = [
  { code: "gb", key: "united-kingdom", fallback: "United Kingdom" },
  { code: "es", key: "spain", fallback: "Spain" },
  { code: "fr", key: "france", fallback: "France" },
  { code: "de", key: "germany", fallback: "Germany" },
  { code: "pt", key: "portugal", fallback: "Portugal" },
  { code: "nl", key: "netherlands", fallback: "Netherlands" },
  { code: "se", key: "sweden", fallback: "Sweden" },
  { code: "jp", key: "japan", fallback: "Japan" },
  { code: "tr", key: "turkey", fallback: "Turkey" },
  { code: "ar", key: "argentina", fallback: "Argentina" },
  { code: "mx", key: "mexico", fallback: "Mexico" },
];

export function WwcTicketsView() {
  const { lang } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const tk = getWwcTicketsCopy(lang);
  const vm = TICKETS_VISUAL_META[lang];
  const brazilName = wwcCountryName("brazil", lang, "Brazil");

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub, href: wwcHref("/womens-world-cup-2027") },
    { label: wwc.crumbTickets },
  ];

  const phasesTableVars = {
    "--wwc-col-2": JSON.stringify(tk.colTiming),
    "--wwc-col-3": JSON.stringify(tk.colAccess),
    "--wwc-col-4": JSON.stringify(tk.colDetails),
  } as CSSProperties;

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      {/* Editorial Maracanã Backdrop Hero + 4-Tile KPI Strip */}
      <header className="overflow-hidden rounded-2xl border border-lineStrong bg-surface">
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/wwc2027/stadiums/maracana-rio-de-janeiro.jpg"
              alt={vm.stadiumAlt}
              width={1200}
              height={750}
              className="h-full w-full object-cover object-center opacity-30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  lang === "ar"
                    ? "linear-gradient(252deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.88) 58%, rgba(10,22,40,0.72) 100%)"
                    : "linear-gradient(108deg, rgba(10,22,40,0.97) 0%, rgba(10,22,40,0.88) 58%, rgba(10,22,40,0.72) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 grid gap-6 p-5 sm:p-8 lg:grid-cols-[1.45fr_auto] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Flag code="br" name={brazilName} width={24} height={16} />
                <p className="font-heading text-xs font-extrabold uppercase tracking-[0.2em] text-[#6ee7b7]">
                  {tk.eyebrow}
                </p>
              </div>
              <h1 className="mt-2.5 text-balance font-heading text-3xl font-black uppercase leading-[0.96] tracking-tight text-white sm:text-5xl">
                {tk.h1}
              </h1>
              <p className="mt-3 max-w-[70ch] text-[15px] leading-[1.6] text-slate-200 sm:text-base">
                {tk.lead}
              </p>
            </div>

            <div className="flex flex-col items-start gap-3 lg:items-end">
              <a
                href="https://www.fifa.com/tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full shrink-0 rounded-md bg-accent px-5 py-3 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition hover:opacity-90 sm:w-auto"
              >
                {tk.officialPortalCta}
              </a>
              <div className="rounded-lg border border-white/15 bg-black/35 px-3 py-2 backdrop-blur-sm">
                <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-slate-300 lg:text-end">
                  {vm.buyersLabel}
                </p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  {TOP_BUYER_FLAGS.map((fl) => (
                    <Flag key={fl.code} code={fl.code} name={localizedFlagName(fl, lang)} width={22} height={15} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">{vm.kpiSoldLabel}</p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink tabular-nums sm:text-2xl">
              <span dir="ltr" className="inline-block">{vm.kpiSoldVal}</span>
            </p>
            <p className="mt-1.5 text-[11px] text-faint">{vm.kpiSoldSub}</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">{vm.kpiPriceLabel}</p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink tabular-nums sm:text-2xl">{vm.kpiPriceVal}</p>
            <p className="mt-1.5 text-[11px] text-faint">{vm.kpiPriceSub}</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">{vm.kpiPhase3Label}</p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink tabular-nums sm:text-2xl">{vm.kpiPhase3Val}</p>
            <p className="mt-1.5 text-[11px] text-faint">{vm.kpiPhase3Sub}</p>
          </div>
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">{vm.kpiPayLabel}</p>
            <p className="mt-1 font-heading text-xl font-black leading-none text-ink tabular-nums sm:text-2xl">
              <span dir="ltr" className="inline-block">{vm.kpiPayVal}</span>
            </p>
            <p className="mt-1.5 text-[11px] text-faint">{vm.kpiPaySub}</p>
          </div>
        </div>
      </header>

      {/* Official Portal Disclosure & Direct Link */}
      <section
        aria-label={tk.officialBannerLabel}
        className="mt-7 flex flex-col items-start justify-between gap-4 rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface p-5 sm:flex-row sm:items-center"
      >
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {tk.officialBannerLabel}
            </p>
          </div>
          <p className="mt-1.5 max-w-[74ch] text-sm leading-[1.6] text-muted">
            {tk.officialBannerText}
          </p>
        </div>
        <a
          href="https://www.fifa.com/tickets"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full shrink-0 rounded-md bg-accent px-4 py-2.5 text-center font-heading text-xs font-extrabold tracking-wide text-onAccent transition hover:opacity-90 sm:w-auto"
        >
          {tk.officialPortalCta}
        </a>
      </section>

      {/* Official FIFA Sales Phases — Keyboard-scrollable semantic responsive table */}
      <section aria-labelledby="wwc-tickets-phases-heading" className="mt-9">
        <h2
          id="wwc-tickets-phases-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.phasesHeading}
        </h2>
        <p className="mt-2 max-w-[74ch] text-sm leading-[1.65] text-muted">
          {tk.phasesLead}
        </p>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="wwc-tickets-phases-caption"
          className="wwc-table-wrapper mt-4 rounded-xl border border-line bg-surface"
        >
          <table
            className="wwc-stadiums-table wwc-tickets-table w-full text-start text-sm"
            style={phasesTableVars}
          >
            <caption
              id="wwc-tickets-phases-caption"
              className="border-b border-line bg-surfaceRaised px-4 py-3.5 text-start font-heading text-sm font-extrabold uppercase tracking-wider text-ink"
            >
              {tk.phasesTableCaption}
            </caption>
            <thead>
              <tr className="border-b border-line bg-surfaceRaised font-heading text-xs font-bold uppercase tracking-wider text-faint">
                <th scope="col" className="px-4 py-3 text-start">{tk.colPhase}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colTiming}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colAccess}</th>
                <th scope="col" className="px-4 py-3 text-start">{tk.colDetails}</th>
              </tr>
            </thead>
            <tbody>
              {tk.phases.map((row) => {
                const statusText =
                  row.status === "completed"
                    ? tk.statusCompleted
                    : row.status === "next"
                      ? tk.statusNext
                      : tk.statusUpcoming;
                const badgeClass =
                  row.status === "completed"
                    ? "border-line bg-surfaceRaised wwc-status-ok"
                    : row.status === "next"
                      ? "border-accent/40 bg-accent/10 text-accentText"
                      : "border-line bg-surfaceRaised text-faint";
                return (
                  <tr
                    key={row.id}
                    className={`border-b border-line/60 last:border-0 ${
                      row.status === "next" ? "bg-accent/[0.04]" : ""
                    }`}
                  >
                    <th scope="row" className="px-4 py-3.5 text-start align-top">
                      <span className="block font-heading font-extrabold text-ink">{row.phase}</span>
                      <span
                        className={`mt-1.5 inline-block whitespace-nowrap rounded-full border px-2.5 py-0.5 font-heading text-[10.5px] font-extrabold uppercase tracking-wider ${badgeClass}`}
                      >
                        {statusText}
                      </span>
                    </th>
                    <td className="px-4 py-3.5 align-top font-semibold text-ink">{row.timing}</td>
                    <td className="px-4 py-3.5 align-top text-muted">{row.access}</td>
                    <td className="px-4 py-3.5 align-top text-muted">{row.details}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-xs leading-[1.6] text-faint">{tk.pricingNote}</p>
      </section>

      {/* Buyer Rules */}
      <section aria-labelledby="wwc-tickets-rules-heading" className="mt-9">
        <h2
          id="wwc-tickets-rules-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.rulesHeading}
        </h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {tk.rules.map((item, idx) => (
            <div
              key={item.title}
              className={`rounded-xl border border-line bg-surface p-4 sm:p-5 ${
                idx === tk.rules.length - 1 && tk.rules.length % 2 === 1 ? "md:col-span-2" : ""
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-lineStrong bg-surfaceRaised font-heading text-[11px] font-black text-accentText tabular-nums">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-[1.65] text-muted">{item.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 100% Factual Brazil 3-City Team Flight Route, Distance & Climate Map (placed BELOW Official Sales Phases & Buyer Rules) */}
      <WwcTripBudgetPlanner />

      {/* Brazil Currency (BRL) & Travel Essentials */}
      <section aria-labelledby="wwc-tickets-travel-heading" className="mt-9">
        <h2
          id="wwc-tickets-travel-heading"
          className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.travelHeading}
        </h2>
        <p className="mt-2 max-w-[74ch] text-sm leading-[1.65] text-muted">
          {tk.travelLead}
        </p>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {tk.travelCards.map((card) => (
            <article
              key={card.id}
              className={`flex flex-col justify-between rounded-xl border border-line border-t-2 border-t-lineStrong bg-surface p-4 sm:p-5 ${
                card.id === "evisa-entry" ? "md:col-span-2 lg:col-span-2 border-t-accent" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-widest">
                    {card.badge}
                  </p>
                  <Flag code="br" name={brazilName} width={18} height={12} />
                </div>
                <h3 className="mt-1.5 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.65] text-muted">{card.body}</p>
              </div>

              {card.id === "evisa-entry" && (
                <div className="mt-4 grid gap-2.5 border-t border-line pt-3.5 sm:grid-cols-2">
                  <div className="rounded-lg border border-line bg-surfaceRaised px-3 py-2.5">
                    <p className="font-heading text-[10px] font-bold uppercase tracking-wider text-accentText">
                      {vm.eVisaLabel}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {EVISA_FLAGS.map((fl) => (
                        <Flag key={fl.code} code={fl.code} name={localizedFlagName(fl, lang)} width={22} height={15} />
                      ))}
                    </div>
                  </div>
                  <div className="rounded-lg border border-line bg-surfaceRaised px-3 py-2.5">
                    <p className="wwc-emerald-text font-heading text-[10px] font-bold uppercase tracking-wider">
                      {vm.visaFreeLabel}
                    </p>
                    <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                      {VISA_FREE_FLAGS.map((fl) => (
                        <Flag key={fl.code} code={fl.code} name={localizedFlagName(fl, lang)} width={20} height={14} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2.5">
          <Link
            href={wwcHref("/womens-world-cup-2027/groups")}
            className="rounded-md bg-accent px-4 py-2.5 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {tk.ctaDraw}
          </Link>
          <Link
            href={`${wwcHref("/womens-world-cup-2027/stadiums")}#climate-matrix`}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {tk.ctaStadiums}
          </Link>
          <Link
            href={wwcHref("/womens-world-cup-2027/teams")}
            className="rounded-md border border-lineStrong bg-surface px-4 py-2.5 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {tk.ctaTeams}
          </Link>
        </div>
      </section>

      {/* FAQ — Adjacent native <details> accordions (no headings inside <summary>, no exclusive name) */}
      <section aria-labelledby="wwc-tickets-faq-heading" className="mt-9">
        <h2
          id="wwc-tickets-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {tk.faqHeading}
        </h2>
        <div className="divide-y divide-line rounded-xl border border-line bg-surface">
          {tk.faqs.map((f, idx) => (
            <details key={f.q} open={idx === 0} className="group p-4 sm:p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-heading text-sm font-extrabold uppercase tracking-wide text-ink sm:text-base">
                <span>{f.q}</span>
                <span className="shrink-0 text-accentText transition group-open:rotate-180" aria-hidden="true">▾</span>
              </summary>
              <p className="mt-2 text-sm leading-[1.65] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <WwcLanguageBar basePath="/womens-world-cup-2027/tickets" />
    </div>
  );
}
