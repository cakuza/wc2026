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

  // 2. Dec 7, 2026 Official FIFA Ranking & Pot placement regression guard
  const byKey = (k: string) => WWC2027_SIM_TEAMS.find((t) => t.key === k)!;
  assert.equal(byKey("spain").rank, 1, "Spain is FIFA #1 on Dec 7, 2026");
  assert.equal(byKey("england").rank, 2, "England climbed to FIFA #2 on Dec 7, 2026");
  assert.equal(byKey("united-states").rank, 4, "USA is FIFA #4 on Dec 7, 2026");
  assert.equal(byKey("canada").pot, 1, "Canada (#8) moved into Pot 1 on Dec 7, 2026");
  assert.equal(byKey("netherlands").pot, 2, "Netherlands (#9) is in Pot 2 on Dec 7, 2026");
  assert.equal(byKey("sweden").pot, 2, "Sweden (#10) moved to Pot 2 on Dec 7, 2026");
  assert.equal(byKey("jamaica").pot, 3, "Jamaica (#35) moved into Pot 3 on Dec 7, 2026");
  assert.equal(byKey("philippines").pot, 4, "Philippines (#39) moved into Pot 4 on Dec 7, 2026");
  assert.equal(byKey("malawi").rank, 99, "Malawi climbed to FIFA #99 on Dec 7, 2026");

  // 3. Toughest Group math regression guard (fixes Pot 4 Malawi tail skew!)
  const brutalTop3WithMalawi = [byKey("england"), byKey("sweden"), byKey("ireland"), byKey("malawi")];
  const softGroupWithPhilippines = [byKey("france"), byKey("australia"), byKey("new-zealand"), byKey("philippines")];
  const pBrutal = computeGroupPower(brutalTop3WithMalawi);
  const pSoft = computeGroupPower(softGroupWithPhilippines);
  assert(
    pBrutal > pSoft,
    `Top-3 weighted Elo must rank England+Sweden+Ireland+Malawi (${pBrutal}) tougher than France+Australia+NZ+Philippines (${pSoft})`,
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
        for (const c of t.blockedConfeds ?? [t.confed]) {
          counts.set(c, (counts.get(c) ?? 0) + 1);
        }
      }
      for (const [confed, count] of counts.entries()) {
        if (confed === "UEFA") {
          assert(count <= 2, `[seed ${seed}] Group ${grp.group} UEFA count (${count}) <= 2 (incl. Path 1 AUT/SLV)`);
        } else {
          assert(count <= 1, `[seed ${seed}] Group ${grp.group} ${confed} count (${count}) <= 1 (incl. Dec 10 Play-Off paths)`);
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

  console.log(`  PASS  Dec 7 Official FIFA Pots & Toughest Group Elo guard verified (England+Sweden+Ireland+Malawi ${pBrutal} > France+Australia+NZ+Philippines ${pSoft}).`);
  console.log("  PASS  All 32 teams, 4 pots, 200/200 FIFA-rule draws, 1,600/1,600 odds sums (200%), and 50/50 Knockout simulations verified.\n");
}

main();
