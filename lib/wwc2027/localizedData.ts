import type { Lang } from "@/lib/i18n";
import type {
  WwcConfederation,
  WwcConfederationAllocation,
  WwcMilestone,
} from "@/lib/wwc2027/data";
import type { LocalizedLang } from "@/lib/wwc2027/multilingualSeo";

export interface LocalizedUiMisc {
  languagesLabel: string;
  groupsBoardJump: string;
  cdDrawFallback: string;
  cdOpenerFallback: string;
  flightDuration: (hours: number, mins: number) => string;
  playoffFinalPhaseTag: string;
  eighthUefaWinnerLabel: string;
  dec5Short: string;
  dec5Full: string;
}

const UI_MISC: Record<Lang, LocalizedUiMisc> = {
  en: {
    languagesLabel: "Languages:",
    groupsBoardJump: "↑ Groups A–H Board",
    cdDrawFallback: "Dec 11, 2026 · 1:30 PM BRT",
    cdOpenerFallback: "June 24, 2027 · Maracanã",
    flightDuration: (h, m) => `${h}h ${String(m).padStart(2, "0")}m`,
    playoffFinalPhaseTag: "final phase",
    eighthUefaWinnerLabel: "8th UEFA Play-Off winner",
    dec5Short: "Dec 5",
    dec5Full: "Dec 5, 2026",
  },
  tr: {
    languagesLabel: "Diller:",
    groupsBoardJump: "↑ A–H Grupları Tablosu",
    cdDrawFallback: "11 Ara 2026 · 13:30 BRT (19:30 TSİ)",
    cdOpenerFallback: "24 Haz 2027 · Maracanã",
    flightDuration: (h, m) => `${h} sa ${String(m).padStart(2, "0")} dk`,
    playoffFinalPhaseTag: "final turu",
    eighthUefaWinnerLabel: "8. UEFA Play-Off galibi",
    dec5Short: "5 Ara",
    dec5Full: "5 Aralık 2026",
  },
  pt: {
    languagesLabel: "Idiomas:",
    groupsBoardJump: "↑ Tabela Grupos A–H",
    cdDrawFallback: "11 dez 2026 · 13h30 BRT",
    cdOpenerFallback: "24 jun 2027 · Maracanã",
    flightDuration: (h, m) => `${h}h ${String(m).padStart(2, "0")}min`,
    playoffFinalPhaseTag: "fase final",
    eighthUefaWinnerLabel: "8ª vencedora dos Playoffs da UEFA",
    dec5Short: "5 dez",
    dec5Full: "5 dez 2026",
  },
  es: {
    languagesLabel: "Idiomas:",
    groupsBoardJump: "↑ Tabla Grupos A–H",
    cdDrawFallback: "11 dic 2026 · 13:30 BRT",
    cdOpenerFallback: "24 jun 2027 · Maracaná",
    flightDuration: (h, m) => `${h}h ${String(m).padStart(2, "0")}min`,
    playoffFinalPhaseTag: "fase final",
    eighthUefaWinnerLabel: "8.ª ganadora del Play-Off UEFA",
    dec5Short: "5 dic",
    dec5Full: "5 dic 2026",
  },
  fr: {
    languagesLabel: "Langues :",
    groupsBoardJump: "↑ Tableau Groupes A–H",
    cdDrawFallback: "11 déc. 2026 · 13h30 BRT (17h30 CET)",
    cdOpenerFallback: "24 juin 2027 · Maracanã",
    flightDuration: (h, m) => `${h}h ${String(m).padStart(2, "0")}min`,
    playoffFinalPhaseTag: "phase finale",
    eighthUefaWinnerLabel: "8e vainqueur des barrages UEFA",
    dec5Short: "5 déc.",
    dec5Full: "5 déc. 2026",
  },
  de: {
    languagesLabel: "Sprachen:",
    groupsBoardJump: "↑ Gruppen A–H Übersicht",
    cdDrawFallback: "11. Dez. 2026 · 13:30 BRT (17:30 MEZ)",
    cdOpenerFallback: "24. Juni 2027 · Maracanã",
    flightDuration: (h, m) => `${h} Std. ${String(m).padStart(2, "0")} Min.`,
    playoffFinalPhaseTag: "Endrunde",
    eighthUefaWinnerLabel: "8. UEFA-Playoff-Sieger",
    dec5Short: "5. Dez.",
    dec5Full: "5. Dez. 2026",
  },
  ar: {
    languagesLabel: "اللغات:",
    groupsBoardJump: "↑ لوحة المجموعات A–H",
    cdDrawFallback: "11 ديسمبر 2026 · 13:30 بتوقيت البرازيل",
    cdOpenerFallback: "24 يونيو 2027 · ماراكانا",
    flightDuration: (h, m) => `${h} س ${String(m).padStart(2, "0")} د`,
    playoffFinalPhaseTag: "المرحلة النهائية",
    eighthUefaWinnerLabel: "الفائز الثامن في ملحق أوروبا",
    dec5Short: "5 ديسمبر",
    dec5Full: "5 ديسمبر 2026",
  },
  ja: {
    languagesLabel: "言語:",
    groupsBoardJump: "↑ グループA–H一覧へ",
    cdDrawFallback: "2026年12月11日 · 13:30 BRT（日本時間翌1:30）",
    cdOpenerFallback: "2027年6月24日 · マラカナン",
    flightDuration: (h, m) => `${h}時間${String(m).padStart(2, "0")}分`,
    playoffFinalPhaseTag: "最終ラウンド",
    eighthUefaWinnerLabel: "UEFAプレーオフ8位勝者",
    dec5Short: "12月5日",
    dec5Full: "2026年12月5日",
  },
};

export function getLocalizedUiMisc(lang: Lang): LocalizedUiMisc {
  return UI_MISC[lang] ?? UI_MISC.en;
}

const DRAW_TIME_ZONES: Record<Lang, { zone: string; time: string }[]> = {
  en: [
    { zone: "Rio de Janeiro (BRT)", time: "1:30 PM" },
    { zone: "New York / Toronto (ET)", time: "11:30 AM" },
    { zone: "Chicago / Dallas (CT)", time: "10:30 AM" },
    { zone: "Los Angeles (PT)", time: "8:30 AM" },
    { zone: "London (GMT)", time: "4:30 PM" },
    { zone: "Central Europe (CET)", time: "5:30 PM" },
    { zone: "Istanbul (TRT)", time: "7:30 PM" },
    { zone: "Tokyo (JST)", time: "1:30 AM (+1)" },
    { zone: "Sydney (AEDT)", time: "3:30 AM (+1)" },
  ],
  tr: [
    { zone: "Rio de Janeiro (BRT)", time: "13:30" },
    { zone: "İstanbul (TSİ)", time: "19:30" },
    { zone: "Orta Avrupa (CET)", time: "17:30" },
    { zone: "Londra (GMT)", time: "16:30" },
    { zone: "New York / Toronto (ET)", time: "11:30" },
    { zone: "Chicago / Dallas (CT)", time: "10:30" },
    { zone: "Los Angeles (PT)", time: "08:30" },
    { zone: "Tokyo (JST)", time: "01:30 (+1)" },
    { zone: "Sidney (AEDT)", time: "03:30 (+1)" },
  ],
  pt: [
    { zone: "Rio de Janeiro / Brasília (BRT)", time: "13:30" },
    { zone: "Nova York / Toronto (ET)", time: "11:30" },
    { zone: "Chicago / Dallas (CT)", time: "10:30" },
    { zone: "Los Angeles (PT)", time: "08:30" },
    { zone: "Londres / Lisboa (GMT)", time: "16:30" },
    { zone: "Europa Central (CET)", time: "17:30" },
    { zone: "Istambul (TRT)", time: "19:30" },
    { zone: "Tóquio (JST)", time: "01:30 (+1)" },
    { zone: "Sydney (AEDT)", time: "03:30 (+1)" },
  ],
  es: [
    { zone: "Río de Janeiro (BRT)", time: "13:30" },
    { zone: "Nueva York / Toronto (ET)", time: "11:30" },
    { zone: "Chicago / Dallas (CT)", time: "10:30" },
    { zone: "Los Ángeles (PT)", time: "08:30" },
    { zone: "Londres (GMT)", time: "16:30" },
    { zone: "Madrid / Europa Central (CET)", time: "17:30" },
    { zone: "Estambul (TRT)", time: "19:30" },
    { zone: "Tokio (JST)", time: "01:30 (+1)" },
    { zone: "Sídney (AEDT)", time: "03:30 (+1)" },
  ],
  fr: [
    { zone: "Rio de Janeiro (BRT)", time: "13h30" },
    { zone: "Paris / Europe centrale (CET)", time: "17h30" },
    { zone: "Londres (GMT)", time: "16h30" },
    { zone: "New York / Montréal (ET)", time: "11h30" },
    { zone: "Chicago / Dallas (CT)", time: "10h30" },
    { zone: "Los Angeles (PT)", time: "08h30" },
    { zone: "Istanbul (TRT)", time: "19h30" },
    { zone: "Tokyo (JST)", time: "01h30 (+1)" },
    { zone: "Sydney (AEDT)", time: "03h30 (+1)" },
  ],
  de: [
    { zone: "Rio de Janeiro (BRT)", time: "13:30" },
    { zone: "Berlin / Mitteleuropa (MEZ)", time: "17:30" },
    { zone: "London (GMT)", time: "16:30" },
    { zone: "New York / Toronto (ET)", time: "11:30" },
    { zone: "Chicago / Dallas (CT)", time: "10:30" },
    { zone: "Los Angeles (PT)", time: "08:30" },
    { zone: "Istanbul (TRT)", time: "19:30" },
    { zone: "Tokio (JST)", time: "01:30 (+1)" },
    { zone: "Sydney (AEDT)", time: "03:30 (+1)" },
  ],
  ar: [
    { zone: "ريو دي جانيرو (BRT)", time: "13:30" },
    { zone: "مكة المكرمة / إسطنبول", time: "19:30" },
    { zone: "القاهرة / أوروبا الوسطى (CET)", time: "17:30" },
    { zone: "الرباط / لندن (GMT)", time: "16:30" },
    { zone: "نيويورك / تورونتو (ET)", time: "11:30" },
    { zone: "شيكاغو / دالاس (CT)", time: "10:30" },
    { zone: "لوس أنجلوس (PT)", time: "08:30" },
    { zone: "طوكيو (JST)", time: "01:30 (+1)" },
    { zone: "سيدني (AEDT)", time: "03:30 (+1)" },
  ],
  ja: [
    { zone: "リオデジャネイロ (BRT)", time: "13:30" },
    { zone: "東京 (JST)", time: "翌 01:30" },
    { zone: "シドニー (AEDT)", time: "翌 03:30" },
    { zone: "ニューヨーク / トロント (ET)", time: "11:30" },
    { zone: "シカゴ / ダラス (CT)", time: "10:30" },
    { zone: "ロサンゼルス (PT)", time: "08:30" },
    { zone: "ロンドン (GMT)", time: "16:30" },
    { zone: "中央ヨーロッパ (CET)", time: "17:30" },
    { zone: "イスタンブール (TRT)", time: "19:30" },
  ],
};

