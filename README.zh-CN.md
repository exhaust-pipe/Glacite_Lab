# Glacite Lab

[打开策略优化器](https://exhaust-pipe.github.io/Glacite_Lab/) · [English](./README.md) · **简体中文**

Glacite Lab 帮助 Hypixel SkyBlock 玩家判断遇到 Lapis、Tungsten、Umber 或 Vanguard 时要不要开启，以及该为 RNG Meter 选择哪件掉落。它根据市场报价、Perk 等级和共享 RNG Meter 的 XP，估算每座 Mineshaft 的长期净收益。

## 使用方法

1. 在 **Perk 配置**中输入各项等级。也可以点**停用全部 Perk**或**全部满级**一次调整六项。首次打开时默认为英文和满级配置，点右上角的**中文**即可切换。
2. 在**市场价格**中选择钥匙买入方式和掉落卖出方式。展开**费率与模型参数**，可调整税率、Fairy Mineshaft 占比、Crystal 锁定状态、Dead Man's Chestplate 的掉落权重和保底适用范围。
3. 输入**共享 RNG Meter** 当前的 XP。结果表列出每种 Corpse 的建议操作和开启边际价值。**开启 · 积攒 XP**表示清空目标后开启。**选取 Shattered Locket** 表示选中这件物品后再开启。
4. 在 **RNG 策略图**中查看 XP 累积到哪里需要切换操作。明细表列出的区间包含两端。当前操作按输入的精确 XP 单独计算，也能识别两个网格点之间的保底门槛。

中英文界面都使用英文物品名、Corpse 类型和 Perk 名称。金额使用相同的写法，例如 **1.25M coins** 和 **coins / XP**。市场搜索同时支持英文名、中文别名和物品 ID，例如输入 `Tungsten Key`、`钨钥匙` 或 `TUNGSTEN_KEY` 均可找到 Tungsten Key。

修改设置会自动重算。切换语言会保留输入和求解结果。浏览器会记住语言、设置、当前 XP 与手动价格。

## Perk 与默认值

| 设置 | 范围 | 对模型的影响 |
| --- | --- | --- |
| Resourceful | 0–5 级 | 每级增加 1% 的钥匙保留概率。 |
| Gifts from the Departed | 0–100 级 | 每个有效等级使额外抽取一次掉落的概率增加 0.2 个百分点。 |
| Dead Man's Chest | 0–50 级 | 每个有效等级使普通 Mineshaft 额外生成一具 Corpse 的概率增加 0.5 个百分点。 |
| Corpse milestone | 未解锁、I–VII | II、V 各增加 10 个百分点的额外 Corpse 概率。III、VI 各增加 10 个百分点的额外抽取概率。 |
| Blue Cheese Goblin Omelette | 开 / 关 | 已解锁的上述两项 HotM Perk 各加一级，可以超过训练等级上限。零级 Perk 保持未解锁。 |
| Pity | 0–10 级 | 每级增加 1% 的 Corpse RNG Meter XP。 |

普通 Mineshaft 固定有两具 Corpse，另有 50% 概率生成第三具。六项全满时，每座普通 Mineshaft 平均有 **2.955 具**，额外抽取概率为 **40.2%**，钥匙消耗率为 **95%**。全部关闭时，三项分别为 **2.5 具、0%、100%**。每座 Fairy Mineshaft 只有一具 Vanguard，默认情景占比为 8.6%。

## 价格来源

页面从 Hypixel 获取 Bazaar 订单簿与 NPC 收购价。Instant Buy 和 Sell Offer 取最低卖价，Instant Sell 和 Buy Order 取最高买价。Auction House 物品优先采用 SkyHelper 报价，缺价时查询 Coflnet 的 Lowest BIN。挂牌与挂单的实际成交价可能变化。

卖出收入取 NPC 收购价和市场税后价两者的较高值。Bazaar 卖出税率默认 1.125%，AH 估算费率默认 3%。手动输入正数会同时覆盖该物品的税前买价和卖价，清空即可恢复自动取价。

每次打开页面都会请求新报价。启用自动刷新后，页面在前台且求解器空闲时每 60 秒刷新。也可点**刷新价格**立即更新。首次打开使用带时间戳的 39 件物品参考报价，之后可在刷新期间使用浏览器已保存的报价。状态栏显示 Bazaar 报价时间，并标记延迟或不可用的来源。若请求成功但某一侧没有挂单，该侧报价会清空。任何必需卖价或钥匙买价仍缺失时，求解会暂停，明细表会标出对应物品。

## 计算模型

- 遇到 Frozen Corpse 后，求解器比较跳过、无目标开启，以及选择各适用目标后开启。四种 Corpse 按每座 Mineshaft 的期望遭遇数加权。**开启边际价值**包括未来 RNG Meter XP 的价值变化。**基础净利**等于未选目标时的掉落期望减去钥匙成本。
- Lapis 的基础抽取次数在 3–6 之间均匀分布，Tungsten 和 Umber 为 4–7，Vanguard 为 5–8。额外抽取的概率决定在原有次数上多抽一次的机会。Pity 按比例增加 XP。四种 Corpse 的基础 XP 依次为 500、2,500、2,500、25,000。
- 选中物品的掉落包权重乘以 `1 + min(2 × 已存 XP / 所需 XP, 2)`，再对奖池归一化，并按实际堆叠数量计价。Frostbitten Dye 独立替换一次普通抽取，模型以赔率缩放近似其 RNG Meter 加成。未达保底时自然命中目标，整具 Corpse 结算后 XP 清零。触发保底会替换一次抽取并发放一件目标物品，扣除门槛 XP 后再获得本次开启的 XP。
- 后台 Web Worker 先用较粗的网格估计初值，再以 **2,500 XP** 为步长求解至 **5,050,000 XP**，用线性插值计算中间状态。利润区间来自最终的贝尔曼残差，宽度反映离散模型的数值误差。**最高保底兑换率**等于物品净卖价除以保底所需 XP。实际最优目标还取决于当前 XP 和 Corpse 类型。
- 普通 Mineshaft 内的类型比例为 50% Lapis、25% Tungsten、25% Umber。已锁定的 Crystal 从奖池移除，未锁定的保留权重，价值计为 0 coins。Tungsten 和 Umber 的奖池在锁定时总权重为 6,440，未锁定时为 6,640。Dead Man's Chestplate 的掉落权重未知，默认设为零。保底默认只适用于含目标的奖池，也可切换到实验性的任意 Corpse 模式。
- 每座 Mineshaft 的净收益以 coins 计，包含 Corpse 掉落和钥匙成本。路程时间、Powder 估值、一次性里程碑奖励、实际成交滑点与资金限制未纳入模型。

## 本地运行

网站使用静态 HTML、CSS 和 JavaScript 模块。在仓库根目录启动 HTTP 服务后，打开 [localhost:8000](http://localhost:8000/)。

```sh
python3 -m http.server 8000
```

使用 Node.js 18 或更高版本运行回归测试。网页与测试均无 npm 依赖。

```sh
node --test
```

GitHub Pages 从 `main` 分支根目录发布。`js/data.js` 保存掉落包与 RNG 目标，`js/model.js` 实现求解器，`js/market.js` 处理报价，`js/i18n.js` 保存界面译文。

## Wiki 图片来源

| 使用位置 | Hypixel SkyBlock Wiki 原文件 | Wiki 上传者 |
| --- | --- | --- |
| 页首场景 | [Glacite Mineshafts](https://hypixelskyblock.minecraft.wiki/w/File:Glacite_Mineshafts.png) | LunaBot |
| 网站图标 | [Glacite Jewel](https://hypixelskyblock.minecraft.wiki/w/File:Glacite_Jewel.png) | LunaBot |
| 开启策略表 | [Lapis](https://hypixelskyblock.minecraft.wiki/w/File:Lapis_Corpse_%28standing%29.PNG) · [Tungsten](https://hypixelskyblock.minecraft.wiki/w/File:Tungsten_Corpse_%28standing%29.PNG) · [Umber](https://hypixelskyblock.minecraft.wiki/w/File:Umber_Corpse_%28standing%29.PNG) · [Vanguard](https://hypixelskyblock.minecraft.wiki/w/File:Vanguard_Corpse_%28standing%29.PNG) | AAAHHHHAHHAAHAAH |

页首场景使用 Wiki 截图的 960 像素宽 WebP 版本。物品与 Corpse 图标采用原始 PNG。各文件页列有图片出处。Wiki 的贡献内容采用 [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/)。Glacite Jewel 纹理归 Hypixel Inc. 所有，适用 [SkyBlock Resource Pack License](https://hypixelskyblock.minecraft.wiki/w/Template:License/SkyBlockResourcePack/Text)。

## 资料与许可

[Frozen Corpses](https://hypixelskyblock.minecraft.wiki/w/Frozen_Corpses) · [RNG Meter](https://hypixelskyblock.minecraft.wiki/w/RNG_Meter) · [Blue Cheese Goblin Omelette](https://hypixelskyblock.minecraft.wiki/w/Blue_Cheese_Goblin_Omelette) · [Hypixel API](https://api.hypixel.net/) · [SkyHelper Prices](https://github.com/SkyHelperBot/Prices) · [Coflnet API](https://sky.coflnet.com/wiki/api)

本项目由玩家独立开发。代码使用 [GNU AGPL v3](./LICENSE)，随附的 DM Sans 字体使用 [SIL 开放字体许可证](./assets/DM-Sans-OFL.txt)。
