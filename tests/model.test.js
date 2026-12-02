import test from "node:test";
import assert from "node:assert/strict";
import { CORPSES, ITEMS } from "../js/data.js";
import { bestRedemption, buildModel, DEFAULTS, inspect, openingPlan, requiredQuotes, MAX_XP, NO_PERKS, outcome, perkEffects, policyBands, solve } from "../js/model.js";
import { valueMarket } from "../js/market.js";
import { REFERENCE } from "../js/reference.js";

const near = (actual, expected, precision = 1e-8) => assert.ok(Math.abs(actual - expected) < precision, `${actual} != ${expected}`);
function fixture(perks = {}) {
  const s = { ...DEFAULTS, ...perks };
  return buildModel(s, valueMarket(REFERENCE, {}, s));
}

test("maxed and untrained loadouts reproduce the published roll, key, XP and spawn effects", () => {
  const max = perkEffects(DEFAULTS), zero = perkEffects(NO_PERKS);
  near(max.extraRoll, 0.402); near(max.normalCount, 2.955); near(max.saveKey, .05); near(max.xpFactor, 1.1);
  near(zero.extraRoll, 0); near(zero.normalCount, 2.5); near(zero.saveKey, 0); near(zero.xpFactor, 1);
  const maxModel = fixture(), zeroModel = fixture(NO_PERKS);
  for (const [i, c] of maxModel.corpses.entries()) {
    near(c.rolls, CORPSES[i].minRolls + 1.902); near(c.cost, zeroModel.corpses[i].cost * .95);
    near(c.xp, CORPSES[i].xp * 1.1);
    near(c.loot, zeroModel.corpses[i].loot / zeroModel.corpses[i].rolls * c.rolls);
  }
});

test("the omelette only upgrades learned HotM perks and can pass the trained cap", () => {
  const omelette = { ...NO_PERKS, blueCheese: true };
  assert.deepEqual(perkEffects(omelette), perkEffects(NO_PERKS));
  near(perkEffects({ ...omelette, gifts: 1 }).extraRoll, .004);
  near(perkEffects({ ...omelette, deadMan: 1 }).extraCorpse, .01);
  near(perkEffects({ ...omelette, gifts: 100 }).extraRoll, .202);
  near(perkEffects({ ...omelette, deadMan: 50 }).extraCorpse, .255);
  near(perkEffects({ ...omelette, resourceful: 3, pity: 7 }).saveKey, .03);
  near(perkEffects({ ...omelette, resourceful: 3, pity: 7 }).xpFactor, 1.07);
});

test("milestone II/V affect spawns and III/VI affect loot cumulatively", () => {
  const spawns = [0, 0, .1, .1, .1, .2, .2, .2], rolls = [0, 0, 0, .1, .1, .1, .2, .2];
  for (let milestone = 0; milestone <= 7; milestone++) {
    const effects = perkEffects({ ...NO_PERKS, milestone });
    near(effects.extraCorpse, spawns[milestone]); near(effects.extraRoll, rolls[milestone]);
  }
});

test("Fairy shafts always contain one Vanguard and spawn perks affect only regular shafts", () => {
  const regular = fixture({ ...NO_PERKS, fairy: 0 }), fairy = fixture({ fairy: 100 }), mixed = fixture();
  near(regular.count, 2.5); assert.deepEqual(regular.frequencies, [.5, .25, .25, 0]);
  near(fairy.count, 1); assert.deepEqual(fairy.frequencies, [0, 0, 0, 1]);
  near(mixed.count, .914 * 2.955 + .086);
  near(mixed.frequencies.reduce((a, b) => a + b, 0), 1);
});

test("natural target miss probability uses the full configured roll distribution", () => {
  for (const levels of [NO_PERKS, { gifts: 37, milestone: 3, blueCheese: false }, DEFAULTS]) {
    const c = fixture(levels).corpses[1];
    for (const id of ["FROZEN_SCUTE", "DYE_FROSTBITTEN"]) {
      const target = c.targets.find(t => t.id === id);
      for (const progress of [0, .5, .999]) {
        const p = target.probability * (1 + 2 * progress) / (1 + target.share * 2 * progress);
        let miss = 0;
        for (let n = c.minRolls; n < c.minRolls + 4; n++) {
          miss += ((1 - c.extraRoll) * (1 - p) ** n + c.extraRoll * (1 - p) ** (n + 1)) / 4;
        }
        const roll = outcome(c, target, target.threshold * progress);
        near(roll.miss, miss); assert.equal(roll.guaranteed, false);
        if (!progress) near(roll.reward, c.base);
      }
    }
  }
});