export function getLocalizedDrawTimeZones(lang: Lang): { zone: string; time: string }[] {
  return DRAW_TIME_ZONES[lang] ?? DRAW_TIME_ZONES.en;
}

const REGION_LABELS: Record<LocalizedLang, Record<string, string>> = {
  tr: {
    "Host · South America": "Ev Sahibi · Güney Amerika",
    "North America": "Kuzey Amerika",
    Caribbean: "Karayipler",
    Europe: "Avrupa",
    Asia: "Asya",
    "Asia / Oceania": "Asya / Okyanusya",
    Africa: "Afrika",
    "South America": "Güney Amerika",
    Oceania: "Okyanusya",
  },
  pt: {
    "Host · South America": "Sede · América do Sul",
    "North America": "América do Norte",
    Caribbean: "Caribe",
    Europe: "Europa",
    Asia: "Ásia",
    "Asia / Oceania": "Ásia / Oceania",
    Africa: "África",
    "South America": "América do Sul",
    Oceania: "Oceania",
  },
  es: {
    "Host · South America": "Sede · Sudamérica",
    "North America": "Norteamérica",
    Caribbean: "Caribe",
    Europe: "Europa",
    Asia: "Asia",
    "Asia / Oceania": "Asia / Oceanía",
    Africa: "África",
    "South America": "Sudamérica",
    Oceania: "Oceanía",
  },
  fr: {
    "Host · South America": "Hôte · Amérique du Sud",
    "North America": "Amérique du Nord",
    Caribbean: "Caraïbes",
    Europe: "Europe",
    Asia: "Asie",
    "Asia / Oceania": "Asie / Océanie",
    Africa: "Afrique",
    "South America": "Amérique du Sud",
    Oceania: "Océanie",
  },
  de: {
    "Host · South America": "Gastgeber · Südamerika",
    "North America": "Nordamerika",
    Caribbean: "Karibik",
    Europe: "Europa",
    Asia: "Asien",
    "Asia / Oceania": "Asien / Ozeanien",
    Africa: "Afrika",
    "South America": "Südamerika",
    Oceania: "Ozeanien",
  },
  ar: {
    "Host · South America": "المستضيف · أمريكا الجنوبية",
    "North America": "أمريكا الشمالية",
    Caribbean: "الكاريبي",
    Europe: "أوروبا",
    Asia: "آسيا",
    "Asia / Oceania": "آسيا / أوقيانوسيا",
    Africa: "أفريقيا",
    "South America": "أمريكا الجنوبية",
    Oceania: "أوقيانوسيا",
  },
  ja: {
    "Host · South America": "開催国・南米",
    "North America": "北米",
    Caribbean: "カリブ海",
    Europe: "欧州",
    Asia: "アジア",
    "Asia / Oceania": "アジア／オセアニア",
    Africa: "アフリカ",
    "South America": "南米",
    Oceania: "オセアニア",
  },
};

export function getLocalizedRegionLabel(regionLabel: string, lang: Lang): string {
  if (lang === "en") return regionLabel;
  return REGION_LABELS[lang]?.[regionLabel] ?? regionLabel;
}

const TEAM_NOTES: Record<LocalizedLang, Record<string, string>> = {
  tr: {
    "Host · Group A (Position A1)": "Ev Sahibi · A Grubu (A1)",
    "4× World Cup winners": "4 kez Dünya Şampiyonu",
    "CONCACAF W Championship finalist": "CONCACAF W Finalisti",
    "CONCACAF W Championship semi-finalist": "CONCACAF W Yarı Finalisti",
    "Defending champions": "Son Şampiyon",
    "2× World Cup winners": "2 kez Dünya Şampiyonu",
    "UEFA League A group winner": "UEFA A Ligi Grup Lideri",
    "2011 World Cup winners": "2011 Dünya Şampiyonu",
    "2023 co-hosts · semi-finalists": "2023 Ev Sahibi · Yarı Finalist",
    "World Cup debut": "İlk Dünya Kupası",
  },
  pt: {
    "Host · Group A (Position A1)": "País-sede · Grupo A (A1)",
    "4× World Cup winners": "4× Campeã Mundial",
    "CONCACAF W Championship finalist": "Finalista da CONCACAF W",
    "CONCACAF W Championship semi-finalist": "Semifinalista da CONCACAF W",
    "Defending champions": "Atual Campeã",
    "2× World Cup winners": "2× Campeã Mundial",
    "UEFA League A group winner": "Líder de grupo da Liga A (UEFA)",
    "2011 World Cup winners": "Campeã Mundial em 2011",
    "2023 co-hosts · semi-finalists": "Sede em 2023 · Semifinalista",
    "World Cup debut": "Estreante em Copas",
  },
  es: {
    "Host · Group A (Position A1)": "Anfitriona · Grupo A (A1)",
    "4× World Cup winners": "4× Campeona Mundial",
    "CONCACAF W Championship finalist": "Finalista CONCACAF W",
    "CONCACAF W Championship semi-finalist": "Semifinalista CONCACAF W",
    "Defending champions": "Vigente Campeona",
    "2× World Cup winners": "2× Campeona Mundial",
    "UEFA League A group winner": "Líder de grupo Liga A UEFA",
    "2011 World Cup winners": "Campeona Mundial 2011",
    "2023 co-hosts · semi-finalists": "Sede 2023 · Semifinalista",
    "World Cup debut": "Debut en Mundial",
  },
  fr: {
    "Host · Group A (Position A1)": "Pays hôte · Groupe A (A1)",
    "4× World Cup winners": "4× Championne du Monde",
    "CONCACAF W Championship finalist": "Finaliste CONCACAF W",
    "CONCACAF W Championship semi-finalist": "Demi-finaliste CONCACAF W",
    "Defending champions": "Tenante du titre",
    "2× World Cup winners": "2× Championne du Monde",
    "UEFA League A group winner": "Vainqueur de groupe Ligue A UEFA",
    "2011 World Cup winners": "Championne du Monde 2011",
    "2023 co-hosts · semi-finalists": "Co-hôte 2023 · Demi-finaliste",
    "World Cup debut": "Première participation",
  },
  de: {
    "Host · Group A (Position A1)": "Gastgeber · Gruppe A (A1)",
    "4× World Cup winners": "4× Weltmeister",
    "CONCACAF W Championship finalist": "CONCACAF-W-Finalist",
    "CONCACAF W Championship semi-finalist": "CONCACAF-W-Halbfinalist",
    "Defending champions": "Titelverteidiger",
    "2× World Cup winners": "2× Weltmeister",
    "UEFA League A group winner": "UEFA Liga-A-Gruppensieger",
    "2011 World Cup winners": "Weltmeister 2011",
    "2023 co-hosts · semi-finalists": "WM-2023-Co-Gastgeber · Halbfinale",
    "World Cup debut": "WM-Debüt",
  },
  ar: {
    "Host · Group A (Position A1)": "المستضيف · المجموعة A (A1)",
    "4× World Cup winners": "بطلة العالم 4 مرات",
    "CONCACAF W Championship finalist": "نهائي بطولة الكونكاكاف",
    "CONCACAF W Championship semi-finalist": "نصف نهائي الكونكاكاف",
    "Defending champions": "حاملة اللقب",
    "2× World Cup winners": "بطلة العالم مرتين",
    "UEFA League A group winner": "متصدرة مجموعة دوري أوروبا A",
    "2011 World Cup winners": "بطلة العالم 2011",
    "2023 co-hosts · semi-finalists": "مستضيفة 2023 · نصف النهائي",
    "World Cup debut": "أول مشاركة بالمونديال",
  },
  ja: {
    "Host · Group A (Position A1)": "開催国・グループA (A1)",
    "4× World Cup winners": "W杯4回優勝",
    "CONCACAF W Championship finalist": "CONCACAF W決勝進出",
    "CONCACAF W Championship semi-finalist": "CONCACAF Wベスト4",
    "Defending champions": "前回王者",
    "2× World Cup winners": "W杯2回優勝",
    "UEFA League A group winner": "UEFAリーグA首位通過",
    "2011 World Cup winners": "2011年W杯優勝",
    "2023 co-hosts · semi-finalists": "2023年共催・ベスト4",
    "World Cup debut": "W杯初出場",
  },
};

