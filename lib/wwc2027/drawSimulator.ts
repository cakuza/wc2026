/**
 * Pre-Draw FIFA-Rule-Compliant Simulator + Elo Odds + Knockout Engine
 * for the 2027 FIFA Women's World Cup (Brazil).
 *
 * Truthfulness contract:
 * - Clearly labeled as a projected pre-draw simulation based on the 22 teams confirmed
 *   as of December 3, 2026, the 7 highest-ranked UEFA Round 2 first-leg leaders (marked
 *   `projected: true`), and 3 Inter-Confederation Play-Off placeholders in Pot 4.
 * - Official pots are finalized by FIFA on December 7, 2026; the official Final Draw
 *   takes place on December 11, 2026 at MAM Rio.
 * - Enforces FIFA rules strictly:
 *     1. Host Brazil fixed in Group A (Position A1).
 *     2. Max 1 team per non-UEFA confederation (AFC, CAF, CONCACAF, CONMEBOL, OFC) per group.
 *     3. Max 2 UEFA teams per group.
 *     4. Max 1 Inter-Confederation Play-Off placeholder per group.
 */

export type SimConfederation =
  | "CONMEBOL"
  | "UEFA"
  | "CONCACAF"
  | "AFC"
  | "CAF"
  | "OFC"
  | "PLAYOFF";

export interface SimTeam {
  key: string;
  name: string;
  code: string | null;
  confed: SimConfederation;
  pot: 1 | 2 | 3 | 4;
  rank: number; // Late-2026 FIFA Women's World Ranking (projected midpoint for placeholders)
  isHost?: boolean;
  projected?: boolean; // Dec 5 UEFA 1st-leg leader (not yet officially qualified)
  isPlaceholder?: boolean;
}

export const SIM_GROUP_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;
export type SimGroupLetter = (typeof SIM_GROUP_LETTERS)[number];

export interface SimulatedGroup {
  group: SimGroupLetter;
  teams: SimTeam[];
  avgRank: number;
  /** Top-3 weighted Elo power score (resistant to Pot 4 tail skew). */
  groupPower: number;
  /** Analytical Elo advancement probability (0..100, sums to 200 across the 4 teams). */
  advancementOdds: Record<string, number>;
}

export interface DrawSimulationResult {
  seed: number;
  groups: SimulatedGroup[];
  toughestGroup: SimGroupLetter;
  toughestPower: number;
}

export interface KnockoutMatchSim {
  id: string;
  label: string;
  home: SimTeam;
  away: SimTeam;
  homeWinPct: number;
  awayWinPct: number;
  homeGoals: number;
  awayGoals: number;
  penalties?: { home: number; away: number };
  winner: SimTeam;
  loser: SimTeam;
}

export interface KnockoutSimulationResult {
  r16: KnockoutMatchSim[];
  qf: KnockoutMatchSim[];
  sf: KnockoutMatchSim[];
  thirdPlace: KnockoutMatchSim;
  final: KnockoutMatchSim;
  champion: SimTeam;
  runnerUp: SimTeam;
  thirdPlaceWinner: SimTeam;
}

/**
 * 32-team projected draw field (22 confirmed + 7 projected UEFA Dec 5 leaders + 3 PO slots).
 */
