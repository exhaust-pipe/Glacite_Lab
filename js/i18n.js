const shared = text => [text, text];

export const COPY = {
  pageTitle: ["Frozen Corpse Optimizer · Glacite Lab", "Frozen Corpse 策略优化器 · Glacite Lab"],
  description: ["Compare Frozen Corpse opening strategies using market prices, your mining perks and shared RNG Meter XP.", "结合市场报价、Perk 等级和共享 RNG Meter 的 XP，比较 Frozen Corpse 的开启策略。"],
  skipLink: ["Skip to strategy", "跳至开启策略"],
  nav: ["Main navigation", "主导航"], navStrategy: ["Strategy", "开启策略"], navPerks: ["Perks", "Perk 设置"], navPolicy: ["Policy map", "策略图"], navMarket: ["Market", "市场价格"],
  language: ["Interface language", "界面语言"], repo: ["GitHub repository", "GitHub 仓库"],
  context: shared("Hypixel SkyBlock"), location: shared("Glacite Mineshafts"),
  titleA: shared("Frozen Corpse"), titleB: ["Optimizer", "策略优化器"],
  intro: ["Find which corpses to open and which drop to target with your shared RNG Meter.", "根据共享 RNG Meter 的 XP，判断哪些 Frozen Corpse 值得开启，以及开启时该选哪种掉落。"],
  refresh: ["Refresh prices", "刷新价格"], refreshing: ["Refreshing", "正在刷新"], marketLabel: ["Market data", "市场数据"],
  live: ["Market updated", "行情已更新"], cached: ["Saved prices", "本地行情"], reference: ["Reference snapshot", "参考快照"], partial: ["Partial update", "部分更新"], stale: ["Delayed prices", "行情延迟"],
  unavailable: ["Unavailable: {feeds}", "暂不可用：{feeds}"], bazaar: shared("Bazaar"), catalog: ["NPC catalog", "NPC 目录"], auctions: shared("Auction House"),
  dataset: ["{n} of {total} items valued", "已估值 {n} / {total} 件物品"], manualCount: ["{n} manual", "{n} 项手动价"], priceTime: ["Bazaar as of {time}", "Bazaar 行情时间 {time}"],
  strategy: ["Opening strategy", "开启策略"], profit: ["Net profit / mineshaft", "每座 Mineshaft 净利润"], coins: shared("coins"), modelRange: ["Model range", "模型区间"],
  redemption: ["Best redemption rate", "最高保底兑换率"], perXP: shared("coins / XP"), rateTip: ["Net sale value divided by required XP. Opening decisions also account for future XP.", "净卖价除以保底所需的 XP。开启建议还会计入后续 XP 的价值。"],
  meter: ["Shared RNG Meter", "共享 RNG Meter"], meterNumber: ["Current shared RNG Meter XP", "当前共享 RNG Meter 的 XP"], meterSlider: ["Adjust shared RNG Meter XP", "调整共享 RNG Meter 的 XP"],
  corpse: shared("Corpse"), action: ["Recommended action", "建议操作"], margin: ["Opening value", "开启边际价值"],
  waiting: ["Calculating strategy…", "正在计算策略…"], solving: ["Calculating · {n} iterations", "正在计算 · 已迭代 {n} 次"], solved: ["Calculated", "计算完成"], approx: ["Approximate policy", "近似策略"],
  noSolution: ["Awaiting valid inputs", "等待有效输入"], invalid: ["Check the highlighted settings.", "请检查标红的设置。"],
  missing: ["Missing prices for {n} items. Enter overrides in the market table.", "{n} 件物品缺少报价，可在市场明细中填写覆盖价。"],
  workerError: ["Calculation interrupted. Run the solver again.", "计算中断，请重新求解。"], retry: ["Recalculate", "重新求解"],
  skip: ["Skip", "跳过"], none: ["Open · Bank XP", "开启 · 积攒 XP"], openTarget: ["Target {item}", "选取 {item}"],
  keyFree: ["No key", "无需钥匙"], breakdown: ["Loot and key breakdown", "掉落与钥匙成本明细"], loot: ["Base loot", "基础掉落"], keyCost: ["Expected key cost", "预期钥匙成本"], baseProfit: ["Base profit", "基础净利"], xpGain: ["XP gained", "获得的 XP"], avgRolls: ["Mean rolls", "平均抽取次数"],
  marginNote: ["Opening value includes the change in future meter value. Base profit counts loot and key cost alone.", "开启边际价值计入后续 RNG Meter XP 的价值变化。基础净利等于掉落价值减去钥匙成本。"],
  perks: ["Perk loadout", "Perk 配置"], noPerks: ["No perks", "停用全部 Perk"], maxPerks: ["Max perks", "全部满级"], perkPresets: ["Perk presets", "Perk 预设"],
  resourceful: shared("Resourceful"), resourcefulInfo: ["Key preservation · 0–5", "钥匙保留率 · 0–5 级"],
  gifts: shared("Gifts from the Departed"), giftsInfo: ["Extra loot roll · 0–100", "额外掉落抽取 · 0–100 级"],
  deadMan: shared("Dead Man's Chest"), deadManInfo: ["Extra corpse · 0–50", "额外生成一具 Corpse · 0–50 级"],
  milestone: shared("Corpse milestone"), milestoneInfo: ["Cumulative rewards", "各阶段奖励累加"], off: ["None", "未解锁"],
  pity: shared("Pity"), pityInfo: ["Meter XP boost · 0–10", "RNG Meter XP 加成 · 0–10 级"],
  blueCheese: shared("Blue Cheese Goblin Omelette"), blueInfo: ["+1 to unlocked HotM perks", "已解锁的 HotM Perk 等级 +1"],
  decrease: ["Decrease {perk}", "降低 {perk} 等级"], increase: ["Increase {perk}", "提高 {perk} 等级"],
  effects: ["Active effects", "当前加成"], extraRoll: ["Extra roll", "额外抽取"], keySaved: ["Key saved", "保留钥匙"], corpseCount: ["Corpses / regular shaft", "普通 Mineshaft 内的 Corpse 数"],
  policy: ["RNG policy map", "RNG 策略图"], policyDesc: ["Each band shows the best action at a given XP. The marker follows your shared meter.", "每个色块对应一段 XP 区间内的最佳操作。竖线标出共享 RNG Meter 当前的 XP。"],
  precision: ["Grid step · {n} XP", "网格步长 · {n} XP"], exact: ["Exact grid intervals", "精确网格区间"], fromXP: ["From XP", "起始 XP"], toXP: ["Through XP", "截至 XP（含）"], mapEmpty: ["The map appears when the model finishes.", "求解完成后会显示策略图。"],
  market: ["Market prices", "市场价格"], marketIntro: ["Choose how you trade keys and loot. All prices are in coins.", "选择钥匙买入与掉落卖出的交易方式。所有价格均以 coins 计。"],
  keyMode: ["Buy keys", "买入钥匙"], lootMode: ["Sell loot", "卖出掉落"], instantBuy: shared("Instant Buy"), instantSell: shared("Instant Sell"), buyOrder: shared("Buy Order"), sellOffer: shared("Sell Offer"),
  auto: ["Refresh every 60 seconds", "每 60 秒刷新"], tradeSettings: ["Fees and model assumptions", "费率与模型参数"], bzTax: ["Bazaar sale tax (%)", "Bazaar 卖出税率（%）"], ahTax: ["AH fee estimate (%)", "AH 估算费率（%）"], fairy: ["Fairy mineshafts (%)", "Fairy Mineshaft 占比（%）"],
  chest: ["Dead Man's Chestplate weight", "Dead Man's Chestplate 掉落权重"], guarantee: ["Guarantee applies to", "保底适用范围"], poolOnly: ["Eligible loot pools", "仅限含目标的奖池"], anyPool: ["Any corpse (experimental)", "任意 Corpse（实验）"], lock: ["All five crystals locked", "已锁定全部五种 Crystal"],
  quoteTitle: ["Item prices and manual overrides", "物品报价与手动覆盖"], marketNote: ["An override sets both sides before tax. Clear it to restore the market quote. NPC sale floors apply automatically.", "手动单价同时作用于税前买价和卖价，清空即可恢复市场报价。模型会自动比较 NPC 收购价。"],
  search: ["Find an item", "查找物品"], missingOnly: ["Missing only", "只看缺价"], noMatches: ["No matching items.", "未找到匹配的物品。"],
  item: ["Item", "物品"], ask: ["Ask / Instant Buy", "卖一 / Instant Buy"], bid: ["Bid / Instant Sell", "买一 / Instant Sell"], bin: shared("Lowest BIN"), floor: ["NPC floor", "NPC 收购价"], netSell: ["Net sale", "净卖价"], override: ["Override", "覆盖价"], source: ["Source", "来源"],
  quoteAuto: ["Auto", "自动"], overrideLabel: ["Override price for {item}", "{item} 的手动价格"], manual: ["Manual", "手动"], absent: ["No quote", "无报价"], skyhelper: shared("SkyHelper"), coflnet: shared("Coflnet"),
  method: ["How the model works", "计算方法"], method1: ["The optimizer compares skipping, banking XP and targeting an item after observing each corpse. It maximizes long-run coins per mineshaft using a shared XP grid, weighted loot bundles and the full roll-count distribution.", "遇到 Frozen Corpse 时，可选择跳过、开启并积攒 XP，或选定目标再开启。模型在共享 XP 网格上结合掉落权重和完整的抽取次数分布，求出每座 Mineshaft 能长期获得的最高净收益（coins）。"],
  method2: ["Target weight increases with stored XP, up to 3×. The model resets XP after an early hit and spends the threshold on a guarantee that replaces one roll. It treats Frostbitten Dye separately. The estimate and bounds describe the discrete model.", "目标权重随已存 XP 提高，最高为原来的三倍。未达保底时抽中目标，模型会在本次结算后将 XP 清零。触发保底会替换一次抽取并扣除门槛 XP。Frostbitten Dye 单独估算。收益和区间均由离散模型得出。"],
  method3: ["Fairy shafts contain one Vanguard. Regular shafts use the selected spawn perks. Travel time, powder, order fills and price slippage are outside the coin objective. The drop weight of Dead Man's Chestplate is unknown and starts at zero.", "每座 Fairy Mineshaft 只有一具 Vanguard。普通 Mineshaft 按所选 Perk 计算生成数量。收益以 coins 计，未计入路程时间、Powder、挂单成交情况和价格滑点。Dead Man's Chestplate 的掉落权重未知，默认设为零。"],
  imageCredits: ["Wiki image credits", "Wiki 图片来源"],
  wikiCorpses: ["Frozen Corpses wiki", "Frozen Corpses 百科"], wikiRng: ["RNG Meter wiki", "RNG Meter 百科"], api: shared("Hypixel API"), docs: ["Read the documentation", "阅读项目说明"], fan: ["Independent Hypixel SkyBlock fan project.", "由 Hypixel SkyBlock 玩家独立开发。"],
};
export function translate(language, key, values = {}) {
  const text = COPY[key]?.[language === "zh" ? 1 : 0];
  if (text === undefined) throw Error("Unknown translation key: " + key);
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

// Currency, XP and compact suffixes follow the English game notation in both interfaces.
export const formatInteger = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format;
const decimal = new Intl.NumberFormat("en-US", { maximumFractionDigits: 3 });
const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 2 });

export function formatNumber(value) {
  return Number.isFinite(value) ? decimal.format(value) : "—";
}

export function formatAmount(value) {
  if (!Number.isFinite(value)) return "—";
  return (Math.abs(value) >= 100000 ? compact : decimal).format(value);
}
