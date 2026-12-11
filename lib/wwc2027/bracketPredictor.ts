import type { Lang } from "@/lib/i18n";
import {
  SIM_GROUP_LETTERS,
  getOfficialWwcDraw,
  type SimGroupLetter,
  type SimTeam,
} from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_KNOCKOUT_FIXTURES,
  type KnockoutFixtureSpec,
} from "@/lib/wwc2027/groupsScheduleData";

export type GroupTopTwoIndices = readonly [0 | 1 | 2 | 3, 0 | 1 | 2 | 3];
export type GroupPicksMap = Record<SimGroupLetter, GroupTopTwoIndices>;
/** "0" = home wins, "1" = away wins, "a" = auto (higher FIFA ranking / lower rank number wins) */
export type MatchChoice = "0" | "1" | "a";
export type KnockoutChoicesMap = Record<number, MatchChoice>;

export interface BracketPredictorState {
  groupPicks: GroupPicksMap;
  koChoices: KnockoutChoicesMap;
}

export interface ResolvedPredictorMatch {
  spec: KnockoutFixtureSpec;
  home: SimTeam;
  away: SimTeam;
  winnerSide: 0 | 1;
  winner: SimTeam;
  loser: SimTeam;
  isUserOverride: boolean;
}

export interface ResolvedBracketTree {
  matchesByNumber: Record<number, ResolvedPredictorMatch>;
  leftR16: ResolvedPredictorMatch[]; // 49, 50, 53, 54
  rightR16: ResolvedPredictorMatch[]; // 51, 52, 55, 56
  leftQf: ResolvedPredictorMatch[]; // 57, 58
  rightQf: ResolvedPredictorMatch[]; // 59, 60
  leftSf: ResolvedPredictorMatch; // 61
  rightSf: ResolvedPredictorMatch; // 62
  thirdPlace: ResolvedPredictorMatch; // 63
  finalMatch: ResolvedPredictorMatch; // 64
  champion: SimTeam;
  runnerUp: SimTeam;
  bronze: SimTeam;
}

const VALID_IDX = [0, 1, 2, 3] as const;

function isSlotIdx(n: number): n is 0 | 1 | 2 | 3 {
  return n === 0 || n === 1 || n === 2 || n === 3;
}

/**
 * Default Group A–H 1st & 2nd picks ordered by official Dec 7 FIFA Ranking / Elo advancement odds.
 */
export function buildDefaultBracketState(): BracketPredictorState {
  const official = getOfficialWwcDraw();
  const groupPicks = {} as GroupPicksMap;

  for (const grp of official.groups) {
    const ranked = grp.teams
      .map((team, idx) => ({
        idx: idx as 0 | 1 | 2 | 3,
        odds: grp.advancementOdds[team.key] ?? 0,
        rank: team.rank,
      }))
      .sort((a, b) => b.odds - a.odds || a.rank - b.rank);
    groupPicks[grp.group] = [ranked[0].idx, ranked[1].idx];
  }

  const koChoices: KnockoutChoicesMap = {};
  for (const km of WWC2027_KNOCKOUT_FIXTURES) {
    koChoices[km.matchNumber] = "a";
  }

  return { groupPicks, koChoices };
}

/**
 * Promote or assign a team slot (0..3) into a group's [1st, 2nd] selection:
 * - If already 1st -> swap 1st and 2nd
 * - If currently 2nd -> promote to 1st (previous 1st becomes 2nd)
 * - Otherwise -> set as 2nd (preserving current 1st); a second click promotes it to 1st!
 */
export function toggleGroupSlotPick(
  current: GroupTopTwoIndices,
  clickedSlot: 0 | 1 | 2 | 3,
): GroupTopTwoIndices {
  const [first, second] = current;
  if (clickedSlot === first) {
    return [second, first];
  }
  if (clickedSlot === second) {
    return [second, first];
  }
  return [first, clickedSlot];
}

