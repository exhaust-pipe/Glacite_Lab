import { CORPSES, ITEMS } from "./data.js";

export const STEP = 500;
export const MAX_XP = 5050000;
export const MAX_PERKS = Object.freeze({
  resourceful: 5, gifts: 100, deadMan: 50, milestone: 7, blueCheese: true, pity: 10,
});
export const NO_PERKS = Object.freeze({
  resourceful: 0, gifts: 0, deadMan: 0, milestone: 0, blueCheese: false, pity: 0,
});
export const DEFAULTS = Object.freeze({
  ...MAX_PERKS, objective: "shaft", fairy: 8.6, chest: 0, lock: true, guarantee: "pool",
  buy: "instant", sell: "instant", keepTungsten: false, keepUmber: false, keepSkeleton: false, bzTax: 1.125, ahTax: 3, auto: true,
});

export function perkEffects(s) {
  const hotm = level => level + Number(s.blueCheese && level > 0);
  const reached = level => Number(s.milestone >= level);
  const extraRoll = (2 * hotm(s.gifts) + 100 * (reached(3) + reached(6))) / 1000;
  const extraCorpse = (5 * hotm(s.deadMan) + 100 * (reached(2) + reached(5))) / 1000;
  return { extraRoll, extraCorpse, normalCount: 2.5 + extraCorpse, saveKey: s.resourceful / 100, xpFactor: 1 + s.pity / 100 };
}

const DYE = "DYE_FROSTBITTEN";
// At billion-coin meter values, equivalent opening orders can differ by a few ULPs.
const TIE = 0.00001;
export const TARGETS = Object.keys(ITEMS).filter(id => ITEMS[id].xp > 0);

const KEY_SETTINGS = { TUNGSTEN_KEY: "keepTungsten", UMBER_KEY: "keepUmber", SKELETON_KEY: "keepSkeleton" };

export function requiredQuotes(settings, prices, indices) {
  const sales = new Set([DYE]), purchases = new Set();
  for (const i of indices) {
    const corpse = CORPSES[i];
    for (const [id] of corpse.pool) sales.add(id);
    if (corpse.key) purchases.add(corpse.key);
    if (corpse.id === "vanguard") sales.add("DEAD_MANS_CHESTPLATE");
  }
  if (settings.guarantee === "any") for (const id of TARGETS) sales.add(id);
  for (const [key, setting] of Object.entries(KEY_SETTINGS)) {
    if (settings[setting] && sales.delete(key)) purchases.add(key);
  }
  return prices.missing.filter(m => (m.side === "buy" ? purchases : sales).has(m.id));
}

export function buildModel(settings, prices) {
  const unit = { ...prices.sell };
  for (const [key, setting] of Object.entries(KEY_SETTINGS)) {
    if (settings[setting]) unit[key] = prices.buy[key];
  }
  const effects = perkEffects(settings);
  const fairy = settings.fairy / 100;
  const ordinary = (1 - fairy) * effects.normalCount;
  const count = ordinary + fairy;
  const frequencies = [ordinary / 2, ordinary / 4, ordinary / 4, fairy].map(n => n / count);
  const layouts = shaftLayouts(fairy, effects.extraCorpse);
  const corpses = CORPSES.map(corpse => {
    const rows = [...corpse.pool];
    if (corpse.id === "vanguard") rows.push(["DEAD_MANS_CHESTPLATE", settings.chest, 1]);
    const weight = rows.reduce((sum, row) => sum + row[1], settings.lock ? 0 : corpse.crystalWeight);
    const normal = rows.reduce((sum, [id, w, quantity]) => sum + w * quantity * unit[id], 0) / weight;
    const baseRoll = (1 - corpse.dye) * normal + corpse.dye * unit[DYE];
    const rolls = corpse.minRolls + 1.5 + effects.extraRoll;
    const loot = rolls * baseRoll;
    const cost = corpse.key ? prices.buy[corpse.key] * (1 - effects.saveKey) : 0;
    const targets = [];
    for (const id of TARGETS) {
      const bundles = rows.filter(row => row[0] === id);
      const targetWeight = bundles.reduce((sum, row) => sum + row[1], 0);
      const isDye = id === DYE;
      if (!isDye && !bundles.length && settings.guarantee !== "any") continue;
      const share = isDye ? corpse.dye : targetWeight / weight;
      const probability = isDye ? share : (1 - corpse.dye) * share;
      const price = unit[id];
      const bundleValue = targetWeight ? price * bundles.reduce((sum, row) => sum + row[1] * row[2], 0) / targetWeight : price;
      const otherValue = isDye ? normal : (normal - share * bundleValue) / (1 - share);
      targets.push({ id, threshold: ITEMS[id].xp, share: isDye ? 0 : share, probability,
        price, bundleValue, gainPerHit: bundleValue - otherValue });
    }
    return { id: corpse.id, base: loot - cost, cost, loot, baseRoll, rolls, minRolls: corpse.minRolls,
      extraRoll: effects.extraRoll, xp: Math.round(corpse.xp * effects.xpFactor), targets };
  });
  return { corpses, layouts, frequencies, count };
}

