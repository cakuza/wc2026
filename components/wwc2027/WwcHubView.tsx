"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flag } from "@/components/Flag";
import { BreadcrumbNav } from "@/components/BreadcrumbNav";
import { useLang } from "@/components/LanguageProvider";
import { WwcCountdown } from "@/components/wwc2027/WwcCountdown";
import { WwcLanguageBar } from "@/components/wwc2027/WwcLanguageBar";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_MILESTONES,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
} from "@/lib/wwc2027/data";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import type { Lang } from "@/lib/i18n";
import { getLocalizedStadiumCopy } from "@/lib/wwc2027/interactiveI18n";
import {
  getLocalizedConfederation,
  getLocalizedMilestone,
  getLocalizedRegionLabel,
  getLocalizedUiMisc,
} from "@/lib/wwc2027/localizedData";
import { extractLangFromPathname, localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

const SCOUTING_HUB_COPY: Record<
  Lang,
  { eyebrow: string; heading: string; lead: string; playoffsCta: string; groupLabel: (g: string) => string }
> = {
  en: {
    eyebrow: "Editorial Desk Previews",
    heading: "Editorial Scouting Guides: Groups A–H & Feb 26 Rabat Play-Offs",
    lead: "In-depth tactical previews covering coaches, key players, availability updates, and advancement projections for all eight Brazil 2027 groups plus the six Rabat play-off finalists.",
    playoffsCta: "Feb 26 Rabat Play-Offs 6-Team Guide →",
    groupLabel: (g) => `Group ${g}`,
  },
  tr: {
    eyebrow: "Editöryal Analiz Rehberleri",
    heading: "Taktik & Oyuncu Rehberleri: A–H Grupları ve 26 Şubat Rabat Play-Off (EN)",
    lead: "Brezilya 2027'deki sekiz grubun tamamı ve Rabat'taki 6 play-off finalisti için teknik direktör, yıldız oyuncu ve ilerleme beklentilerini kapsayan İngilizce analizler.",
    playoffsCta: "26 Şub Rabat Play-Off 6 Takım Rehberi (EN) →",
    groupLabel: (g) => `${g} Grubu`,
  },
  pt: {
    eyebrow: "Guias da Redação",
    heading: "Guias Táticos: Grupos A–H e Repescagem em Rabat (EN)",
    lead: "Análises completas em inglês com técnicos, jogadoras-chave, momento e projeções de classificação para os oito grupos do Brasil 2027 e as seis finalistas de Rabat.",
    playoffsCta: "Guia da Repescagem em Rabat (6 Seleções · EN) →",
    groupLabel: (g) => `Grupo ${g}`,
  },
  es: {
    eyebrow: "Guías de la Redacción",
    heading: "Guías Tácticas: Grupos A–H y Repechaje en Rabat (EN)",
    lead: "Análisis en profundidad en inglés sobre seleccionadores, figuras clave, bajas y pronósticos de los ocho grupos de Brasil 2027 y las seis finalistas de Rabat.",
    playoffsCta: "Guía del Repechaje en Rabat (6 Selecciones · EN) →",
    groupLabel: (g) => `Grupo ${g}`,
  },
  fr: {
    eyebrow: "Analyses de la Rédaction",
    heading: "Guides Tactiques : Groupes A–H et Barrages à Rabat (EN)",
    lead: "Analyses détaillées en anglais sur les sélectionneurs, joueuses clés, états de forme et pronostics des huit groupes de Brésil 2027 et des six finalistes de Rabat.",
    playoffsCta: "Guide des Barrages à Rabat (6 Équipes · EN) →",
    groupLabel: (g) => `Groupe ${g}`,
  },
  de: {
    eyebrow: "Redaktions-Analysen",
    heading: "Scouting-Guides: Gruppen A–H & Rabat-Playoffs am 26. Feb. (EN)",
    lead: "Ausführliche englische Vorschauen zu Trainern, Schlüsselspielerinnen, Formkurven und Weiterkommenschancen für alle acht Gruppen und die sechs Rabat-Finalisten.",
    playoffsCta: "Rabat-Playoffs Guide (6 Teams · EN) →",
    groupLabel: (g) => `Gruppe ${g}`,
  },
  ar: {
    eyebrow: "أدلة هيئة التحرير",
    heading: "الأدلة التكتيكية: المجموعات A–H وملحق الرباط 26 فبراير (EN)",
    lead: "تحليلات مفصلة باللغة الإنجليزية للمدربين وأبرز اللاعبات وتوقعات التأهل للمجموعات الثماني في البرازيل 2027 والمنتخبات الستة في ملحق الرباط.",
    playoffsCta: "دليل ملحق الرباط (6 منتخبات · EN) ←",
    groupLabel: (g) => `المجموعة ${g}`,
  },
  ja: {
    eyebrow: "編集部スカウティング",
    heading: "戦術＆選手ガイド：グループA〜H & 2月26日ラバトPO（EN）",
    lead: "ブラジル2027の全8グループとラバト大陸間プレーオフ決勝6カ国の監督・注目選手・最新コンディション・突破予想を英語で徹底分析。",
    playoffsCta: "ラバトPO 6カ国ガイド（EN）→",
    groupLabel: (g) => `グループ${g}`,
  },
};

const WWC_GROUP_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

export interface WwcFaqItem {
  q: string;
  a: string;
}

export function WwcHubView({ faqs }: { faqs: WwcFaqItem[] }) {
  const { lang, locale } = useLang();
  const pathname = usePathname();
  const routeLang = extractLangFromPathname(pathname);
  const wwcHref = (path: WwcSectionPath) => (routeLang ? localizedWwcHref(path, routeLang) : path);
  const wwc = getWwcCopy(lang);
  const misc = getLocalizedUiMisc(lang);
  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);

  const breadcrumbs = [
    { label: wwc.crumbHome, href: "/" },
    { label: wwc.crumbHub },
  ];

  return (
    <div lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-8 sm:py-10">
      <BreadcrumbNav items={breadcrumbs} />

      {/* Editorial Hero with integrated almanac stats strip */}
      <header className="mb-7 overflow-hidden rounded-lg border border-lineStrong bg-surface">
        <div className="px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Flag code="br" width={24} height={16} />
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {wwc.hubEyebrow}
            </p>
          </div>
          <h1 className="mt-2 text-balance font-heading text-3xl font-black uppercase leading-[0.94] tracking-tight text-ink sm:text-5xl">
            {wwc.hubH1}
          </h1>
          <p className="mt-2.5 max-w-[66ch] text-[15px] leading-[1.6] text-muted sm:text-base">
            {wwc.hubLead(confirmedCount)}
          </p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <Link
              href={wwcHref("/womens-world-cup-2027/schedule")}
              className="rounded-md bg-accent px-3.5 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
            >
              {wwc.crumbSchedule} →
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/bracket")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.crumbBracket} →
            </Link>
            <Link
              href={wwcHref("/womens-world-cup-2027/how-to-watch")}
              className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
            >
              {wwc.crumbWatch} →
            </Link>
            {lang === "en" && (
              <Link
                href="/womens-world-cup-2027/winners-history"
                className="rounded-md border border-lineStrong bg-surfaceRaised px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                Past Winners (1991–2023) →
              </Link>
            )}
          </div>
        </div>

        {/* Integrated 4-column editorial data strip (no card-in-card nesting) */}
        <div className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
          <div className="bg-surfaceRaised px-4 py-3 sm:px-5">
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
              {wwc.statTeams}
            </p>
            <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
              {confirmedCount}
              <span className="text-base font-bold text-faint"> / {WWC2027_META.totalTeams}</span>
            </p>
            <div className="mt-2 h-1 overflow-hidden rounded-sm bg-surfaceSubtle">
              <div className="wwc-progress-fill h-full" style={{ width: `${pct}%` }} />
            </div>
            <p className="mt-1 text-[11px] text-faint">{wwc.statTeamsSub}</p>
          </div>

          {[
            { label: wwc.statFormat, value: "8 × 4", sub: wwc.statFormatSub },
            { label: wwc.statMatches, value: String(WWC2027_META.totalMatches), sub: wwc.statMatchesSub },
            { label: wwc.statVenues, value: String(WWC2027_STADIUMS.length), sub: wwc.statVenuesSub },
          ].map((stat) => (
            <div key={stat.label} className="bg-surfaceRaised px-4 py-3 sm:px-5">
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                {stat.label}
              </p>
              <p className="mt-1 font-heading text-2xl font-black leading-none text-ink tabular-nums sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[11px] text-faint">{stat.sub}</p>
            </div>
          ))}
        </div>
      </header>

      {/* Dual Live Countdowns: Feb 26 Rabat Play-Off Finals & Jun 24 Maracanã Opener */}
      <section aria-label="Tournament Countdowns" className="mb-8 grid gap-4 md:grid-cols-2">
        <WwcCountdown
          dateIso="2027-02-26"
          timeLocal="10:00:00"
          eventTimeZone={WWC2027_META.hostTimeZone}
          utcIso="2027-02-26T13:00:00Z"
          fallbackDateLabel={
            (
              {
                en: "Fri, Feb 26, 2027 · Rabat (13:00 UTC)",
                tr: "26 Şub 2027 Cuma · Rabat (13:00 UTC)",
                pt: "Sex, 26 fev 2027 · Rabat (13:00 UTC)",
                es: "Vie, 26 feb 2027 · Rabat (13:00 UTC)",
                fr: "Ven. 26 fév. 2027 · Rabat (13:00 UTC)",
                de: "Fr., 26. Feb. 2027 · Rabat (13:00 UTC)",
                ar: "الجمعة 26 فبراير 2027 · الرباط (13:00 UTC)",
                ja: "2027年2月26日(金) · ラバト (13:00 UTC)",
              } as const
            )[lang]
          }
          label={
            (
              {
                en: "Rabat Play-Off Finals (Final 3 Spots)",
                tr: "Rabat Play-Off Finalleri (Son 3 Bilet)",
                pt: "Finais da Repescagem em Rabat (3 Vagas)",
                es: "Finales del Repechaje en Rabat (3 Cupos)",
                fr: "Finales des Barrages à Rabat (3 Places)",
                de: "Rabat Playoff-Finals (Letzte 3 Plätze)",
                ar: "نهائيات ملحق الرباط (المقاعد الـ3 الأخيرة)",
                ja: "ラバト大陸間プレーオフ決勝（残り3枠）",
              } as const
            )[lang]
          }
          expiredLabel={
            (
              {
                en: "All 32 Nations Confirmed",
                tr: "32 Takımın Tamamı Kesinleşti",
                pt: "As 32 Seleções Confirmadas",
                es: "Las 32 Selecciones Confirmadas",
                fr: "Les 32 Nations Confirmées",
                de: "Alle 32 Teams bestätigt",
                ar: "اكتمل عقد المنتخبات الـ32",
                ja: "出場全32カ国確定",
              } as const
            )[lang]
          }
        />
        <WwcCountdown
          dateIso={WWC2027_META.openerDateIso}
          timeLocal={WWC2027_META.openerTimeBrt}
          eventTimeZone={WWC2027_META.hostTimeZone}
          utcIso={WWC2027_META.openerUtcIso}
          fallbackDateLabel={misc.cdOpenerFallback}
          label={wwc.hubCdOpenerLabel}
          expiredLabel={wwc.hubCdOpenerExpired}
        />
      </section>

      {/* Format comparison editorial callout (clean top-accent bar, no curved left hook) */}
      <section className="mb-9 rounded-lg border border-line border-t-2 border-t-accent bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl">
            {wwc.hubFormatHeading}
          </h2>
          <Link
            href={wwcHref("/womens-world-cup-2027/groups")}
            className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {wwc.hubFormatLink}
          </Link>
        </div>
        <p className="mt-2 max-w-[70ch] text-sm leading-[1.65] text-muted sm:text-[15px]">
          {wwc.hubFormatBody}
        </p>
      </section>

      {/* Editorial Scouting Guides: Groups A–H & Feb 26 Rabat Play-Offs */}
      <section
        aria-labelledby="wwc-scouting-guides-heading"
        className="mb-9 overflow-hidden rounded-lg border border-lineStrong bg-surface"
      >
        <div className="flex flex-col gap-3 border-b border-line bg-surfaceRaised px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-[0.18em]">
              {SCOUTING_HUB_COPY[lang].eyebrow}
            </p>
            <h2
              id="wwc-scouting-guides-heading"
              className="mt-1 font-heading text-lg font-extrabold uppercase tracking-wide text-ink sm:text-xl"
            >
              {SCOUTING_HUB_COPY[lang].heading}
            </h2>
          </div>
          <Link
            href="/womens-world-cup-2027/playoffs"
            hrefLang={lang === "en" ? undefined : "en"}
            className="shrink-0 rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
          >
            {SCOUTING_HUB_COPY[lang].playoffsCta}
          </Link>
        </div>
        <div className="px-5 py-4">
          <p className="max-w-[74ch] text-sm leading-[1.6] text-muted">
            {SCOUTING_HUB_COPY[lang].lead}
          </p>
          <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {WWC_GROUP_LETTERS.map((g) => (
              <Link
                key={g}
                href={`/womens-world-cup-2027/groups/group-${g.toLowerCase()}`}
                hrefLang={lang === "en" ? undefined : "en"}
                className="rounded-md border border-lineStrong bg-surfaceRaised px-3 py-2 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-accent hover:text-accentText"
              >
                {SCOUTING_HUB_COPY[lang].groupLabel(g)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Qualified teams preview */}
      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
              {wwc.hubConfirmedHeading(confirmedCount, WWC2027_META.totalTeams)}
            </h2>
            <p className="mt-1 text-sm text-faint">{wwc.hubConfirmedSub}</p>
          </div>
          <Link
            href={wwcHref("/womens-world-cup-2027/teams")}
            className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {wwc.hubConfirmedLink}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
          {WWC2027_QUALIFIED_TEAMS.map((team) => {
            const name = wwcCountryName(team.key, lang, team.name);
            const subLabel = team.isHost
              ? wwc.tagHostGroupA
              : team.isDefendingChampion
                ? wwc.tagDefendingChamp
                : team.isDebut
                  ? `${team.confederation} · ${wwc.tagDebut}`
                  : team.key === "united-states"
                    ? wwc.tagFourTime
                    : team.key === "germany"
                      ? wwc.tagTwoTime
                      : team.key === "japan"
                        ? wwc.tag2011Winners
                        : `${getLocalizedRegionLabel(team.regionLabel, lang)} (${team.confederation})`;
            const highlight = team.isHost || team.isDefendingChampion || team.isDebut;

            return (
              <div
                key={team.key}
                className="flex items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2.5 transition hover:border-lineStrong"
              >
                <Flag code={team.code} width={28} height={20} />
                <div className="min-w-0">
                  <p className="truncate font-heading text-sm font-extrabold uppercase tracking-wide text-ink">
                    {name}
                  </p>
                  <p
                    className={`truncate text-[11px] ${
                      team.isHost
                        ? "wwc-emerald-text font-bold"
                        : highlight
                          ? "font-semibold text-accentText"
                          : "text-faint"
                    }`}
                  >
                    {subLabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Key Milestones — single bordered almanac timeline */}
      <section className="mb-10">
        <h2 className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
          {wwc.hubMilestonesHeading}
        </h2>
        <ol className="divide-y divide-line rounded-lg border border-line bg-surface">
          {WWC2027_MILESTONES.map((rawMs, idx) => {
            const ms = getLocalizedMilestone(rawMs, lang);
            return (
              <li
                key={ms.id}
                className="p-4 sm:flex sm:items-baseline sm:gap-6 sm:px-5 sm:py-4"
              >
                <div className="flex items-baseline gap-3 sm:w-64 sm:shrink-0">
                  <span
                    className={`font-heading text-xs font-extrabold tabular-nums ${
                      rawMs.status === "completed"
                        ? "wwc-status-ok"
                        : rawMs.status === "active"
                          ? "text-accentText"
                          : "text-faint"
                    }`}
                  >
                    {rawMs.status === "completed" ? "✓" : String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p
                      className={`font-heading text-xs font-extrabold uppercase tracking-wider ${
                        rawMs.status === "completed" ? "wwc-status-ok" : "text-accentText"
                      }`}
                    >
                      {ms.displayDate}
                    </p>
                    <p className="mt-0.5 text-xs text-faint">{ms.location}</p>
                  </div>
                </div>
                <div className="mt-2 sm:mt-0 sm:flex-1">
                  <h3 className="font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                    {ms.title}
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-muted">{ms.summary}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 8 Host Cities quick cards */}
      <section className="mb-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl">
              {wwc.hubStadiumsHeading}
            </h2>
            <p className="mt-1 text-sm text-faint">{wwc.hubStadiumsSub}</p>
          </div>
          <Link
            href={wwcHref("/womens-world-cup-2027/stadiums")}
            className="rounded-md border border-lineStrong bg-surface px-3.5 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
          >
            {wwc.hubStadiumsLink}
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {WWC2027_STADIUMS.map((st) => {
            const stCopy = getLocalizedStadiumCopy(st.slug, lang, {
              keyMatches: st.keyMatches,
              description: st.description,
              womensFootballNote: st.womensFootballNote,
              climateNote: st.climateNote,
            });
            return (
              <Link
                key={st.slug}
                href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${st.slug}`}
                className="group overflow-hidden rounded-lg border border-line bg-surface transition hover:border-lineStrong"
              >
                <div className="aspect-[16/10] w-full overflow-hidden border-b border-line bg-surfaceRaised">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={st.image}
                    alt={`${st.name}, ${st.city}`}
                    width={800}
                    height={500}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5">
                  <p className="wwc-emerald-text font-heading text-[11px] font-extrabold uppercase tracking-widest">
                    <span lang="pt-BR">{st.city}</span>, {st.state}
                  </p>
                  <h3 className="mt-1 font-heading text-base font-extrabold uppercase tracking-wide text-ink">
                    {st.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-faint tabular-nums">
                    {wwc.hubCapacityLabel} {st.capacity.toLocaleString(locale)}
                  </p>
                  <p className="mt-2 border-t border-line/70 pt-2 text-xs leading-relaxed text-muted">
                    {stCopy.keyMatches}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Remaining slots — single split panel */}
      <section className="mb-10 overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-5 py-3.5">
          <h2 className="font-heading text-lg font-extrabold uppercase tracking-wide text-ink">
            {wwc.hubRemainingHeading}
          </h2>
          <Link
            href={wwcHref("/womens-world-cup-2027/teams")}
            className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {wwc.hubRemainingLink}
          </Link>
        </div>
        {(() => {
          const pendingConfeds = WWC2027_CONFEDERATIONS.filter((c) => c.pendingCount > 0);
          return (
            <div
              className={
                pendingConfeds.length > 1
                  ? "grid divide-y divide-line sm:grid-cols-2 sm:divide-x sm:divide-y-0"
                  : "grid grid-cols-1"
              }
            >
              {pendingConfeds.map((rawC) => {
                const c = getLocalizedConfederation(rawC, lang);
                return (
                  <div key={c.id} className="p-5">
                    <p className="font-heading text-xs font-bold uppercase tracking-widest text-accentText">
                      {c.label} · {c.decisionDateLabel}
                    </p>
                    <p className="mt-1 font-heading text-2xl font-black text-ink">
                      {wwc.hubSpotsRemaining(c.pendingCount)}
                    </p>
                    <p className="mt-1.5 max-w-[74ch] text-xs leading-[1.6] text-muted">{c.details}</p>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </section>

      {/* Official Mascot: Zanara + Tickets & Travel CTA */}
      <section
        aria-labelledby="wwc-hub-mascot-heading"
        className="mb-10 rounded-lg border border-line border-t-2 border-t-accent bg-surface p-5 sm:p-6"
      >
        <div className="grid gap-5 md:grid-cols-[1.35fr_1fr] md:items-center">
          <div>
            <p className="wwc-emerald-text font-heading text-xs font-extrabold uppercase tracking-[0.2em]">
              {wwc.hubMascotEyebrow}
            </p>
            <h2
              id="wwc-hub-mascot-heading"
              className="mt-1.5 font-heading text-xl font-extrabold uppercase tracking-wide text-ink sm:text-2xl"
            >
              {wwc.hubMascotHeading}
            </h2>
            <p className="mt-2 max-w-[64ch] text-sm leading-[1.65] text-muted sm:text-[15px]">
              {wwc.hubMascotBody}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link
                href={wwcHref("/womens-world-cup-2027/tickets")}
                className="rounded-md bg-accent px-4 py-2 font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
              >
                {wwc.hubMascotCtaTickets}
              </Link>
              <a
                href="https://www.fifa.com/tickets"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-lineStrong bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
              >
                FIFA.com/tickets ↗
              </a>
              <Link
                href={wwcHref("/womens-world-cup-2027/groups")}
                className="rounded-md border border-lineStrong bg-surface px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-ink transition hover:border-accent hover:bg-hover"
              >
                {wwc.hubMascotCtaDraw}
              </Link>
              {lang === "en" && (
                <>
                  <Link
                    href="/womens-world-cup-2027/winners-history"
                    className="rounded-md border border-line bg-surfaceRaised px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
                  >
                    Past Champions (1991–2023) →
                  </Link>
                  <Link
                    href="/world-cup-iconic-names-and-culture"
                    className="rounded-md border border-line bg-surfaceRaised px-4 py-2 font-heading text-xs font-bold uppercase tracking-wider text-muted transition hover:border-accent hover:text-ink"
                  >
                    Brazil&apos;s Naming Culture →
                  </Link>
                </>
              )}
            </div>
          </div>

          <dl className="divide-y divide-line rounded-md border border-line bg-surfaceRaised px-4 py-1 text-xs sm:text-sm">
            {wwc.hubMascotFacts.map((fact) => (
              <div key={fact.label} className="py-2.5">
                <dt className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-faint">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQ — Collapsible native accordions */}
      <section aria-labelledby="wwc-hub-faq-heading" className="mb-6">
        <h2
          id="wwc-hub-faq-heading"
          className="mb-4 font-heading text-2xl font-extrabold uppercase tracking-wide text-ink sm:text-3xl"
        >
          {wwc.hubFaqHeading}
        </h2>
        <div className="divide-y divide-line rounded-lg border border-line bg-surface">
          {faqs.map((f, idx) => (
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

      <WwcLanguageBar basePath="/womens-world-cup-2027" />
    </div>
  );
}