export function resolveBracketTree(state: BracketPredictorState): ResolvedBracketTree {
  const official = getOfficialWwcDraw();
  const groupMap = new Map(official.groups.map((g) => [g.group, g]));

  const resolveGroupCode = (code: string): SimTeam => {
    const pos = code[0]; // "1" | "2"
    const letter = code[1] as SimGroupLetter;
    const grp = groupMap.get(letter)!;
    const [firstIdx, secondIdx] = state.groupPicks[letter];
    return pos === "1" ? grp.teams[firstIdx] : grp.teams[secondIdx];
  };

  const matchesByNumber: Record<number, ResolvedPredictorMatch> = {};

  const resolveCode = (code: string): SimTeam => {
    if (code.startsWith("W")) {
      const mNum = Number(code.slice(1));
      return matchesByNumber[mNum].winner;
    }
    if (code.startsWith("L")) {
      const mNum = Number(code.slice(1));
      return matchesByNumber[mNum].loser;
    }
    return resolveGroupCode(code);
  };

  for (const spec of WWC2027_KNOCKOUT_FIXTURES) {
    const home = resolveCode(spec.homeCode);
    const away = resolveCode(spec.awayCode);
    const rawChoice = state.koChoices[spec.matchNumber] ?? "a";
    let winnerSide: 0 | 1;
    if (rawChoice === "0") {
      winnerSide = 0;
    } else if (rawChoice === "1") {
      winnerSide = 1;
    } else {
      winnerSide = home.rank <= away.rank ? 0 : 1;
    }
    const winner = winnerSide === 0 ? home : away;
    const loser = winnerSide === 0 ? away : home;
    matchesByNumber[spec.matchNumber] = {
      spec,
      home,
      away,
      winnerSide,
      winner,
      loser,
      isUserOverride: rawChoice !== "a",
    };
  }

  return {
    matchesByNumber,
    leftR16: [49, 50, 53, 54].map((n) => matchesByNumber[n]),
    rightR16: [51, 52, 55, 56].map((n) => matchesByNumber[n]),
    leftQf: [57, 58].map((n) => matchesByNumber[n]),
    rightQf: [59, 60].map((n) => matchesByNumber[n]),
    leftSf: matchesByNumber[61],
    rightSf: matchesByNumber[62],
    thirdPlace: matchesByNumber[63],
    finalMatch: matchesByNumber[64],
    champion: matchesByNumber[64].winner,
    runnerUp: matchesByNumber[64].loser,
    bronze: matchesByNumber[63].winner,
  };
}

export function serializeBracketState(state: BracketPredictorState): string {
  const gpPart = SIM_GROUP_LETTERS.map((g) => {
    const [f, s] = state.groupPicks[g];
    return `${f}${s}`;
  }).join("");
  const koPart = WWC2027_KNOCKOUT_FIXTURES.map(
    (km) => state.koChoices[km.matchNumber] ?? "a",
  ).join("");
  return `${gpPart}-${koPart}`;
}

export function deserializeBracketState(raw: string | null): BracketPredictorState | null {
  if (!raw || !/^[0-3]{16}-[01a]{16}$/.test(raw)) return null;
  const [gpPart, koPart] = raw.split("-");
  const groupPicks = {} as GroupPicksMap;
  for (let i = 0; i < SIM_GROUP_LETTERS.length; i++) {
    const f = Number(gpPart[i * 2]);
    const s = Number(gpPart[i * 2 + 1]);
    if (!isSlotIdx(f) || !isSlotIdx(s) || f === s || !VALID_IDX.includes(f)) {
      return null;
    }
    groupPicks[SIM_GROUP_LETTERS[i]] = [f, s];
  }
  const koChoices: KnockoutChoicesMap = {};
  WWC2027_KNOCKOUT_FIXTURES.forEach((km, idx) => {
    const ch = koPart[idx] as MatchChoice;
    koChoices[km.matchNumber] = ch === "0" || ch === "1" ? ch : "a";
  });
  return { groupPicks, koChoices };
}

export interface BracketPredictorCopy {
  jumpCta: string;
  eyebrow: string;
  heading: string;
  lead: string;
  step1Title: string;
  step1Hint: string;
  toggleStep1Show: string;
  toggleStep1Hide: string;
  badge1st: string;
  badge2nd: string;
  step2Title: string;
  step2Hint: string;
  leftPathHeading: string;
  rightPathHeading: string;
  finalsHeading: string;
  colR16: string;
  colQf: string;
  colSf: string;
  championLabel: string;
  runnerUpLabel: string;
  thirdPlaceLabel: string;
  btnReset: string;
  btnCopyLink: string;
  btnCopiedLink: string;
  btnCopyText: string;
  btnCopiedText: string;
  btnDownloadPng: string;
}

