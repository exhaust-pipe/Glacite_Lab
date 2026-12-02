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
  objective: ["Optimize profit", "收益目标"], perShaft: ["Per mineshaft", "每座 Mineshaft"], perCorpse: ["Per opened corpse", "每具已开启的 Corpse"],
  profitCorpse: ["Net profit / opened corpse", "每具已开启的 Corpse 净利润"],
  shaftPlanner: ["Plan this mineshaft", "规划当前 Mineshaft"], clearCounts: ["Clear counts", "清空数量"],
  shaftHint: ["Enter the remaining corpses. After opening one, update the counts and your actual XP.", "填入剩余的 Corpse 数量。每开启一具，更新数量和实际 XP。"],
  availableTypes: ["Types available for each opening", "每次开启时可选择的 Corpse 类型"],
  chooseTypes: ["Select at least one corpse type.", "请至少选择一种 Corpse。"],
  soloHint: ["Each row assumes this is the last corpse in the shaft. Enter the remaining corpses above to compare opening orders.", "下表按矿井只剩该具 Corpse 计算。填入上方的剩余数量即可比较开启顺序。"],
  remainingHint: ["The recommendation accounts for the corpses left afterwards. Opening value measures what you gain by opening this one first instead of skipping it.", "推荐顺序已计入其余 Corpse 的机会。开启边际价值表示先开这一具，比跳过它再处理其余 Corpse 多赚多少。"],
  freeHint: ["Choose one of the checked types at every opening. Search time and spawn frequency are excluded. The table includes the value of future meter XP.", "每次从勾选的类型中开一具。收益计入后续 RNG Meter XP 的价值，忽略寻找时间与生成频率。"],
  nextOpening: ["Next opening", "下一步"], leaveShaft: ["Leave remaining corpses", "跳过剩余 Corpse"],
  reuseKeys: ["Keep dropped keys for future openings", "保留掉落的钥匙供后续开启使用"],
  reuseHint: ["A kept key is valued at the purchase it replaces. Enable this for keys you expect to consume.", "保留的钥匙按省下的买入价计值。可勾选预计会自用的钥匙。"],
  redemption: ["Best redemption rate", "最高保底兑换率"], perXP: shared("coins / XP"), rateTip: ["Guaranteed bundle value less the displaced roll, divided by required XP, in an eligible pool.", "适用奖池中，保底掉落包价值减去被替换的一次抽取价值，再除以所需 XP。"],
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
  method: ["How the model works", "计算方法"],
  method1: ["Profit per mineshaft averages over complete layouts. Within each layout the solver chooses the next corpse and meter target or leaves. Profit per opened corpse assumes you can choose any enabled type at every opening.", "每座 Mineshaft 的收益按整座矿井的生成组合加权。在每种组合中，求解器选择下一具 Corpse 和 RNG Meter 目标，也可直接离开。按每具已开启 Corpse 计算时，每次都可从所勾选的类型中任选一具。"],
  method2: ["The model boosts a selected bundle until its first hit. A natural hit clears stored XP. A guarantee replaces one roll and spends its threshold. In both cases the model credits the new corpse XP after settlement. The profit range measures numerical error on the finite XP grid.", "模型将目标掉落包的权重加成持续到首次命中。自然命中清空原有 XP，保底替换一次抽取并扣除门槛 XP。两种情况下都假设本具 Corpse 的 XP 在结算后发放。利润区间反映有限 XP 网格的数值误差。"],
  method3: ["Fairy shafts contain one Vanguard. Regular shafts have two guaranteed corpses and two independent chances for an extra one. The model assumes all types in a shaft are known before opening. Travel time and powder have no coin value here. Vanguard chestplate weight is unknown and defaults to zero.", "Fairy Mineshaft 只有一具 Vanguard。普通 Mineshaft 固定两具，另有两次独立的额外生成机会。模型假设开启前已知整座矿井的 Corpse 类型。路程时间与 Powder 不折算为 coins。Vanguard 的 Dead Man’s Chestplate 权重未知，默认取零。"],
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