export function bestRedemption(model, available) {
  let best = null;
  for (const c of available) {
    const corpse = model.corpses[c];
    for (const target of corpse.targets) {
      const rate = (target.bundleValue - corpse.baseRoll) / target.threshold;
      if (rate > (best?.rate ?? 0)) best = { c, id: target.id, rate };
    }
  }
  return best;
}

// Two fixed spawns and two independent bonus chances. Index 3 is exclusive to Fairy.
function shaftLayouts(fairy, extra) {
  const layouts = [];
  if (fairy > 0) layouts.push({ types: [3], probability: fairy });
  const countOdds = [0, 0, (1 - extra) / 2, 0.5, extra / 2];
  const factorial = [1, 1, 2, 6, 24];
  for (let n = 2; n <= 4; n++) {
    const chance = (1 - fairy) * countOdds[n];
    if (!chance) continue;
    for (let lapis = 0; lapis <= n; lapis++) {
      for (let tungsten = 0; tungsten <= n - lapis; tungsten++) {
        const umber = n - lapis - tungsten;
        const arrangements = factorial[n] / (factorial[lapis] * factorial[tungsten] * factorial[umber]);
        const types = [...Array(lapis).fill(0), ...Array(tungsten).fill(1), ...Array(umber).fill(2)];
        const probability = chance * arrangements * 0.5 ** lapis * 0.25 ** (tungsten + umber);
        layouts.push({ types, probability });
      }
    }
  }
  return layouts;
}

// Settle the selected roll first, then credit the XP earned by opening this corpse.
export function outcome(corpse, target, xp) {
  if (xp >= target.threshold) {
    return { reward: corpse.base + (target.bundleValue ?? target.price) - corpse.baseRoll, miss: 0, guaranteed: true };
  }
  const increase = 2 * xp / target.threshold;
  const boosted = target.probability * (1 + increase) / (1 + target.share * increase);
  const q = 1 - boosted;
  const miss = q ** corpse.minRolls * (1 + q) * (1 + q * q) / 4 * (1 - corpse.extraRoll * boosted);
  // Only rolls up to and including the first target hit receive the boost.
  const boostedRolls = boosted > 0 ? (1 - miss) / boosted : corpse.rolls;
  return { reward: corpse.base + boostedRolls * (boosted - target.probability) * target.gainPerHit, miss, guaranteed: false };
}

function valueAt(values, xp, step) {
  const index = Math.max(0, Math.min(values.length - 1, xp / step));
  const left = Math.floor(index);
  return values[left] + (index - left) * (values[Math.min(left + 1, values.length - 1)] - values[left]);
}

// This also handles off-grid inputs exactly at an item's guarantee threshold.
export function inspect(corpse, bias, xp, step = STEP, canSkip = true) {
  const before = valueAt(bias, xp, step);
  const after = valueAt(bias, xp + corpse.xp, step);
  const reset = valueAt(bias, corpse.xp, step);
  let value = corpse.base + after;
  let action = "none", redeeming = false;
  for (const target of corpse.targets) {
    const { reward, miss, guaranteed } = outcome(corpse, target, xp);
    const future = guaranteed ? valueAt(bias, xp - target.threshold + corpse.xp, step) : reset + miss * (after - reset);
    const candidate = reward + future;
    if (candidate > value + TIE || (guaranteed && !redeeming && Math.abs(candidate - value) <= TIE)) {
      value = candidate;
      action = target.id;
      redeeming = guaranteed;
    }
  }
  return { action: canSkip && value <= before + TIE ? "skip" : action, margin: value - before };
}

function transition(offset, step) {
  const cells = offset / step;
  const shift = Math.floor(cells);
  return { shift, fraction: cells - shift };
}

function shiftedValue(values, i, move) {
  const last = values.length - 1;
  const left = Math.min(last, Math.max(0, i + move.shift));
  return values[left] + move.fraction * (values[Math.min(last, left + 1)] - values[left]);
}

