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
  WWC2027_UEFA_PLAYOFF_TIES,
  type WwcUefaPlayoffTie,
} from "@/lib/wwc2027/data";
import {
  BRAZIL_HOST_PIN_COORDS,
  BRAZIL_MAP_VIEWBOX,
  BRAZIL_STATE_PATHS,
} from "@/lib/wwc2027/brazilMapPaths";
import { getWwcCopy, wwcCountryName } from "@/lib/wwc2027/i18n";
import { getLocalizedStadiumCopy, getWwcInteractiveCopy } from "@/lib/wwc2027/interactiveI18n";

type DeskCopy = {
  drawClockLabel: string;
  yourTimeLabel: string;
  rioTimeLabel: string;
  followTeamLabel: string;
  followHint: string;
  filterAll: (n: number) => string;
  filterTopPots: (n: number) => string;
  uefaRuleNote: string;
  aggPrefix: (team: string) => string;
  dateOnlyDec5: string;
  potCalcLink: string;
  drawGuideLink: string;
  mapTitle: string;
  mapSub: string;
  venueGuideCta: string;
  seatsWord: string;
  confedTitle: string;
  confedAllLink: string;
  favStatusHost: string;
  favStatusChampion: string;
  favStatusQualified: string;
  favStatusPlayoff: (opp: string, hg: number, ag: number) => string;
  favActionSim: string;
  favActionPlayoff: string;
};