const UEFA_PLAYOFF_NOTE_FMT: Record<LocalizedLang, (score: string) => string> = {
  tr: (s) => `UEFA Play-Off galibi (top. ${s})`,
  pt: (s) => `Vencedora Playoffs UEFA (agr. ${s})`,
  es: (s) => `Ganadora Play-Off UEFA (glob. ${s})`,
  fr: (s) => `Vainqueur barrages UEFA (cum. ${s})`,
  de: (s) => `UEFA-Playoff-Sieger (ges. ${s})`,
  ar: (s) => `فائزة ملحق أوروبا (مجموع ${s})`,
  ja: (s) => `UEFAプレーオフ勝者（合計 ${s}）`,
};

export function getLocalizedTeamNote(note: string | undefined, lang: Lang): string | undefined {
  if (!note || lang === "en") return note;
  const exact = TEAM_NOTES[lang]?.[note];
  if (exact) return exact;
  const m = note.match(/^UEFA Play-Off winner \(([^)]+) agg\)$/);
  if (m) return UEFA_PLAYOFF_NOTE_FMT[lang](m[1]);
  return note;
}

const POT1_NOTES: Record<LocalizedLang, Record<string, string>> = {
  tr: {
    Brazil: "FIFA #7 · Ev sahibi · Otomatik 1. Torba (A1)",
    Spain: "FIFA #1 · Son şampiyon · Dünya 1 numarası",
    England: "FIFA #2 · 7 Aralık'ta 2 basamak yükseldi · Ukrayna'yı 7–0 yendi",
    Germany: "FIFA #3 · 2× şampiyon · UEFA A Ligi lideri",
    "United States": "FIFA #4 · 4× şampiyon · CONCACAF kontenjanı",
    Japan: "FIFA #5 · 2011 şampiyonu · Asya'nın en üst sıradaki takımı",
    France: "FIFA #6 · UEFA A Ligi grup lideri",
    Canada: "FIFA #8 · CONCACAF W şampiyonu · 1. Torbaya yükseldi",
  },
  pt: {
    Brazil: "FIFA #7 · País-sede · Cabeça de chave fixo no Grupo A (A1)",
    Spain: "FIFA #1 · Atual campeã · Líder do ranking mundial",
    England: "FIFA #2 · Subiu 2 posições em 7 dez · 7–0 sobre a Ucrânia",
    Germany: "FIFA #3 · 2× campeã · Líder de grupo da Liga A UEFA",
    "United States": "FIFA #4 · 4× campeã · Classificada pela CONCACAF",
    Japan: "FIFA #5 · Campeã em 2011 · Melhor seleção asiática",
    France: "FIFA #6 · Líder de grupo da Liga A UEFA",
    Canada: "FIFA #8 · Campeã da CONCACAF W · Subiu ao Pote 1",
  },
  es: {
    Brazil: "FIFA #7 · Anfitriona · Cabeza de serie fija en Grupo A (A1)",
    Spain: "FIFA #1 · Vigente campeona · Número 1 del mundo",
    England: "FIFA #2 · Subió 2 puestos el 7 dic · 7–0 global a Ucrania",
    Germany: "FIFA #3 · 2× campeona · Líder de grupo Liga A UEFA",
    "United States": "FIFA #4 · 4× campeona · Clasificada por CONCACAF",
    Japan: "FIFA #5 · Campeona 2011 · Mejor selección asiática",
    France: "FIFA #6 · Líder de grupo Liga A UEFA",
    Canada: "FIFA #8 · Campeona CONCACAF W · Entró al Bombo 1",
  },
  fr: {
    Brazil: "FIFA #7 · Pays hôte · Tête de série fixe en Groupe A (A1)",
    Spain: "FIFA #1 · Tenante du titre · N°1 mondiale",
    England: "FIFA #2 · +2 places le 7 déc. · Bat l'Ukraine 7–0 au cumul",
    Germany: "FIFA #3 · 2× championne · Vainqueur de groupe Ligue A UEFA",
    "United States": "FIFA #4 · 4× championne · Qualifiée via CONCACAF",
    Japan: "FIFA #5 · Championne 2011 · N°1 asiatique",
    France: "FIFA #6 · Vainqueur de groupe Ligue A UEFA",
    Canada: "FIFA #8 · Championne CONCACAF W · Monte dans le Chapeau 1",
  },
  de: {
    Brazil: "FIFA #7 · Gastgeber · Automatisch Gruppenkopf A1",
    Spain: "FIFA #1 · Titelverteidiger · Weltranglistenerste",
    England: "FIFA #2 · +2 Plätze am 7. Dez. · 7:0 gesamt gg. Ukraine",
    Germany: "FIFA #3 · 2× Weltmeister · UEFA Liga-A-Sieger",
    "United States": "FIFA #4 · 4× Weltmeister · Über CONCACAF qualifiziert",
    Japan: "FIFA #5 · Weltmeister 2011 · Bestes asiatisches Team",
    France: "FIFA #6 · UEFA Liga-A-Gruppensieger",
    Canada: "FIFA #8 · CONCACAF-W-Sieger · Rückt in Topf 1 vor",
  },
  ar: {
    Brazil: "FIFA #7 · المستضيف · رأس المجموعة A (A1) تلقائياً",
    Spain: "FIFA #1 · حاملة اللقب · المصنفة الأولى عالمياً",
    England: "FIFA #2 · صعدت مركزين في 7 ديسمبر · تغلبت على أوكرانيا \u20667–0\u2069",
    Germany: "FIFA #3 · بطلة العالم مرتين · متصدرة دوري أوروبا A",
    "United States": "FIFA #4 · بطلة العالم 4 مرات · متأهلة عن الكونكاكاف",
    Japan: "FIFA #5 · بطلة 2011 · الأعلى تصنيفاً في آسيا",
    France: "FIFA #6 · متصدرة مجموعة دوري أوروبا A",
    Canada: "FIFA #8 · بطلة الكونكاكاف · صعدت إلى الوعاء الأول",
  },
  ja: {
    Brazil: "FIFA 7位 · 開催国・グループA (A1) 固定シード",
    Spain: "FIFA 1位 · 前回王者・世界ランキング首位",
    England: "FIFA 2位 · 12月7日に2ランク浮上・ウクライナに合計7–0",
    Germany: "FIFA 3位 · 2回優勝・UEFAリーグA首位",
    "United States": "FIFA 4位 · 4回優勝・北中米カリブ枠で通過",
    Japan: "FIFA 5位 · 2011年王者・アジア最上位",
    France: "FIFA 6位 · UEFAリーグA首位通過",
    Canada: "FIFA 8位 · CONCACAF W王者・ポット1入り確定",
  },
};

export function getLocalizedPot1Note(teamName: string, lang: Lang, fallback: string): string {
  if (lang === "en") return fallback;
  return POT1_NOTES[lang]?.[teamName] ?? fallback;
}

interface LocalizedMilestoneCopy {
  displayDate: string;
  location: string;
  title: string;
  summary: string;
}