export const WWC2027_SIM_TEAMS: SimTeam[] = [
  // Pot 1 (8)
  { key: "brazil", name: "Brazil", code: "br", confed: "CONMEBOL", pot: 1, rank: 7, isHost: true },
  { key: "spain", name: "Spain", code: "es", confed: "UEFA", pot: 1, rank: 1 },
  { key: "united-states", name: "United States", code: "us", confed: "CONCACAF", pot: 1, rank: 2 },
  { key: "germany", name: "Germany", code: "de", confed: "UEFA", pot: 1, rank: 3 },
  { key: "england", name: "England", code: "gb-eng", confed: "UEFA", pot: 1, rank: 4, projected: true },
  { key: "sweden", name: "Sweden", code: "se", confed: "UEFA", pot: 1, rank: 5, projected: true },
  { key: "japan", name: "Japan", code: "jp", confed: "AFC", pot: 1, rank: 6 },
  { key: "france", name: "France", code: "fr", confed: "UEFA", pot: 1, rank: 8 },

  // Pot 2 (8)
  { key: "canada", name: "Canada", code: "ca", confed: "CONCACAF", pot: 2, rank: 9 },
  { key: "north-korea", name: "North Korea", code: "kp", confed: "AFC", pot: 2, rank: 10 },
  { key: "netherlands", name: "Netherlands", code: "nl", confed: "UEFA", pot: 2, rank: 11, projected: true },
  { key: "denmark", name: "Denmark", code: "dk", confed: "UEFA", pot: 2, rank: 12 },
  { key: "italy", name: "Italy", code: "it", confed: "UEFA", pot: 2, rank: 13, projected: true },
  { key: "australia", name: "Australia", code: "au", confed: "AFC", pot: 2, rank: 14 },
  { key: "norway", name: "Norway", code: "no", confed: "UEFA", pot: 2, rank: 15, projected: true },
  { key: "iceland", name: "Iceland", code: "is", confed: "UEFA", pot: 2, rank: 16, projected: true },

  // Pot 3 (8)
  { key: "china", name: "China PR", code: "cn", confed: "AFC", pot: 3, rank: 17 },
  { key: "austria", name: "Austria", code: "at", confed: "UEFA", pot: 3, rank: 18, projected: true },
  { key: "south-korea", name: "South Korea", code: "kr", confed: "AFC", pot: 3, rank: 19 },
  { key: "colombia", name: "Colombia", code: "co", confed: "CONMEBOL", pot: 3, rank: 21 },
  { key: "mexico", name: "Mexico", code: "mx", confed: "CONCACAF", pot: 3, rank: 27 },
  { key: "new-zealand", name: "New Zealand", code: "nz", confed: "OFC", pot: 3, rank: 31 },
  { key: "argentina", name: "Argentina", code: "ar", confed: "CONMEBOL", pot: 3, rank: 33 },
  { key: "philippines", name: "Philippines", code: "ph", confed: "AFC", pot: 3, rank: 39 },

  // Pot 4 (8)
  { key: "jamaica", name: "Jamaica", code: "jm", confed: "CONCACAF", pot: 4, rank: 42 },
  { key: "morocco", name: "Morocco", code: "ma", confed: "CAF", pot: 4, rank: 59 },
  { key: "cameroon", name: "Cameroon", code: "cm", confed: "CAF", pot: 4, rank: 64 },
  { key: "algeria", name: "Algeria", code: "dz", confed: "CAF", pot: 4, rank: 82 },
  { key: "malawi", name: "Malawi", code: "mw", confed: "CAF", pot: 4, rank: 145 },
  { key: "po-path-a", name: "Play-Off Winner A", code: null, confed: "PLAYOFF", pot: 4, rank: 52, isPlaceholder: true },
  { key: "po-path-b", name: "Play-Off Winner B", code: null, confed: "PLAYOFF", pot: 4, rank: 56, isPlaceholder: true },
  { key: "po-path-c", name: "Play-Off Winner C", code: null, confed: "PLAYOFF", pot: 4, rank: 60, isPlaceholder: true },
];

/**
 * Smooth log-calibrated Elo rating derived from FIFA Women's World Ranking.
 * Compresses deep Pot 4 tails (#42 vs #145) so an outlier rank never masks
 * a brutal top-3 group battle.
 */
export function rankToElo(rank: number, isHost?: boolean): number {
  const clamped = Math.max(1, rank);
  const base = 2080 - 98 * Math.log(clamped);
  return Math.round(base + (isHost ? 28 : 0));
}

/**
 * Computes realistic Top-3-weighted group power rating.
 * Top 3 teams decide the cut-line race (85% weight); 4th team adds depth pressure (15% weight).
 */
