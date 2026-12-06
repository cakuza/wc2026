/**
 * Deterministic unit test suite for the 2027 FIFA Women's World Cup Draw Simulator,
 * Elo Advancement Odds, Toughest Group Top-3 Power Rating, and Knockout Simulator.
 *
 * Run: npx tsx scripts/test-wwc2027-draw-simulator.ts
 */
import { strict as assert } from "node:assert";
import {
  SIM_GROUP_LETTERS,
  WWC2027_SIM_TEAMS,
  computeGroupPower,
  simulateKnockoutFromDraw,
  simulateWwcDraw,
} from "../lib/wwc2027/drawSimulator";
import { WWC2027_QUALIFIED_TEAMS } from "../lib/wwc2027/data";

function main() {
  console.log("=== WWC 2027 FIFA Draw Simulator Deterministic Audit ===");

  // 1. Roster & Pot integrity
  assert.equal(WWC2027_SIM_TEAMS.length, 32, "Exactly 32 teams in simulator pool");
  const keys = new Set(WWC2027_SIM_TEAMS.map((t) => t.key));
  assert.equal(keys.size, 32, "All 32 team keys are unique");

  for (const pot of [1, 2, 3, 4] as const) {
    const potCount = WWC2027_SIM_TEAMS.filter((t) => t.pot === pot).length;
    assert.equal(potCount, 8, `Pot ${pot} has exactly 8 teams (got ${potCount})`);
  }

  for (const confirmed of WWC2027_QUALIFIED_TEAMS) {
    const found = WWC2027_SIM_TEAMS.find((t) => t.key === confirmed.key);
    assert(found, `Confirmed team '${confirmed.key}' exists in draw simulator`);
    assert(!found.isPlaceholder, `Confirmed team '${confirmed.key}' is not marked as a placeholder`);
  }

  // 2. Toughest Group math regression guard (fixes Pot 4 Malawi tail skew!)
  const byKey = (k: string) => WWC2027_SIM_TEAMS.find((t) => t.key === k)!;
  const brutalTop3WithMalawi = [byKey("england"), byKey("canada"), byKey("ireland"), byKey("malawi")];
  const softGroupWithJamaica = [byKey("france"), byKey("australia"), byKey("new-zealand"), byKey("jamaica")];
  const pBrutal = computeGroupPower(brutalTop3WithMalawi);
  const pSoft = computeGroupPower(softGroupWithJamaica);
  assert(
    pBrutal > pSoft,
    `Top-3 weighted Elo must rank England+Canada+Ireland+Malawi (${pBrutal}) tougher than France+Australia+NZ+Jamaica (${pSoft})`,
  );

  // 3. Deterministic reproducibility (including seed preservation)
  const runA = simulateWwcDraw(20271211);
  const runB = simulateWwcDraw(20271211);
  assert.equal(runA.seed, 20271211, "Returned seed matches requested seed");
  assert.deepEqual(runA, runB, "Same seed yields identical simulated draw");

  // 4. Stress test 200 distinct seeds for FIFA rules + Elo advancement odds + Knockout Bracket
  for (let seed = 1; seed <= 200; seed++) {
    const res = simulateWwcDraw(seed * 7919);
    assert.equal(res.groups.length, 8, `[seed ${seed}] Exactly 8 groups`);
    assert(SIM_GROUP_LETTERS.includes(res.toughestGroup), `[seed ${seed}] Toughest group is valid A–H`);

    const placedKeys = new Set<string>();

    for (let gIdx = 0; gIdx < 8; gIdx++) {
      const grp = res.groups[gIdx];
      assert.equal(grp.group, SIM_GROUP_LETTERS[gIdx], `[seed ${seed}] Group letter matches index`);
      assert.equal(grp.teams.length, 4, `[seed ${seed}] Group ${grp.group} has 4 teams`);

      const oddsSum = Object.values(grp.advancementOdds).reduce((s, v) => s + v, 0);
      assert.equal(oddsSum, 200, `[seed ${seed}] Group ${grp.group} advancement odds sum to 200% (got ${oddsSum})`);

      for (let p = 0; p < 4; p++) {
        assert.equal(grp.teams[p].pot, p + 1, `[seed ${seed}] Group ${grp.group} slot ${p + 1} comes from Pot ${p + 1}`);
        placedKeys.add(grp.teams[p].key);
      }

      if (gIdx === 0) {
        assert.equal(grp.teams[0].key, "brazil", `[seed ${seed}] Brazil fixed at A1`);
      }

      const counts = new Map<string, number>();
      for (const t of grp.teams) {
        counts.set(t.confed, (counts.get(t.confed) ?? 0) + 1);
      }
      for (const [confed, count] of counts.entries()) {
        if (confed === "UEFA") {
          assert(count <= 2, `[seed ${seed}] Group ${grp.group} UEFA count (${count}) <= 2`);
        } else {
          assert(count <= 1, `[seed ${seed}] Group ${grp.group} ${confed} count (${count}) <= 1`);
        }
      }
    }

    assert.equal(placedKeys.size, 32, `[seed ${seed}] All 32 teams placed exactly once`);

    if (seed <= 50) {
      const ko = simulateKnockoutFromDraw(res);
      assert.equal(ko.r16.length, 8, `[seed ${seed}] Knockout has 8 R16 matches`);
      assert.equal(ko.qf.length, 4, `[seed ${seed}] Knockout has 4 QF matches`);
      assert.equal(ko.sf.length, 2, `[seed ${seed}] Knockout has 2 SF matches`);
      assert.notEqual(ko.champion.key, ko.runnerUp.key, `[seed ${seed}] Champion differs from runner-up`);
      assert.notEqual(ko.champion.key, ko.thirdPlaceWinner.key, `[seed ${seed}] Champion differs from 3rd place`);
    }
  }

  console.log(`  PASS  Toughest Group Elo guard verified (England+Canada+Ireland+Malawi ${pBrutal} > France+Australia+NZ+Jamaica ${pSoft}).`);
  console.log("  PASS  All 32 teams, 4 pots, 200/200 FIFA-rule draws, 1,600/1,600 odds sums (200%), and 50/50 Knockout simulations verified.\n");
}

main();