const MILESTONES_COPY: Record<LocalizedLang, Record<string, LocalizedMilestoneCopy>> = {
  tr: {
    "uefa-rabat-finish": {
      displayDate: "5 Aralık 2026 · Tamamlandı",
      location: "Avrupa, Houston ve Rabat",
      title: "UEFA Play-Off ve Rabat Ön Elemesi Tamamlandı (29/32 Takım)",
      summary: "İngiltere, Hollanda, İsveç, İtalya, Norveç, İzlanda (ilk katılım) ve İrlanda Avrupa'nın son 7 biletini aldı. Gana, Güney Afrika ve Avusturya 6 takımlı kıtalararası play-off'a kaldı; Kanada CONCACAF finalinde Jamaika'yı 3–1 yendi.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 Aralık 2026 · Tamamlandı",
      location: "FIFA",
      title: "FIFA Kadınlar Sıralaması Yayımlandı (4 Torba Kesinleşti)",
      summary: "7 Aralık'ta yayımlandı: İspanya (#1), İngiltere (#2), Almanya (#3), ABD (#4), Japonya (#5), Fransa (#6), ev sahibi Brezilya (#7, A1) ve Kanada (#8) 1. Torbada; Hollanda (#9) ve İsveç (#10) 2. Torbada yer aldı.",
    },
    "playoff-draw": {
      displayDate: "10 Aralık 2026 · Tamamlandı",
      location: "Rio de Janeiro, Brezilya",
      title: "Kıtalararası Play-Off Kurası Çekildi",
      summary: "Eşleşmeler kesinleşti (23 Şub – 6 Mar 2027): Yol 1 Avusturya – El Salvador · Yol 2 Venezuela – Güney Afrika · Yol 3 Haiti – Gana.",
    },
    "final-draw": {
      displayDate: "11 Ara 2026 · 13:30 BRT (19:30 TSİ)",
      location: "Modern Sanat Müzesi (MAM Rio), Rio",
      title: "2027 Kadınlar Dünya Kupası Final Grup Kurası",
      summary: "32 takım (29 kesinleşen + 4. Torbada 3 play-off kontenjanı) FIFA+'ta canlı olarak A–H gruplarına ayrılır. 64 maçlık takvim hemen ardından yayımlanır.",
    },
    "playoff-tournament": {
      displayDate: "23 Şubat – 6 Mart 2027",
      location: "FIFA tarafından açıklanacak sahalar",
      title: "Kıtalararası Play-Off Finalleri (Son 3 Bilet)",
      summary: "Eleme maçlarıyla son 3 takım kesinleşir ve Brezilya'daki 32 takımlı tablo tamamlanır.",
    },
    "opening-match": {
      displayDate: "24 Haziran 2027",
      location: "Rio de Janeiro, Brezilya",
      title: "Maracanã'da Açılış Maçı",
      summary: "Ev sahibi Brezilya, Güney Amerika'nın ilk Kadınlar Dünya Kupası'nın açılışını Rio'da yapar.",
    },
    "final-match": {
      displayDate: "25 Temmuz 2027",
      location: "Estádio do Maracanã, Rio",
      title: "2027 FIFA Kadınlar Dünya Kupası Finali",
      summary: "64. maç, Maracanã'da 2027 FIFA Kadınlar Dünya Kupası şampiyonunu belirler.",
    },
  },
  pt: {
    "uefa-rabat-finish": {
      displayDate: "5 de dezembro de 2026 · Concluído",
      location: "Europa, Houston e Rabat",
      title: "Playoffs da UEFA e Preliminar em Rabat Concluídos (29/32)",
      summary: "Inglaterra, Países Baixos, Suécia, Itália, Noruega, Islândia (estreia) e Irlanda ficaram com as 7 vagas diretas europeias. Gana, África do Sul e Áustria avançaram à repescagem mundial; o Canadá venceu a Jamaica por 3–1 na final da CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 de dezembro de 2026 · Concluído",
      location: "FIFA",
      title: "Ranking FIFA Publicado (4 Potes Confirmados)",
      summary: "Publicado em 7 dez: Espanha (#1), Inglaterra (#2), Alemanha (#3), EUA (#4), Japão (#5), França (#6), Brasil (#7, A1) e Canadá (#8) formam o Pote 1; Países Baixos (#9) e Suécia (#10) lideram o Pote 2.",
    },
    "playoff-draw": {
      displayDate: "10 de dezembro de 2026 · Concluído",
      location: "Rio de Janeiro, Brasil",
      title: "Sorteio da Repescagem Mundial Concluído",
      summary: "Confrontos definidos (23 fev – 6 mar 2027): Chave 1 Áustria x El Salvador · Chave 2 Venezuela x África do Sul · Chave 3 Haiti x Gana.",
    },
    "final-draw": {
      displayDate: "11 dez 2026 · 13h30 BRT",
      location: "Museu de Arte Moderna (MAM Rio), Rio",
      title: "Sorteio Final da Copa do Mundo Feminina 2027",
      summary: "Divide as 32 seleções (29 confirmadas + 3 vagas da repescagem no Pote 4) nos Grupos A–H ao vivo na FIFA+. A tabela completa de 64 jogos sai logo após o evento.",
    },
    "playoff-tournament": {
      displayDate: "23 de fevereiro – 6 de março de 2027",
      location: "Sedes anunciadas pela FIFA",
      title: "Fase Final da Repescagem Mundial (Últimas 3 Vagas)",
      summary: "Jogos eliminatórios definem as 3 últimas classificadas e completam as 32 seleções do Brasil 2027.",
    },
    "opening-match": {
      displayDate: "24 de junho de 2027",
      location: "Rio de Janeiro, Brasil",
      title: "Jogo de Abertura no Estádio do Maracanã",
      summary: "O Brasil abre a primeira Copa do Mundo Feminina realizada na América do Sul, no Rio de Janeiro.",
    },
    "final-match": {
      displayDate: "25 de julho de 2027",
      location: "Estádio do Maracanã, Rio de Janeiro",
      title: "Final da Copa do Mundo Feminina da FIFA 2027",
      summary: "O 64º jogo define a campeã mundial de 2027 no Maracanã.",
    },
  },
  es: {
    "uefa-rabat-finish": {
      displayDate: "5 de diciembre de 2026 · Completado",
      location: "Europa, Houston y Rabat",
      title: "Playoffs UEFA y Ronda de Rabat Completados (29/32)",
      summary: "Inglaterra, Países Bajos, Suecia, Italia, Noruega, Islandia (debut) e Irlanda lograron los 7 boletos directos de Europa. Ghana, Sudáfrica y Austria avanzaron al repechaje mundial; Canadá venció 3–1 a Jamaica en la final de CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 de diciembre de 2026 · Completado",
      location: "FIFA",
      title: "Ranking FIFA Publicado (4 Bombos Confirmados)",
      summary: "Publicado el 7 dic: España (#1), Inglaterra (#2), Alemania (#3), EE. UU. (#4), Japón (#5), Francia (#6), Brasil (#7, A1) y Canadá (#8) integran el Bombo 1; Países Bajos (#9) y Suecia (#10) encabezan el Bombo 2.",
    },
    "playoff-draw": {
      displayDate: "10 de diciembre de 2026 · Completado",
      location: "Río de Janeiro, Brasil",
      title: "Sorteo del Repechaje Mundial Completado",
      summary: "Cruces definidos (23 feb – 6 mar 2027): Ruta 1 Austria vs. El Salvador · Ruta 2 Venezuela vs. Sudáfrica · Ruta 3 Haití vs. Ghana.",
    },
    "final-draw": {
      displayDate: "11 dic 2026 · 13:30 BRT",
      location: "Museo de Arte Moderno (MAM Río), Río",
      title: "Sorteo Final del Mundial Femenino 2027",
      summary: "Ubica a las 32 selecciones (29 clasificadas + 3 cupos del repechaje en el Bombo 4) en los Grupos A–H en vivo por FIFA+. FIFA publica el calendario de 64 partidos justo después.",
    },
    "playoff-tournament": {
      displayDate: "23 de febrero – 6 de marzo de 2027",
      location: "Sedes anunciadas por FIFA",
      title: "Fase Final del Repechaje (Últimos 3 Cupos)",
      summary: "Partidos eliminatorios deciden las últimas 3 selecciones para completar las 32 participantes en Brasil.",
    },
    "opening-match": {
      displayDate: "24 de junio de 2027",
      location: "Río de Janeiro, Brasil",
      title: "Partido Inaugural en el Estadio Maracaná",
      summary: "Brasil inaugura el primer Mundial Femenino en Sudamérica en Río de Janeiro.",
    },
    "final-match": {
      displayDate: "25 de julio de 2027",
      location: "Estadio Maracaná, Río de Janeiro",
      title: "Final de la Copa Mundial Femenina FIFA 2027",
      summary: "El partido 64 corona a la campeona mundial de 2027 en el Maracaná.",
    },
  },
  fr: {
    "uefa-rabat-finish": {
      displayDate: "5 décembre 2026 · Terminé",
      location: "Europe, Houston et Rabat",
      title: "Barrages UEFA et tour de Rabat terminés (29/32 Équipes)",
      summary: "Angleterre, Pays-Bas, Suède, Italie, Norvège, Islande (première) et Irlande décrochent les 7 billets directs. Ghana, Afrique du Sud et Autriche accèdent aux barrages mondiaux ; le Canada bat la Jamaïque 3–1 en finale CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 décembre 2026 · Terminé",
      location: "FIFA",
      title: "Classement FIFA Publié (4 Chapeaux Confirmés)",
      summary: "Publié le 7 déc. : Espagne (#1), Angleterre (#2), Allemagne (#3), États-Unis (#4), Japon (#5), France (#6), Brésil (#7, A1) et Canada (#8) composent le Chapeau 1 ; Pays-Bas (#9) et Suède (#10) mènent le Chapeau 2.",
    },
    "playoff-draw": {
      displayDate: "10 décembre 2026 · Terminé",
      location: "Rio de Janeiro, Brésil",
      title: "Tirage des barrages intercontinentaux terminé",
      summary: "Affiches tirées au sort (23 fév – 6 mars 2027) : Voie 1 Autriche – Salvador · Voie 2 Venezuela – Afrique du Sud · Voie 3 Haïti – Ghana.",
    },
    "final-draw": {
      displayDate: "11 déc. 2026 · 13h30 BRT (17h30 CET)",
      location: "Musée d'Art Moderne (MAM Rio), Rio",
      title: "Tirage au sort final de la Coupe du Monde 2027",
      summary: "Répartit les 32 équipes (29 qualifiées + 3 barragistes dans le Chapeau 4) en 8 groupes A–H en direct sur FIFA+. Le calendrier des 64 matchs paraît juste après.",
    },
    "playoff-tournament": {
      displayDate: "23 février – 6 mars 2027",
      location: "Stades annoncés par la FIFA",
      title: "Phase finale des barrages mondiaux (3 derniers billets)",
      summary: "Les matchs à élimination directe désignent les 3 dernières qualifiées pour compléter le plateau de 32 équipes.",
    },
    "opening-match": {
      displayDate: "24 juin 2027",
      location: "Rio de Janeiro, Brésil",
      title: "Match d'ouverture au Maracanã",
      summary: "Le Brésil lance la première Coupe du Monde Féminine organisée en Amérique du Sud.",
    },
    "final-match": {
      displayDate: "25 juillet 2027",
      location: "Estádio do Maracanã, Rio",
      title: "Finale de la Coupe du Monde Féminine FIFA 2027",
      summary: "Le 64e match sacre la championne du monde 2027 au Maracanã.",
    },
  },
  de: {
    "uefa-rabat-finish": {
      displayDate: "5. Dezember 2026 · Abgeschlossen",
      location: "Europa, Houston & Rabat",
      title: "UEFA-Playoffs & Rabat-Vorrunde beendet (29/32 Teams)",
      summary: "England, Niederlande, Schweden, Italien, Norwegen, Island (Debüt) und Irland holten die letzten 7 direkten Europa-Tickets. Ghana, Südafrika und Österreich stehen in den globalen Playoffs; Kanada gewann das CONCACAF-Finale 3:1 gegen Jamaika.",
    },
    "fifa-ranking-pots": {
      displayDate: "7. Dezember 2026 · Abgeschlossen",
      location: "FIFA",
      title: "FIFA-Weltrangliste veröffentlicht (Lostöpfe bestätigt)",
      summary: "Am 7. Dez. erschienen: Spanien (#1), England (#2), Deutschland (#3), USA (#4), Japan (#5), Frankreich (#6), Brasilien (#7, A1) und Kanada (#8) bilden Topf 1; Niederlande (#9) und Schweden (#10) führen Topf 2 an.",
    },
    "playoff-draw": {
      displayDate: "10. Dezember 2026 · Abgeschlossen",
      location: "Rio de Janeiro, Brasilien",
      title: "Auslosung der Interkontinental-Playoffs beendet",
      summary: "Paarungen ausgelost (23. Feb – 6. März 2027): Pfad 1 Österreich – El Salvador · Pfad 2 Venezuela – Südafrika · Pfad 3 Haiti – Ghana.",
    },
    "final-draw": {
      displayDate: "11. Dez. 2026 · 13:30 BRT (17:30 MEZ)",
      location: "Museum für Moderne Kunst (MAM Rio), Rio",
      title: "Gruppenauslosung der Frauen-WM 2027",
      summary: "Lost alle 32 Teams (29 fest + 3 Playoff-Plätze in Topf 4) live auf FIFA+ in Gruppen A–H. Der Spielplan für alle 64 Spiele folgt direkt danach.",
    },
    "playoff-tournament": {
      displayDate: "23. Februar – 6. März 2027",
      location: "Spielorte folgen durch FIFA",
      title: "Endrunde Interkontinental-Playoffs (Letzte 3 Plätze)",
      summary: "K.-o.-Spiele entscheiden die letzten 3 Startplätze und vervollständigen das 32er-Feld.",
    },
    "opening-match": {
      displayDate: "24. Juni 2027",
      location: "Rio de Janeiro, Brasilien",
      title: "Eröffnungsspiel im Estádio do Maracanã",
      summary: "Gastgeber Brasilien eröffnet die erste FIFA Frauen-WM in Südamerika in Rio de Janeiro.",
    },
    "final-match": {
      displayDate: "25. Juli 2027",
      location: "Estádio do Maracanã, Rio",
      title: "Finale der FIFA Frauen-WM 2027",
      summary: "Spiel 64 kürt im Maracanã die Weltmeisterinnen 2027.",
    },
  },
  ar: {
    "uefa-rabat-finish": {
      displayDate: "5 ديسمبر 2026 · مكتمل",
      location: "أوروبا وهيوستن والرباط",
      title: "اكتمال ملحق أوروبا ودور الرباط (29 من 32 منتخباً)",
      summary: "تأهلت إنجلترا وهولندا والسويد وإيطاليا والنرويج وأيسلندا (لأول مرة) وأيرلندا مباشرة. وتأهلت غانا وجنوب أفريقيا والنمسا للملحق العالمي، فيما فازت كندا على جامايكا \u20663–1\u2069 في نهائي الكونكاكاف.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 ديسمبر 2026 · مكتمل",
      location: "FIFA",
      title: "صدور تصنيف الفيفا واعتماد الأوعية الأربعة رسمياً",
      summary: "صدر في 7 ديسمبر: إسبانيا (#1) وإنجلترا (#2) وألمانيا (#3) وأمريكا (#4) واليابان (#5) وفرنسا (#6) والبرازيل (#7، A1) وكندا (#8) في الوعاء الأول؛ وتتصدر هولندا (#9) والسويد (#10) الوعاء الثاني.",
    },
    "playoff-draw": {
      displayDate: "10 ديسمبر 2026 · مكتمل",
      location: "ريو دي جانيرو، البرازيل",
      title: "اكتمال قرعة الملحق العالمي",
      summary: "المواجهات الفاصلة (23 فبراير – 6 مارس 2027): النمسا ضد السلفادور · فنزويلا ضد جنوب أفريقيا · هايتي ضد غانا.",
    },
    "final-draw": {
      displayDate: "11 ديسمبر 2026 · 13:30 BRT (19:30 مكة)",
      location: "متحف الفن الحديث (MAM Rio)، ريو",
      title: "قرعة دور المجموعات لكأس العالم للسيدات 2027",
      summary: "توزع المنتخبات الـ32 (29 متأهلاً + 3 مقاعد للملحق في الوعاء الرابع) على المجموعات \u2066A–H\u2069 مباشرة على \u2066FIFA+\u2069، ويُنشر جدول الـ64 مباراة فور انتهاء الحفل.",
    },
    "playoff-tournament": {
      displayDate: "23 فبراير – 6 مارس 2027",
      location: "ملاعب يعلنها الفيفا",
      title: "نهائيات الملحق العالمي (آخر 3 بطاقات)",
      summary: "مباريات إقصائية تحسم آخر 3 منتخبات لتكتمل قائمة الـ32 منتخباً في البرازيل.",
    },
    "opening-match": {
      displayDate: "24 يونيو 2027",
      location: "ريو دي جانيرو، البرازيل",
      title: "المباراة الافتتاحية على ملعب ماراكانا",
      summary: "تفتتح البرازيل المستضيفة أول بطولة كأس عالم للسيدات في أمريكا الجنوبية.",
    },
    "final-match": {
      displayDate: "25 يوليو 2027",
      location: "ملعب ماراكانا، ريو دي جانيرو",
      title: "نهائي كأس العالم للسيدات FIFA 2027",
      summary: "المباراة رقم 64 تتوج بطلة العالم لعام 2027 على ملعب ماراكانا.",
    },
  },
  ja: {
    "uefa-rabat-finish": {
      displayDate: "2026年12月5日 · 完了",
      location: "欧州・ヒューストン・ラバト",
      title: "UEFAプレーオフ＆ラバト予選完了（29/32カ国確定）",
      summary: "イングランド、オランダ、スウェーデン、イタリア、ノルウェー、アイスランド（初出場）、アイルランドが直接出場7枠を獲得。ガーナ、南アフリカ、オーストリアが大陸間POへ進み、カナダはCONCACAF決勝でジャマイカに3–1で勝利しました。",
    },
    "fifa-ranking-pots": {
      displayDate: "2026年12月7日 · 完了",
      location: "FIFA",
      title: "FIFA女子ランキング発表（公式ポット1〜4確定）",
      summary: "12月7日発表：スペイン（1位）、イングランド（2位）、ドイツ（3位）、アメリカ（4位）、日本（5位）、フランス（6位）、開催国ブラジル（7位・A1）、カナダ（8位）がポット1、オランダ（9位）・スウェーデン（10位）がポット2に確定。",
    },
    "playoff-draw": {
      displayDate: "2026年12月10日 · 完了",
      location: "リオデジャネイロ（ブラジル）",
      title: "大陸間プレーオフ抽選会 完了",
      summary: "決勝3カード確定（2027年2月23日〜3月6日）：パス1 オーストリア vs エルサルバドル・パス2 ベネズエラ vs 南アフリカ・パス3 ハイチ vs ガーナ。",
    },
    "final-draw": {
      displayDate: "2026年12月11日 · 13:30 BRT（日本時間翌1:30）",
      location: "リオデジャネイロ近代美術館 (MAM Rio)",
      title: "2027女子ワールドカップ 本大会グループ抽選会",
      summary: "全32カ国（確定29カ国＋ポット4の大陸間PO3枠）をグループA〜Hに振り分け（FIFA+無料配信）。終了直後に全64試合の日程が公開されます。",
    },
    "playoff-tournament": {
      displayDate: "2027年2月23日〜3月6日",
      location: "開催地はFIFAより発表",
      title: "大陸間プレーオフ最終ラウンド（残り3枠）",
      summary: "ノックアウト方式のプレーオフで残り3カ国が決まり、ブラジル大会の全32カ国が出揃います。",
    },
    "opening-match": {
      displayDate: "2027年6月24日",
      location: "リオデジャネイロ（ブラジル）",
      title: "マラカナン開幕戦",
      summary: "開催国ブラジルが南米初開催の女子ワールドカップ開幕戦に臨みます。",
    },
    "final-match": {
      displayDate: "2027年7月25日",
      location: "マラカナン（リオデジャネイロ）",
      title: "2027 FIFA女子ワールドカップ決勝",
      summary: "第64試合の決勝戦がマラカナンで行われ、2027年の世界王者が決まります。",
    },
  },
};