// A bundle competes with the other targets at low XP. Once guaranteed, all
// targets with the same threshold have the same continuation state.
function prepareCorpse(corpse, step, size) {
  const up = transition(corpse.xp, step);
  const bank = { from: 0, to: size, move: up, cash: corpse.base };
  const actions = [bank], guarantees = new Map();
  for (const target of corpse.targets) {
    const cutoff = Math.min(size, Math.ceil(target.threshold / step));
    if (target.probability > 0) {
      const reward = new Float64Array(cutoff), miss = new Float64Array(cutoff);
      for (let i = 0; i < cutoff; i++) {
        const roll = outcome(corpse, target, i * step);
        reward[i] = roll.reward;
        miss[i] = roll.miss;
      }
      actions.push({ from: 0, to: cutoff, move: up, reward, miss });
    }
    const cash = outcome(corpse, target, target.threshold).reward;
    if (cutoff < size && (!guarantees.has(target.threshold) || cash > guarantees.get(target.threshold).cash)) {
      guarantees.set(target.threshold, { from: cutoff, to: size, cash, move: transition(corpse.xp - target.threshold, step) });
    }
  }
  actions.push(...guarantees.values());
  return { up, actions };
}

// Construct each smaller remaining inventory once. The empty inventory leads
// to the next shaft. Free choice leads to the next opening after a single action.
function decisionGraph(layouts, freeChoice, corpses, boundary) {
  const size = boundary.length, stages = [], byTypes = new Map();
  function add(types) {
    if (!types.length) return boundary;
    const key = types.join(",");
    if (byTypes.has(key)) return byTypes.get(key);
    const branches = [], options = [{ source: boundary, action: { cash: 0, move: { shift: 0, fraction: 0 } } }];
    for (let j = 0; j < types.length; j++) {
      if (j && types[j] === types[j - 1]) continue;
      const c = types[j];
      const source = freeChoice ? boundary : add(types.filter((_, i) => i !== j));
      const first = options.length;
      for (const action of corpses[c].actions) options.push({ source, action });
      branches.push({ c, source, first, corpse: corpses[c] });
    }
    const values = new Float64Array(size);
    stages.push({ values, branches, options, policy: new Uint16Array(size), runs: [] });
    byTypes.set(key, values);
    return values;
  }
  const roots = layouts.map(({ types, probability }) => ({ values: add(types), probability }));
  return { stages, roots };
}

function improve(stage, boundary, freeChoice, after) {
  const { values, branches, policy } = stage;
  if (freeChoice) values.fill(-Infinity);
  else values.set(boundary);
  policy.fill(0);
  for (const { source, corpse, first } of branches) {
    for (let i = 0; i < values.length; i++) after[i] = shiftedValue(source, i, corpse.up);
    const reset = after[0];
    for (const [j, a] of corpse.actions.entries()) {
      if (a.miss) {
        for (let i = 0; i < a.to; i++) {
          const value = a.reward[i] + (reset + a.miss[i] * (after[i] - reset));
          if (value > values[i]) { values[i] = value; policy[i] = first + j; }
        }
      } else {
        for (let i = a.from; i < a.to; i++) {
          const value = a.cash + (j === 0 ? after[i] : shiftedValue(source, i, a.move));
          if (value > values[i]) { values[i] = value; policy[i] = first + j; }
        }
      }
    }
  }
  stage.runs = [];
  for (let start = 0, end = 1; end <= values.length; end++) {
    if (end < values.length && policy[end] === policy[start]) continue;
    stage.runs.push({ start, end, ...stage.options[policy[start]] });
    start = end;
  }
}

function follow(stage) {
  for (const { start, end, source, action } of stage.runs) {
    const move = action.move;
    if (action.miss) {
      const reset = shiftedValue(source, 0, move);
      for (let i = start; i < end; i++) {
        const future = reset + action.miss[i] * (shiftedValue(source, i, move) - reset);
        stage.values[i] = action.reward[i] + future;
      }
    } else {
      for (let i = start; i < end; i++) stage.values[i] = action.cash + shiftedValue(source, i, move);
    }
  }
}