const COPY: Record<Lang, BracketPredictorCopy> = {
  en: {
    jumpCta: "Interactive Bracket Predictor ↓",
    eyebrow: "Interactive Path-to-Final Tool · Official Matches 49–64",
    heading: "2027 Knockout Bracket & Champion Predictor",
    lead:
      "Pick 1st and 2nd place in Groups A–H and tap your winners across all 16 official knockout fixtures from the Round of 16 (July 10) to the Maracanã Final (July 25, 2027).",
    step1Title: "Step 1 · Customize Group A–H Winners (1st) & Runners-Up (2nd)",
    step1Hint: "Tap any country to place it in Top 2; tap 2nd to promote it to 1st.",
    toggleStep1Show: "Edit Group A–H Top-2 Picks",
    toggleStep1Hide: "Hide Group Top-2 Picker",
    badge1st: "1st",
    badge2nd: "2nd",
    step2Title: "Step 2 · Tap Match Winners Through the Maracanã Final",
    step2Hint: "Pre-filled by official Dec 7 FIFA Ranking; tap any team card to flip the winner.",
    leftPathHeading: "Left Bracket Half → Semi-Final 1 (Jul 20 · São Paulo)",
    rightPathHeading: "Right Bracket Half → Semi-Final 2 (Jul 21 · Rio Maracanã)",
    finalsHeading: "Finals Weekend · Jul 24 São Paulo & Jul 25 Maracanã Final",
    colR16: "Round of 16",
    colQf: "Quarter-Finals",
    colSf: "Semi-Final",
    championLabel: "Predicted 2027 Champion",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "3rd Place",
    btnReset: "Reset to FIFA Rank Favorites",
    btnCopyLink: "Copy Shareable Bracket Link",
    btnCopiedLink: "Bracket Link Copied ✓",
    btnCopyText: "Copy Bracket Summary",
    btnCopiedText: "Summary Copied ✓",
    btnDownloadPng: "Download Bracket PNG Card",
  },
  tr: {
    jumpCta: "İnteraktif Eleme Ağacı Tahmincisi ↓",
    eyebrow: "İnteraktif Şampiyonluk Yolu Aracı · Resmi 49–64. Maçlar",
    heading: "2027 Eleme Ağacı ve Şampiyonluk Tahmincisi",
    lead:
      "A–H gruplarında ilk 2 sırayı seçin; Son 16 Turu'ndan (10 Temmuz) Rio Maracanã Finali'ne (25 Temmuz 2027) kadar 16 resmi eleme maçının kazananlarını tıklayarak kendi şampiyonluk yolunuzu oluşturun.",
    step1Title: "1. Adım · A–H Gruplarında 1. ve 2. Takımları Özelleştir",
    step1Hint: "Herhangi bir ülkeye tıklayarak İlk 2'ye alın; 2. sıradakine tıklayarak 1. sıraya yükseltin.",
    toggleStep1Show: "Grup 1. ve 2. Seçimlerini Düzenle",
    toggleStep1Hide: "Grup Seçiciyi Gizle",
    badge1st: "1.",
    badge2nd: "2.",
    step2Title: "2. Adım · Maracanã Finali'ne Kadar Kazananları Seç",
    step2Hint: "7 Aralık FIFA Sıralaması favorileriyle başlar; tur atlatmak istediğiniz takıma tıklayın.",
    leftPathHeading: "Sol Eleme Yolu → 1. Yarı Final (20 Tem · São Paulo)",
    rightPathHeading: "Sağ Eleme Yolu → 2. Yarı Final (21 Tem · Rio Maracanã)",
    finalsHeading: "Final Hafta Sonu · 24 Tem São Paulo & 25 Tem Maracanã Finali",
    colR16: "Son 16 Turu",
    colQf: "Çeyrek Final",
    colSf: "Yarı Final",
    championLabel: "2027 Şampiyon Tahmininiz",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "Üçüncü",
    btnReset: "FIFA Sıralaması Favorilerine Sıfırla",
    btnCopyLink: "Tahmin Linkini Kopyala",
    btnCopiedLink: "Tahmin Linki Kopyalandı ✓",
    btnCopyText: "Özeti Kopyala",
    btnCopiedText: "Özet Kopyalandı ✓",
    btnDownloadPng: "Eleme Ağacı PNG Kartı İndir",
  },
  pt: {
    jumpCta: "Simulador do Chaveamento ↓",
    eyebrow: "Simulador Interativo do Mata-Mata · Jogos Oficiais 49 a 64",
    heading: "Simulador do Chaveamento da Copa Feminina 2027",
    lead:
      "Escolha 1º e 2º colocados nos Grupos A–H e clique nas vencedoras dos 16 confrontos oficiais do mata-mata, das Oitavas (10 jul) até a Final no Maracanã (25 jul 2027).",
    step1Title: "Passo 1 · Escolha 1º e 2º de Cada Grupo (A–H)",
    step1Hint: "Toque em uma seleção para colocá-la no G-2; toque na 2ª para promovê-la a 1ª do grupo.",
    toggleStep1Show: "Editar 1º e 2º dos Grupos A–H",
    toggleStep1Hide: "Ocultar Seleção de Grupos",
    badge1st: "1º",
    badge2nd: "2º",
    step2Title: "Passo 2 · Clique nos Vencedores até a Final no Maracanã",
    step2Hint: "Preenchido pelo Ranking FIFA de 7 dez; clique em qualquer seleção para avançar de fase.",
    leftPathHeading: "Chave Esquerda → Semifinal 1 (20 jul · São Paulo)",
    rightPathHeading: "Chave Direita → Semifinal 2 (21 jul · Rio Maracanã)",
    finalsHeading: "Finais · 24 jul São Paulo (3º Lugar) e 25 jul Final no Maracanã",
    colR16: "Oitavas de Final",
    colQf: "Quartas de Final",
    colSf: "Semifinal",
    championLabel: "Sua Campeã de 2027",
    runnerUpLabel: "Vice-campeã",
    thirdPlaceLabel: "3º Lugar",
    btnReset: "Restaurar Favoritas do Ranking FIFA",
    btnCopyLink: "Copiar Link do Chaveamento",
    btnCopiedLink: "Link Copiado ✓",
    btnCopyText: "Copiar Resumo",
    btnCopiedText: "Resumo Copiado ✓",
    btnDownloadPng: "Baixar Imagem PNG do Chaveamento",
  },
  es: {
    jumpCta: "Simulador de Llaves Eliminatorias ↓",
    eyebrow: "Simulador Interactivo de Eliminatorias · Partidos 49 al 64",
    heading: "Simulador de Llaves y Campeón Mundial Femenino / Femenil 2027",
    lead:
      "Elige 1.º y 2.º lugar de los Grupos A–H y pulsa las ganadoras de los 16 cruces oficiales desde Octavos de Final (10 jul) hasta la Final en el Maracaná (25 jul 2027).",
    step1Title: "Paso 1 · Personaliza 1.º y 2.º de los Grupos A–H",
    step1Hint: "Toca una selección para meterla al Top 2; toca la 2.ª para subirla al 1.º puesto.",
    toggleStep1Show: "Editar 1.º y 2.º de los Grupos A–H",
    toggleStep1Hide: "Ocultar Selector de Grupos",
    badge1st: "1.º",
    badge2nd: "2.º",
    step2Title: "Paso 2 · Elige Ganadoras hasta la Final en el Maracaná",
    step2Hint: "Prellenado según el Ranking FIFA del 7 dic; toca cualquier selección para cambiar la ganadora.",
    leftPathHeading: "Cuadro Izquierdo → Semifinal 1 (20 jul · São Paulo)",
    rightPathHeading: "Cuadro Derecho → Semifinal 2 (21 jul · Río Maracaná)",
    finalsHeading: "Fin de Semana Final · 24 jul São Paulo y 25 jul Final Maracaná",
    colR16: "Octavos de Final",
    colQf: "Cuartos de Final",
    colSf: "Semifinal",
    championLabel: "Campeona Predicha 2027",
    runnerUpLabel: "Subcampeona",
    thirdPlaceLabel: "3.er Puesto",
    btnReset: "Restaurar Favoritas Ranking FIFA",
    btnCopyLink: "Copiar Enlace de Llaves",
    btnCopiedLink: "Enlace Copiado ✓",
    btnCopyText: "Copiar Resumen",
    btnCopiedText: "Resumen Copiado ✓",
    btnDownloadPng: "Descargar Tarjeta PNG de Llaves",
  },
  fr: {
    jumpCta: "Simulateur du Tableau Final ↓",
    eyebrow: "Simulateur Interactif Phase Finale · Matchs Officiels 49 à 64",
    heading: "Simulateur du Tableau Final Coupe du Monde Féminine 2027",
    lead:
      "Choisissez les 1res et 2es des Groupes A–H puis cliquez sur les vainqueurs des 16 matchs à élimination directe, des Huitièmes (10 juil.) à la Finale au Maracanã (25 juil. 2027).",
    step1Title: "Étape 1 · Choisir 1re et 2e des Groupes A–H",
    step1Hint: "Cliquez sur une nation pour la placer dans le Top 2 ; cliquez sur la 2e pour la passer 1re.",
    toggleStep1Show: "Modifier le Top 2 des Groupes A–H",
    toggleStep1Hide: "Masquer la Sélection des Poules",
    badge1st: "1re",
    badge2nd: "2e",
    step2Title: "Étape 2 · Cliquez sur les Vainqueurs jusqu'à la Finale",
    step2Hint: "Pré-rempli selon le classement FIFA du 7 déc. ; cliquez sur une équipe pour la qualifier.",
    leftPathHeading: "Moitié Gauche → Demi-finale 1 (20 juil. · São Paulo)",
    rightPathHeading: "Moitié Droite → Demi-finale 2 (21 juil. · Rio Maracanã)",
    finalsHeading: "Week-end Final · 24 juil. São Paulo & 25 juil. Finale Maracanã",
    colR16: "Huitièmes",
    colQf: "Quarts",
    colSf: "Demi-finale",
    championLabel: "Championne Prédite 2027",
    runnerUpLabel: "Finaliste",
    thirdPlaceLabel: "3e Place",
    btnReset: "Réinitialiser (Favoris FIFA)",
    btnCopyLink: "Copier le Lien du Tableau",
    btnCopiedLink: "Lien Copié ✓",
    btnCopyText: "Copier le Résumé",
    btnCopiedText: "Résumé Copié ✓",
    btnDownloadPng: "Télécharger Carte PNG du Tableau",
  },
  de: {
    jumpCta: "Interaktiver Turnierbaum-Rechner ↓",
    eyebrow: "Interaktiver K.-o.-Turnierbaum · Offizielle Spiele 49 bis 64",
    heading: "Frauen-WM 2027 K.-o.-Turnierbaum & Weltmeister-Rechner",
    lead:
      "Wähle Platz 1 und 2 der Gruppen A–H und tippe alle 16 K.-o.-Duelle vom Achtelfinale (10. Juli) bis zum Finale im Maracanã (25. Juli 2027) durch.",
    step1Title: "Schritt 1 · Gruppensieger (1.) & Zweite (2.) der Gruppen A–H wählen",
    step1Hint: "Tippe auf ein Team für die Top 2; tippe auf Platz 2, um es auf Platz 1 zu setzen.",
    toggleStep1Show: "Top 2 der Gruppen A–H anpassen",
    toggleStep1Hide: "Gruppen-Auswahl ausblenden",
    badge1st: "1.",
    badge2nd: "2.",
    step2Title: "Schritt 2 · Sieger bis zum Maracanã-Finale antippen",
    step2Hint: "Vorausgefüllt nach FIFA-Weltrangliste (7. Dez.); tippe auf ein Team, um es weiterzuschicken.",
    leftPathHeading: "Linke Baumhälfte → Halbfinale 1 (20. Juli · São Paulo)",
    rightPathHeading: "Rechte Baumhälfte → Halbfinale 2 (21. Juli · Rio Maracanã)",
    finalsHeading: "Final-Wochenende · 24. Juli São Paulo & 25. Juli Finale Maracanã",
    colR16: "Achtelfinale",
    colQf: "Viertelfinale",
    colSf: "Halbfinale",
    championLabel: "Dein WM-Sieger 2027",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "3. Platz",
    btnReset: "Auf FIFA-Favoriten zurücksetzen",
    btnCopyLink: "Turnierbaum-Link kopieren",
    btnCopiedLink: "Link kopiert ✓",
    btnCopyText: "Übersicht kopieren",
    btnCopiedText: "Kopiert ✓",
    btnDownloadPng: "Turnierbaum als PNG speichern",
  },
  ar: {
    jumpCta: "محاكي شجرة الإقصائيات ↓",
    eyebrow: "أداة توقع الطريق إلى النهائي · المباريات الرسمية 49 إلى 64",
    heading: "محاكي الأدوار الإقصائية وبطل كأس العالم للسيدات 2027",
    lead:
      "اختر المركزين الأول والثاني في المجموعات A–H واضغط على الفائزين في جميع المباريات الإقصائية الـ16 من دور الـ16 (10 يوليو) حتى نهائي ماراكانا (25 يوليو 2027).",
    step1Title: "الخطوة 1 · تحديد المتصدر والوصيف في المجموعات A–H",
    step1Hint: "اضغط على أي منتخب لوضعه ضمن أول مركزين، واضغط على الثاني لرفعه إلى الصدارة.",
    toggleStep1Show: "تعديل أول وثاني المجموعات A–H",
    toggleStep1Hide: "إخفاء اختيار المجموعات",
    badge1st: "1",
    badge2nd: "2",
    step2Title: "الخطوة 2 · اختر الفائزين حتى نهائي ماراكانا",
    step2Hint: "مملوء مسبقاً وفق تصنيف الفيفا في 7 ديسمبر؛ اضغط على أي منتخب لتأهيله للدور التالي.",
    leftPathHeading: "المسار الأيسر ← نصف النهائي 1 (20 يوليو · ساو باولو)",
    rightPathHeading: "المسار الأيمن ← نصف النهائي 2 (21 يوليو · ريو ماراكانا)",
    finalsHeading: "عطلة النهائي · 24 يوليو ساو باولو و25 يوليو نهائي ماراكانا",
    colR16: "دور الـ16",
    colQf: "ربع النهائي",
    colSf: "نصف النهائي",
    championLabel: "بطل 2027 المتوقع",
    runnerUpLabel: "الوصيف",
    thirdPlaceLabel: "المركز الثالث",
    btnReset: "إعادة الضبط لمفضلي تصنيف الفيفا",
    btnCopyLink: "نسخ رابط التوقعات",
    btnCopiedLink: "تم نسخ الرابط ✓",
    btnCopyText: "نسخ الملخص",
    btnCopiedText: "تم نسخ الملخص ✓",
    btnDownloadPng: "تحميل بطاقة الشجرة PNG",
  },
  ja: {
    jumpCta: "決勝トーナメント予想シミュレーター ↓",
    eyebrow: "決勝トーナメント勝ち上がり予想ツール · 公式第49〜64試合",
    heading: "2027女子W杯 決勝トーナメント表＆優勝予想シミュレーター",
    lead:
      "グループA〜Hの1位・2位通過チームを選び、ラウンド16（7月10日）からマラカナン決勝（7月25日）まで全16試合の勝者をタップして優勝国を予想できます。",
    step1Title: "ステップ1 · グループA〜Hの1位・2位通過国をカスタマイズ",
    step1Hint: "国名をタップして上位2枠に選択（2位の国をタップすると1位に昇格）。",
    toggleStep1Show: "グループA〜Hの1位・2位を変更",
    toggleStep1Hide: "グループ選択を閉じる",
    badge1st: "1位",
    badge2nd: "2位",
    step2Title: "ステップ2 · マラカナン決勝までの勝者をタップ",
    step2Hint: "12月7日FIFAランキング上位で初期設定済み。各カードの国名をタップすると勝者を切り替えられます。",
    leftPathHeading: "左ブロック → 準決勝1（7/20 · サンパウロ）",
    rightPathHeading: "右ブロック → 準決勝2（7/21 · リオ・マラカナン）",
    finalsHeading: "ファイナル週末 · 7/24 3位決定戦＆7/25 マラカナン決勝",
    colR16: "ラウンド16",
    colQf: "準々決勝",
    colSf: "準決勝",
    championLabel: "2027年 予想優勝国",
    runnerUpLabel: "準優勝",
    thirdPlaceLabel: "3位",
    btnReset: "FIFAランク順に戻す",
    btnCopyLink: "予想トーナメントURLをコピー",
    btnCopiedLink: "URLをコピーしました ✓",
    btnCopyText: "予想結果をテキストコピー",
    btnCopiedText: "コピーしました ✓",
    btnDownloadPng: "トーナメント表PNG画像を保存",
  },
};

export function getBracketPredictorCopy(lang: Lang): BracketPredictorCopy {
  return COPY[lang] ?? COPY.en;
}