export function getLocalizedMilestone(ms: WwcMilestone, lang: Lang): WwcMilestone {
  if (lang === "en") return ms;
  const loc = MILESTONES_COPY[lang]?.[ms.id];
  return loc ? { ...ms, ...loc } : ms;
}

interface LocalizedConfedCopy {
  label: string;
  region: string;
  decisionDateLabel: string;
  details: string;
}

const CONFEDS_COPY: Record<LocalizedLang, Record<WwcConfederation, LocalizedConfedCopy>> = {
  tr: {
    HOST: {
      label: "Ev Sahibi",
      region: "Brezilya (Güney Amerika)",
      decisionDateLabel: "Kesinleşti",
      details: "Brezilya ev sahibi olarak doğrudan katılır ve Maracanã açılış maçı için 1. Torba, A Grubu (A1) konumunda yer alır.",
    },
    UEFA: {
      label: "UEFA",
      region: "Avrupa",
      decisionDateLabel: "Tamamlandı",
      details: "Avrupa'nın 11 doğrudan bileti kesinleşti: A Ligi liderleri İspanya, Almanya, Fransa ve Danimarka'nın ardından 5 Aralık play-off'larında İngiltere, Hollanda, İsveç, İtalya, Norveç, İzlanda (ilk kez) ve İrlanda kazandı. Avusturya kıtalararası play-off'a kaldı.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "Kuzey, Orta Amerika ve Karayipler",
      decisionDateLabel: "Tamamlandı",
      details: "Kanada, Jamaika, Meksika ve ABD 4 doğrudan bileti aldı (Kanada 5 Aralık finalinde Jamaika'yı 3–1 yendi). El Salvador ve Haiti kıtalararası play-off'a kaldı.",
    },
    AFC: {
      label: "AFC",
      region: "Asya",
      decisionDateLabel: "Tamamlandı",
      details: "Asya'nın 6 doğrudan takımı kesinleşti. Özbekistan ve Çin Taipeisi, 5 Aralık'ta tamamlanan Rabat ön eleme turunda elendi.",
    },
    CAF: {
      label: "CAF",
      region: "Afrika",
      decisionDateLabel: "Tamamlandı",
      details: "Afrika Uluslar Kupası'nda Kamerun ve Fas'ın yanında Cezayir ve Malavi ilk kez Dünya Kupası bileti aldı. Güney Afrika ve Gana Rabat ön elemesini geçerek final turuna yükseldi.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Güney Amerika (ev sahibi hariç)",
      decisionDateLabel: "Tamamlandı",
      details: "Arjantin ve Kolombiya, ev sahibi Brezilya'nın yanında Güney Amerika'nın 2 doğrudan biletini aldı. Venezuela kıtalararası play-off finalinde (Ekvador Rabat'ta elendi).",
    },
    OFC: {
      label: "OFC",
      region: "Okyanusya",
      decisionDateLabel: "Tamamlandı",
      details: "Yeni Zelanda Okyanusya'nın doğrudan biletini aldı; Papua Yeni Gine 5 Aralık'ta Rabat ön elemesinde elendi.",
    },
    PLAYOFF: {
      label: "Kıtalararası Play-Off",
      region: "Kıtalararası Turnuva",
      decisionDateLabel: "23 Şub – 6 Mar 2027",
      details: "10 Aralık kurasıyla tek maçlık play-off finalleri kesinleşti: Yol 1 Avusturya – El Salvador · Yol 2 Venezuela – Güney Afrika · Yol 3 Haiti – Gana. 3 galip 4. Torba kontenjanlarını alacak.",
    },
  },
  pt: {
    HOST: {
      label: "País-sede",
      region: "Brasil (América do Sul)",
      decisionDateLabel: "Confirmado",
      details: "O Brasil se classifica automaticamente como sede e fica fixo no Pote 1, Grupo A (posição A1) para a abertura no Maracanã.",
    },
    UEFA: {
      label: "UEFA",
      region: "Europa",
      decisionDateLabel: "Concluído",
      details: "As 11 vagas diretas da Europa estão fechadas: Espanha, Alemanha, França e Dinamarca venceram a Liga A; Inglaterra, Países Baixos, Suécia, Itália, Noruega, Islândia (estreia) e Irlanda venceram os playoffs de 5 dez. A Áustria vai à repescagem mundial.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "América do Norte, Central e Caribe",
      decisionDateLabel: "Concluído",
      details: "Canadá, Jamaica, México e EUA garantiram as 4 vagas diretas na CONCACAF W 2026, no Texas. El Salvador e Haiti venceram os jogos extras para a repescagem mundial.",
    },
    AFC: {
      label: "AFC",
      region: "Ásia",
      decisionDateLabel: "Concluído",
      details: "Todas as 6 vagas diretas da Ásia estão confirmadas. Uzbequistão e Taipé Chinesa foram eliminadas na fase preliminar de Rabat em 5 dez.",
    },
    CAF: {
      label: "CAF",
      region: "África",
      decisionDateLabel: "Concluído",
      details: "Definido na Copa Africana Feminina: Argélia e Malawi estreiam em Copas ao lado de Camarões e Marrocos. África do Sul e Gana avançaram na fase preliminar de Rabat.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "América do Sul (exceto sede)",
      decisionDateLabel: "Concluído",
      details: "Argentina e Colômbia ficaram com as duas vagas diretas sul-americanas além do anfitrião Brasil. A Venezuela segue à final da repescagem (Equador eliminado em Rabat).",
    },
    OFC: {
      label: "OFC",
      region: "Oceania",
      decisionDateLabel: "Concluído",
      details: "A Nova Zelândia garantiu a vaga direta da Oceania; Papua-Nova Guiné foi eliminada na fase preliminar em Rabat em 5 dez.",
    },
    PLAYOFF: {
      label: "Repescagem Mundial",
      region: "Torneio Intercontinental",
      decisionDateLabel: "23 fev – 6 mar 2027",
      details: "Confrontos únicos definidos no sorteio de 10 dez: Chave 1 Áustria x El Salvador · Chave 2 Venezuela x África do Sul · Chave 3 Haiti x Gana. As 3 vencedoras ocupam as vagas do Pote 4.",
    },
  },
  es: {
    HOST: {
      label: "Anfitriona",
      region: "Brasil (Sudamérica)",
      decisionDateLabel: "Confirmado",
      details: "Brasil clasifica automáticamente como sede y ocupa el Bombo 1, Grupo A (A1) para el partido inaugural en el Maracaná.",
    },
    UEFA: {
      label: "UEFA",
      region: "Europa",
      decisionDateLabel: "Completado",
      details: "Los 11 cupos directos de Europa están cerrados: España, Alemania, Francia y Dinamarca ganaron la Liga A; Inglaterra, Países Bajos, Suecia, Italia, Noruega, Islandia (debut) e Irlanda ganaron los playoffs del 5 dic. Austria va al repechaje mundial.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "Norte, Centroamérica y Caribe",
      decisionDateLabel: "Completado",
      details: "Canadá, Jamaica, México y EE. UU. ganaron los 4 cupos directos en el Campeonato W 2026. El Salvador y Haití pasaron al repechaje mundial.",
    },
    AFC: {
      label: "AFC",
      region: "Asia",
      decisionDateLabel: "Completado",
      details: "Las 6 plazas directas de Asia están confirmadas. Uzbekistán y China Taipéi quedaron eliminadas en la ronda preliminar de Rabat el 5 dic.",
    },
    CAF: {
      label: "CAF",
      region: "África",
      decisionDateLabel: "Completado",
      details: "Argelia y Malaui debutan en el Mundial junto a Camerún y Marruecos. Sudáfrica y Ghana superaron la ronda preliminar en Rabat.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Sudamérica (sin anfitriona)",
      decisionDateLabel: "Completado",
      details: "Argentina y Colombia lograron los dos cupos directos junto a Brasil. Venezuela avanzó a la fase final del repechaje (Ecuador cayó en Rabat).",
    },
    OFC: {
      label: "OFC",
      region: "Oceanía",
      decisionDateLabel: "Completado",
      details: "Nueva Zelanda obtuvo el cupo directo; Papúa Nueva Guinea quedó eliminada en la ronda preliminar de Rabat el 5 dic.",
    },
    PLAYOFF: {
      label: "Repechaje Mundial",
      region: "Torneo Intercontinental",
      decisionDateLabel: "23 feb – 6 mar 2027",
      details: "Cruces únicos sorteados el 10 dic en Río: Ruta 1 Austria vs. El Salvador · Ruta 2 Venezuela vs. Sudáfrica · Ruta 3 Haití vs. Ghana. Las 3 ganadoras ocupan los cupos del Bombo 4.",
    },
  },
  fr: {
    HOST: {
      label: "Pays hôte",
      region: "Brésil (Amérique du Sud)",
      decisionDateLabel: "Confirmé",
      details: "Le Brésil est qualifié d'office en tant que pays hôte et placé dans le Chapeau 1, Groupe A (A1) pour l'ouverture au Maracanã.",
    },
    UEFA: {
      label: "UEFA",
      region: "Europe",
      decisionDateLabel: "Terminé",
      details: "Les 11 places directes européennes sont attribuées : Espagne, Allemagne, France et Danemark (Ligue A), plus Angleterre, Pays-Bas, Suède, Italie, Norvège, Islande (première) et Irlande (barrages du 5 déc.). L'Autriche joue les barrages mondiaux.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "Amérique du Nord, Centrale et Caraïbes",
      decisionDateLabel: "Terminé",
      details: "Canada, Jamaïque, Mexique et États-Unis ont décroché les 4 places directes au Championnat CONCACAF W 2026. Le Salvador et Haïti disputent les barrages mondiaux.",
    },
    AFC: {
      label: "AFC",
      region: "Asie",
      decisionDateLabel: "Terminé",
      details: "Les 6 places directes d'Asie sont attribuées. L'Ouzbékistan et Taipei chinois ont été éliminés au tour préliminaire à Rabat le 5 déc.",
    },
    CAF: {
      label: "CAF",
      region: "Afrique",
      decisionDateLabel: "Terminé",
      details: "L'Algérie et le Malawi décrochent leur toute première qualification aux côtés du Cameroun et du Maroc. L'Afrique du Sud et le Ghana ont franchi le tour préliminaire à Rabat.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Amérique du Sud (hors hôte)",
      decisionDateLabel: "Terminé",
      details: "L'Argentine et la Colombie prennent les 2 places directes derrière le Brésil. Le Venezuela atteint la phase finale des barrages (l'Équateur a été éliminé à Rabat).",
    },
    OFC: {
      label: "OFC",
      region: "Océanie",
      decisionDateLabel: "Terminé",
      details: "La Nouvelle-Zélande prend le billet direct ; la Papouasie-Nouvelle-Guinée a été éliminée au tour préliminaire à Rabat le 5 déc.",
    },
    PLAYOFF: {
      label: "Barrages Mondiaux",
      region: "Tournoi Intercontinental",
      decisionDateLabel: "23 fév – 6 mars 2027",
      details: "Finales à match unique tirées le 10 déc. à Rio : Voie 1 Autriche – Salvador · Voie 2 Venezuela – Afrique du Sud · Voie 3 Haïti – Ghana. Les 3 vainqueurs prennent les places du Chapeau 4.",
    },
  },
  de: {
    HOST: {
      label: "Gastgeber",
      region: "Brasilien (Südamerika)",
      decisionDateLabel: "Bestätigt",
      details: "Brasilien ist als Gastgeber automatisch qualifiziert und für das Eröffnungsspiel im Maracanã auf A1 (Topf 1) gesetzt.",
    },
    UEFA: {
      label: "UEFA",
      region: "Europa",
      decisionDateLabel: "Abgeschlossen",
      details: "Alle 11 direkten Europa-Plätze stehen fest: Spanien, Deutschland, Frankreich und Dänemark (Liga A) sowie England, Niederlande, Schweden, Italien, Norwegen, Island (Debüt) und Irland (Playoffs am 5. Dez.). Österreich geht in die globalen Playoffs.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "Nord-, Mittelamerika & Karibik",
      decisionDateLabel: "Abgeschlossen",
      details: "Kanada, Jamaika, Mexiko und die USA holten die 4 Direktplätze bei der CONCACAF W 2026. El Salvador und Haiti erreichten die globalen Playoffs.",
    },
    AFC: {
      label: "AFC",
      region: "Asien",
      decisionDateLabel: "Abgeschlossen",
      details: "Alle 6 direkten Asien-Tickets sind vergeben. Usbekistan und Chinesisch Taipeh schieden am 5. Dez. in der Rabat-Vorrunde aus.",
    },
    CAF: {
      label: "CAF",
      region: "Afrika",
      decisionDateLabel: "Abgeschlossen",
      details: "Algerien und Malawi feiern neben Kamerun und Marokko ihr WM-Debüt. Südafrika und Ghana überstanden die Rabat-Vorrunde für die globalen Playoffs.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Südamerika (ohne Gastgeber)",
      decisionDateLabel: "Abgeschlossen",
      details: "Argentinien und Kolumbien sicherten sich die 2 Direktplätze neben Brasilien. Venezuela steht in der Finalrunde der Playoffs (Ecuador schied in Rabat aus).",
    },
    OFC: {
      label: "OFC",
      region: "Ozeanien",
      decisionDateLabel: "Abgeschlossen",
      details: "Neuseeland sicherte sich das Direktticket; Papua-Neuguinea schied am 5. Dez. in der Rabat-Vorrunde aus.",
    },
    PLAYOFF: {
      label: "Globale Playoffs",
      region: "Interkontinental-Turnier",
      decisionDateLabel: "23. Feb – 6. Mär 2027",
      details: "Am 10. Dez. in Rio ausgeloste K.-o.-Endspiele: Pfad 1 Österreich – El Salvador · Pfad 2 Venezuela – Südafrika · Pfad 3 Haiti – Ghana. Die 3 Sieger nehmen die Topf-4-Plätze ein.",
    },
  },
  ar: {
    HOST: {
      label: "المستضيف",
      region: "البرازيل (أمريكا الجنوبية)",
      decisionDateLabel: "متأهل",
      details: "تتأهل البرازيل تلقائياً كمستضيفة وتُثبت في الوعاء الأول على رأس المجموعة A (A1) لخوض الافتتاح في ماراكانا.",
    },
    UEFA: {
      label: "UEFA",
      region: "أوروبا",
      decisionDateLabel: "مكتمل",
      details: "اكتملت المقاعد الأوروبية الـ11 المباشرة: إسبانيا وألمانيا وفرنسا والدنمارك من دوري A، ثم إنجلترا وهولندا والسويد وإيطاليا والنرويج وأيسلندا (لأول مرة) وأيرلندا من ملحق 5 ديسمبر. وانتقلت النمسا إلى الملحق العالمي.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "أمريكا الشمالية والوسطى والكاريبي",
      decisionDateLabel: "مكتمل",
      details: "حجزت كندا وجامايكا والمكسيك والولايات المتحدة المقاعد الأربعة المباشرة، فيما تأهلت السلفادور وهايتي إلى الملحق العالمي.",
    },
    AFC: {
      label: "AFC",
      region: "آسيا",
      decisionDateLabel: "مكتمل",
      details: "اكتملت المقاعد الآسيوية الستة المباشرة، وخرجت أوزبكستان وتايبيه الصينية من الدور التمهيدي للملحق في الرباط يوم 5 ديسمبر.",
    },
    CAF: {
      label: "CAF",
      region: "أفريقيا",
      decisionDateLabel: "مكتمل",
      details: "تأهلت الجزائر ومالاوي للمرة الأولى تاريخياً بجانب الكاميرون والمغرب، فيما تأهلت جنوب أفريقيا وغانا من دور الرباط إلى نهائيات الملحق العالمي.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "أمريكا الجنوبية (عدا المستضيف)",
      decisionDateLabel: "مكتمل",
      details: "حجزت الأرجنتين وكولومبيا المقعدين المباشرين بجانب البرازيل، فيما تخوض فنزويلا نهائيات الملحق العالمي (وخرجت الإكوادور في الرباط).",
    },
    OFC: {
      label: "OFC",
      region: "أوقيانوسيا",
      decisionDateLabel: "مكتمل",
      details: "حجزت نيوزيلندا المقعد المباشر لأوقيانوسيا، وخرجت بابوا غينيا الجديدة من الدور التمهيدي في الرباط يوم 5 ديسمبر.",
    },
    PLAYOFF: {
      label: "الملحق العالمي",
      region: "بطولة بين القارات",
      decisionDateLabel: "23 فبر – 6 مارس 2027",
      details: "مباريات الحسم الفردية بعد قرعة 10 ديسمبر في ريو: المسار 1 النمسا ضد السلفادور · المسار 2 فنزويلا ضد جنوب أفريقيا · المسار 3 هايتي ضد غانا، ويتأهل الفائزون الثلاثة ضمن الوعاء الرابع.",
    },
  },
  ja: {
    HOST: {
      label: "開催国",
      region: "ブラジル（南米）",
      decisionDateLabel: "確定",
      details: "開催国ブラジルは自動出場となり、開幕戦マラカナンのグループA (A1・ポット1) に固定されます。",
    },
    UEFA: {
      label: "UEFA",
      region: "欧州",
      decisionDateLabel: "確定",
      details: "欧州直接出場11カ国がすべて確定：リーグA首位のスペイン・ドイツ・フランス・デンマークに加え、12月5日のプレーオフでイングランド、オランダ、スウェーデン、イタリア、ノルウェー、アイスランド（初出場）、アイルランドが通過。オーストリアは大陸間POへ回りました。",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "北中米カリブ海",
      decisionDateLabel: "確定",
      details: "カナダ、ジャマイカ、メキシコ、アメリカが直接出場4枠を獲得。エルサルバドルとハイチは大陸間プレーオフへ進みました。",
    },
    AFC: {
      label: "AFC",
      region: "アジア",
      decisionDateLabel: "確定",
      details: "アジア直接出場6カ国が確定。ウズベキスタンとチャイニーズ・タイペイは12月5日のラバト予備ラウンドで敗退しました。",
    },
    CAF: {
      label: "CAF",
      region: "アフリカ",
      decisionDateLabel: "確定",
      details: "カメルーンとモロッコに加え、アルジェリアとマラウイがW杯初出場を決定。南アフリカとガーナがラバト予備ラウンドを突破しました。",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "南米（開催国除く）",
      decisionDateLabel: "確定",
      details: "開催国ブラジルに加え、アルゼンチンとコロンビアが直接出場2枠を獲得。ベネズエラが大陸間PO決勝ラウンドへ進みました（エクアドルはラバトで敗退）。",
    },
    OFC: {
      label: "OFC",
      region: "オセアニア",
      decisionDateLabel: "確定",
      details: "ニュージーランドが直接出場枠を獲得。パプアニューギニアは12月5日のラバト予備ラウンドで敗退しました。",
    },
    PLAYOFF: {
      label: "大陸間PO",
      region: "大陸間プレーオフ大会",
      decisionDateLabel: "2027年2月23日〜3月6日",
      details: "12月10日リオ抽選で決勝3カードが確定：パス1 オーストリア vs エルサルバドル・パス2 ベネズエラ vs 南アフリカ・パス3 ハイチ vs ガーナ（勝者3カ国がポット4枠を獲得）。",
    },
  },
};