function solveGrid(model, layouts, freeChoice, step, limit, tolerance, seed, notify) {
  const size = Math.ceil(MAX_XP / step) + 1;
  const bias = new Float64Array(size), next = new Float64Array(size), after = new Float64Array(size);
  const prepared = model.corpses.map(c => prepareCorpse(c, step, size));
  const { stages, roots } = decisionGraph(layouts, freeChoice, prepared, bias);
  const present = new Set(layouts.flatMap(layout => layout.types));
  const rate = Math.max(0, ...[...present].flatMap(c => model.corpses[c].targets.map(t =>
    ((t.bundleValue ?? t.price) - model.corpses[c].baseRoll) / t.threshold)));
  for (let i = 0; i < size; i++) bias[i] = seed ? valueAt(seed.bias, i * step, seed.step) : i * step * rate;

  let iterations = 0, low, high;
  // Modified policy iteration. Evaluate a fixed opening order cheaply between
  // full maximizations. Only a full Bellman sweep can certify the final bounds.
  const evaluationSteps = 31;
  while (true) {
    const greedy = iterations % (evaluationSteps + 1) === 0 || iterations >= limit;
    for (const stage of stages) {
      if (greedy) improve(stage, bias, freeChoice, after);
      else follow(stage);
    }
    next.fill(0);
    for (const { values, probability } of roots) {
      for (let i = 0; i < size; i++) next[i] += probability * values[i];
    }
    if (greedy) {
      low = Infinity; high = -Infinity;
      for (let i = 0; i < size; i++) {
        const residual = next[i] - bias[i];
        low = Math.min(low, residual);
        high = Math.max(high, residual);
      }
      if (high - low <= tolerance || iterations >= limit) break;
    }
    const origin = next[0];
    for (let i = 0; i < size; i++) bias[i] += 0.85 * (next[i] - origin - bias[i]);
    if (++iterations % 256 === 0) notify(iterations);
  }
  return { bias, step, iterations, low, high, estimate: (low + high) / 2 };
}

export function solve(model, notify = () => {}, {
  step = STEP, limit = 6000, objective = "shaft", tolerance = objective === "corpse" ? 1 : 1000, available = model.corpses.map((_, i) => i),
} = {}) {
  const free = objective === "corpse";
  const eligible = [...new Set(available)].sort((a, b) => a - b);
  if (free && (!eligible.length || eligible.some(i => !model.corpses[i]))) throw Error("Choose at least one valid corpse type.");
  const layouts = free ? [{ types: eligible, probability: 1 }] : model.layouts ??
    model.frequencies.map((probability, c) => ({ types: [c], probability })).filter(l => l.probability > 0);
  // Older external models that only supply frequencies describe single encounters.
  const units = free || model.layouts ? 1 : model.count;
  let seed = null;
  if (step === STEP) {
    seed = solveGrid(model, layouts, free, 10000, Math.min(limit, 2400), tolerance / units, null, () => {});
  }
  const result = solveGrid(model, layouts, free, step, limit, tolerance / units, seed, notify);
  for (const field of ["low", "high", "estimate"]) result[field] *= units;
  result.policies = model.corpses.map(c => {
    const ids = ["skip", "none", ...c.targets.map(t => t.id)];
    return Uint8Array.from(result.bias, (_, i) => ids.indexOf(inspect(c, result.bias, i * step, step, !free).action));
  });
  return result;
}

// Continuation values for choosing one of the visible corpses first. In a
// mineshaft, removing that one leaves a smaller problem with the same meter.
export function openingPlan(model, result, types, freeChoice = false) {
  const { bias, step } = result;
  const sorted = [...types].sort((a, b) => a - b);
  if (!sorted.length) return () => ({ next: null, choices: [] });
  const continuations = new Map(sorted.map(c => [c, bias]));
  if (!freeChoice && sorted.length > 1) {
    const prepared = model.corpses.map(c => prepareCorpse(c, step, bias.length));
    const { stages } = decisionGraph([{ types: sorted, probability: 1 }], false, prepared, bias);
    const last = stages.pop(), after = new Float64Array(bias.length);
    for (const stage of stages) improve(stage, bias, false, after);
    for (const { c, source } of last.branches) continuations.set(c, source);
  }
  return xp => {
    const leave = valueAt(bias, xp, step);
    let best = freeChoice ? -Infinity : leave, next = null;
    const choices = [];
    for (const [c, rest] of continuations) {
      const { action, margin } = inspect(model.corpses[c], rest, xp, step, false);
      const total = margin + valueAt(rest, xp, step);
      const choice = { c, action, margin };
      choices.push(choice);
      if (total > best + TIE || (next && Math.abs(total - best) <= TIE && margin > next.margin + TIE)) {
        best = total; next = choice;
      }
    }
    return { next, choices };
  };
}

export function policyBands(policy, corpse, step) {
  const ids = ["skip", "none", ...corpse.targets.map(t => t.id)];
  const bands = [];
  for (let start = 0, end = 1; end <= policy.length; end++) {
    if (end < policy.length && policy[end] === policy[start]) continue;
    bands.push({ from: start * step, to: (end - 1) * step, length: end - start, id: ids[policy[start]] });
    start = end;
  }
  return bands;
}