test("non-grid guarantees, crystal weights, unknown chestplate weight and pool eligibility", () => {
  const normal = fixture(), metal = normal.corpses[1];
  const target = metal.targets.find(t => t.id === "DEAD_MANS_CHESTPLATE");
  assert.equal(outcome(metal, target, 11999).guaranteed, false);
  const forced = outcome(metal, target, 12000);
  assert.equal(forced.guaranteed, true); near(forced.reward, metal.base + target.price - metal.baseRoll);
  assert.ok(!normal.corpses[0].targets.some(t => t.id === "SHATTERED_PENDANT"));
  const any = fixture({ guarantee: "any" }).corpses[0];
  const locket = any.targets.find(t => t.id === "SHATTERED_PENDANT");
  near(outcome(any, locket, 2400000).miss, 1);
  assert.equal(outcome(any, locket, 2500000).guaranteed, true);
  const chest = normal.corpses[3].targets.find(t => t.id === "DEAD_MANS_CHESTPLATE");
  near(chest.probability, 0);
  assert.equal(outcome(normal.corpses[3], chest, 12000).guaranteed, true);
  assert.ok(fixture({ chest: 20 }).corpses[3].targets.some(t => t.id === "DEAD_MANS_CHESTPLATE"));
  assert.ok(fixture({ lock: false }).corpses[1].loot < metal.loot);
  near(fixture({ lock: false }).corpses[0].loot, normal.corpses[0].loot);
});

test("exact-XP decisions switch at the threshold even when it falls inside a grid cell", () => {
  const c = { base: -10, baseRoll: 0, xp: 550, rolls: 4.5, extraRoll: 0, minRolls: 3,
    targets: [{ id: "reward", price: 90, threshold: 12000, probability: 0, share: 0, gainPerHit: 0 }] };
  const bias = new Float64Array(10);
  assert.equal(inspect(c, bias, 11999).action, "skip");
  assert.deepEqual(inspect(c, bias, 12000), { action: "reward", margin: 80 });
});

test("Bellman objective, policy IDs and inclusive intervals agree with exact inspection on the grid", () => {
  const m = fixture(), sol = solve(m, () => {}, { step: 25000, limit: 28 });
  assert.ok(Number.isFinite(sol.low) && sol.low <= sol.estimate && sol.estimate <= sol.high);
  for (const [i, c] of m.corpses.entries()) {
    const bands = policyBands(sol.policies[i], c, sol.step);
    assert.equal(bands[0].from, 0); assert.equal(bands.at(-1).to, MAX_XP);
    const actions = ["skip", "none", ...c.targets.map(t => t.id)];
    for (let j = 0; j < sol.policies[i].length; j++) {
      assert.equal(inspect(c, sol.bias, j * sol.step, sol.step).action, actions[sol.policies[i][j]]);
    }
    bands.slice(1).forEach((band, index) => assert.equal(band.from, bands[index].to + sol.step));
  }
  const flat = { corpses: [{ ...m.corpses[0], base: 200, targets: [] }], frequencies: [1], count: 2 };
  const simple = solve(flat, () => {}, { step: 25000 });
  near(simple.low, 400); near(simple.high, 400);
  assert.ok(Object.values(ITEMS).every(item => item.en && item.zh));
});

test("layout probabilities preserve the two spawn trials, type mix and exclusive Fairy encounter", () => {
  for (const settings of [DEFAULTS, NO_PERKS, { fairy: 0 }, { fairy: 100 }]) {
    const m = fixture(settings), config = { ...DEFAULTS, ...settings };
    const f = config.fairy / 100, p = perkEffects(config).extraCorpse;
    const sizes = [0, 0, 0, 0, 0], byType = [0, 0, 0, 0];
    m.layouts.forEach(({ types, probability }) => {
      sizes[types.length] += probability;
      if (types.includes(3)) assert.deepEqual(types, [3]);
      for (const c of types) byType[c] += probability;
    });
    near(sizes[1], f); near(sizes[2], (1 - f) * (1 - p) / 2);
    near(sizes[3], (1 - f) / 2); near(sizes[4], (1 - f) * p / 2);
    byType.forEach((v, i) => near(v, m.count * m.frequencies[i]));
  }
});

const toyCorpse = (base, xp = 0, targets = []) => ({
  base, xp, targets, baseRoll: 0, rolls: 3, minRolls: 3, extraRoll: 0,
});

test("profit denominators and the option to leave belong to the selected objective", () => {
  const layouts = [{ types: [0, 0], probability: .75 }, { types: [1], probability: .25 }];
  const m = { corpses: [toyCorpse(10), toyCorpse(100)], layouts };
  const opts = { step: 50000, tolerance: .000001 };
  const shaft = solve(m, undefined, opts), choose = { ...opts, objective: "corpse" };
  near(shaft.low, 40); near(shaft.high, 40);
  near(solve(m, undefined, choose).estimate, 100);
  near(solve(m, undefined, { ...choose, available: [0] }).estimate, 10);
  const none = { ...m, corpses: [toyCorpse(-10), toyCorpse(-3)] };
  near(solve(none, undefined, opts).estimate, 0);
  near(solve(none, undefined, choose).estimate, -3);
  assert.throws(() => solve(m, undefined, { ...choose, available: [] }), /at least one/);
});