export function getLocalizedConfederation(
  conf: WwcConfederationAllocation,
  lang: Lang,
): WwcConfederationAllocation {
  if (lang === "en") return conf;
  const loc = CONFEDS_COPY[lang]?.[conf.id];
  return loc ? { ...conf, ...loc } : conf;
}

const CONTENDER_NAMES: Record<LocalizedLang, Record<string, string>> = {
  tr: {
    Austria: "Avusturya",
    "El Salvador": "El Salvador",
    Haiti: "Haiti",
    Venezuela: "Venezuela",
    "South Africa": "Güney Afrika",
    Ghana: "Gana",
    "Chinese Taipei": "Çin Taipeisi",
    Ecuador: "Ekvador",
    Uzbekistan: "Özbekistan",
    "Papua New Guinea": "Papua Yeni Gine",
  },
  pt: {
    Austria: "Áustria",
    "El Salvador": "El Salvador",
    Haiti: "Haiti",
    Venezuela: "Venezuela",
    "South Africa": "África do Sul",
    Ghana: "Gana",
    "Chinese Taipei": "Taipé Chinesa",
    Ecuador: "Equador",
    Uzbekistan: "Uzbequistão",
    "Papua New Guinea": "Papua-Nova Guiné",
  },
  es: {
    Austria: "Austria",
    "El Salvador": "El Salvador",
    Haiti: "Haití",
    Venezuela: "Venezuela",
    "South Africa": "Sudáfrica",
    Ghana: "Ghana",
    "Chinese Taipei": "China Taipéi",
    Ecuador: "Ecuador",
    Uzbekistan: "Uzbekistán",
    "Papua New Guinea": "Papúa Nueva Guinea",
  },
  fr: {
    Austria: "Autriche",
    "El Salvador": "Salvador",
    Haiti: "Haïti",
    Venezuela: "Venezuela",
    "South Africa": "Afrique du Sud",
    Ghana: "Ghana",
    "Chinese Taipei": "Taipei chinois",
    Ecuador: "Équateur",
    Uzbekistan: "Ouzbékistan",
    "Papua New Guinea": "Papouasie-Nouvelle-Guinée",
  },
  de: {
    Austria: "Österreich",
    "El Salvador": "El Salvador",
    Haiti: "Haiti",
    Venezuela: "Venezuela",
    "South Africa": "Südafrika",
    Ghana: "Ghana",
    "Chinese Taipei": "Chinesisch Taipeh",
    Ecuador: "Ecuador",
    Uzbekistan: "Usbekistan",
    "Papua New Guinea": "Papua-Neuguinea",
  },
  ar: {
    Austria: "النمسا",
    "El Salvador": "السلفادور",
    Haiti: "هايتي",
    Venezuela: "فنزويلا",
    "South Africa": "جنوب أفريقيا",
    Ghana: "غانا",
    "Chinese Taipei": "تايبيه الصينية",
    Ecuador: "الإكوادور",
    Uzbekistan: "أوزبكستان",
    "Papua New Guinea": "بابوا غينيا الجديدة",
  },
  ja: {
    Austria: "オーストリア",
    "El Salvador": "エルサルバドル",
    Haiti: "ハイチ",
    Venezuela: "ベネズエラ",
    "South Africa": "南アフリカ",
    Ghana: "ガーナ",
    "Chinese Taipei": "チャイニーズ・タイペイ",
    Ecuador: "エクアドル",
    Uzbekistan: "ウズベキスタン",
    "Papua New Guinea": "パプアニューギニア",
  },
};