const DESK_COPY: Record<Lang, DeskCopy> = {
  en: {
    drawClockLabel: "Rio Final Draw · Dec 11",
    yourTimeLabel: "Draw (your time)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Follow a team",
    followHint: "Pin your team to highlight play-offs and draw path",
    filterAll: (n) => `All (${n})`,
    filterTopPots: (n) => `Top Seeds (${n})`,
    uefaRuleNote: "8 home-and-away deciders · Top 7 winners (by UEFA qualifying standings) qualify directly; 8th gets a 2nd chance in global play-offs",
    aggPrefix: (t) => `1st leg: ${t}`,
    dateOnlyDec5: "5 Dec · 2nd leg",
    potCalcLink: "Dec 5 Play-Off Scenario Calculator →",
    drawGuideLink: "Dec 11 Draw Guide →",
    mapTitle: "Brazil 8 Host Cities",
    mapSub: "Tap a city",
    venueGuideCta: "Venue guide →",
    seatsWord: "seats",
    confedTitle: "Confederation Slots (22 / 32)",
    confedAllLink: "All 32 slots →",
    favStatusHost: "Host · Locked Group A (A1) · Opener at Maracanã (Jun 24, 2027)",
    favStatusChampion: "Defending champions · Qualified · Projected Pot 1 seed",
    favStatusQualified: "Qualified for Brazil 2027 · Awaits Dec 11 Rio Final Draw",
    favStatusPlayoff: (opp, hg, ag) => `Dec 5 UEFA 2nd leg vs ${opp} · Lead ${hg}–${ag} from 1st leg`,
    favActionSim: "Track in Draw Simulator →",
    favActionPlayoff: "View Dec 5 Tie & Pot Impact →",
  },
  tr: {
    drawClockLabel: "Rio Final Kurası · 11 Aralık",
    yourTimeLabel: "Kura (yerel)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Takımını takip et",
    followHint: "Favori takımını sabitle; play-off ve kura yolunu öne çıkar",
    filterAll: (n) => `Tümü (${n})`,
    filterTopPots: (n) => `Torba 1–2 Etkili (${n})`,
    uefaRuleNote: "8 rövanş · UEFA sıralamasına göre en iyi 7 kazanan doğrudan Brezilya'ya, 8. kazanan elenmeyip kıtalararası play-off'a",
    aggPrefix: (t) => `İlk maç: ${t}`,
    dateOnlyDec5: "5 Ara · 2. Maç",
    potCalcLink: "5 Aralık Torba Hesaplayıcı →",
    drawGuideLink: "11 Aralık Kura Rehberi →",
    mapTitle: "Brezilya 8 Ev Sahibi Şehir",
    mapSub: "Şehir seç",
    venueGuideCta: "Stadyum rehberi →",
    seatsWord: "koltuk",
    confedTitle: "Konfederasyon Kotaları (22 / 32)",
    confedAllLink: "Tüm 32 kontenjan →",
    favStatusHost: "Ev sahibi · A Grubu (A1) sabit · Açılış maçı Maracanã (24 Haz 2027)",
    favStatusChampion: "Son şampiyon · Kesinleşti · 1. Torba seri başı adayı",
    favStatusQualified: "Brezilya 2027 bileti kesinleşti · 11 Aralık Rio kurasını bekliyor",
    favStatusPlayoff: (opp, hg, ag) => `5 Aralık UEFA rövanşı (${opp}) · İlk maçta ${hg}–${ag} önde`,
    favActionSim: "Kura Simülatöründe Takip Et →",
    favActionPlayoff: "5 Aralık Eşleşmesi & Torba Etkisi →",
  },
  es: {
    drawClockLabel: "Sorteo Final Río · 11 Dic",
    yourTimeLabel: "Sorteo (tu hora)",
    rioTimeLabel: "Río (BRT)",
    followTeamLabel: "Sigue a tu selección",
    followHint: "Fija un equipo para destacar su camino al sorteo",
    filterAll: (n) => `Todos (${n})`,
    filterTopPots: (n) => `Impacto Bombo 1–2 (${n})`,
    uefaRuleNote: "8 cruces · Los 7 mejores ganadores clasifican directo; el 8.º va a la repesca",
    aggPrefix: (t) => `Ida: ${t}`,
    dateOnlyDec5: "5 dic · Vuelta",
    potCalcLink: "Calculadora de Bombos 5 Dic →",
    drawGuideLink: "Guía del Sorteo 11 Dic →",
    mapTitle: "8 Sedes en Brasil",
    mapSub: "Elige una sede",
    venueGuideCta: "Guía del estadio →",
    seatsWord: "asientos",
    confedTitle: "Cupos por Confederación (22 / 32)",
    confedAllLink: "Ver 32 plazas →",
    favStatusHost: "Anfitrión · Grupo A (A1) fijo · Debut en Maracaná (24 jun 2027)",
    favStatusChampion: "Vigente campeona · Clasificada · Cabeza de serie Bombo 1",
    favStatusQualified: "Clasificada para Brasil 2027 · Espera el sorteo del 11 dic",
    favStatusPlayoff: (opp, hg, ag) => `Vuelta UEFA 5 dic vs ${opp} · Ventaja ${hg}–${ag} en la ida`,
    favActionSim: "Seguir en el Simulador →",
    favActionPlayoff: "Ver cruce del 5 dic →",
  },
  fr: {
    drawClockLabel: "Tirage Final Rio · 11 Déc",
    yourTimeLabel: "Tirage (heure locale)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Suivre une équipe",
    followHint: "Épinglez une sélection pour suivre son parcours",
    filterAll: (n) => `Tous (${n})`,
    filterTopPots: (n) => `Impact Chapeau 1–2 (${n})`,
    uefaRuleNote: "8 matchs · Les 7 meilleurs vainqueurs qualifiés, le 8e en barrage mondial",
    aggPrefix: (t) => `Aller : ${t}`,
    dateOnlyDec5: "5 déc. · Retour",
    potCalcLink: "Calculateur Chapeaux 5 Déc →",
    drawGuideLink: "Guide du Tirage 11 Déc →",
    mapTitle: "8 Villes Hôtes au Brésil",
    mapSub: "Choisir une ville",
    venueGuideCta: "Guide du stade →",
    seatsWord: "places",
    confedTitle: "Quotas par Confédération (22 / 32)",
    confedAllLink: "Voir les 32 places →",
    favStatusHost: "Pays hôte · Groupe A (A1) · Ouverture au Maracanã (24 juin 2027)",
    favStatusChampion: "Championne en titre · Qualifiée · Tête de série Chapeau 1",
    favStatusQualified: "Qualifiée pour Brésil 2027 · Attend le tirage du 11 déc.",
    favStatusPlayoff: (opp, hg, ag) => `Barrage retour 5 déc. vs ${opp} · Avantage ${hg}–${ag}`,
    favActionSim: "Suivre dans le Simulateur →",
    favActionPlayoff: "Voir le barrage du 5 déc. →",
  },
  de: {
    drawClockLabel: "Endrunden-Auslosung Rio · 11. Dez.",
    yourTimeLabel: "Auslosung (Ortszeit)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Team verfolgen",
    followHint: "Team anpinnen für Play-off- und Auslosungsstatus",
    filterAll: (n) => `Alle (${n})`,
    filterTopPots: (n) => `Topf 1–2 Einfluss (${n})`,
    uefaRuleNote: "8 Duelle · Die 7 besten Sieger direkt zur WM, der 8. ins Play-off-Turnier",
    aggPrefix: (t) => `Hinspiel: ${t}`,
    dateOnlyDec5: "5. Dez. · Rückspiel",
    potCalcLink: "UEFA Topf-Rechner (5. Dez.) →",
    drawGuideLink: "Auslosungs-Guide (11. Dez.) →",
    mapTitle: "8 Spielorte in Brasilien",
    mapSub: "Stadt wählen",
    venueGuideCta: "Stadion-Guide →",
    seatsWord: "Plätze",
    confedTitle: "Startplätze nach Verband (22 / 32)",
    confedAllLink: "Alle 32 Plätze →",
    favStatusHost: "Gastgeber · Gruppe A (A1) fix · Eröffnung im Maracanã (24. Juni 2027)",
    favStatusChampion: "Titelverteidiger · Qualifiziert · Topf 1 gesetzt",
    favStatusQualified: "Für Brasilien 2027 qualifiziert · Wartet auf Auslosung am 11. Dez.",
    favStatusPlayoff: (opp, hg, ag) => `UEFA-Rückspiel 5. Dez. gg. ${opp} · ${hg}–${ag} vorne`,
    favActionSim: "Im Auslosungs-Simulator folgen →",
    favActionPlayoff: "Play-off & Topf-Einfluss ansehen →",
  },
  pt: {
    drawClockLabel: "Sorteio Final Rio · 11 Dez",
    yourTimeLabel: "Sorteio (seu horário)",
    rioTimeLabel: "Rio (BRT)",
    followTeamLabel: "Acompanhe sua seleção",
    followHint: "Fixe uma seleção para destacar jogos e sorteio",
    filterAll: (n) => `Todos (${n})`,
    filterTopPots: (n) => `Impacto Pote 1–2 (${n})`,
    uefaRuleNote: "8 jogos · Os 7 melhores vencedores avançam direto; o 8.º vai à repescagem",
    aggPrefix: (t) => `Ida: ${t}`,
    dateOnlyDec5: "5 dez · Volta",
    potCalcLink: "Calculadora de Potes 5 Dez →",
    drawGuideLink: "Guia do Sorteio 11 Dez →",
    mapTitle: "8 Cidades-Sede no Brasil",
    mapSub: "Escolha a cidade",
    venueGuideCta: "Guia do estádio →",
    seatsWord: "lugares",
    confedTitle: "Vagas por Confederação (22 / 32)",
    confedAllLink: "Todas as 32 vagas →",
    favStatusHost: "País-sede · Grupo A (A1) fixo · Abertura no Maracanã (24 jun 2027)",
    favStatusChampion: "Atual campeã · Classificada · Cabeça de chave Pote 1",
    favStatusQualified: "Classificada para o Brasil 2027 · Aguarda sorteio de 11 dez",
    favStatusPlayoff: (opp, hg, ag) => `Volta UEFA 5 dez vs ${opp} · Vantagem ${hg}–${ag} na ida`,
    favActionSim: "Acompanhar no Simulador →",
    favActionPlayoff: "Ver confronto de 5 dez →",
  },
  ar: {
    drawClockLabel: "قرعة ريو النهائية · 11 ديسمبر",
    yourTimeLabel: "موعد القرعة (توقيتك)",
    rioTimeLabel: "ريو (BRT)",
    followTeamLabel: "تابع منتخبك",
    followHint: "ثبّت منتخبك لمتابعة الملحق ومسار القرعة",
    filterAll: (n) => `الكل (${n})`,
    filterTopPots: (n) => `تأثير التصنيف 1–2 (${n})`,
    uefaRuleNote: "8 مواجهات · يتأهل أفضل 7 فائزين مباشرة، ويذهب الثامن إلى الملحق العالمي",
    aggPrefix: (t) => `الذهاب: ${t}`,
    dateOnlyDec5: "5 ديسمبر · الإياب",
    potCalcLink: "حاسبة تصنيف 5 ديسمبر ←",
    drawGuideLink: "دليل قرعة 11 ديسمبر ←",
    mapTitle: "8 مدن مستضيفة في البرازيل",
    mapSub: "اختر مدينة",
    venueGuideCta: "دليل الملعب ←",
    seatsWord: "مقعد",
    confedTitle: "مقاعد الاتحادات (22 / 32)",
    confedAllLink: "كل المقاعد الـ32 ←",
    favStatusHost: "المستضيف · المجموعة A (A1) · الافتتاح في ماراكانا (24 يونيو 2027)",
    favStatusChampion: "حامل اللقب · متأهل · مرشح للمستوى الأول",
    favStatusQualified: "تأهل إلى البرازيل 2027 · ينتظر قرعة 11 ديسمبر",
    favStatusPlayoff: (opp, hg, ag) => `إياب أوروبا 5 ديسمبر أمام ${opp} · التقدم ${hg}–${ag}`,
    favActionSim: "تابع في محاكي القرعة ←",
    favActionPlayoff: "عرض مواجهة 5 ديسمبر ←",
  },
  ja: {
    drawClockLabel: "リオ本大会抽選会 · 12月11日",
    yourTimeLabel: "抽選開始(現地)",
    rioTimeLabel: "リオ (BRT)",
    followTeamLabel: "注目チームをピン留め",
    followHint: "チームを選ぶとプレーオフと抽選ルートを表示",
    filterAll: (n) => `全試合 (${n})`,
    filterTopPots: (n) => `シード影響 (${n})`,
    uefaRuleNote: "8カード · 上位7勝者が本大会出場、8番目の勝者は大陸間POへ",
    aggPrefix: (t) => `第1戦: ${t}`,
    dateOnlyDec5: "12月5日 · 第2戦",
    potCalcLink: "12月5日 ポット変動計算機 →",
    drawGuideLink: "12月11日 抽選会ガイド →",
    mapTitle: "ブラジル 8開催都市マップ",
    mapSub: "都市を選択",
    venueGuideCta: "スタジアムガイド →",
    seatsWord: "席",
    confedTitle: "大陸別出場枠 (22 / 32)",
    confedAllLink: "全32枠を見る →",
    favStatusHost: "開催国 · グループA(A1)確定 · 開幕戦マラカナン (2027年6月24日)",
    favStatusChampion: "前回王者 · 出場確定 · ポット1最有力",
    favStatusQualified: "ブラジル2027出場確定 · 12月11日リオ抽選会待ち",
    favStatusPlayoff: (opp, hg, ag) => `12月5日 欧州第2戦 vs ${opp} · 第1戦 ${hg}–${ag} リード`,
    favActionSim: "抽選シミュレーターで追跡 →",
    favActionPlayoff: "12月5日の試合とポット影響 →",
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
  if (diff <= 0) return wwc.spotCdExpired;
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
    return "16:30 UTC";
  }
}

