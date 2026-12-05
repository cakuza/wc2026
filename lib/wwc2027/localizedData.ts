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

export function getLocalizedTeamNote(note: string | undefined, lang: Lang): string | undefined {
  if (!note || lang === "en") return note;
  return TEAM_NOTES[lang]?.[note] ?? note;
}

const POT1_NOTES: Record<LocalizedLang, Record<string, string>> = {
  tr: {
    Brazil: "Ev sahibi · Otomatik 1. Torba (A1)",
    Spain: "Son şampiyon · UEFA lideri",
    "United States": "4× şampiyon · CONCACAF kontenjanı",
    Germany: "2× şampiyon · UEFA A Ligi lideri",
    Japan: "2011 şampiyonu · Asya'nın en üst sıradaki takımı",
    France: "UEFA A Ligi grup lideri",
    England: "Wembley rövanşı öncesi Ukrayna'ya karşı 4–0 önde",
    Sweden: "İskoçya'ya karşı 2–0 önde (elenirse Kanada yükselir)",
  },
  pt: {
    Brazil: "País-sede · Cabeça de chave fixo no Grupo A (A1)",
    Spain: "Atual campeã · Líder da UEFA no ranking",
    "United States": "4× campeã · Classificada pela CONCACAF",
    Germany: "2× campeã · Líder de grupo da Liga A UEFA",
    Japan: "Campeã em 2011 · Melhor seleção asiática no ranking",
    France: "Líder de grupo da Liga A UEFA",
    England: "Venceu a Ucrânia por 4–0 na ida antes da volta em Wembley",
    Sweden: "Venceu a Escócia por 2–0 na ida (Canadá sobe se a Suécia cair)",
  },
  es: {
    Brazil: "Anfitriona · Cabeza de serie fija en el Grupo A (A1)",
    Spain: "Vigente campeona · Mejor europea del ranking",
    "United States": "4× campeona · Clasificada por CONCACAF",
    Germany: "2× campeona · Líder de grupo de Liga A UEFA",
    Japan: "Campeona 2011 · Mejor selección asiática",
    France: "Líder de grupo de Liga A UEFA",
    England: "Lidera 4–0 ante Ucrania antes de la vuelta en Wembley",
    Sweden: "Lidera 2–0 ante Escocia (Canadá sube si cae Suecia)",
  },
  fr: {
    Brazil: "Pays hôte · Tête de série fixe en Groupe A (A1)",
    Spain: "Tenante du titre · N°1 européenne",
    "United States": "4× championne · Qualifiée via CONCACAF",
    Germany: "2× championne · Vainqueur de groupe Ligue A UEFA",
    Japan: "Championne 2011 · N°1 asiatique",
    France: "Vainqueur de groupe Ligue A UEFA",
    England: "Mène 4–0 contre l'Ukraine avant le retour à Wembley",
    Sweden: "Mène 2–0 contre l'Écosse (le Canada monte si elle perd)",
  },
  de: {
    Brazil: "Gastgeber · Automatisch Gruppenkopf A1",
    Spain: "Titelverteidiger · Bestplatziertes UEFA-Team",
    "United States": "4× Weltmeister · Über CONCACAF qualifiziert",
    Germany: "2× Weltmeister · UEFA Liga-A-Sieger",
    Japan: "Weltmeister 2011 · Bestes asiatisches Team",
    France: "UEFA Liga-A-Gruppensieger",
    England: "Führt 4:0 gegen Ukraine vor dem Rückspiel in Wembley",
    Sweden: "Führt 2:0 gegen Schottland (Kanada rückt bei Aus nach)",
  },
  ar: {
    Brazil: "المستضيف · مصنفة تلقائياً على رأس المجموعة A (A1)",
    Spain: "حاملة اللقب · الأعلى تصنيفاً في أوروبا",
    "United States": "بطلة العالم 4 مرات · متأهلة عن الكونكاكاف",
    Germany: "بطلة العالم مرتين · متصدرة دوري أوروبا A",
    Japan: "بطلة 2011 · الأعلى تصنيفاً في آسيا",
    France: "متصدرة مجموعة دوري أوروبا A",
    England: "تتقدم 4–0 على أوكرانيا قبل إياب ويمبلي",
    Sweden: "تتقدم 2–0 على اسكتلندا (تصعد كندا إن خسرت السويد)",
  },
  ja: {
    Brazil: "開催国・グループA (A1) 固定シード",
    Spain: "前回王者・欧州最上位",
    "United States": "4回優勝・北中米カリブ枠で通過",
    Germany: "2回優勝・UEFAリーグA首位",
    Japan: "2011年王者・アジア最上位",
    France: "UEFAリーグA首位通過",
    England: "ウェンブリー第2戦を前にウクライナに4–0リード",
    Sweden: "スコットランドに2–0リード（敗退ならカナダが繰り上げ）",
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
      displayDate: "5 Aralık 2026",
      location: "Avrupa, Houston ve Rabat",
      title: "UEFA Play-Off ve Rabat Ön Eleme Sonu (29/32 Takım)",
      summary: "8 UEFA rövanşında 7 doğrudan Avrupa bileti kesinleşir (İngiltere, Hollanda, İsveç, İtalya dahil). Aynı gün Rabat'tan 2 play-off finalisti çıkar ve Kanada–Jamaika CONCACAF finalini oynar.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 Aralık 2026",
      location: "FIFA",
      title: "FIFA Kadınlar Sıralaması Açıklanır (Torbalar Kesinleşir)",
      summary: "7 Aralık FIFA sıralaması 1–4. Torbaları belirler. Ev sahibi Brezilya otomatik olarak 1. Torba, A Grubu (A1) sırasına yerleşir.",
    },
    "playoff-draw": {
      displayDate: "10 Ara 2026 · 11:00 BRT (17:00 TSİ)",
      location: "Rio de Janeiro, Brezilya",
      title: "Kıtalararası Play-Off Kurası",
      summary: "Son 3 Dünya Kupası biletini belirleyecek Şubat–Mart 2027 Kıtalararası Play-Off eşleşmeleri çekilir.",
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
      displayDate: "5 de dezembro de 2026",
      location: "Europa, Houston e Rabat",
      title: "Fim dos Playoffs da UEFA e Preliminar em Rabat (29/32 Seleções)",
      summary: "Oito jogos de volta da UEFA definem 7 vagas diretas europeias (incluindo Inglaterra, Países Baixos, Suécia e Itália). No mesmo dia, Rabat define 2 finalistas da repescagem e Canadá e Jamaica jogam a final da CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 de dezembro de 2026",
      location: "FIFA",
      title: "Ranking Feminino da FIFA Define os 4 Potes",
      summary: "O Ranking da FIFA de 7 de dezembro fecha os Potes 1–4 do sorteio. O anfitrião Brasil fica fixo no Pote 1, Grupo A (posição A1).",
    },
    "playoff-draw": {
      displayDate: "10 dez 2026 · 11h00 BRT",
      location: "Rio de Janeiro, Brasil",
      title: "Sorteio da Repescagem Mundial",
      summary: "Define os confrontos da fase final da Repescagem Mundial (fev–mar 2027), que vale as últimas 3 vagas.",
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
      displayDate: "5 de diciembre de 2026",
      location: "Europa, Houston y Rabat",
      title: "Fin de Playoffs UEFA y Ronda de Rabat (29/32 Selecciones)",
      summary: "Ocho partidos de vuelta definen 7 plazas directas de Europa (Inglaterra, Países Bajos, Suecia e Italia). Ese mismo día Rabat decide 2 finalistas del repechaje y Canadá juega ante Jamaica la final de CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 de diciembre de 2026",
      location: "FIFA",
      title: "Ranking Femenino FIFA Define los 4 Bombos",
      summary: "El Ranking FIFA del 7 de diciembre cierra los Bombos 1–4. Brasil, como anfitriona, queda fija en el Bombo 1, Grupo A (A1).",
    },
    "playoff-draw": {
      displayDate: "10 dic 2026 · 11:00 BRT",
      location: "Río de Janeiro, Brasil",
      title: "Sorteo del Repechaje Mundial",
      summary: "Define los cruces de la fase final del repechaje (feb–mar 2027) por los últimos 3 boletos al Mundial.",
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
      displayDate: "5 décembre 2026",
      location: "Europe, Houston et Rabat",
      title: "Fin des barrages UEFA et tour de Rabat (29/32 Équipes)",
      summary: "Huit matchs retour attribuent 7 billets directs européens (Angleterre, Pays-Bas, Suède, Italie). Le même jour, Rabat qualifie 2 barragistes et le Canada affronte la Jamaïque en finale CONCACAF.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 décembre 2026",
      location: "FIFA",
      title: "Classement FIFA Féminin (Validation des 4 Chapeaux)",
      summary: "Le classement FIFA du 7 décembre fixe les Chapeaux 1 à 4. Le Brésil, pays hôte, est placé en Chapeau 1, Groupe A (A1).",
    },
    "playoff-draw": {
      displayDate: "10 déc. 2026 · 11h00 BRT (15h00 CET)",
      location: "Rio de Janeiro, Brésil",
      title: "Tirage des barrages intercontinentaux",
      summary: "Détermine le tableau de la phase finale des barrages mondiaux (fév–mars 2027) pour les 3 derniers billets.",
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
      displayDate: "5. Dezember 2026",
      location: "Europa, Houston & Rabat",
      title: "Ende der UEFA-Playoffs & Rabat-Vorrunde (29/32 Teams)",
      summary: "Acht Rückspiele vergeben 7 direkte Europa-Tickets (u. a. England, Niederlande, Schweden, Italien). Zugleich bringt Rabat 2 Playoff-Finalisten hervor und Kanada trifft im CONCACAF-Finale auf Jamaika.",
    },
    "fifa-ranking-pots": {
      displayDate: "7. Dezember 2026",
      location: "FIFA",
      title: "FIFA-Weltrangliste veröffentlicht (Lostöpfe fix)",
      summary: "Die FIFA-Rangliste vom 7. Dezember legt Lostöpfe 1–4 fest. Gastgeber Brasilien ist automatisch als A1 in Topf 1 gesetzt.",
    },
    "playoff-draw": {
      displayDate: "10. Dez. 2026 · 11:00 BRT (15:00 MEZ)",
      location: "Rio de Janeiro, Brasilien",
      title: "Auslosung der Interkontinental-Playoffs",
      summary: "Legt die K.-o.-Pfade für die Endrunde im Februar/März 2027 fest, in der die letzten 3 WM-Tickets vergeben werden.",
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
      displayDate: "5 ديسمبر 2026",
      location: "أوروبا وهيوستن والرباط",
      title: "ختام ملحق أوروبا ودور الرباط (29 من 32 منتخباً)",
      summary: "تُحسم 7 مقاعد أوروبية مباشرة في 8 مباريات إياب (بما فيها إنجلترا وهولندا والسويد وإيطاليا)، فيما يحدد دور الرباط متأهلين للملحق النهائي وتواجه كندا جامايكا في نهائي الكونكاكاف.",
    },
    "fifa-ranking-pots": {
      displayDate: "7 ديسمبر 2026",
      location: "FIFA",
      title: "صدور تصنيف الفيفا واعتماد الأوعية الأربعة",
      summary: "يحدد تصنيف الفيفا في 7 ديسمبر الأوعية 1–4 للقرعة، مع تثبيت البرازيل المستضيفة في الوعاء الأول على رأس المجموعة A (A1).",
    },
    "playoff-draw": {
      displayDate: "10 ديسمبر 2026 · 11:00 BRT",
      location: "ريو دي جانيرو، البرازيل",
      title: "قرعة الملحق العالمي",
      summary: "تحدد مسارات المرحلة النهائية من الملحق العالمي (فبراير–مارس 2027) لحسم آخر 3 بطاقات للمونديال.",
    },
    "final-draw": {
      displayDate: "11 ديسمبر 2026 · 13:30 BRT (19:30 مكة)",
      location: "متحف الفن الحديث (MAM Rio)، ريو",
      title: "قرعة دور المجموعات لكأس العالم للسيدات 2027",
      summary: "توزع المنتخبات الـ32 (29 متأهلاً + 3 مقاعد للملحق في الوعاء الرابع) على المجموعات A–H مباشرة على FIFA+، ويُنشر جدول الـ64 مباراة فور انتهاء الحفل.",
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
      displayDate: "2026年12月5日",
      location: "欧州・ヒューストン・ラバト",
      title: "UEFAプレーオフ＆ラバト予選終了（29/32カ国確定）",
      summary: "欧州プレーオフ第2戦8試合で直接出場7カ国が決定。同日ラバト予選から2カ国が大陸間PO最終へ進み、カナダ対ジャマイカのCONCACAF決勝も行われます。",
    },
    "fifa-ranking-pots": {
      displayDate: "2026年12月7日",
      location: "FIFA",
      title: "FIFA女子ランキング発表（ポット1〜4確定）",
      summary: "12月7日のFIFAランキングで抽選会のポット1〜4が確定。開催国ブラジルは自動的にポット1・グループA (A1) に入ります。",
    },
    "playoff-draw": {
      displayDate: "2026年12月10日 · 11:00 BRT",
      location: "リオデジャネイロ（ブラジル）",
      title: "大陸間プレーオフ抽選会",
      summary: "最後の出場3枠を争う2027年2〜3月の大陸間プレーオフ最終ラウンドの組み合わせを決定します。",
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
      decisionDateLabel: "5 Aralık 2026",
      details: "İspanya, Almanya, Fransa ve Danimarka A Ligi grup lideri olarak doğrudan katılıyor. 5 Aralık'taki 8 play-off eşleşmesinde en yüksek sıradaki 7 galip doğrudan Brezilya'ya gider; 8. galip kıtalararası play-off'a kalır.",
    },
    CONCACAF: {
      label: "CONCACAF",
      region: "Kuzey, Orta Amerika ve Karayipler",
      decisionDateLabel: "Tamamlandı",
      details: "Kanada, Jamaika, Meksika ve ABD Teksas'taki 2026 CONCACAF W Şampiyonası ile 4 doğrudan bileti aldı. El Salvador ve Haiti kıtalararası play-off'a kaldı.",
    },
    AFC: {
      label: "AFC",
      region: "Asya",
      decisionDateLabel: "Tamamlandı",
      details: "Asya'nın 6 doğrudan takımı kesinleşti. Özbekistan ve Çin Taipeisi Rabat ön eleme turuna geçti.",
    },
    CAF: {
      label: "CAF",
      region: "Afrika",
      decisionDateLabel: "Tamamlandı",
      details: "Afrika Uluslar Kupası'nda Kamerun ve Fas'ın yanında Cezayir ve Malavi ilk kez Dünya Kupası bileti aldı. Güney Afrika ve Gana play-off'a kaldı.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Güney Amerika (ev sahibi hariç)",
      decisionDateLabel: "Tamamlandı",
      details: "Arjantin ve Kolombiya, ev sahibi Brezilya'nın yanında Güney Amerika'nın 2 doğrudan biletini aldı. Ekvador ve Venezuela play-off yolunda.",
    },
    OFC: {
      label: "OFC",
      region: "Okyanusya",
      decisionDateLabel: "Tamamlandı",
      details: "Yeni Zelanda Okyanusya'nın doğrudan biletini aldı; Papua Yeni Gine Rabat ön elemesine geçti.",
    },
    PLAYOFF: {
      label: "Kıtalararası Play-Off",
      region: "Kıtalararası Turnuva",
      decisionDateLabel: "23 Şub – 6 Mar 2027",
      details: "Son 3 Dünya Kupası bileti için ikinci şans. 6 takım 5 Aralık'a kadar Rabat'ta oynar; ilk 2 takım Şubat–Mart 2027 final turunda El Salvador, Haiti, Venezuela ve 8. UEFA galibine katılır.",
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
      decisionDateLabel: "5 dez 2026",
      details: "Espanha, Alemanha, França e Dinamarca avançaram como líderes da Liga A. Oito confrontos de playoffs terminam em 5 dez: as 7 vencedoras mais bem ranqueadas vão direto ao Brasil e a 8ª vai à repescagem mundial.",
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
      details: "Todas as 6 vagas diretas da Ásia estão confirmadas. Uzbequistão e Taipé Chinesa avançaram à fase preliminar de Rabat.",
    },
    CAF: {
      label: "CAF",
      region: "África",
      decisionDateLabel: "Concluído",
      details: "Definido na Copa Africana Feminina: Argélia e Malawi estreiam em Copas ao lado de Camarões e Marrocos. África do Sul e Gana foram à repescagem.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "América do Sul (exceto sede)",
      decisionDateLabel: "Concluído",
      details: "Argentina e Colômbia ficaram com as duas vagas diretas sul-americanas além do anfitrião Brasil. Equador e Venezuela estão na repescagem.",
    },
    OFC: {
      label: "OFC",
      region: "Oceania",
      decisionDateLabel: "Concluído",
      details: "A Nova Zelândia garantiu a vaga direta da Oceania; Papua-Nova Guiné avançou à fase preliminar em Rabat.",
    },
    PLAYOFF: {
      label: "Repescagem Mundial",
      region: "Torneio Intercontinental",
      decisionDateLabel: "23 fev – 6 mar 2027",
      details: "Segunda chance pelas últimas 3 vagas. Seis seleções disputam a preliminar em Rabat até 5 dez; as 2 melhores se juntam a El Salvador, Haiti, Venezuela e à 8ª vencedora da UEFA em fev–mar 2027.",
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
      decisionDateLabel: "5 dic 2026",
      details: "España, Alemania, Francia y Dinamarca clasificaron como líderes de la Liga A. Ocho eliminatorias terminan el 5 dic: las 7 ganadoras mejor ubicadas van directo a Brasil y la 8.ª va al repechaje mundial.",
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
      details: "Las 6 plazas directas de Asia están confirmadas. Uzbekistán y China Taipéi pasaron a la ronda preliminar en Rabat.",
    },
    CAF: {
      label: "CAF",
      region: "África",
      decisionDateLabel: "Completado",
      details: "Argelia y Malaui debutan en el Mundial junto a Camerún y Marruecos. Sudáfrica y Ghana pasaron al repechaje mundial.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Sudamérica (sin anfitriona)",
      decisionDateLabel: "Completado",
      details: "Argentina y Colombia lograron los dos cupos directos junto a Brasil. Ecuador y Venezuela disputan el repechaje.",
    },
    OFC: {
      label: "OFC",
      region: "Oceanía",
      decisionDateLabel: "Completado",
      details: "Nueva Zelanda obtuvo el cupo directo; Papúa Nueva Guinea pasó a la ronda preliminar en Rabat.",
    },
    PLAYOFF: {
      label: "Repechaje Mundial",
      region: "Torneo Intercontinental",
      decisionDateLabel: "23 feb – 6 mar 2027",
      details: "Última oportunidad por 3 boletos. Seis selecciones juegan en Rabat hasta el 5 dic; las 2 mejores se suman a El Salvador, Haití, Venezuela y la 8.ª ganadora UEFA en feb–mar 2027.",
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
      decisionDateLabel: "5 déc. 2026",
      details: "L'Espagne, l'Allemagne, la France et le Danemark sont qualifiées en tant que vainqueurs de groupe Ligue A. Le 5 déc., les 7 meilleures gagnantes des 8 barrages vont directement au Brésil ; la 8e dispute les barrages mondiaux.",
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
      details: "Les 6 places directes d'Asie sont attribuées. L'Ouzbékistan et Taipei chinois jouent le tour préliminaire à Rabat.",
    },
    CAF: {
      label: "CAF",
      region: "Afrique",
      decisionDateLabel: "Terminé",
      details: "L'Algérie et le Malawi décrochent leur toute première qualification aux côtés du Cameroun et du Maroc. L'Afrique du Sud et le Ghana passent par les barrages.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Amérique du Sud (hors hôte)",
      decisionDateLabel: "Terminé",
      details: "L'Argentine et la Colombie prennent les 2 places directes derrière le Brésil. L'Équateur et le Venezuela disputent les barrages.",
    },
    OFC: {
      label: "OFC",
      region: "Océanie",
      decisionDateLabel: "Terminé",
      details: "La Nouvelle-Zélande prend le billet direct ; la Papouasie-Nouvelle-Guinée dispute le tour préliminaire à Rabat.",
    },
    PLAYOFF: {
      label: "Barrages Mondiaux",
      region: "Tournoi Intercontinental",
      decisionDateLabel: "23 fév – 6 mars 2027",
      details: "Dernière chance pour les 3 derniers billets. Six nations jouent à Rabat jusqu'au 5 déc. ; les 2 meilleures rejoignent le Salvador, Haïti, le Venezuela et le 8e vainqueur UEFA en fév–mars 2027.",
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
      decisionDateLabel: "5. Dez. 2026",
      details: "Spanien, Deutschland, Frankreich und Dänemark sind als Liga-A-Sieger direkt dabei. Am 5. Dez. gehen die 7 bestplatzierten Gewinner der 8 Playoffs direkt nach Brasilien; Platz 8 geht in die globalen Playoffs.",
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
      details: "Alle 6 direkten Asien-Tickets sind vergeben. Usbekistan und Chinesisch Taipeh spielen die Vorrunde in Rabat.",
    },
    CAF: {
      label: "CAF",
      region: "Afrika",
      decisionDateLabel: "Abgeschlossen",
      details: "Algerien und Malawi feiern neben Kamerun und Marokko ihr WM-Debüt. Südafrika und Ghana spielen in den globalen Playoffs.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "Südamerika (ohne Gastgeber)",
      decisionDateLabel: "Abgeschlossen",
      details: "Argentinien und Kolumbien sicherten sich die 2 Direktplätze neben Brasilien. Ecuador und Venezuela gehen in die Playoffs.",
    },
    OFC: {
      label: "OFC",
      region: "Ozeanien",
      decisionDateLabel: "Abgeschlossen",
      details: "Neuseeland sicherte sich das Direktticket; Papua-Neuguinea spielt die Vorrunde in Rabat.",
    },
    PLAYOFF: {
      label: "Globale Playoffs",
      region: "Interkontinental-Turnier",
      decisionDateLabel: "23. Feb – 6. Mär 2027",
      details: "Letzte Chance auf 3 WM-Plätze. Sechs Teams spielen bis 5. Dez. in Rabat; die Top 2 treffen im Feb–Mär 2027 auf El Salvador, Haiti, Venezuela und den 8. UEFA-Playoff-Sieger.",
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
      decisionDateLabel: "5 ديسمبر 2026",
      details: "تأهلت إسبانيا وألمانيا وفرنسا والدنمارك كمتصدرات مجموعات دوري أوروبا A. وفي 5 ديسمبر تتأهل أفضل 7 منتخبات فائزة في الملحق مباشرة، بينما ينتقل الفائز الثامن للملحق العالمي.",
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
      details: "اكتملت المقاعد الآسيوية الستة المباشرة، وانتقلت أوزبكستان وتايبيه الصينية إلى الدور التمهيدي للملحق العالمي في الرباط.",
    },
    CAF: {
      label: "CAF",
      region: "أفريقيا",
      decisionDateLabel: "مكتمل",
      details: "تأهلت الجزائر ومالاوي للمرة الأولى تاريخياً بجانب الكاميرون والمغرب، فيما انتقلت جنوب أفريقيا وغانا إلى الملحق العالمي.",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "أمريكا الجنوبية (عدا المستضيف)",
      decisionDateLabel: "مكتمل",
      details: "حجزت الأرجنتين وكولومبيا المقعدين المباشرين بجانب البرازيل، فيما تخوض الإكوادور وفنزويلا الملحق العالمي.",
    },
    OFC: {
      label: "OFC",
      region: "أوقيانوسيا",
      decisionDateLabel: "مكتمل",
      details: "حجزت نيوزيلندا المقعد المباشر لأوقيانوسيا، وانتقلت بابوا غينيا الجديدة إلى الدور التمهيدي في الرباط.",
    },
    PLAYOFF: {
      label: "الملحق العالمي",
      region: "بطولة بين القارات",
      decisionDateLabel: "23 فبر – 6 مارس 2027",
      details: "فرصة أخيرة لحسم آخر 3 بطاقات. تلعب 6 منتخبات في الرباط حتى 5 ديسمبر ليتأهل اثنان منها إلى النهائيات في فبراير–مارس 2027 مع السلفادور وهايتي وفنزويلا والفائز الثامن أوروبياً.",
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
      decisionDateLabel: "2026年12月5日",
      details: "スペイン、ドイツ、フランス、デンマークがリーグA首位で通過。12月5日のプレーオフ8組の上位7勝者が直接出場し、8位の勝者は大陸間プレーオフへ回ります。",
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
      details: "アジア直接出場6カ国が確定。ウズベキスタンとチャイニーズ・タイペイはラバト予備ラウンドへ進みました。",
    },
    CAF: {
      label: "CAF",
      region: "アフリカ",
      decisionDateLabel: "確定",
      details: "カメルーンとモロッコに加え、アルジェリアとマラウイがW杯初出場を決定。南アフリカとガーナは大陸間プレーオフへ進みました。",
    },
    CONMEBOL: {
      label: "CONMEBOL",
      region: "南米（開催国除く）",
      decisionDateLabel: "確定",
      details: "開催国ブラジルに加え、アルゼンチンとコロンビアが直接出場2枠を獲得。エクアドルとベネズエラは大陸間プレーオフへ。",
    },
    OFC: {
      label: "OFC",
      region: "オセアニア",
      decisionDateLabel: "確定",
      details: "ニュージーランドが直接出場枠を獲得。パプアニューギニアはラバト予備ラウンドへ進みました。",
    },
    PLAYOFF: {
      label: "大陸間PO",
      region: "大陸間プレーオフ大会",
      decisionDateLabel: "2027年2月23日〜3月6日",
      details: "残り3枠を懸けた最終予選。6カ国が12月5日までラバトで戦い、上位2カ国がエルサルバドル、ハイチ、ベネズエラ、UEFA8位勝者と最終ラウンドで激突します。",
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

export function localizeUefaSecondLegDate(raw: string, lang: Lang): string {
  if (lang === "en") return raw;
  const misc = getLocalizedUiMisc(lang);
  const time24 = UEFA_SECOND_LEG_24H[raw];
  if (time24) return `${misc.dec5Short} · ${time24}`;
  if (raw === "Dec 5, 2026") return misc.dec5Full;
  return raw;
}

const UEFA_VENUES: Record<LocalizedLang, Record<string, string>> = {
  tr: { "Wembley Stadium, London": "Wembley Stadyumu, Londra", "3Arena, Stockholm": "3Arena, Stokholm" },
  pt: { "Wembley Stadium, London": "Estádio de Wembley, Londres", "3Arena, Stockholm": "3Arena, Estocolmo" },
  es: { "Wembley Stadium, London": "Estadio de Wembley, Londres", "3Arena, Stockholm": "3Arena, Estocolmo" },
  fr: { "Wembley Stadium, London": "Stade de Wembley, Londres", "3Arena, Stockholm": "3Arena, Stockholm" },
  de: { "Wembley Stadium, London": "Wembley-Stadion, London", "3Arena, Stockholm": "3Arena, Stockholm" },
  ar: { "Wembley Stadium, London": "ملعب ويمبلي، لندن", "3Arena, Stockholm": "3Arena، ستوكهولم" },
  ja: { "Wembley Stadium, London": "ウェンブリー・スタジアム（ロンドン）", "3Arena, Stockholm": "3アリーナ（ストックホルム）" },
};

export function localizeUefaVenue(venue: string | undefined, lang: Lang): string | undefined {
  if (!venue || lang === "en") return venue;
  return UEFA_VENUES[lang]?.[venue] ?? venue;
}