export function localizePlayoffContender(entry: string, lang: Lang): string {
  if (lang === "en") return entry;
  const misc = getLocalizedUiMisc(lang);
  if (entry === "8th UEFA Play-Off winner") return misc.eighthUefaWinnerLabel;
  const hasFinalPhase = entry.endsWith(" (final phase)");
  const baseName = hasFinalPhase ? entry.replace(" (final phase)", "") : entry;
  const localizedName = CONTENDER_NAMES[lang]?.[baseName] ?? baseName;
  return hasFinalPhase ? `${localizedName} (${misc.playoffFinalPhaseTag})` : localizedName;
}

const UEFA_SECOND_LEG_24H: Record<string, string> = {
  "Dec 5 · 4:30 PM GMT": "16:30 GMT",
  "Dec 5 · 5:00 PM CET": "17:00 CET",
  "Dec 5 · 3:00 PM CET": "15:00 CET",
  "Dec 5 · 8:15 PM CET": "20:15 CET",
};

const FINAL_LABELS: Record<LocalizedLang, string> = {
  tr: "Sonuç",
  pt: "Final",
  es: "Final",
  fr: "Fin",
  de: "Ende",
  ar: "نهائي",
  ja: "試合終了",
};

export function localizeUefaSecondLegDate(raw: string, lang: Lang): string {
  if (lang === "en") return raw;
  const misc = getLocalizedUiMisc(lang);
  if (raw === "Dec 5 · Final") return `${misc.dec5Short} · ${FINAL_LABELS[lang]}`;
  const time24 = UEFA_SECOND_LEG_24H[raw];
  if (time24) return `${misc.dec5Short} · ${time24}`;
  if (raw === "Dec 5, 2026") return misc.dec5Full;
  return raw;
}