export function computeGroupPower(teams: readonly SimTeam[]): number {
  const elos = teams.map((t) => rankToElo(t.rank, t.isHost)).sort((a, b) => b - a);
  if (elos.length < 4) {
    return Math.round(elos.reduce((s, v) => s + v, 0) / Math.max(1, elos.length));
  }
  const top3Avg = (elos[0] + elos[1] + elos[2]) / 3;
  return Math.round(top3Avg * 0.85 + elos[3] * 0.15);
}

/**
 * Analytical Elo-based group advancement probabilities (Top 2 of 4 advance -> sum = 200%).
 * Uses exact pairwise Elo win expectancy to compute expected group points, then maps
 * smoothly via Plackett-Luce / softmax so every team gets realistic 2%..97% odds.
 */
export function computeGroupAdvancementOdds(teams: readonly SimTeam[]): Record<string, number> {
  const elos = teams.map((t) => rankToElo(t.rank, t.isHost));
  // Raw strength weights proportional to exponential Elo strength
  const weights = elos.map((e) => Math.exp((e - 1850) / 135));
  const totalW = weights.reduce((s, w) => s + w, 0);

  // Exact top-2 probability under Plackett-Luce order model:
  // P(i in top 2) = P(i is 1st) + sum_{j != i} P(j is 1st) * P(i is 2nd | j is 1st)
  const rawProbs = weights.map((wi, i) => {
    const pFirst = wi / totalW;
    let pSecond = 0;
    for (let j = 0; j < weights.length; j++) {
      if (j === i) continue;
      const pjFirst = weights[j] / totalW;
      const denom = totalW - weights[j];
      pSecond += pjFirst * (denom > 0 ? wi / denom : 0);
    }
    return (pFirst + pSecond) * 100;
  });

  // Round to integers while preserving exact sum === 200
  const rounded = rawProbs.map((p) => Math.max(1, Math.min(98, Math.round(p))));
  let diff = 200 - rounded.reduce((s, v) => s + v, 0);
  const order = rawProbs
    .map((p, idx) => ({ idx, frac: p - Math.floor(p) }))
    .sort((a, b) => (diff > 0 ? b.frac - a.frac : a.frac - b.frac));
  let ptr = 0;
  while (diff !== 0 && ptr < 16) {
    const target = order[ptr % order.length].idx;
    if (diff > 0 && rounded[target] < 98) {
      rounded[target] += 1;
      diff -= 1;
    } else if (diff < 0 && rounded[target] > 1) {
      rounded[target] -= 1;
      diff += 1;
    }
    ptr++;
  }

  const out: Record<string, number> = {};
  teams.forEach((t, i) => {
    out[t.key] = rounded[i];
  });
  return out;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: readonly T[], rng: () => number): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function canPlaceInGroup(groupTeams: readonly SimTeam[], candidate: SimTeam): boolean {
  if (candidate.confed === "UEFA") {
    const uefaCount = groupTeams.filter((t) => t.confed === "UEFA").length;
    return uefaCount < 2;
  }
  return !groupTeams.some((t) => t.confed === candidate.confed);
}

function assignPotBacktrack(
  potTeams: SimTeam[],
  teamIdx: number,
  groups: SimTeam[][],
  usedGroupMask: boolean[],
  rng: () => number,
): boolean {
  if (teamIdx === potTeams.length) return true;
  const team = potTeams[teamIdx];
  const candidateGroupIndices = shuffle(
    [0, 1, 2, 3, 4, 5, 6, 7].filter(
      (gIdx) => !usedGroupMask[gIdx] && canPlaceInGroup(groups[gIdx], team),
    ),
    rng,
  );

  for (const gIdx of candidateGroupIndices) {
    groups[gIdx].push(team);
    usedGroupMask[gIdx] = true;
    if (assignPotBacktrack(potTeams, teamIdx + 1, groups, usedGroupMask, rng)) {
      return true;
    }
    groups[gIdx].pop();
    usedGroupMask[gIdx] = false;
  }
  return false;
}

export function generateDrawSeed(): number {
  return Math.floor(100000 + Math.random() * 900000);
}

/**
 * Generates a complete, valid FIFA 2027 Women's World Cup group stage draw.
 * Always carries a reproducible numeric `seed` (pass one explicitly or let it auto-generate).
 */