test("a known inventory can fund a guarantee, change opening order and skip a loss", () => {
  const target = { id: "prize", threshold: 1000, probability: 0, share: 0, gainPerHit: 0, price: 20 };
  const m = { corpses: [toyCorpse(-4, 1000), toyCorpse(-2, 0, [target])] };
  const s = { bias: new Float64Array(6), step: 1000 };
  const look = (types, xp) => openingPlan(m, s, types)(xp);
  assert.equal(look([0], 0).next, null);
  assert.equal(look([1], 999).next, null);
  assert.deepEqual(look([1, 0], 0).next, { c: 0, action: "none", margin: 14 });
  assert.deepEqual(look([1], 1000).next, { c: 1, action: "prize", margin: 18 });
  assert.deepEqual(look([0, 0], 0).choices.length, 1);
  assert.equal(look([], 0).next, null);
});

test("a repeatable charge and redemption cycle pays once per shaft or once per two openings", () => {
  const target = { id: "prize", threshold: 50000, probability: 0, share: 0, gainPerHit: 0, price: 20 };
  const m = { corpses: [toyCorpse(-4, 50000), toyCorpse(-2, 0, [target])],
    layouts: [{ types: [0, 1], probability: 1 }] };
  for (const [objective, expected] of [["shaft", 14], ["corpse", 7]]) {
    const sol = solve(m, undefined, { objective, step: 50000, tolerance: .000001 });
    near(sol.low, expected, .000001); near(sol.high, expected, .000001);
  }
});

test("natural target boosts end on the first hit and that corpse still earns its XP", () => {
  const t = { id: "prize", threshold: 1000, probability: .2, share: .2, price: 20, gainPerHit: 20 };
  const c = { ...toyCorpse(15, 100, [t]), minRolls: 2, rolls: 3.75, extraRoll: .25 };
  const xp = 500, p = 1 / 3;
  let miss = 0, extra = 0;
  for (let n = 2; n <= 5; n++) for (const bonus of [0, 1]) {
    const weight = (bonus ? .25 : .75) / 4;
    miss += weight * (1 - p) ** (n + bonus);
    for (let k = 0; k < n + bonus; k++) extra += weight * (1 - p) ** k * (p - .2) * 20;
  }
  const roll = outcome(c, t, xp);
  near(roll.miss, miss); near(roll.reward, 15 + extra);
  const bias = Float64Array.from({ length: 11 }, (_, i) => i * .1);
  const choice = inspect(c, bias, xp, 100);
  assert.equal(choice.action, "prize");
  near(choice.margin, roll.reward + miss * bias[6] + (1 - miss) * bias[1] - bias[5]);
  near(outcome(c, { ...t, bundleValue: 37 }, 1000).reward, c.base + 37 - c.baseRoll);
});

test("eligible pools and kept keys govern redemption values and required prices", () => {
  const prices = valueMarket(REFERENCE, {}, DEFAULTS);
  const m = buildModel(DEFAULTS, prices);
  assert.notEqual(bestRedemption(m, [0]).id, "SHATTERED_PENDANT");
  assert.equal(bestRedemption(m, [3]).id, "SHATTERED_PENDANT");
  const kept = buildModel({ ...DEFAULTS, keepSkeleton: true }, prices);
  assert.ok(kept.corpses[3].loot > m.corpses[3].loot);
  near(kept.corpses[3].cost, m.corpses[3].cost);
  const missing = [{ id: "SKELETON_KEY", side: "buy" }, { id: "SKELETON_KEY", side: "sell" }, { id: "SHATTERED_PENDANT", side: "sell" }];
  assert.deepEqual(requiredQuotes(DEFAULTS, { missing }, [0]), []);
  assert.deepEqual(requiredQuotes(DEFAULTS, { missing }, [1]), [missing[1]]);
  assert.deepEqual(requiredQuotes({ ...DEFAULTS, keepSkeleton: true }, { missing }, [1]), [missing[0]]);
  assert.deepEqual(requiredQuotes({ ...DEFAULTS, guarantee: "any" }, { missing }, [0]), missing.slice(1));
  assert.deepEqual(CORPSES[0].pool.filter(([id]) => id === "FINE_PERIDOT_GEM").map(r => r.slice(1)), [[125, 2], [250, 1]]);
});