const UEFA_VENUES: Record<LocalizedLang, Record<string, string>> = {
  tr: { "Wembley Stadium, London": "Wembley Stadyumu, Londra", "3Arena, Stockholm": "3Arena, Stokholm", "Aviva Stadium, Dublin": "Aviva Stadyumu, Dublin" },
  pt: { "Wembley Stadium, London": "Estádio de Wembley, Londres", "3Arena, Stockholm": "3Arena, Estocolmo", "Aviva Stadium, Dublin": "Aviva Stadium, Dublin" },
  es: { "Wembley Stadium, London": "Estadio de Wembley, Londres", "3Arena, Stockholm": "3Arena, Estocolmo", "Aviva Stadium, Dublin": "Estadio Aviva, Dublín" },
  fr: { "Wembley Stadium, London": "Stade de Wembley, Londres", "3Arena, Stockholm": "3Arena, Stockholm", "Aviva Stadium, Dublin": "Aviva Stadium, Dublin" },
  de: { "Wembley Stadium, London": "Wembley-Stadion, London", "3Arena, Stockholm": "3Arena, Stockholm", "Aviva Stadium, Dublin": "Aviva Stadium, Dublin" },
  ar: { "Wembley Stadium, London": "ملعب ويمبلي، لندن", "3Arena, Stockholm": "3Arena، ستوكهولم", "Aviva Stadium, Dublin": "ملعب أفيفا، دبلن" },
  ja: { "Wembley Stadium, London": "ウェンブリー・スタジアム（ロンドン）", "3Arena, Stockholm": "3アリーナ（ストックホルム）", "Aviva Stadium, Dublin": "アビバ・スタジアム（ダブリン）" },
};

export function localizeUefaVenue(venue: string | undefined, lang: Lang): string | undefined {
  if (!venue || lang === "en") return venue;
  return UEFA_VENUES[lang]?.[venue] ?? venue;
}
