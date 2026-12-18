"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import type { Lang } from "@/lib/i18n";
import { TIMEZONES } from "@/lib/timezones";
import { WWC2027_QUALIFIED_TEAMS } from "@/lib/wwc2027/data";
import { getWwcCopy } from "@/lib/wwc2027/i18n";
import { localizedWwcHref } from "@/lib/wwc2027/multilingualSeo";

type FooterCopy = {
  vault26: string;
  wwc27: string;
  disclaimer: string;
  editorial: string;
  corrections: string;
  dataSources: string;
};

const FOOTER_COPY: Record<Lang, FooterCopy> = {
  en: {
    vault26: "2026 Men's Vault",
    wwc27: "2027 Women's WC Brazil",
    disclaimer: "© 2026 WorldCupMatchDay · Fan-made · Not affiliated with FIFA",
    editorial: "Editorial Policy",
    corrections: "Corrections Policy",
    dataSources: "Data Sources",
  },
  tr: {
    vault26: "2026 Erkekler Arşivi",
    wwc27: "2027 Kadınlar Dünya Kupası Brezilya",
    disclaimer: "© 2026 WorldCupMatchDay · Bağımsız futbol rehberi · FIFA ile bağlantılı değildir",
    editorial: "Yayın Politikası",
    corrections: "Düzeltme Politikası",
    dataSources: "Veri Kaynakları",
  },
  es: {
    vault26: "Archivo Masculino 2026",
    wwc27: "Mundial Femenino 2027 Brasil",
    disclaimer: "© 2026 WorldCupMatchDay · Guía independiente · No afiliado a la FIFA",
    editorial: "Política Editorial",
    corrections: "Política de Correcciones",
    dataSources: "Fuentes",
  },
  fr: {
    vault26: "Archives Hommes 2026",
    wwc27: "Coupe du Monde Féminine 2027 Brésil",
    disclaimer: "© 2026 WorldCupMatchDay · Guide indépendant · Non affilié à la FIFA",
    editorial: "Politique Éditoriale",
    corrections: "Politique de Corrections",
    dataSources: "Sources",
  },
  de: {
    vault26: "WM-Archiv Männer 2026",
    wwc27: "Frauen-WM 2027 Brasilien",
    disclaimer: "© 2026 WorldCupMatchDay · Unabhängiger Guide · Nicht mit der FIFA verbunden",
    editorial: "Redaktionsrichtlinien",
    corrections: "Korrekturrichtlinie",
    dataSources: "Quellen",
  },
  pt: {
    vault26: "Arquivo Masculino 2026",
    wwc27: "Copa Feminina 2027 Brasil",
    disclaimer: "© 2026 WorldCupMatchDay · Guia independente · Não afiliado à FIFA",
    editorial: "Política Editorial",
    corrections: "Política de Correções",
    dataSources: "Fontes",
  },
  ar: {
    vault26: "أرشيف مونديال الرجال 2026",
    wwc27: "كأس العالم للسيدات 2027 البرازيل",
    disclaimer: "© 2026 WorldCupMatchDay · دليل مستقل · غير تابع للفيفا",
    editorial: "السياسة التحريرية",
    corrections: "سياسة التصحيحات",
    dataSources: "المصادر",
  },
  ja: {
    vault26: "2026 男子W杯アーカイブ",
    wwc27: "2027 女子W杯ブラジル",
    disclaimer: "© 2026 WorldCupMatchDay · 独立系ファンサイト · FIFA非公式",
    editorial: "編集方針",
    corrections: "訂正ポリシー",
    dataSources: "データ出典",
  },
};

