import type { Lang } from "@/lib/i18n";
import {
  SIM_GROUP_LETTERS,
  getOfficialWwcDraw,
  type SimGroupLetter,
  type SimTeam,
  type SimulatedGroup,
} from "@/lib/wwc2027/drawSimulator";
import {
  WWC2027_KNOCKOUT_FIXTURES,
  type KnockoutFixtureSpec,
} from "@/lib/wwc2027/groupsScheduleData";

export type GroupTopTwoIndices = readonly [0 | 1 | 2 | 3, 0 | 1 | 2 | 3];
export type GroupPicksMap = Record<SimGroupLetter, GroupTopTwoIndices>;
export type PlayoffPathId = "po-path-1" | "po-path-2" | "po-path-3";
export type PlayoffChoicesMap = Record<PlayoffPathId, 0 | 1>;
/** Team key chosen by user for each knockout match (49..64), or null when using FIFA rank auto-preview */
export type KnockoutWinnerKeysMap = Record<number, string | null>;

export interface PlayoffContenderOption {
  key: string;
  code: string;
  rank: number;
  confed: SimTeam["confed"];
  names: Record<Lang, string>;
}

export interface PlayoffPathSpec {
  id: PlayoffPathId;
  pathNumber: 1 | 2 | 3;
  targetGroup: SimGroupLetter;
  targetSlotLabel: string;
  options: readonly [PlayoffContenderOption, PlayoffContenderOption];
}

export const PLAYOFF_PATHS: readonly PlayoffPathSpec[] = [
  {
    id: "po-path-1",
    pathNumber: 1,
    targetGroup: "A",
    targetSlotLabel: "A4",
    options: [
      {
        key: "austria",
        code: "at",
        rank: 23,
        confed: "UEFA",
        names: {
          en: "Austria",
          tr: "Avusturya",
          pt: "Áustria",
          es: "Austria",
          fr: "Autriche",
          de: "Österreich",
          ar: "النمسا",
          ja: "オーストリア",
        },
      },
      {
        key: "el-salvador",
        code: "sv",
        rank: 77,
        confed: "CONCACAF",
        names: {
          en: "El Salvador",
          tr: "El Salvador",
          pt: "El Salvador",
          es: "El Salvador",
          fr: "Salvador",
          de: "El Salvador",
          ar: "السلفادور",
          ja: "エルサルバドル",
        },
      },
    ],
  },
  {
    id: "po-path-2",
    pathNumber: 2,
    targetGroup: "D",
    targetSlotLabel: "D4",
    options: [
      {
        key: "venezuela",
        code: "ve",
        rank: 42,
        confed: "CONMEBOL",
        names: {
          en: "Venezuela",
          tr: "Venezuela",
          pt: "Venezuela",
          es: "Venezuela",
          fr: "Venezuela",
          de: "Venezuela",
          ar: "فنزويلا",
          ja: "ベネズエラ",
        },
      },
      {
        key: "south-africa",
        code: "za",
        rank: 49,
        confed: "CAF",
        names: {
          en: "South Africa",
          tr: "Güney Afrika",
          pt: "África do Sul",
          es: "Sudáfrica",
          fr: "Afrique du Sud",
          de: "Südafrika",
          ar: "جنوب أفريقيا",
          ja: "南アフリカ",
        },
      },
    ],
  },
  {
    id: "po-path-3",
    pathNumber: 3,
    targetGroup: "E",
    targetSlotLabel: "E2",
    options: [
      {
        key: "haiti",
        code: "ht",
        rank: 45,
        confed: "CONCACAF",
        names: {
          en: "Haiti",
          tr: "Haiti",
          pt: "Haiti",
          es: "Haití",
          fr: "Haïti",
          de: "Haiti",
          ar: "هايتي",
          ja: "ハイチ",
        },
      },
      {
        key: "ghana",
        code: "gh",
        rank: 55,
        confed: "CAF",
        names: {
          en: "Ghana",
          tr: "Gana",
          pt: "Gana",
          es: "Ghana",
          fr: "Ghana",
          de: "Ghana",
          ar: "غانا",
          ja: "ガーナ",
        },
      },
    ],
  },
] as const;

const PLAYOFF_OPTION_BY_KEY = new Map<string, PlayoffContenderOption>();
for (const p of PLAYOFF_PATHS) {
  for (const opt of p.options) {
    PLAYOFF_OPTION_BY_KEY.set(opt.key, opt);
  }
}

export function getPlayoffTeamLocalizedName(key: string, lang: Lang): string | null {
  const opt = PLAYOFF_OPTION_BY_KEY.get(key);
  return opt ? opt.names[lang] ?? opt.names.en : null;
}