export function simulateWwcDraw(seed?: number): DrawSimulationResult {
  const resolvedSeed =
    typeof seed === "number" && Number.isFinite(seed)
      ? Math.abs(Math.floor(seed)) || 100001
      : generateDrawSeed();
  const rng = mulberry32(resolvedSeed);
  const groups: SimTeam[][] = Array.from({ length: 8 }, () => []);

  // Pot 1: Host Brazil fixed in Group A (A1); remaining 7 Pot 1 seeds shuffled into B–H
  const pot1 = WWC2027_SIM_TEAMS.filter((t) => t.pot === 1);
  const host = pot1.find((t) => t.isHost);
  if (!host) throw new Error("Missing host nation Brazil in Pot 1");
  groups[0].push(host);
  const otherPot1 = shuffle(pot1.filter((t) => !t.isHost), rng);
  for (let i = 0; i < otherPot1.length; i++) {
    groups[i + 1].push(otherPot1[i]);
  }

  // Pots 2, 3, 4: Solve sequentially with exact backtracking
  for (const potNum of [2, 3, 4] as const) {
    const potTeams = shuffle(
      WWC2027_SIM_TEAMS.filter((t) => t.pot === potNum),
      rng,
    );
    const used = Array(8).fill(false);
    const ok = assignPotBacktrack(potTeams, 0, groups, used, rng);
    if (!ok) {
      throw new Error(`Unable to place Pot ${potNum} without breaking FIFA confederation rules`);
    }
  }

  const simulated: SimulatedGroup[] = SIM_GROUP_LETTERS.map((letter, idx) => {
    const gTeams = groups[idx];
    const avgRank = Math.round((gTeams.reduce((sum, t) => sum + t.rank, 0) / gTeams.length) * 10) / 10;
    const groupPower = computeGroupPower(gTeams);
    const advancementOdds = computeGroupAdvancementOdds(gTeams);
    return { group: letter, teams: gTeams, avgRank, groupPower, advancementOdds };
  });

  // Toughest group = highest Top-3-weighted Elo power score
  let toughest = simulated[0];
  for (const g of simulated) {
    if (g.groupPower > toughest.groupPower) toughest = g;
  }

  return {
    seed: resolvedSeed,
    groups: simulated,
    toughestGroup: toughest.group,
    toughestPower: toughest.groupPower,
  };
}

function samplePoisson(lambda: number, rng: () => number): number {
  const L = Math.exp(-lambda);
  let k = 0;
  let p = 1;
  do {
    k++;
    p *= rng();
  } while (p > L && k < 8);
  return k - 1;
}

function simulateSingleMatch(
  id: string,
  label: string,
  home: SimTeam,
  away: SimTeam,
  rng: () => number,
): KnockoutMatchSim {
  const eloH = rankToElo(home.rank, home.isHost);
  const eloA = rankToElo(away.rank, away.isHost);
  const homeWinPct = Math.max(5, Math.min(95, Math.round((1 / (1 + Math.pow(10, (eloA - eloH) / 360))) * 100)));
  const awayWinPct = 100 - homeWinPct;
  const diff = (eloH - eloA) / 220;
  const lambdaH = Math.max(0.35, Math.min(3.4, 1.32 * Math.exp(diff * 0.55)));
  const lambdaA = Math.max(0.35, Math.min(3.4, 1.32 * Math.exp(-diff * 0.55)));
  const homeGoals = samplePoisson(lambdaH, rng);
  const awayGoals = samplePoisson(lambdaA, rng);

  if (homeGoals > awayGoals) {
    return { id, label, home, away, homeWinPct, awayWinPct, homeGoals, awayGoals, winner: home, loser: away };
  }
  if (awayGoals > homeGoals) {
    return { id, label, home, away, homeWinPct, awayWinPct, homeGoals, awayGoals, winner: away, loser: home };
  }
  // Tied -> penalty shootout (slight Elo edge)
  const pHomeWin = 1 / (1 + Math.pow(10, (eloA - eloH) / 900));
  const homeWinsPens = rng() < pHomeWin;
  const winPen = rng() < 0.65 ? 4 : 5;
  const losePen = winPen - (rng() < 0.7 ? 1 : 2);
  const penalties = homeWinsPens
    ? { home: winPen, away: losePen }
    : { home: losePen, away: winPen };
  return {
    id,
    label,
    home,
    away,
    homeWinPct,
    awayWinPct,
    homeGoals,
    awayGoals,
    penalties,
    winner: homeWinsPens ? home : away,
    loser: homeWinsPens ? away : home,
  };
}

