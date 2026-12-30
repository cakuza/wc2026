"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flag } from "@/components/Flag";
import { useLang } from "@/components/LanguageProvider";
import { useTimezone } from "@/components/TimezoneProvider";
import type { Lang } from "@/lib/i18n";
import {
  WWC2027_CONFEDERATIONS,
  WWC2027_META,
  WWC2027_QUALIFIED_TEAMS,
  WWC2027_STADIUMS,
} from "@/lib/wwc2027/data";
import {
  getOfficialWwcDraw,
  getTeamOfficialGroup,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import {
  BRAZIL_HOST_PIN_COORDS,
  BRAZIL_MAP_VIEWBOX,
  BRAZIL_STATE_PATHS,
} from "@/lib/wwc2027/brazilMapPaths";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getLocalizedStadiumCopy, getVaultHomeCopy, getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";
import { getLocalizedUiMisc } from "@/lib/wwc2027/localizedData";
import { localizedWwcHref, type WwcSectionPath } from "@/lib/wwc2027/multilingualSeo";

type DeskCopy = {
  drawClockLabel: string;
  yourTimeLabel: string;
  rioTimeLabel: string;
  followTeamLabel: string;
  officialGroupsHeading: string;
  officialGroupsSub: string;
  ticketsPresaleBadge: string;
  fullScheduleLink: string;
  potCalcLink: string;
  drawGuideLink: string;
  mapTitle: string;
  mapSub: string;
  venueGuideCta: string;
  seatsWord: string;
  confedTitle: string;
  confedAllLink: string;
  favDrawnStatus: (groupLabel: string, slot: string, opponents: string) => string;
  favActionSim: string;
};

const DESK_COPY: Record<Lang, DeskCopy> = {
  en: {
    drawClockLabel: "Opener · Brazil vs New Zealand (Jun 24)",
    yourTimeLabel: "Kickoff (your time)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Follow a team",
    officialGroupsHeading: "Official Groups A–H · Dec 11 Draw Results",
    officialGroupsSub:
      "Drawn Dec 11 at MAM Rio · Brazil vs New Zealand opens Jun 24 (16:00 BRT) at Maracanã; Sweden vs USA set for Jul 8 in Brasília",
    ticketsPresaleBadge: "1.1M Sold · Phase 3 Tickets →",
    fullScheduleLink: "All 64 Matches & Group Dates →",
    potCalcLink: "All 29/32 Qualified Teams →",
    drawGuideLink: "Full Groups & Knockout Simulator →",
    mapTitle: "Brazil 8 Host Cities",
    mapSub: "Tap a city",
    venueGuideCta: "Venue guide →",
    seatsWord: "seats",
    confedTitle: "Confederation Slots (29 / 32)",
    confedAllLink: "All 32 slots →",
    favDrawnStatus: (grp, slot, opps) => `Official ${grp} (${slot}) · Group opponents: ${opps}`,
    favActionSim: "Simulate Knockout Path →",
  },
  tr: {
    drawClockLabel: "Açılış · Brezilya – Yeni Zelanda (24 Haz)",
    yourTimeLabel: "Başlama (yerel)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Takımını takip et",
    officialGroupsHeading: "Resmi A–H Grupları · 11 Aralık Kura Sonuçları",
    officialGroupsSub:
      "11 Aralık MAM Rio kurası kesinleşti · Açılış: 24 Haz 16:00 BRT Brezilya – Yeni Zelanda (Maracanã); 8 Tem İsveç – ABD (Brasília)",
    ticketsPresaleBadge: "1,1M Satıldı · 3. Aşama Açık →",
    fullScheduleLink: "64 Maçlık Tam Fikstür ve Tarihler →",
    potCalcLink: "Kesinleşen 29/32 Takım →",
    drawGuideLink: "Tüm Gruplar ve Eleme Simülatörü →",
    mapTitle: "Brezilya 8 Ev Sahibi Şehir",
    mapSub: "Şehir seç",
    venueGuideCta: "Stadyum rehberi →",
    seatsWord: "koltuk",
    confedTitle: "Konfederasyon Kotaları (29 / 32)",
    confedAllLink: "Tüm 32 kontenjan →",
    favDrawnStatus: (grp, slot, opps) => `Resmi ${grp} (${slot}) · Grup rakipleri: ${opps}`,
    favActionSim: "Eleme Ağacını Simüle Et →",
  },
  es: {
    drawClockLabel: "Inauguración · Brasil vs Nueva Zelanda (24 Jun)",
    yourTimeLabel: "Inicio (tu hora)",
    rioTimeLabel: "Río (BRT)",
    followTeamLabel: "Sigue a tu selección",
    officialGroupsHeading: "Grupos Oficiales A–H · Sorteo 11 Dic",
    officialGroupsSub:
      "Sorteados el 11 dic en MAM Río · Inauguración: Brasil vs Nueva Zelanda (24 jun, Maracaná); Suecia vs EE. UU. (8 jul, Brasilia)",
    ticketsPresaleBadge: "1,1M Vendidas · Fase 3 Abierta →",
    fullScheduleLink: "Calendario de 64 Partidos y Grupos →",
    potCalcLink: "Las 29/32 Clasificadas →",
    drawGuideLink: "Grupos y Simulador Eliminatorio →",
    mapTitle: "8 Sedes en Brasil",
    mapSub: "Elige una sede",
    venueGuideCta: "Guía del estadio →",
    seatsWord: "asientos",
    confedTitle: "Cupos por Confederación (29 / 32)",
    confedAllLink: "Ver 32 plazas →",
    favDrawnStatus: (grp, slot, opps) => `${grp} oficial (${slot}) · Rivales de grupo: ${opps}`,
    favActionSim: "Simular Cuadro Final →",
  },
  fr: {
    drawClockLabel: "Ouverture · Brésil – Nouvelle-Zélande (24 Juin)",
    yourTimeLabel: "Coup d'envoi (local)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Suivre une équipe",
    officialGroupsHeading: "Groupes Officiels A–H · Tirage du 11 Déc",
    officialGroupsSub:
      "Tirés le 11 déc. au MAM Rio · Ouverture : Brésil – Nouvelle-Zélande (24 juin, Maracanã) ; Suède – États-Unis (8 juil., Brasília)",
    ticketsPresaleBadge: "1,1M Vendus · Phase 3 Ouverte →",
    fullScheduleLink: "Calendrier Complet des 64 Matchs →",
    potCalcLink: "Les 29/32 Qualifiées →",
    drawGuideLink: "Groupes & Simulateur Phase Finale →",
    mapTitle: "8 Villes Hôtes au Brésil",
    mapSub: "Choisir une ville",
    venueGuideCta: "Guide du stade →",
    seatsWord: "places",
    confedTitle: "Quotas par Confédération (29 / 32)",
    confedAllLink: "Voir les 32 places →",
    favDrawnStatus: (grp, slot, opps) => `${grp} officiel (${slot}) · Adversaires : ${opps}`,
    favActionSim: "Simuler le Tableau Final →",
  },
  de: {
    drawClockLabel: "Eröffnung · Brasilien – Neuseeland (24. Juni)",
    yourTimeLabel: "Anstoß (Ortszeit)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Team verfolgen",
    officialGroupsHeading: "Offizielle Gruppen A–H · Auslosung 11. Dez.",
    officialGroupsSub:
      "Am 11. Dez. im MAM Rio gelost · Eröffnung: Brasilien – Neuseeland (24. Juni, Maracanã); Schweden – USA (8. Juli, Brasília)",
    ticketsPresaleBadge: "1,1 Mio. · Phase 3 Offen →",
    fullScheduleLink: "Alle 64 Spiele & Gruppentermine →",
    potCalcLink: "Alle 29/32 Qualifizierten →",
    drawGuideLink: "Gruppen & K.-o.-Simulator →",
    mapTitle: "8 Spielorte in Brasilien",
    mapSub: "Stadt wählen",
    venueGuideCta: "Stadion-Guide →",
    seatsWord: "Plätze",
    confedTitle: "Startplätze nach Verband (29 / 32)",
    confedAllLink: "Alle 32 Plätze →",
    favDrawnStatus: (grp, slot, opps) => `Offiziell ${grp} (${slot}) · Gruppengegner: ${opps}`,
    favActionSim: "K.-o.-Baum simulieren →",
  },
  pt: {
    drawClockLabel: "Abertura · Brasil x Nova Zelândia (24 Jun)",
    yourTimeLabel: "Início (seu horário)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Acompanhe sua seleção",
    officialGroupsHeading: "Grupos Oficiais A–H · Sorteio de 11 Dez",
    officialGroupsSub:
      "Definidos em 11 dez no MAM Rio · Abertura: Brasil x Nova Zelândia (24 jun, 16h BRT, Maracanã); Suécia x EUA (8 jul, Brasília)",
    ticketsPresaleBadge: "1,1M Vendidos · Fase 3 Aberta →",
    fullScheduleLink: "Tabela Completa dos 64 Jogos →",
    potCalcLink: "Todas as 29/32 Classificadas →",
    drawGuideLink: "Grupos e Simulador Mata-Mata →",
    mapTitle: "8 Cidades-Sede no Brasil",
    mapSub: "Escolha a cidade",
    venueGuideCta: "Guia do estádio →",
    seatsWord: "lugares",
    confedTitle: "Vagas por Confederação (29 / 32)",
    confedAllLink: "Todas as 32 vagas →",
    favDrawnStatus: (grp, slot, opps) => `${grp} oficial (${slot}) · Adversárias: ${opps}`,
    favActionSim: "Simular Mata-Mata →",
  },
  ar: {
    drawClockLabel: "الافتتاح · البرازيل ضد نيوزيلندا (24 يونيو)",
    yourTimeLabel: "الانطلاق (توقيتك)",
    rioTimeLabel: "ريو (BRT)",
    followTeamLabel: "تابع منتخبك",
    officialGroupsHeading: "المجموعات الرسمية A–H · نتائج قرعة 11 ديسمبر",
    officialGroupsSub:
      "سُحبت في 11 ديسمبر بمتحف MAM ريو · الافتتاح: البرازيل ضد نيوزيلندا (24 يونيو، ماراكانا)؛ السويد ضد أمريكا (8 يوليو، برازيليا)",
    ticketsPresaleBadge: "1.1 مليون تذكرة · المرحلة 3 مفتوحة ←",
    fullScheduleLink: "جدول المباريات الـ64 الكامل ←",
    potCalcLink: "جميع المنتخبات الـ29 المتأهلة ←",
    drawGuideLink: "المجموعات ومحاكي الأدوار الإقصائية ←",
    mapTitle: "8 مدن مستضيفة في البرازيل",
    mapSub: "اختر مدينة",
    venueGuideCta: "دليل الملعب ←",
    seatsWord: "مقعد",
    confedTitle: "مقاعد الاتحادات (29 / 32)",
    confedAllLink: "كل المقاعد الـ32 ←",
    favDrawnStatus: (grp, slot, opps) => `${grp} رسمياً (${slot}) · المنافسون: ${opps}`,
    favActionSim: "محاكاة الأدوار الإقصائية ←",
  },
  ja: {
    drawClockLabel: "開幕戦 · ブラジル vs ニュージーランド (6月24日)",
    yourTimeLabel: "開始 (現地時間)",
    rioTimeLabel: "リオ (BRT)",
    followTeamLabel: "注目チームをピン留め",
    officialGroupsHeading: "公式グループA–H · 12月11日抽選結果",
    officialGroupsSub:
      "12月11日MAMリオで決定 · 開幕戦ブラジルvsニュージーランド（6月24日マラカナン）、スウェーデンvsアメリカ（7月8日ブラジリア）",
    ticketsPresaleBadge: "109万枚突破 · 第3期販売中 →",
    fullScheduleLink: "全64試合日程＆グループ表 →",
    potCalcLink: "確定29/32カ国一覧 →",
    drawGuideLink: "全グループ＆決勝Tシミュレーター →",
    mapTitle: "ブラジル 8開催都市マップ",
    mapSub: "都市を選択",
    venueGuideCta: "スタジアムガイド →",
    seatsWord: "席",
    confedTitle: "大陸別出場枠 (29 / 32)",
    confedAllLink: "全32枠を見る →",
    favDrawnStatus: (grp, slot, opps) => `${grp} (${slot}) 確定 · 同組対戦国: ${opps}`,
    favActionSim: "決勝トーナメント予測 →",
  },
};

const FAVORITE_OPTIONS = [
  { key: "brazil", code: "br" },
  { key: "spain", code: "es" },
  { key: "united-states", code: "us" },
  { key: "england", code: "gb-eng" },
  { key: "germany", code: "de" },
  { key: "france", code: "fr" },
  { key: "japan", code: "jp" },
  { key: "netherlands", code: "nl" },
  { key: "sweden", code: "se" },
  { key: "canada", code: "ca" },
] as const;

const HOST_STATE_UFS = new Set(["CE", "PE", "BA", "DF", "MG", "RJ", "SP", "RS"]);
const FAV_STORAGE_KEY = "wcmd-fav-2027";

const CITY_CHIP_AR: Record<string, string> = {
  "Rio de Janeiro": "ريو",
  "São Paulo": "ساو باولو",
  "Brasília": "برازيليا",
  "Belo Horizonte": "بيلو هوريزونتي",
  "Fortaleza": "فورتاليزا",
  "Porto Alegre": "بورتو أليغري",
  "Recife": "ريسيفي",
  "Salvador": "سلفادور",
};

function shortCityLabel(city: string, lang: Lang): string {
  if (lang === "ar" && CITY_CHIP_AR[city]) return CITY_CHIP_AR[city];
  if (city === "Rio de Janeiro") return "Rio";
  return city;
}

const CONFED_SHORT_LABELS: Record<string, Record<Lang, string>> = {
  HOST: {
    en: "Host · Brazil",
    tr: "Ev Sahibi · Brezilya",
    es: "Anfitrión · Brasil",
    fr: "Pays hôte · Brésil",
    de: "Gastgeber · Brasilien",
    pt: "País-sede · Brasil",
    ar: "المستضيف · البرازيل",
    ja: "開催国 · ブラジル",
  },
  UEFA: {
    en: "UEFA · Europe",
    tr: "UEFA · Avrupa",
    es: "UEFA · Europa",
    fr: "UEFA · Europe",
    de: "UEFA · Europa",
    pt: "UEFA · Europa",
    ar: "UEFA · أوروبا",
    ja: "UEFA · 欧州",
  },
  CONCACAF: {
    en: "CONCACAF · N. America",
    tr: "CONCACAF · K. Amerika",
    es: "CONCACAF · Norteamérica",
    fr: "CONCACAF · Am. du Nord",
    de: "CONCACAF · Nordamerika",
    pt: "CONCACAF · Am. do Norte",
    ar: "CONCACAF · أمريكا الشمالية",
    ja: "CONCACAF · 北中米",
  },
  AFC: {
    en: "AFC · Asia",
    tr: "AFC · Asya",
    es: "AFC · Asia",
    fr: "AFC · Asie",
    de: "AFC · Asien",
    pt: "AFC · Ásia",
    ar: "AFC · آسيا",
    ja: "AFC · アジア",
  },
  CAF: {
    en: "CAF · Africa",
    tr: "CAF · Afrika",
    es: "CAF · África",
    fr: "CAF · Afrique",
    de: "CAF · Afrika",
    pt: "CAF · África",
    ar: "CAF · أفريقيا",
    ja: "CAF · アフリカ",
  },
  CONMEBOL: {
    en: "CONMEBOL · S. America",
    tr: "CONMEBOL · G. Amerika",
    es: "CONMEBOL · Sudamérica",
    fr: "CONMEBOL · Am. du Sud",
    de: "CONMEBOL · Südamerika",
    pt: "CONMEBOL · Am. do Sul",
    ar: "CONMEBOL · أمريكا الجنوبية",
    ja: "CONMEBOL · 南米",
  },
  OFC: {
    en: "OFC · Oceania",
    tr: "OFC · Okyanusya",
    es: "OFC · Oceanía",
    fr: "OFC · Océanie",
    de: "OFC · Ozeanien",
    pt: "OFC · Oceania",
    ar: "OFC · أوقيانوسيا",
    ja: "OFC · オセアニア",
  },
  PLAYOFF: {
    en: "Global Play-Offs",
    tr: "Kıtalararası Play-Off",
    es: "Repesca Global",
    fr: "Barrages Mondiaux",
    de: "Interkontinental-PO",
    pt: "Repescagem Global",
    ar: "الملحق العالمي",
    ja: "大陸間PO",
  },
};

const SINGULAR_UNITS: Partial<Record<Lang, { d: string; h: string }>> = {
  en: { d: "Day", h: "Hour" },
  es: { d: "Día", h: "Hora" },
  fr: { d: "Jour", h: "Heure" },
  de: { d: "Tag", h: "Std" },
  pt: { d: "Dia", h: "Hora" },
};

function isolateArabicOffsets(text: string, locale: string): string {
  if (!locale.startsWith("ar")) return text;
  return text.replace(/\s*([+\-\u2212]\d+(?::\d+)?)/g, " \u2066$1\u2069");
}

function formatCompactRemaining(
  targetIso: string,
  nowMs: number,
  wwc: ReturnType<typeof getWwcCopy>,
  lang: Lang,
): string {
  const diff = Math.max(0, new Date(targetIso).getTime() - nowMs);
  if (diff <= 0) return wwc.hubCdOpenerExpired;
  const totalMin = Math.floor(diff / 60000);
  const days = Math.floor(totalMin / 1440);
  const hrs = Math.floor((totalMin % 1440) / 60);
  const mins = totalMin % 60;
  const singular = SINGULAR_UNITS[lang];
  const dLabel = days === 1 && singular ? singular.d : wwc.cdDays;
  const hLabel = hrs === 1 && singular ? singular.h : wwc.cdHours;
  return `${days} ${dLabel} · ${hrs} ${hLabel} · ${mins} ${wwc.cdMin}`;
}

function formatDrawClock(utcIso: string, tz: string, locale: string): string {
  try {
    const raw = new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    }).format(new Date(utcIso));
    return isolateArabicOffsets(raw, locale);
  } catch {
    return "19:00 UTC";
  }
}