export interface BracketPredictorState {
  playoffChoices: PlayoffChoicesMap;
  groupPicks: GroupPicksMap;
  koWinnerKeys: KnockoutWinnerKeysMap;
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

export interface ResolvedGroupWithTeams {
  group: SimGroupLetter;
  teams: SimTeam[];
  firstIdx: 0 | 1 | 2 | 3;
  secondIdx: 0 | 1 | 2 | 3;
  firstTeam: SimTeam;
  secondTeam: SimTeam;
}

export interface ResolvedBracketTree {
  resolvedGroups: ResolvedGroupWithTeams[];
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
  userPickCount: number;
}

const VALID_IDX = [0, 1, 2, 3] as const;

function isSlotIdx(n: number): n is 0 | 1 | 2 | 3 {
  return n === 0 || n === 1 || n === 2 || n === 3;
}

function isPlayoffPathId(key: string): key is PlayoffPathId {
  return key === "po-path-1" || key === "po-path-2" || key === "po-path-3";
}

export function resolvePlayoffTeam(
  team: SimTeam,
  playoffChoices: PlayoffChoicesMap,
): SimTeam {
  if (!isPlayoffPathId(team.key)) return team;
  const spec = PLAYOFF_PATHS.find((p) => p.id === team.key)!;
  const side = playoffChoices[spec.id] ?? 0;
  const picked = spec.options[side];
  return {
    key: picked.key,
    name: picked.names.en,
    code: picked.code,
    confed: picked.confed,
    pot: 4,
    rank: picked.rank,
  };
}

export function resolveGroupTeamsList(
  grp: SimulatedGroup,
  playoffChoices: PlayoffChoicesMap,
): SimTeam[] {
  return grp.teams.map((t) => resolvePlayoffTeam(t, playoffChoices));
}

/**
 * Default state ordered by official Dec 7 FIFA Ranking / Elo advancement odds,
 * with higher-ranked play-off finalists pre-selected and zero locked knockout overrides.
 */
export function buildDefaultBracketState(): BracketPredictorState {
  const official = getOfficialWwcDraw();
  const playoffChoices: PlayoffChoicesMap = {
    "po-path-1": 0, // Austria (#23)
    "po-path-2": 0, // Venezuela (#42)
    "po-path-3": 0, // Haiti (#45)
  };
  const groupPicks = {} as GroupPicksMap;

  for (const grp of official.groups) {
    const teams = resolveGroupTeamsList(grp, playoffChoices);
    const ranked = teams
      .map((team, idx) => ({
        idx: idx as 0 | 1 | 2 | 3,
        odds: grp.advancementOdds[grp.teams[idx].key] ?? 0,
        rank: team.rank,
      }))
      .sort((a, b) => b.odds - a.odds || a.rank - b.rank);
    groupPicks[grp.group] = [ranked[0].idx, ranked[1].idx];
  }

  const koWinnerKeys: KnockoutWinnerKeysMap = {};
  for (const km of WWC2027_KNOCKOUT_FIXTURES) {
    koWinnerKeys[km.matchNumber] = null;
  }

  return { playoffChoices, groupPicks, koWinnerKeys };
}

/**
 * Direct, 1-click group rank assignment (`targetPos = 1` or `2`):
 * - Setting `1st` on an unselected team puts it directly into `1st` and preserves `2nd`.
 * - Setting `2nd` on an unselected team puts it directly into `2nd` and preserves `1st`.
 * - Setting `1st` on current `2nd` (or `2nd` on current `1st`) swaps `1st` and `2nd`.
 */
export function setGroupSlotRank(
  current: GroupTopTwoIndices,
  clickedSlot: 0 | 1 | 2 | 3,
  targetPos: 1 | 2,
): GroupTopTwoIndices {
  const [first, second] = current;
  if (targetPos === 1) {
    if (clickedSlot === first) return current;
    if (clickedSlot === second) return [second, first];
    return [clickedSlot, second];
  }
  if (clickedSlot === second) return current;
  if (clickedSlot === first) return [second, first];
  return [first, clickedSlot];
}

/**
 * Backward-compatible row-tap helper.
 */
export function toggleGroupSlotPick(
  current: GroupTopTwoIndices,
  clickedSlot: 0 | 1 | 2 | 3,
  preferredPos: 1 | 2 = 2,
): GroupTopTwoIndices {
  const [first, second] = current;
  if (clickedSlot === first || clickedSlot === second) {
    return [second, first];
  }
  return setGroupSlotRank(current, clickedSlot, preferredPos);
}

/**
 * Prunes any manual knockout winner key whose team is no longer an active participant
 * in that match after an upstream group, play-off, or earlier-round edit.
 */
export function pruneStaleKnockoutPicks(
  state: BracketPredictorState,
): BracketPredictorState {
  const tree = resolveBracketTree(state);
  const cleaned: KnockoutWinnerKeysMap = {};
  for (const km of WWC2027_KNOCKOUT_FIXTURES) {
    const m = tree.matchesByNumber[km.matchNumber];
    cleaned[km.matchNumber] = m.isUserOverride ? m.winner.key : null;
  }
  return { ...state, koWinnerKeys: cleaned };
}

export function resolveBracketTree(state: BracketPredictorState): ResolvedBracketTree {
  const official = getOfficialWwcDraw();
  const resolvedGroups: ResolvedGroupWithTeams[] = official.groups.map((grp) => {
    const teams = resolveGroupTeamsList(grp, state.playoffChoices);
    const [firstIdx, secondIdx] = state.groupPicks[grp.group];
    return {
      group: grp.group,
      teams,
      firstIdx,
      secondIdx,
      firstTeam: teams[firstIdx],
      secondTeam: teams[secondIdx],
    };
  });

  const groupMap = new Map(resolvedGroups.map((g) => [g.group, g]));

  const resolveGroupCode = (code: string): SimTeam => {
    const pos = code[0]; // "1" | "2"
    const letter = code[1] as SimGroupLetter;
    const grp = groupMap.get(letter)!;
    return pos === "1" ? grp.firstTeam : grp.secondTeam;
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

  let userPickCount = 0;

  for (const spec of WWC2027_KNOCKOUT_FIXTURES) {
    const home = resolveCode(spec.homeCode);
    const away = resolveCode(spec.awayCode);
    const pickedKey = state.koWinnerKeys[spec.matchNumber] ?? null;

    let winnerSide: 0 | 1;
    let isUserOverride = false;
    if (pickedKey === home.key) {
      winnerSide = 0;
      isUserOverride = true;
    } else if (pickedKey === away.key) {
      winnerSide = 1;
      isUserOverride = true;
    } else {
      winnerSide = home.rank <= away.rank ? 0 : 1;
    }

    if (isUserOverride) {
      userPickCount += 1;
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
      isUserOverride,
    };
  }

  return {
    resolvedGroups,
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
    userPickCount,
  };
}

/**
 * Compact URL format: `<3 playoff bits>-<16 group digits>-<16 ko chars>` (e.g. `000-0103...-aaaa...`).
 * Also accepts legacy V1 `<16 group digits>-<16 ko chars>` URLs seamlessly.
 */
export function serializeBracketState(state: BracketPredictorState): string {
  const tree = resolveBracketTree(state);
  const poPart = PLAYOFF_PATHS.map((p) => String(state.playoffChoices[p.id] ?? 0)).join("");
  const gpPart = SIM_GROUP_LETTERS.map((g) => {
    const [f, s] = state.groupPicks[g];
    return `${f}${s}`;
  }).join("");
  const koPart = WWC2027_KNOCKOUT_FIXTURES.map((km) => {
    const m = tree.matchesByNumber[km.matchNumber];
    if (!m.isUserOverride) return "a";
    return m.winnerSide === 0 ? "0" : "1";
  }).join("");
  return `${poPart}-${gpPart}-${koPart}`;
}

export function deserializeBracketState(raw: string | null): BracketPredictorState | null {
  if (!raw) return null;

  let poPart = "000";
  let gpPart = "";
  let koPart = "";

  if (/^[01]{3}-[0-3]{16}-[01a]{16}$/.test(raw)) {
    [poPart, gpPart, koPart] = raw.split("-");
  } else if (/^[0-3]{16}-[01a]{16}$/.test(raw)) {
    [gpPart, koPart] = raw.split("-");
  } else {
    return null;
  }

  const playoffChoices: PlayoffChoicesMap = {
    "po-path-1": poPart[0] === "1" ? 1 : 0,
    "po-path-2": poPart[1] === "1" ? 1 : 0,
    "po-path-3": poPart[2] === "1" ? 1 : 0,
  };

  const groupPicks = {} as GroupPicksMap;
  for (let i = 0; i < SIM_GROUP_LETTERS.length; i++) {
    const f = Number(gpPart[i * 2]);
    const s = Number(gpPart[i * 2 + 1]);
    if (!isSlotIdx(f) || !isSlotIdx(s) || f === s || !VALID_IDX.includes(f)) {
      return null;
    }
    groupPicks[SIM_GROUP_LETTERS[i]] = [f, s];
  }

  // Reconstruct exact winning team keys round-by-round so team tracking works after URL load
  const state: BracketPredictorState = {
    playoffChoices,
    groupPicks,
    koWinnerKeys: {},
  };

  for (let idx = 0; idx < WWC2027_KNOCKOUT_FIXTURES.length; idx++) {
    const km = WWC2027_KNOCKOUT_FIXTURES[idx];
    const ch = koPart[idx];
    if (ch === "0" || ch === "1") {
      const partial = resolveBracketTree(state);
      const m = partial.matchesByNumber[km.matchNumber];
      state.koWinnerKeys[km.matchNumber] = ch === "0" ? m.home.key : m.away.key;
    } else {
      state.koWinnerKeys[km.matchNumber] = null;
    }
  }

  return state;
}

export function isBracketModified(state: BracketPredictorState): boolean {
  const def = buildDefaultBracketState();
  for (const p of PLAYOFF_PATHS) {
    if (state.playoffChoices[p.id] !== def.playoffChoices[p.id]) return true;
  }
  for (const g of SIM_GROUP_LETTERS) {
    if (
      state.groupPicks[g][0] !== def.groupPicks[g][0] ||
      state.groupPicks[g][1] !== def.groupPicks[g][1]
    ) {
      return true;
    }
  }
  for (const km of WWC2027_KNOCKOUT_FIXTURES) {
    if (state.koWinnerKeys[km.matchNumber]) return true;
  }
  return false;
}

export interface BracketPredictorCopy {
  jumpCta: string;
  eyebrow: string;
  heading: string;
  lead: string;
  // Play-off sub-bar (explains why 3 teams are decided Feb 26, 2027 in Rabat)
  playoffTitle: string;
  playoffHint: string;
  playoffWindowBadge: string;
  playoffBerthLabel: (group: string) => string;
  tagPlayoffBadge: string;
  // Step 1 (Visible by default!)
  step1Title: string;
  step1Hint: string;
  groupTop2Legend: string;
  step1FeedbackToast: (group: string) => string;
  toggleStep1Show: string;
  toggleStep1Hide: string;
  badge1st: string;
  badge2nd: string;
  // Step 2 (Knockout bracket)
  step2Title: string;
  step2Hint: string;
  progressStatus: (picked: number, total: number) => string;
  filterAllRounds: string;
  filterFinalsShort: string;
  nextRoundCta: (roundLabel: string) => string;
  feederWinnerCode: (matchNum: number) => string;
  feederLoserCode: (matchNum: number) => string;
  leftPathHeading: string;
  rightPathHeading: string;
  finalsHeading: string;
  colR16: string;
  colQf: string;
  colSf: string;
  colFinal: string;
  colThirdPlace: string;
  pngThirdShort: string;
  tagUserPick: string;
  tagAutoRank: string;
  tagTapToPick: string;
  // Champion Podium & Share Bar
  championLabelUser: string;
  championLabelAuto: string;
  runnerUpLabel: string;
  thirdPlaceLabel: string;
  btnReset: string;
  btnCopyLink: string;
  btnCopiedLink: string;
  btnDownloadPng: string;
  btnDownloadingPng: string;
  bottomSharePrompt: string;
  // 100% localized Canvas PNG poster strings
  pngEyebrow: string;
  pngChampionPrefix: string;
  pngChampionPrefixAuto: string;
  pngFooterRight: string;
}

const COPY: Record<Lang, BracketPredictorCopy> = {
  en: {
    jumpCta: "Interactive Bracket Predictor ↓",
    eyebrow: "Interactive Path-to-Final Tool · Official Matches 49–64",
    heading: "2027 Knockout Bracket & Champion Predictor",
    lead:
      "Pick 1st and 2nd place in Groups A–H (plus the 3 Feb 26, 2027 Rabat Play-Off winners). Then tap your winners through the July 25 Maracanã Final and download a high-resolution bracket poster.",
    playoffTitle: "Final 3 Spots · Pick Play-Off Winners (Feb 26, 2027 · Rabat)",
    playoffHint: "29 of 32 teams are confirmed. Choose who you think wins the 3 unplayed play-off finals to fill the final spot in Groups A, D & E:",
    playoffWindowBadge: "Feb 26, 2027 · Rabat",
    playoffBerthLabel: (g) => `Group ${g} · Final Spot`,
    tagPlayoffBadge: "Play-Off",
    step1Title: "Step 1 · Pick 1st & 2nd Place in Groups A–H",
    step1Hint: "Tap [1st] (group winner) or [2nd] (runner-up) next to any country — your Round of 16 bracket updates instantly.",
    groupTop2Legend: "Top 2 → R16",
    step1FeedbackToast: (g) => `✓ Group ${g} updated in the Round of 16 bracket below`,
    toggleStep1Show: "Show Step 1: Groups & Play-Offs ▼",
    toggleStep1Hide: "Hide Step 1 ▲",
    badge1st: "1st",
    badge2nd: "2nd",
    step2Title: "Step 2 · Tap Match Winners Through the Maracanã Final",
    step2Hint: "Pre-filled by FIFA Ranking — tap any country to lock your pick (✓), or tap again to undo.",
    progressStatus: (p, t) => (p === 0 ? "Auto-filled by FIFA Rank" : `★ ${p}/${t} custom match picks`),
    filterAllRounds: "All 16 Matches",
    filterFinalsShort: "SF & Final",
    nextRoundCta: (r) => `Next Round: ${r} →`,
    feederWinnerCode: (m) => `W${m}`,
    feederLoserCode: (m) => `L${m}`,
    leftPathHeading: "Left Bracket Tree → Semi-Final 1 (Jul 20 · São Paulo)",
    rightPathHeading: "Right Bracket Tree → Semi-Final 2 (Jul 21 · Rio de Janeiro)",
    finalsHeading: "Championship Weekend · Jul 24 São Paulo & Jul 25 Rio de Janeiro",
    colR16: "Round of 16",
    colQf: "Quarter-Finals",
    colSf: "Semi-Final",
    colFinal: "World Cup Final",
    colThirdPlace: "3rd-Place Match",
    pngThirdShort: "THIRD PLACE",
    tagUserPick: "Your Pick",
    tagAutoRank: "FIFA Rank",
    tagTapToPick: "Pick",
    championLabelUser: "Your 2027 Champion Pick",
    championLabelAuto: "Projected Champion (FIFA Rank)",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "3rd Place",
    btnReset: "Reset to FIFA Rank",
    btnCopyLink: "Copy Share Link",
    btnCopiedLink: "Link Copied ✓",
    btnDownloadPng: "Download Bracket Poster (PNG)",
    btnDownloadingPng: "Generating HD Poster…",
    bottomSharePrompt: "Share or save your 2027 Brazil bracket:",
    pngEyebrow: "2027 FIFA WOMEN'S WORLD CUP BRAZIL · KNOCKOUT BRACKET PREDICTION",
    pngChampionPrefix: "★ MY 2027 CHAMPION PICK",
    pngChampionPrefixAuto: "PROJECTED 2027 CHAMPION (FIFA RANK)",
    pngFooterRight: "2027 Brazil Bracket Predictor · Create yours free!",
  },
  tr: {
    jumpCta: "İnteraktif Eleme Ağacı Simülatörü ↓",
    eyebrow: "İnteraktif Şampiyonluk Yolu Aracı · Resmi 49–64. Maçlar",
    heading: "2027 Eleme Ağacı ve Şampiyonluk Tahmin Aracı",
    lead:
      "A–H gruplarında ilk ikiye girecek takımları ve 26 Şubat 2027 Rabat Play-Off galiplerini seç. Ardından Son 16'dan Maracanã Finali'ne kadar kazananlara tıklayıp yüksek çözünürlüklü tahmin görselini indir.",
    playoffTitle: "Son 3 Bilet · Play-Off Kazananlarını Seç (26 Şub 2027 · Rabat)",
    playoffHint: "32 takımın 29'u kesinleşti. Henüz oynanmayan 3 kıtalararası Play-Off finalinde sence kim kazanıp A, D ve E gruplarındaki son bileti alır?",
    playoffWindowBadge: "26 Şub 2027 · Rabat",
    playoffBerthLabel: (g) => `${g} Grubu · Son Bilet`,
    tagPlayoffBadge: "Play-Off",
    step1Title: "1. Adım · A–H Gruplarında 1. ve 2. Takımları Seç",
    step1Hint: "[1.] = grup birincisi, [2.] = grup ikincisi. İstediğin ülkenin yanındaki düğmeye dokun; alttaki Son 16 ağacı anında güncellenir.",
    groupTop2Legend: "İlk 2 → Son 16",
    step1FeedbackToast: (g) => `✓ ${g} Grubu seçimin alttaki Son 16 ağacına yansıdı`,
    toggleStep1Show: "1. Adım: Gruplar ve Play-Off'u Göster ▼",
    toggleStep1Hide: "1. Adımı Gizle ▲",
    badge1st: "1.",
    badge2nd: "2.",
    step2Title: "2. Adım · Maracanã Finali'ne Kadar Kazananlara Tıkla",
    step2Hint: "Başlangıçta FIFA Sıralaması tahmini görünür — tur atlatmak istediğin ülkeye tıkla (✓), geri almak için tekrar dokun.",
    progressStatus: (p, t) => (p === 0 ? "Otomatik: FIFA Sıralaması" : `★ ${p}/${t} maç senin seçimin`),
    filterAllRounds: "Tüm 16 Maç",
    filterFinalsShort: "Yarı Final & Final",
    nextRoundCta: (r) => `Sonraki Tur: ${r} →`,
    feederWinnerCode: (m) => `G${m}`,
    feederLoserCode: (m) => `M${m}`,
    leftPathHeading: "Sol Eleme Ağacı → 1. Yarı Final (20 Tem · São Paulo)",
    rightPathHeading: "Sağ Eleme Ağacı → 2. Yarı Final (21 Tem · Rio de Janeiro)",
    finalsHeading: "Final Hafta Sonu · 24 Tem São Paulo & 25 Tem Rio de Janeiro",
    colR16: "Son 16",
    colQf: "Çeyrek Final",
    colSf: "Yarı Final",
    colFinal: "Dünya Kupası Finali",
    colThirdPlace: "Üçüncülük Maçı",
    pngThirdShort: "ÜÇÜNCÜLÜK",
    tagUserPick: "Seçimin",
    tagAutoRank: "FIFA Sırası",
    tagTapToPick: "Seç",
    championLabelUser: "Senin 2027 Şampiyon Tahminin",
    championLabelAuto: "Öngörülen Şampiyon (FIFA Sırası)",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "Üçüncü",
    btnReset: "Sıfırla (FIFA Sırası)",
    btnCopyLink: "Tahmin Linkini Kopyala",
    btnCopiedLink: "Link Kopyalandı ✓",
    btnDownloadPng: "Tahmin Görselini İndir (PNG)",
    btnDownloadingPng: "HD Görsel Hazırlanıyor…",
    bottomSharePrompt: "2027 Brezilya eleme ağacı tahminini kaydet veya paylaş:",
    pngEyebrow: "2027 FIFA KADINLAR DÜNYA KUPASI BREZİLYA · ELEME AĞACI TAHMİNİ",
    pngChampionPrefix: "★ 2027 ŞAMPİYON TAHMİNİM",
    pngChampionPrefixAuto: "ÖNGÖRÜLEN 2027 ŞAMPİYONU (FIFA SIRASI)",
    pngFooterRight: "2027 Brezilya Şampiyonluk Yolu · Sen de kendi tahminini oluştur!",
  },
  pt: {
    jumpCta: "Simulador do Chaveamento ↓",
    eyebrow: "Simulador Interativo do Mata-Mata · Jogos Oficiais 49 a 64",
    heading: "Simulador do Chaveamento da Copa Feminina 2027",
    lead:
      "Escolha o 1º e o 2º de cada grupo (e as 3 vagas da repescagem de 26 fev 2027 em Rabat). Depois toque nas vencedoras até a Final no Maracanã e baixe o pôster em alta resolução.",
    playoffTitle: "Últimas 3 Vagas · Escolha as Vencedoras da Repescagem (26 fev 2027 · Rabat)",
    playoffHint: "29 de 32 seleções já estão garantidas; escolha quem vence cada final da repescagem para completar os Grupos A, D e E:",
    playoffWindowBadge: "26 fev 2027 · Rabat",
    playoffBerthLabel: (g) => `Grupo ${g} · Vaga Final`,
    tagPlayoffBadge: "Repescagem",
    step1Title: "Passo 1 · Escolha 1º e 2º Colocados nos Grupos A–H",
    step1Hint: "Toque em [1º] (líder) ou [2º] (vice) ao lado de qualquer seleção — as oitavas atualizam na hora.",
    groupTop2Legend: "Top 2 → Oitavas",
    step1FeedbackToast: (g) => `✓ Grupo ${g} atualizado nas Oitavas de Final abaixo`,
    toggleStep1Show: "Mostrar Passo 1: Grupos e Repescagem ▼",
    toggleStep1Hide: "Ocultar Passo 1 ▲",
    badge1st: "1º",
    badge2nd: "2º",
    step2Title: "Passo 2 · Toque nas Vencedoras até a Final no Maracanã",
    step2Hint: "Inicia pelo Ranking FIFA — toque em qualquer seleção para fixar seu palpite (✓), ou toque de novo para desfazer.",
    progressStatus: (p, t) => (p === 0 ? "Automático: Ranking FIFA" : `★ ${p}/${t} jogos escolhidos`),
    filterAllRounds: "Todos os 16 Jogos",
    filterFinalsShort: "Semis e Final",
    nextRoundCta: (r) => `Próxima Fase: ${r} →`,
    feederWinnerCode: (m) => `V${m}`,
    feederLoserCode: (m) => `P${m}`,
    leftPathHeading: "Chave Esquerda → Semifinal 1 (20 jul · São Paulo)",
    rightPathHeading: "Chave Direita → Semifinal 2 (21 jul · Rio de Janeiro)",
    finalsHeading: "Finais · 24 jul São Paulo e 25 jul Rio de Janeiro",
    colR16: "Oitavas",
    colQf: "Quartas",
    colSf: "Semifinal",
    colFinal: "Final da Copa",
    colThirdPlace: "Disputa de 3º",
    pngThirdShort: "3º LUGAR",
    tagUserPick: "Seu Palpite",
    tagAutoRank: "Ranking FIFA",
    tagTapToPick: "Escolher",
    championLabelUser: "Sua Campeã de 2027",
    championLabelAuto: "Campeã Projetada (Ranking FIFA)",
    runnerUpLabel: "Vice-campeã",
    thirdPlaceLabel: "3º Lugar",
    btnReset: "Restaurar Ranking FIFA",
    btnCopyLink: "Copiar Link do Chaveamento",
    btnCopiedLink: "Link Copiado ✓",
    btnDownloadPng: "Baixar Pôster do Chaveamento (PNG)",
    btnDownloadingPng: "Gerando Imagem HD…",
    bottomSharePrompt: "Salve ou compartilhe seu chaveamento Brasil 2027:",
    pngEyebrow: "COPA DO MUNDO FEMININA FIFA 2027 BRASIL · SIMULADOR DO CHAVEAMENTO",
    pngChampionPrefix: "★ MINHA CAMPEÃ 2027",
    pngChampionPrefixAuto: "CAMPEÃ PROJETADA 2027 (RANKING FIFA)",
    pngFooterRight: "Copa Feminina 2027 · Simule seu chaveamento grátis!",
  },
  es: {
    jumpCta: "Simulador de Llaves Eliminatorias ↓",
    eyebrow: "Simulador Interactivo de Eliminatorias · Partidos 49 al 64",
    heading: "Simulador de Llaves y Campeón Mundial Femenino / Femenil 2027",
    lead:
      "Elige el 1.º y 2.º puesto de los Grupos A–H (y las 3 ganadoras del repechaje del 26 feb 2027 en Rabat). Luego pulsa tus ganadoras hasta la Final en el Maracaná y descarga tu póster en alta resolución.",
    playoffTitle: "Últimas 3 Plazas · Elige Ganadoras del Repechaje (26 feb 2027 · Rabat)",
    playoffHint: "29 de 32 selecciones están confirmadas; elige quién gana cada final del repechaje para completar los Grupos A, D y E:",
    playoffWindowBadge: "26 feb 2027 · Rabat",
    playoffBerthLabel: (g) => `Grupo ${g} · Última Plaza`,
    tagPlayoffBadge: "Repechaje",
    step1Title: "Paso 1 · Elige 1.º y 2.º Lugar de los Grupos A–H",
    step1Hint: "Pulsa [1.º] (primera) o [2.º] (segunda) junto a cualquier país — las llaves de octavos se actualizan al instante.",
    groupTop2Legend: "Top 2 → Octavos",
    step1FeedbackToast: (g) => `✓ Grupo ${g} actualizado en las llaves de Octavos`,
    toggleStep1Show: "Mostrar Paso 1: Grupos y Repechaje ▼",
    toggleStep1Hide: "Ocultar Paso 1 ▲",
    badge1st: "1.º",
    badge2nd: "2.º",
    step2Title: "Paso 2 · Elige Ganadoras hasta la Final en el Maracaná",
    step2Hint: "Inicia según el Ranking FIFA — toca cualquier selección para fijar tu pronóstico (✓), o toca de nuevo para deshacer.",
    progressStatus: (p, t) => (p === 0 ? "Automático: Ranking FIFA" : `★ ${p}/${t} partidos elegidos`),
    filterAllRounds: "Los 16 Partidos",
    filterFinalsShort: "Semis y Final",
    nextRoundCta: (r) => `Siguiente Ronda: ${r} →`,
    feederWinnerCode: (m) => `G${m}`,
    feederLoserCode: (m) => `P${m}`,
    leftPathHeading: "Cuadro Izquierdo → Semifinal 1 (20 jul · São Paulo)",
    rightPathHeading: "Cuadro Derecho → Semifinal 2 (21 jul · Río de Janeiro)",
    finalsHeading: "Fin de Semana Final · 24 jul São Paulo y 25 jul Río de Janeiro",
    colR16: "Octavos",
    colQf: "Cuartos",
    colSf: "Semifinal",
    colFinal: "Gran Final",
    colThirdPlace: "Tercer Puesto",
    pngThirdShort: "TERCER PUESTO",
    tagUserPick: "Tu Elección",
    tagAutoRank: "Ranking FIFA",
    tagTapToPick: "Elegir",
    championLabelUser: "Tu Campeona Predicha 2027",
    championLabelAuto: "Campeona Proyectada (Ranking FIFA)",
    runnerUpLabel: "Finalista",
    thirdPlaceLabel: "3.er Puesto",
    btnReset: "Restaurar Ranking FIFA",
    btnCopyLink: "Copiar Enlace de Llaves",
    btnCopiedLink: "Enlace Copiado ✓",
    btnDownloadPng: "Descargar Póster de Llaves (PNG)",
    btnDownloadingPng: "Generando Póster HD…",
    bottomSharePrompt: "Guarda o comparte tu pronóstico de Brasil 2027:",
    pngEyebrow: "COPA MUNDIAL FEMENINA FIFA 2027 BRASIL · PRONÓSTICO DE LLAVES",
    pngChampionPrefix: "★ MI CAMPEONA 2027",
    pngChampionPrefixAuto: "CAMPEONA PROYECTADA 2027 (RANKING FIFA)",
    pngFooterRight: "Mundial Femenino 2027 · ¡Arma tu propio cuadro gratis!",
  },
  fr: {
    jumpCta: "Simulateur du Tableau Final ↓",
    eyebrow: "Simulateur Interactif Phase Finale · Matchs Officiels 49 à 64",
    heading: "Simulateur du Tableau Final Coupe du Monde Féminine 2027",
    lead:
      "Choisissez les 1res et 2es des Groupes A–H (et les 3 barragistes du 26 fév. 2027 à Rabat). Cliquez ensuite sur vos vainqueurs jusqu'à la Finale au Maracanã et téléchargez votre affiche HD.",
    playoffTitle: "3 Derniers Billets · Choisissez les Vainqueurs des Barrages (26 fév. 2027 · Rabat)",
    playoffHint: "29 nations sur 32 sont connues ; choisissez les gagnantes des 3 finales de barrages pour compléter les Groupes A, D et E :",
    playoffWindowBadge: "26 fév. 2027 · Rabat",
    playoffBerthLabel: (g) => `Groupe ${g} · Dernier Billet`,
    tagPlayoffBadge: "Barrage",
    step1Title: "Étape 1 · Choisissez 1re et 2e des Groupes A–H",
    step1Hint: "Cliquez sur [1re] ou [2e] face à une nation — le tableau des huitièmes se met à jour instantanément.",
    groupTop2Legend: "Top 2 → 8es",
    step1FeedbackToast: (g) => `✓ Groupe ${g} mis à jour dans le tableau des huitièmes`,
    toggleStep1Show: "Afficher Étape 1 : Groupes & Barrages ▼",
    toggleStep1Hide: "Masquer l'Étape 1 ▲",
    badge1st: "1re",
    badge2nd: "2e",
    step2Title: "Étape 2 · Cliquez sur les Vainqueurs jusqu'à la Finale",
    step2Hint: "Pré-rempli selon le classement FIFA — cliquez sur une nation pour valider votre pronostic (✓), ou recliquez pour annuler.",
    progressStatus: (p, t) => (p === 0 ? "Auto : Classement FIFA" : `★ ${p}/${t} matchs choisis`),
    filterAllRounds: "Les 16 Matchs",
    filterFinalsShort: "Demies & Finale",
    nextRoundCta: (r) => `Tour Suivant : ${r} →`,
    feederWinnerCode: (m) => `V${m}`,
    feederLoserCode: (m) => `P${m}`,
    leftPathHeading: "Tableau Gauche → Demi-finale 1 (20 juil. · São Paulo)",
    rightPathHeading: "Tableau Droit → Demi-finale 2 (21 juil. · Rio de Janeiro)",
    finalsHeading: "Week-end Final · 24 juil. São Paulo & 25 juil. Rio de Janeiro",
    colR16: "Huitièmes",
    colQf: "Quarts",
    colSf: "Demi-finale",
    colFinal: "Finale",
    colThirdPlace: "Match 3e Place",
    pngThirdShort: "3E PLACE",
    tagUserPick: "Votre Choix",
    tagAutoRank: "Rang FIFA",
    tagTapToPick: "Choisir",
    championLabelUser: "Votre Championne 2027",
    championLabelAuto: "Championne Projetée (Rang FIFA)",
    runnerUpLabel: "Finaliste",
    thirdPlaceLabel: "3e Place",
    btnReset: "Réinitialiser (Rang FIFA)",
    btnCopyLink: "Copier le Lien",
    btnCopiedLink: "Lien Copié ✓",
    btnDownloadPng: "Télécharger l'Affiche (PNG)",
    btnDownloadingPng: "Création de l'affiche HD…",
    bottomSharePrompt: "Enregistrez ou partagez votre tableau Brésil 2027 :",
    pngEyebrow: "COUPE DU MONDE FÉMININE FIFA 2027 BRÉSIL · PRONOSTIC TABLEAU FINAL",
    pngChampionPrefix: "★ MA CHAMPIONNE 2027",
    pngChampionPrefixAuto: "CHAMPIONNE PROJETÉE 2027 (RANG FIFA)",
    pngFooterRight: "Mondial Féminin 2027 · Créez votre tableau final !",
  },
  de: {
    jumpCta: "Interaktiver Turnierbaum-Rechner ↓",
    eyebrow: "Interaktiver K.-o.-Turnierbaum · Offizielle Spiele 49 bis 64",
    heading: "Frauen-WM 2027 K.-o.-Turnierbaum & Weltmeister-Rechner",
    lead:
      "Wähle Platz 1 und 2 der Gruppen A–H (sowie die 3 Playoff-Sieger vom 26. Feb. 2027 in Rabat). Tippe anschließend alle K.-o.-Spiele bis zum Maracanã-Finale und lade dein HD-Poster herunter.",
    playoffTitle: "Letzte 3 WM-Tickets · Wähle die Playoff-Sieger (26. Feb. 2027 · Rabat)",
    playoffHint: "29 von 32 Teams stehen fest; tippe die Sieger der drei Playoff-Endspiele für die Gruppen A, D und E:",
    playoffWindowBadge: "26. Feb. 2027 · Rabat",
    playoffBerthLabel: (g) => `Gruppe ${g} · Letztes Ticket`,
    tagPlayoffBadge: "Playoff",
    step1Title: "Schritt 1 · Platz 1 & 2 in den Gruppen A–H wählen",
    step1Hint: "Tippe auf [1.] (Gruppensieger) oder [2.] (Zweiter) neben einem Team — das Achtelfinale aktualisiert sich sofort.",
    groupTop2Legend: "Top 2 → AF",
    step1FeedbackToast: (g) => `✓ Gruppe ${g} im Achtelfinal-Baum unten aktualisiert`,
    toggleStep1Show: "Schritt 1: Gruppen & Playoffs anzeigen ▼",
    toggleStep1Hide: "Schritt 1 ausblenden ▲",
    badge1st: "1.",
    badge2nd: "2.",
    step2Title: "Schritt 2 · Sieger bis zum Maracanã-Finale antippen",
    step2Hint: "Startet nach FIFA-Weltrangliste — tippe auf ein Team für deinen Tipp (✓), erneut tippen zum Zurücksetzen.",
    progressStatus: (p, t) => (p === 0 ? "Automatisch: FIFA-Rang" : `★ ${p}/${t} Spiele getippt`),
    filterAllRounds: "Alle 16 Spiele",
    filterFinalsShort: "Halbfinale & Finale",
    nextRoundCta: (r) => `Nächste Runde: ${r} →`,
    feederWinnerCode: (m) => `S${m}`,
    feederLoserCode: (m) => `V${m}`,
    leftPathHeading: "Linke Baumhälfte → Halbfinale 1 (20. Juli · São Paulo)",
    rightPathHeading: "Rechte Baumhälfte → Halbfinale 2 (21. Juli · Rio de Janeiro)",
    finalsHeading: "Final-Wochenende · 24. Juli São Paulo & 25. Juli Rio de Janeiro",
    colR16: "Achtelfinale",
    colQf: "Viertelfinale",
    colSf: "Halbfinale",
    colFinal: "WM-Finale",
    colThirdPlace: "Spiel um Platz 3",
    pngThirdShort: "SPIEL UM PLATZ 3",
    tagUserPick: "Dein Tipp",
    tagAutoRank: "FIFA-Rang",
    tagTapToPick: "Tippen",
    championLabelUser: "Dein WM-Champion 2027",
    championLabelAuto: "Prognose-Champion (FIFA-Rang)",
    runnerUpLabel: "Finalist",
    thirdPlaceLabel: "3. Platz",
    btnReset: "Auf FIFA-Rang zurücksetzen",
    btnCopyLink: "Turnierbaum-Link kopieren",
    btnCopiedLink: "Link kopiert ✓",
    btnDownloadPng: "Turnierbaum-Poster laden (PNG)",
    btnDownloadingPng: "HD-Poster wird erstellt…",
    bottomSharePrompt: "Speichere oder teile deinen Brasilien-2027-Turnierbaum:",
    pngEyebrow: "FIFA FRAUEN-WM 2027 BRASILIEN · K.-O.-TURNIERBAUM-PROGNOSE",
    pngChampionPrefix: "★ MEIN WM-CHAMPION 2027",
    pngChampionPrefixAuto: "PROGNOSE-CHAMPION 2027 (FIFA-RANG)",
    pngFooterRight: "Frauen-WM 2027 · Erstelle deinen eigenen Turnierbaum!",
  },
  ar: {
    jumpCta: "محاكي شجرة الإقصائيات ↓",
    eyebrow: "أداة توقع الطريق إلى النهائي · المباريات الرسمية 49 إلى 64",
    heading: "محاكي الأدوار الإقصائية وبطل كأس العالم للسيدات 2027",
    lead:
      "اختر أول وثاني المجموعات A–H (والفائزين الـ3 في ملحق 26 فبراير 2027 بالرباط). ثم اضغط على الفائزين حتى نهائي ماراكانا وحمّل بطاقة الشجرة عالية الدقة.",
    playoffTitle: "المقاعد الـ3 الأخيرة · اختر الفائزين في ملحق 26 فبراير 2027 · الرباط",
    playoffHint: "تأكد تأهل 29 من 32 منتخباً؛ اختر الفائز في كل نهائي ملحق لإكمال المجموعات A وD وE:",
    playoffWindowBadge: "26 فبراير 2027 · الرباط",
    playoffBerthLabel: (g) => `المجموعة ${g} · المقعد الأخير`,
    tagPlayoffBadge: "ملحق",
    step1Title: "الخطوة 1 · اختر المركزين الأول والثاني في المجموعات A–H",
    step1Hint: "اضغط على [1] أو [2] بجانب أي منتخب لتحديد متصدر ووصيف كل مجموعة فوراً.",
    groupTop2Legend: "أول 2 ← دور 16",
    step1FeedbackToast: (g) => `✓ تم تحديث المجموعة ${g} في دور الـ16 أدناه`,
    toggleStep1Show: "إظهار الخطوة 1: المجموعات والملحق ▼",
    toggleStep1Hide: "إخفاء الخطوة 1 ▲",
    badge1st: "1",
    badge2nd: "2",
    step2Title: "الخطوة 2 · اختر الفائزين حتى نهائي ماراكانا",
    step2Hint: "يبدأ بترتيب تصنيف الفيفا — اضغط على أي منتخب لتثبيت توقعك (✓)، أو اضغط مجدداً للتراجع.",
    progressStatus: (p, t) => (p === 0 ? "تلقائي: تصنيف الفيفا" : `★ تم اختيار ${p} من ${t} مباراة`),
    filterAllRounds: "كل المباريات (16)",
    filterFinalsShort: "نصف النهائي والنهائي",
    nextRoundCta: (r) => `الدور التالي: ${r} ←`,
    feederWinnerCode: (m) => `ف${m}`,
    feederLoserCode: (m) => `خ${m}`,
    leftPathHeading: "المسار الأيسر ← نصف النهائي 1 (20 يوليو · ساو باولو)",
    rightPathHeading: "المسار الأيمن ← نصف النهائي 2 (21 يوليو · ريو دي جانيرو)",
    finalsHeading: "عطلة النهائي · 24 يوليو ساو باولو و25 يوليو ريو دي جانيرو",
    colR16: "دور الـ16",
    colQf: "ربع النهائي",
    colSf: "نصف النهائي",
    colFinal: "النهائي",
    colThirdPlace: "المركز الثالث",
    pngThirdShort: "المركز الثالث",
    tagUserPick: "اختيارك",
    tagAutoRank: "تصنيف الفيفا",
    tagTapToPick: "اختر",
    championLabelUser: "بطل 2027 حسب توقعك",
    championLabelAuto: "البطل المتوقع (تصنيف الفيفا)",
    runnerUpLabel: "الوصيف",
    thirdPlaceLabel: "المركز الثالث",
    btnReset: "إعادة ضبط تصنيف الفيفا",
    btnCopyLink: "نسخ رابط التوقع",
    btnCopiedLink: "تم نسخ الرابط ✓",
    btnDownloadPng: "تحميل بطاقة الشجرة (PNG)",
    btnDownloadingPng: "جارٍ تجهيز الصورة…",
    bottomSharePrompt: "احفظ أو شارك شجرة توقعاتك للبرازيل 2027:",
    pngEyebrow: "كأس العالم للسيدات 2027 البرازيل · توقعات شجرة الإقصائيات",
    pngChampionPrefix: "★ توقعي لبطل 2027",
    pngChampionPrefixAuto: "البطل المتوقع 2027 (تصنيف الفيفا)",
    pngFooterRight: "كأس العالم للسيدات 2027 · صمّم شجرة توقعاتك مجاناً!",
  },
  ja: {
    jumpCta: "決勝トーナメント予想シミュレーター ↓",
    eyebrow: "決勝トーナメント勝ち上がり予想ツール · 公式第49〜64試合",
    heading: "2027女子W杯 決勝トーナメント表＆優勝予想シミュレーター",
    lead:
      "グループA〜Hの1位・2位（および2027年2月26日ラバトの大陸間PO残り3枠）を選び、マラカナン決勝までの勝者をタップして高画質トーナメント画像を保存できます。",
    playoffTitle: "残り3枠の予想 · 大陸間プレーオフ勝者を選択（2027年2月26日・ラバト）",
    playoffHint: "32枠中29カ国が確定済み。残り3つの一発勝負プレーオフ勝者をタップしてA・D・E組を完成させましょう：",
    playoffWindowBadge: "2027/2/26 · ラバト",
    playoffBerthLabel: (g) => `グループ${g} · 大陸間PO枠`,
    tagPlayoffBadge: "PO枠",
    step1Title: "ステップ1 · グループA〜Hの1位・2位を選択",
    step1Hint: "各国の横にある [1位] または [2位] をタップすると突破チームが確定し、下のトーナメント表が即時更新されます。",
    groupTop2Legend: "上位2 → R16",
    step1FeedbackToast: (g) => `✓ グループ${g}の選択がラウンド16に反映されました`,
    toggleStep1Show: "ステップ1：グループ＆PO選択を表示 ▼",
    toggleStep1Hide: "ステップ1を隠す ▲",
    badge1st: "1位",
    badge2nd: "2位",
    step2Title: "ステップ2 · マラカナン決勝までの勝者をタップ",
    step2Hint: "初期状態はFIFAランキング基準です — 国名をタップして自分の予想（✓）を確定（再タップで解除）。",
    progressStatus: (p, t) => (p === 0 ? "自動予測：FIFAランキング順" : `★ ${p}/${t} 試合をカスタム予想`),
    filterAllRounds: "全16試合",
    filterFinalsShort: "準決勝＆決勝",
    nextRoundCta: (r) => `次のラウンド：${r} →`,
    feederWinnerCode: (m) => `W${m}`,
    feederLoserCode: (m) => `L${m}`,
    leftPathHeading: "左ブロック → 準決勝1（7/20 · サンパウロ）",
    rightPathHeading: "右ブロック → 準決勝2（7/21 · リオデジャネイロ）",
    finalsHeading: "ファイナル週末 · 7/24 サンパウロ＆7/25 リオデジャネイロ",
    colR16: "ラウンド16",
    colQf: "準々決勝",
    colSf: "準決勝",
    colFinal: "決勝",
    colThirdPlace: "3位決定戦",
    pngThirdShort: "3位決定戦",
    tagUserPick: "予想済",
    tagAutoRank: "FIFA順位",
    tagTapToPick: "選択",
    championLabelUser: "あなたの2027年優勝予想",
    championLabelAuto: "FIFAランク基準の優勝予測",
    runnerUpLabel: "準優勝",
    thirdPlaceLabel: "3位",
    btnReset: "FIFA順位に戻す",
    btnCopyLink: "予想リンクをコピー",
    btnCopiedLink: "リンクをコピーしました ✓",
    btnDownloadPng: "トーナメント画像を保存 (PNG)",
    btnDownloadingPng: "高画質画像を生成中…",
    bottomSharePrompt: "ブラジル2027の優勝予想トーナメントを保存・シェア：",
    pngEyebrow: "2027 FIFA 女子ワールドカップ ブラジル · 決勝トーナメント優勝予想",
    pngChampionPrefix: "★ 私の2027優勝予想",
    pngChampionPrefixAuto: "2027 優勝予測（FIFAランキング基準）",
    pngFooterRight: "2027女子W杯ブラジル大会 · 優勝予想トーナメントを作成！",
  },
};

export function getBracketPredictorCopy(lang: Lang): BracketPredictorCopy {
  return COPY[lang] ?? COPY.en;
}