function formatTieKickoff(tie: WwcUefaPlayoffTie, tz: string, locale: string, fallbackDate: string): string {
  if (!tie.secondLegUtcIso) return fallbackDate;
  try {
    const dt = new Date(tie.secondLegUtcIso);
    const datePart = new Intl.DateTimeFormat(locale, {
      timeZone: tz,
      day: "numeric",
      month: "short",
    }).format(dt);
    const timePart = isolateArabicOffsets(
      new Intl.DateTimeFormat(locale, {
        timeZone: tz,
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(dt),
      locale,
    );
    return `${datePart} · ${timePart}`;
  } catch {
    return fallbackDate;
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
  const desk = DESK_COPY[lang] ?? DESK_COPY.en;

  const confirmedCount = WWC2027_QUALIFIED_TEAMS.length;
  const pct = Math.round((confirmedCount / WWC2027_META.totalTeams) * 100);
  const featuredStadiums = WWC2027_STADIUMS;

  const [nowMs, setNowMs] = useState<number | null>(null);
  const [tieFilter, setTieFilter] = useState<"all" | "top">("all");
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
    ? formatDrawClock(WWC2027_META.drawUtcIso, activeTz, locale)
    : "16:30 UTC";
  const rioDrawTime = formatDrawClock(WWC2027_META.drawUtcIso, WWC2027_META.hostTimeZone, locale);
  const countdownText = nowMs
    ? formatCompactRemaining(WWC2027_META.drawUtcIso, nowMs, wwc, lang)
    : "Dec 11, 2026 · 1:30 PM BRT";

  const topPotTiesCount = WWC2027_UEFA_PLAYOFF_TIES.filter((t) => t.impactsTopPots).length;
  const visibleTies =
    tieFilter === "top"
      ? WWC2027_UEFA_PLAYOFF_TIES.filter((t) => t.impactsTopPots)
      : WWC2027_UEFA_PLAYOFF_TIES;

  const activeStadium =
    WWC2027_STADIUMS.find((s) => s.slug === selectedSlug) ?? WWC2027_STADIUMS[0];
  const activeStadiumCopy = getLocalizedStadiumCopy(activeStadium.slug, lang, {
    keyMatches: activeStadium.keyMatches,
    description: activeStadium.description,
    womensFootballNote: activeStadium.womensFootballNote,
    climateNote: activeStadium.climateNote,
  });

  // Resolve personalized Favorite Team status bar
  const favOption = FAVORITE_OPTIONS.find((o) => o.key === favoriteKey) ?? FAVORITE_OPTIONS[0];
  const favName = wwcCountryName(favOption.key, lang, favOption.key);
  const favTie = WWC2027_UEFA_PLAYOFF_TIES.find(
    (t) => t.homeKey === favOption.key || t.awayKey === favOption.key,
  );
  let favStatus = desk.favStatusQualified;
  let favHref = "/womens-world-cup-2027/draw#draw-simulator";
  let favAction = desk.favActionSim;
  if (favOption.key === "brazil") {
    favStatus = desk.favStatusHost;
  } else if (favOption.key === "spain") {
    favStatus = desk.favStatusChampion;
  } else if (favTie) {
    const oppKey = favTie.homeKey === favOption.key ? favTie.awayKey : favTie.homeKey;
    const oppName = wwcCountryName(oppKey, lang, favTie.awaySecondLeg);
    favStatus = desk.favStatusPlayoff(oppName, favTie.firstLegHomeGoals, favTie.firstLegAwayGoals);
    favHref = "/womens-world-cup-2027/teams#uefa-playoffs";
    favAction = desk.favActionPlayoff;
  }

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
                href="/womens-world-cup-2027/draw#draw-simulator"
                className="flex items-center justify-center rounded-md bg-accent px-4 py-2.5 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-onAccent transition hover:opacity-90"
              >
                {ui.simDrawCta}
              </Link>
              <Link
                href="/womens-world-cup-2027"
                className="flex items-center justify-center rounded-md border border-lineStrong bg-surfaceRaised px-4 py-2 text-center font-heading text-xs font-extrabold uppercase tracking-wider text-ink transition hover:border-accent"
              >
                {wwc.spotCtaHub} {lang === "ar" ? "←" : "→"}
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
        {/* Left 7 cols — 100% Localized Dec 5 UEFA Play-Offs (All 8 Ties, Local Timezone) */}
        <section
          aria-label={wwc.uefaHeading}
          className="min-w-0 overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-surfaceRaised px-4 py-3 sm:px-5">
            <div>
              <h2 className="font-heading text-xs font-extrabold uppercase tracking-[0.15em] text-ink">
                {ui.uefaWireTitle}
              </h2>
              <p className="mt-0.5 text-[11px] text-muted">{desk.uefaRuleNote}</p>
            </div>
            <div className="flex items-center gap-1 rounded-md border border-line bg-canvas p-0.5">
              <button
                type="button"
                aria-pressed={tieFilter === "all"}
                onClick={() => setTieFilter("all")}
                className={`rounded px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-wider transition ${
                  tieFilter === "all"
                    ? "bg-accent text-onAccent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {desk.filterAll(WWC2027_UEFA_PLAYOFF_TIES.length)}
              </button>
              <button
                type="button"
                aria-pressed={tieFilter === "top"}
                onClick={() => setTieFilter("top")}
                className={`rounded px-2.5 py-1 font-heading text-[10px] font-extrabold uppercase tracking-wider transition ${
                  tieFilter === "top"
                    ? "bg-accent text-onAccent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {desk.filterTopPots(topPotTiesCount)}
              </button>
            </div>
          </div>

          <div className="divide-y divide-line">
            {visibleTies.map((tie) => {
              const hName = wwcCountryName(tie.homeKey, lang, tie.homeSecondLeg);
              const aName = wwcCountryName(tie.awayKey, lang, tie.awaySecondLeg);
              const kickoffText = nowMs
                ? formatTieKickoff(tie, activeTz, locale, desk.dateOnlyDec5)
                : desk.dateOnlyDec5;
              const isPinned = tie.homeKey === favoriteKey || tie.awayKey === favoriteKey;

              return (
                <Link
                  key={tie.id}
                  href="/womens-world-cup-2027/teams#uefa-playoffs"
                  className={`group flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-hover sm:px-5 ${
                    isPinned ? "border-s-2 border-s-accent bg-accent/5" : ""
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="inline-flex items-center gap-1.5 font-heading font-extrabold uppercase tracking-tight text-ink">
                        <Flag code={tie.homeCode} width={20} height={14} />
                        <span>{hName}</span>
                      </span>
                      <span className="text-xs font-semibold text-faint">vs</span>
                      <span className="inline-flex items-center gap-1.5 font-heading font-bold uppercase tracking-tight text-muted">
                        <Flag code={tie.awayCode} width={20} height={14} />
                        <span>{aName}</span>
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs">
                      <span className="font-bold text-accentText tabular-nums">
                        {desk.aggPrefix(hName)}{" "}
                        <span dir={lang === "ar" ? "rtl" : "ltr"} className="inline-block">
                          {tie.firstLegHomeGoals}–{tie.firstLegAwayGoals}
                        </span>
                      </span>
                      {tie.secondLegVenue ? (
                        <>
                          <span className="text-lineStrong" aria-hidden="true">·</span>
                          <span className="text-muted">{tie.secondLegVenue}</span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5 text-end">
                    <span className="rounded bg-surfaceRaised px-2 py-1 text-[11px] font-semibold text-muted tabular-nums">
                      <span dir={lang === "ar" ? "rtl" : "ltr"} className="inline-block">
                        {kickoffText}
                      </span>
                    </span>
                    <span className="text-faint transition group-hover:text-ink" aria-hidden="true">
                      ›
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Honest utility links bar beneath fixtures */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line bg-surfaceRaised/70 px-4 py-2.5 sm:px-5">
            <Link
              href="/womens-world-cup-2027/teams#uefa-playoffs"
              className="font-heading text-xs font-extrabold uppercase tracking-wider text-accentText hover:underline"
            >
              {desk.potCalcLink}
            </Link>
            <Link
              href="/womens-world-cup-2027/draw"
              className="font-heading text-xs font-bold uppercase tracking-wider text-muted hover:text-ink"
            >
              {desk.drawGuideLink}
            </Link>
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
                  const isSelectedState = st.uf === activeStadium.state;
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
                href={`/womens-world-cup-2027/stadiums#${activeStadium.slug}`}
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
                href="/womens-world-cup-2027/teams"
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
                    href="/womens-world-cup-2027/teams"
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
            href="/womens-world-cup-2027/stadiums"
            className="font-heading text-xs font-bold uppercase tracking-wider text-accentText hover:underline"
          >
            {wwc.spotCtaStadiums}
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredStadiums.map((stadium) => (
            <Link
              key={stadium.slug}
              href={`/womens-world-cup-2027/stadiums#${stadium.slug}`}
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
        <nav aria-label="2026 World Cup Vault quick links" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-heading text-xs font-bold uppercase tracking-wider">
          <Link href="/world-cup-2026" className="text-accentText hover:underline">
            2026 Vault
          </Link>
          <Link href="/bracket" className="text-muted transition hover:text-ink">
            Bracket
          </Link>
          <Link href="/groups" className="text-muted transition hover:text-ink">
            Groups
          </Link>
          <Link href="/stats" className="text-muted transition hover:text-ink">
            Stats
          </Link>
          <Link href="/world-cup-2026-teams-by-confederation" className="text-muted transition hover:text-ink">
            48 Teams
          </Link>
        </nav>
      </section>
    </div>
  );
}