/**
 * WorldCupMatchDay V4 Tournament Command Desk (2027 FIFA Women's World Cup Brazil).
 * Built on FotMob UCL + Formula 1 + Australian Open UX principles:
 * - Zero fake news-article hero photography (affordance honesty)
 * - Slim F1/AO live countdown + dual-clock strip (User TZ vs Rio BRT)
 * - Unboxed FotMob-style Tournament Identity Masthead + Favorite Team Pin (★)
 * - 65% / 35% calm data workspace: 100% localized Dec 5 UEFA Play-Offs left + interactive Brazil map & quotas right
 * - Honest bottom Host Venue Guides strip (Maracanã appears once with explicit 'Venue guide →' affordance)
 */
export function HomeWwcSpotlight() {
  const { lang, locale } = useLang();
  const { timeZone } = useTimezone();
  const wwc = getWwcCopy(lang);
  const ui = getWwcInteractiveCopy(lang);
  const vault = getVaultHomeCopy(lang);
  const misc = getLocalizedUiMisc(lang);
  const desk = DESK_COPY[lang] ?? DESK_COPY.en;
  const wwcHref = (path: WwcSectionPath) => localizedWwcHref(path, lang);

  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);
  const featuredStadiums = WWC2027_STADIUMS;
  const officialDraw = getOfficialWwcDraw();

  const [nowMs, setNowMs] = useState<number | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<string>("maracana-rio-de-janeiro");
  const [favoriteKey, setFavoriteKey] = useState<string>("brazil");

  useEffect(() => {
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(FAV_STORAGE_KEY);
      if (saved && FAVORITE_OPTIONS.some((o) => o.key === saved)) {
        setFavoriteKey(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleSelectFavorite = (key: string) => {
    setFavoriteKey(key);
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, key);
    } catch {
      // ignore storage errors
    }
  };

  const activeTz = timeZone || "UTC";
  const userDrawTime = nowMs
    ? formatDrawClock(WWC2027_META.openerUtcIso, activeTz, locale)
    : "19:00 UTC";
  const rioDrawTime = formatDrawClock(
    WWC2027_META.openerUtcIso,
    WWC2027_META.hostTimeZone,
    locale,
  );
  const countdownText = nowMs
    ? formatCompactRemaining(WWC2027_META.openerUtcIso, nowMs, wwc, lang)
    : misc.cdOpenerFallback;

  const formatOfficialTeamName = (team: SimTeam) => {
    if (team.isPlaceholder) {
      return team.name.replace("Play-Off Winner", ui.simPlayoffWinnerPrefix);
    }
    if (team.key === "north-korea" && lang === "en") return "North Korea";
    if (team.key === "south-korea" && lang === "en") return "South Korea";
    if (team.key === "north-korea" && lang === "tr") return "Kuzey Kore";
    if (team.key === "south-korea" && lang === "tr") return "Güney Kore";
    return wwcCountryName(team.key, lang, team.name);
  };

  const activeStadium =
    WWC2027_STADIUMS.find((s) => s.slug === selectedSlug) ?? WWC2027_STADIUMS[0];
  const activeStadiumCopy = getLocalizedStadiumCopy(activeStadium.slug, lang, {
    keyMatches: activeStadium.keyMatches,
    description: activeStadium.description,
    womensFootballNote: activeStadium.womensFootballNote,
    climateNote: activeStadium.climateNote,
  });

  // Resolve personalized Favorite Team status bar from Official Dec 11 Groups A–H
  const favOption = FAVORITE_OPTIONS.find((o) => o.key === favoriteKey) ?? FAVORITE_OPTIONS[0];
  const favName = wwcCountryName(favOption.key, lang, favOption.key);
  const favOfficial = getTeamOfficialGroup(favOption.key);
  const favOpponentsText = favOfficial
    ? favOfficial.opponents.map((opp) => formatOfficialTeamName(opp)).join(" · ")
    : "";
  const favStatus = favOfficial
    ? desk.favDrawnStatus(ui.simGroupLabel(favOfficial.group), favOfficial.slot, favOpponentsText)
    : "";
  const favHref = wwcHref("/womens-world-cup-2027/bracket");
  const favAction = desk.favActionSim;

  return (
    <div className="space-y-6">
      {/* Row 0 — Formula 1 / Australian Open Style Live Countdown & Dual-Clock Strip */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-lg border border-line bg-surfaceRaised/80 px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase tracking-[0.14em] text-accentText">
            <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {desk.drawClockLabel}
          </span>
          <span className="text-lineStrong" aria-hidden="true">|</span>
          <span className="font-heading text-sm font-black tracking-tight text-ink tabular-nums">
            {countdownText}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-muted tabular-nums">
          <span>
            <span className="uppercase tracking-wider text-faint">{desk.yourTimeLabel}:</span>{" "}
            <strong className="text-ink">{userDrawTime}</strong>
          </span>
          <span className="text-lineStrong" aria-hidden="true">·</span>
          <span>
            <span className="uppercase tracking-wider text-faint">{desk.rioTimeLabel}:</span>{" "}
            <strong className="text-ink">{rioDrawTime}</strong>
          </span>
        </div>
      </div>

      {/* Row 1 — FotMob UCL Style Unboxed Tournament Identity Masthead (Zero Fake News Photo!) */}
      <section
        aria-labelledby="wwc2027-spotlight-heading"
        className="overflow-hidden rounded-xl border border-lineStrong border-t-2 border-t-accent bg-surface"
      >
        <div className="grid gap-4 p-4 sm:gap-5 sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 font-heading text-[11px] font-extrabold uppercase tracking-[0.16em]">
              <span className="text-accentText">{wwc.spotBadge}</span>
              <span className="text-lineStrong" aria-hidden="true">/</span>
              <span className="wwc-emerald-text inline-flex items-center gap-1.5">
                <Flag code="br" width={18} height={12} />
                {wwc.spotMeta}
              </span>
            </div>

            <h1
              id="wwc2027-spotlight-heading"
              className="mt-2 font-heading text-3xl font-black uppercase leading-[0.95] tracking-tight text-ink sm:text-4xl lg:text-[2.65rem]"
            >
              {wwc.spotTitle}
            </h1>

            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
              {wwc.spotDesc(confirmedCount, WWC2027_META.totalTeams)}
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-4">
            {/* Compact qualification bar */}
            <div className="rounded-lg border border-line bg-surfaceRaised/70 px-3.5 py-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-faint">
                <span>{wwc.spotProgressLabel}</span>
                <span className="font-heading text-xs font-extrabold text-ink tabular-nums">
                  {wwc.spotProgressCount(confirmedCount, WWC2027_META.totalTeams, pct)}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-sm bg-surfaceSubtle">
                <div className="wwc-progress-fill h-full" style={{ width: `${pct}%` }} />
              </div>
            </div>

            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <Link
                href={wwcHref("/womens-world-cup-2027/schedule")}
                className="flex items-center justify-center rounded-md bg-accent px-4 py-2.5 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
              >
                {wwc.crumbSchedule} {lang === "ar" ? "←" : "→"}
              </Link>
              <Link
                href={wwcHref("/womens-world-cup-2027/how-to-watch")}
                className="flex items-center justify-center rounded-md border border-lineStrong bg-surfaceRaised px-4 py-2 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                {wwc.crumbWatch} {lang === "ar" ? "←" : "→"}
              </Link>
            </div>
          </div>
        </div>

        {/* Australian Open Style Personal Favorite Team Pin Bar (Single-row scroll on mobile!) */}
        <div className="border-t border-line bg-surfaceRaised/50 px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <span className="me-1 shrink-0 font-heading text-[11px] font-extrabold uppercase tracking-[0.14em] text-muted">
              ★ {desk.followTeamLabel}:
            </span>
            {FAVORITE_OPTIONS.map((opt) => {
              const selected = opt.key === favoriteKey;
              const label = wwcCountryName(opt.key, lang, opt.key);
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleSelectFavorite(opt.key)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
                    selected
                      ? "border-accent bg-accent/15 text-ink"
                      : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
                  }`}
                >
                  <Flag code={opt.code} width={16} height={11} />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-2.5 flex flex-col gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2.5 text-xs sm:flex-row sm:items-center sm:justify-between sm:gap-2">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-muted">
              <Flag code={favOption.code} width={18} height={12} className="shrink-0" />
              <strong className="shrink-0 font-heading uppercase text-ink">{favName}</strong>
              <span className="text-lineStrong" aria-hidden="true">·</span>
              <span className="leading-snug">{favStatus}</span>
            </span>
            <Link
              href={favHref}
              className="shrink-0 font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText hover:underline"
            >
              {favAction}
            </Link>
          </div>
        </div>
      </section>

      {/* Row 2 — FotMob 65% / 35% Calm Data & Interactive Map Workspace */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left 7 cols — 100% Localized Official Groups A–H Broadcast Grid (All 32 Drawn Slots) */}
        <section
          aria-label={desk.officialGroupsHeading}
          className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-4 py-3 sm:px-5">
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-ink">
                {desk.officialGroupsHeading}
              </h2>
              <p className="mt-0.5 text-[11px] leading-snug text-muted">
                {desk.officialGroupsSub}
              </p>
            </div>
            <Link
              href={wwcHref("/womens-world-cup-2027/tickets")}
              className="shrink-0 rounded-md border border-accent bg-surface px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-wider text-accentText transition hover:bg-accent hover:text-onAccent"
            >
              {desk.ticketsPresaleBadge}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 p-3.5 sm:grid-cols-2 sm:p-4">
            {officialDraw.groups.map((grp) => {
              const hasPinned = grp.teams.some((t) => t.key === favoriteKey);
              const isToughest = grp.group === officialDraw.toughestGroup;

              return (
                <div
                  key={grp.group}
                  className={`rounded-lg border p-2.5 transition ${
                    hasPinned
                      ? "border-accent bg-surfaceRaised/50"
                      : "border-line bg-canvas/40"
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-line pb-1.5">
                    <Link
                      href={`${wwcHref("/womens-world-cup-2027/groups")}#group-${grp.group.toLowerCase()}`}
                      className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
                    >
                      {ui.simGroupLabel(grp.group)}
                    </Link>
                    {isToughest ? (
                      <span className="font-heading text-[9px] font-extrabold uppercase tracking-wider text-accentText">
                        {ui.simToughestBadge}
                      </span>
                    ) : (
                      <span className="font-heading text-[9px] font-bold uppercase tracking-wider text-faint">
                        {ui.simAdvOddsLabel}
                      </span>
                    )}
                  </div>

                  <ol className="mt-1.5 space-y-1 text-xs">
                    {grp.teams.map((team, idx) => {
                      const isFav = team.key === favoriteKey;
                      const odds = grp.advancementOdds[team.key];
                      return (
                        <li
                          key={team.key}
                          className={`flex items-center justify-between gap-1.5 rounded px-1 py-0.5 ${
                            isFav ? "bg-accent/10" : ""
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-1.5">
                            <span className="inline-flex h-4 w-5 shrink-0 items-center justify-center rounded bg-surfaceRaised font-heading text-[9px] font-bold text-faint tabular-nums">
                              {grp.group}
                              {idx + 1}
                            </span>
                            {team.code ? (
                              <Flag code={team.code} width={16} height={11} />
                            ) : (
                              <span className="inline-flex h-3 w-4 shrink-0 items-center justify-center rounded-sm bg-surfaceSubtle font-heading text-[8px] font-bold text-faint">
                                PO
                              </span>
                            )}
                            <span
                              className={`truncate font-heading text-xs uppercase ${
                                isFav ? "font-black text-accentText" : "font-bold text-ink"
                              }`}
                            >
                              {formatOfficialTeamName(team)}
                            </span>
                          </span>
                          <span className="wwc-emerald-text shrink-0 font-heading text-[10px] font-extrabold tabular-nums">
                            {odds}%
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              );
            })}
          </div>

          {/* Tactical & Player Group Preview Guides Strip (1-click crawl & reader access) */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-line bg-surface px-4 py-2.5 sm:px-5">
            <span className="me-1 font-heading text-[10px] font-extrabold uppercase tracking-wider text-muted">
              {lang === "en" ? "Group Tactical & Player Previews:" : "Group Previews (EN):"}
            </span>
            {officialDraw.groups.map((grp) => (
              <Link
                key={`guide-${grp.group}`}
                href={`/womens-world-cup-2027/groups/group-${grp.group.toLowerCase()}`}
                hrefLang={lang !== "en" ? "en" : undefined}
                className="rounded border border-line bg-surfaceRaised px-2 py-0.5 font-heading text-[10px] font-extrabold uppercase tracking-wider text-ink transition hover:border-accent hover:text-accentText"
              >
                Group {grp.group}
              </Link>
            ))}
          </div>

          {/* Honest utility links bar beneath official Groups A–H */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surfaceRaised/70 px-4 py-2.5 sm:px-5">
            <Link
              href={wwcHref("/womens-world-cup-2027/schedule")}
              className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
            >
              {desk.fullScheduleLink}
            </Link>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link
                href={wwcHref("/womens-world-cup-2027/bracket")}
                className="font-heading text-xs font-bold uppercase tracking-wider text-ink hover:text-accentText hover:underline"
              >
                {wwc.crumbBracket} {lang === "ar" ? "←" : "→"}
              </Link>
              <Link
                href={wwcHref("/womens-world-cup-2027/groups")}
                className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
              >
                {wwc.subGroups}
              </Link>
              <Link
                href={wwcHref("/womens-world-cup-2027/teams")}
                className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
              >
                {desk.potCalcLink}
              </Link>
            </div>
          </div>
        </section>

        {/* Right 5 cols — Compact Interactive Brazil Map + Confederation Quota Matrix */}
        <div className="min-w-0 space-y-5 lg:col-span-5">
          {/* Interactive 8-City Brazil Map (Replaces static decorative photo with real interactive utility!) */}
          <section
            aria-label={desk.mapTitle}
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            <div className="flex items-center justify-between border-b border-line bg-surfaceRaised px-4 py-2.5">
              <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-ink">
                {desk.mapTitle}
              </h2>
              <span className="text-[11px] font-medium text-faint">{desk.mapSub}</span>
            </div>

            <div className="bg-surfaceRaised/30 px-4 pt-3 pb-2">
              <svg
                viewBox={BRAZIL_MAP_VIEWBOX}
                role="img"
                aria-label={desk.mapTitle}
                className="mx-auto h-auto w-full max-w-[260px]"
              >
                {BRAZIL_STATE_PATHS.map((st) => {
                  const isNorth = st.region === "north";
                  const isHostState = HOST_STATE_UFS.has(st.uf);
                  const isSelectedState =
                    st.uf === activeStadium.state ||
                    (activeStadium.state === "DF" && st.uf === "GO");
                  const fill = isSelectedState
                    ? "rgb(var(--color-accent) / 0.30)"
                    : isHostState
                      ? "rgb(var(--color-wwc-emerald) / 0.28)"
                      : isNorth
                        ? "rgb(var(--color-surface-subtle) / 0.40)"
                        : "rgb(var(--color-wwc-emerald) / 0.10)";
                  const stroke = isSelectedState
                    ? "rgb(var(--color-accent) / 0.9)"
                    : "rgb(var(--color-line-strong) / 0.7)";
                  return (
                    <path
                      key={st.uf}
                      d={st.d}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelectedState ? 1.5 : 0.75}
                      strokeLinejoin="round"
                    />
                  );
                })}

                {activeStadium.slug !== "maracana-rio-de-janeiro" &&
                BRAZIL_HOST_PIN_COORDS[activeStadium.slug] ? (
                  <line
                    x1={BRAZIL_HOST_PIN_COORDS["maracana-rio-de-janeiro"].x}
                    y1={BRAZIL_HOST_PIN_COORDS["maracana-rio-de-janeiro"].y}
                    x2={BRAZIL_HOST_PIN_COORDS[activeStadium.slug].x}
                    y2={BRAZIL_HOST_PIN_COORDS[activeStadium.slug].y}
                    stroke="rgb(var(--color-accent) / 0.65)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="pointer-events-none"
                  />
                ) : null}

                {WWC2027_STADIUMS.map((st) => {
                  const pt = BRAZIL_HOST_PIN_COORDS[st.slug];
                  if (!pt) return null;
                  const isSel = st.slug === activeStadium.slug;
                  return (
                    <g
                      key={st.slug}
                      role="button"
                      tabIndex={0}
                      aria-label={`${st.city} — ${st.name}`}
                      onClick={() => setSelectedSlug(st.slug)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedSlug(st.slug);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle cx={pt.x} cy={pt.y} r={18} fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSel ? 12 : 9}
                        fill={
                          isSel
                            ? "rgb(var(--color-accent) / 0.28)"
                            : "rgb(var(--color-wwc-emerald) / 0.24)"
                        }
                      />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSel ? 6.5 : 5.2}
                        fill={
                          isSel
                            ? "rgb(var(--color-accent))"
                            : "rgb(var(--color-wwc-emerald))"
                        }
                        stroke="rgb(var(--color-canvas))"
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Symmetric 4×2 clickable 8-city selector grid directly beneath map (zero orphan chips!) */}
              <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {WWC2027_STADIUMS.map((st) => {
                  const isSel = st.slug === activeStadium.slug;
                  return (
                    <button
                      key={st.slug}
                      type="button"
                      aria-pressed={isSel}
                      onClick={() => setSelectedSlug(st.slug)}
                      className={`truncate rounded-md border px-1.5 py-1 text-center font-heading text-[10px] font-bold uppercase tracking-wide transition ${
                        isSel
                          ? "border-accent bg-accent text-onAccent"
                          : "border-line bg-surface text-muted hover:border-lineStrong hover:text-ink"
                      }`}
                    >
                      {shortCityLabel(st.city, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="font-heading text-sm font-extrabold uppercase tracking-tight text-ink">
                  {activeStadium.name}
                </p>
                <p className="text-xs text-muted tabular-nums">
                  {activeStadium.city} · {activeStadium.capacity.toLocaleString(locale)} {desk.seatsWord} ·{" "}
                  {activeStadium.avgTempC}°C
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-muted">
                  {activeStadiumCopy.keyMatches}
                </p>
              </div>
              <Link
                href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${activeStadium.slug}`}
                className="shrink-0 rounded-md border border-lineStrong bg-surfaceRaised px-2.5 py-1.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                {desk.venueGuideCta}
              </Link>
            </div>
          </section>

          {/* Compact Confederation Quotas Matrix */}
          <section
            aria-label={desk.confedTitle}
            className="overflow-hidden rounded-xl border border-line bg-surface"
          >
            <div className="flex items-center justify-between border-b border-line bg-surfaceRaised px-4 py-2.5">
              <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-ink">
                {desk.confedTitle}
              </h2>
              <Link
                href={wwcHref("/womens-world-cup-2027/teams")}
                className="font-heading text-[11px] font-bold uppercase tracking-wider text-accentText hover:underline"
              >
                {desk.confedAllLink}
              </Link>
            </div>
            <div className="grid grid-cols-2 divide-x divide-y divide-line text-xs">
              {WWC2027_CONFEDERATIONS.map((c) => {
                const done = c.pendingCount === 0;
                return (
                  <Link
                    key={c.id}
                    href={wwcHref("/womens-world-cup-2027/teams")}
                    className="flex items-center justify-between px-3.5 py-2.5 transition hover:bg-hover"
                  >
                    <span className="truncate font-heading font-bold uppercase tracking-wide text-muted">
                      {CONFED_SHORT_LABELS[c.id]?.[lang] ?? c.label}
                    </span>
                    <span
                      className={`font-heading text-xs font-extrabold tabular-nums ${
                        done ? "wwc-emerald-text" : "text-ink"
                      }`}
                    >
                      {c.confirmedCount}/{c.totalSlots}
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      {/* Row 3 — Honest Host Stadium Guides (Maracanã appears ONCE, explicit 'Venue guide →' affordance) */}
      <section aria-labelledby="wwc2027-home-stadiums-heading" className="border-t border-line pt-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2
            id="wwc2027-home-stadiums-heading"
            className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-ink"
          >
            {wwc.subStadiums}
          </h2>
          <Link
            href={wwcHref("/womens-world-cup-2027/stadiums")}
            className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {wwc.spotCtaStadiums}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredStadiums.map((stadium) => (
            <Link
              key={stadium.slug}
              href={`${wwcHref("/womens-world-cup-2027/stadiums")}#${stadium.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition hover:border-lineStrong"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-surfaceRaised">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={stadium.image}
                  alt={`${stadium.name}, ${stadium.city}`}
                  width={400}
                  height={250}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-canvas/85 via-transparent to-transparent" aria-hidden="true" />
                <span className="absolute bottom-2 start-2.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-ink">
                  {stadium.city}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <p className="truncate font-heading text-sm font-extrabold uppercase tracking-tight text-ink">
                    {stadium.name}
                  </p>
                  <p className="mt-0.5 text-xs text-muted tabular-nums">
                    {stadium.capacity.toLocaleString(locale)} {desk.seatsWord} · {stadium.avgTempC}°C
                  </p>
                </div>
                <p className="mt-2.5 font-heading text-[11px] font-extrabold uppercase tracking-wider text-accentText group-hover:underline">
                  {desk.venueGuideCta}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {/* Row 4 — Compact Visible 2026 Men's World Cup Vault Bridge (Internal Link & Orientation Clarity) */}
      <section
        aria-label={wwc.spotVaultDivider}
        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surfaceRaised/70 px-4 py-3.5 sm:px-5"
      >
        <div className="min-w-0">
          <p className="font-heading text-[11px] font-extrabold uppercase tracking-[0.16em] text-faint">
            {wwc.spotVaultDivider}
          </p>
        </div>
        <nav aria-label={wwc.spotVaultDivider} className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-heading text-xs font-bold uppercase tracking-wider">
          <Link href="/world-cup-2026" className="text-accentText hover:underline">
            {vault.dirHub}
          </Link>
          <Link href="/bracket" className="text-muted transition hover:text-ink">
            {vault.dirBracket}
          </Link>
          <Link href="/groups" className="text-muted transition hover:text-ink">
            {vault.dirGroups}
          </Link>
          <Link href="/stats" className="text-muted transition hover:text-ink">
            {vault.dirStats}
          </Link>
          <Link href="/world-cup-2026-teams-by-confederation" className="text-muted transition hover:text-ink">
            {vault.link48Teams}
          </Link>
          {lang === "en" && (
            <Link href="/world-cup-iconic-names-and-culture" className="text-muted transition hover:text-ink">
              Iconic Names &amp; Culture
            </Link>
          )}
        </nav>
      </section>
    </div>
  );
}