function pickGroupTopTwo(group: SimulatedGroup, rng: () => number): [SimTeam, SimTeam] {
  // Sample 1st and 2nd weighted by Elo Plackett-Luce strength
  const pool = group.teams.map((t) => ({
    team: t,
    w: Math.exp((rankToElo(t.rank, t.isHost) - 1850) / 135),
  }));
  const pickOne = (items: typeof pool) => {
    const sum = items.reduce((s, it) => s + it.w, 0);
    let r = rng() * sum;
    for (const it of items) {
      r -= it.w;
      if (r <= 0) return it.team;
    }
    return items[items.length - 1].team;
  };
  const first = pickOne(pool);
  const remaining = pool.filter((p) => p.team.key !== first.key);
  const second = pickOne(remaining);
  return [first, second];
}

/**
 * Simulates the complete 16-team Knockout Bracket from a drawn group stage.
 */
export function simulateKnockoutFromDraw(
  draw: DrawSimulationResult,
  knockoutSeed?: number,
): KnockoutSimulationResult {
  const rng = mulberry32(knockoutSeed ?? draw.seed * 31 + 17);
  const top2 = new Map<SimGroupLetter, [SimTeam, SimTeam]>();
  for (const g of draw.groups) {
    top2.set(g.group, pickGroupTopTwo(g, rng));
  }

  const g = (letter: SimGroupLetter, pos: 0 | 1) => top2.get(letter)![pos];

  const r16: KnockoutMatchSim[] = [
    simulateSingleMatch("r16-1", "1A vs 2B", g("A", 0), g("B", 1), rng),
    simulateSingleMatch("r16-2", "1C vs 2D", g("C", 0), g("D", 1), rng),
    simulateSingleMatch("r16-3", "1E vs 2F", g("E", 0), g("F", 1), rng),
    simulateSingleMatch("r16-4", "1G vs 2H", g("G", 0), g("H", 1), rng),
    simulateSingleMatch("r16-5", "1B vs 2A", g("B", 0), g("A", 1), rng),
    simulateSingleMatch("r16-6", "1D vs 2C", g("D", 0), g("C", 1), rng),
    simulateSingleMatch("r16-7", "1F vs 2E", g("F", 0), g("E", 1), rng),
    simulateSingleMatch("r16-8", "1H vs 2G", g("H", 0), g("G", 1), rng),
  ];

  const qf: KnockoutMatchSim[] = [
    simulateSingleMatch("qf-1", "QF 1", r16[0].winner, r16[1].winner, rng),
    simulateSingleMatch("qf-2", "QF 2", r16[2].winner, r16[3].winner, rng),
    simulateSingleMatch("qf-3", "QF 3", r16[4].winner, r16[5].winner, rng),
    simulateSingleMatch("qf-4", "QF 4", r16[6].winner, r16[7].winner, rng),
  ];

  const sf: KnockoutMatchSim[] = [
    simulateSingleMatch("sf-1", "SF 1", qf[0].winner, qf[1].winner, rng),
    simulateSingleMatch("sf-2", "SF 2", qf[2].winner, qf[3].winner, rng),
  ];

  const thirdPlace = simulateSingleMatch("3p", "3rd Place", sf[0].loser, sf[1].loser, rng);
  const final = simulateSingleMatch("final", "Final", sf[0].winner, sf[1].winner, rng);

  return {
    r16,
    qf,
    sf,
    thirdPlace,
    final,
    champion: final.winner,
    runnerUp: final.loser,
    thirdPlaceWinner: thirdPlace.winner,
  };
}