export function Footer() {
  const { lang, t } = useLang();
  const wwc = getWwcCopy(lang);
  const fc = FOOTER_COPY[lang] ?? FOOTER_COPY.en;

  const GUIDE_LINKS = [
    { href: "/matchday-hub", label: t("nav_matchdayHub") },
    { href: "/world-cup-schedule-local-time", label: t("footer_scheduleByZone") },
    ...TIMEZONES.map((z) => ({ href: `/schedule/${z.slug}`, label: t(`tz_${z.slug}`) })),
  ];

  const WWC_2027_LINKS = [
    { href: localizedWwcHref("/womens-world-cup-2027", lang), label: wwc.crumbHub },
    { href: localizedWwcHref("/womens-world-cup-2027/schedule", lang), label: wwc.subSchedule },
    { href: localizedWwcHref("/womens-world-cup-2027/groups", lang), label: wwc.subGroups },
    { href: localizedWwcHref("/womens-world-cup-2027/bracket", lang), label: wwc.subBracket },
    { href: localizedWwcHref("/womens-world-cup-2027/draw", lang), label: wwc.subDraw },
    { href: localizedWwcHref("/womens-world-cup-2027/teams", lang), label: wwc.subTeams(WWC2027_QUALIFIED_TEAMS.length, 32) },
    { href: localizedWwcHref("/womens-world-cup-2027/stadiums", lang), label: wwc.subStadiums },
    { href: localizedWwcHref("/womens-world-cup-2027/tickets", lang), label: wwc.subTickets },
    { href: localizedWwcHref("/womens-world-cup-2027/how-to-watch", lang), label: wwc.crumbWatch },
    ...(lang === "en"
      ? [{ href: "/womens-world-cup-2027/winners-history", label: "Winners & Finals (1991–2023)" }]
      : []),
  ];

  const VAULT_2026_LINKS = [
    { href: "/world-cup-2026", label: fc.vault26 },
    { href: "/today",    label: t("nav_today")    },
    { href: "/teams",    label: t("nav_teams")    },
    { href: "/groups",   label: t("nav_groups")   },
    { href: "/schedule", label: t("nav_schedule") },
    { href: "/bracket",  label: t("nav_bracket")  },
    { href: "/stats",    label: t("nav_stats")    },
    { href: "/quiz",     label: t("nav_quiz")     },
  ];

  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start sm:justify-between">
          {/* Brand */}
          <div className="flex flex-col items-center gap-2 sm:items-start">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-heading text-lg font-extrabold tracking-tight text-ink">WorldCupMatchDay</span>
              <span className="rounded bg-accent px-1.5 py-0.5 font-heading text-xs font-extrabold leading-none text-onAccent">2026 · 2027</span>
            </Link>
            <p className="font-heading text-sm font-extrabold uppercase tracking-wide text-muted">
              {fc.vault26} &amp; <span className="text-accentText">{fc.wwc27}</span>
            </p>
          </div>

          {/* Edition-separated Nav links (2027 Brazil vs 2026 Men's Vault) */}
          <div className="flex flex-col items-center gap-2.5 sm:items-end">
            <nav aria-label={fc.wwc27} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:justify-end">
              <span className="wwc-emerald-text font-heading text-[10px] font-extrabold uppercase tracking-widest">
                2027:
              </span>
              {WWC_2027_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
            <nav aria-label={fc.vault26} className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 sm:justify-end">
              <span className="font-heading text-[10px] font-extrabold uppercase tracking-widest text-accentText">
                2026:
              </span>
              {VAULT_2026_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:text-ink"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        {/* Popular guides — time-zone schedule landing pages */}
        <div className="mt-6 border-t border-line pt-5">
          <p className="mb-2 text-center font-heading text-[11px] font-extrabold uppercase tracking-widest text-muted sm:text-start">
            {t("footer_tools")}
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 sm:justify-start">
            {GUIDE_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-heading text-xs font-bold uppercase tracking-wide text-muted transition hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-6 border-t border-line pt-5 flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint">
            {fc.disclaimer}
          </p>
          <nav className="flex flex-wrap justify-center gap-x-4 gap-y-1">
            {[
              { href: "/about",   label: t("footer_about")   },
              { href: "/faq",     label: "FAQ"               },
              { href: "/world-cup-2026-data-sources", label: fc.dataSources },
              { href: "/contact", label: t("footer_contact") },
              { href: "/editorial-policy", label: fc.editorial },
              { href: "/corrections-policy", label: fc.corrections },
              { href: "/privacy", label: t("footer_privacy") },
              { href: "/terms",   label: t("footer_terms")   },
            ].map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="font-heading text-[11px] font-bold uppercase tracking-widest text-faint transition hover:text-muted"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
