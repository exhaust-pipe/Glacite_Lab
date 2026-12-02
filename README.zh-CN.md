# Glacite Lab

[打开策略优化器](https://exhaust-pipe.github.io/Glacite_Lab/) · [English](./README.md) · **简体中文**

Glacite Lab 帮助 Hypixel SkyBlock 玩家判断应开启哪具 Lapis、Tungsten、Umber 或 Vanguard，以及开启前如何设置共享 RNG Meter。默认估算每座 Mineshaft 的长期净收益，也可切换到能自由挑选 Corpse 时的每具开启收益。

## 使用方法

1. 在 **Perk 配置**中输入各项等级。也可以点**停用全部 Perk**或**全部满级**一次调整六项。首次打开时默认为英文和满级配置，点右上角的**中文**即可切换。
2. 在**市场价格**中选择钥匙买入方式和掉落卖出方式。展开**费率与模型参数**，可调整税率、Fairy Mineshaft 占比、Crystal 锁定状态、Dead Man's Chestplate 的掉落权重和保底适用范围。
3. 输入**共享 RNG Meter** 当前的 XP。在**每座 Mineshaft** 模式下，表格默认按矿井只剩该具 Corpse 计算。展开**规划当前 Mineshaft**，填入剩余数量，即可查看先开哪一具、选什么目标。每次开启后更新数量与实际 XP。
4. 如果每次都能自行挑选类型，可切换至**每具已开启的 Corpse**，勾选能持续找到的类型。模型每次从中选一具，计入钥匙成本。此模式忽略寻找 Corpse 所花的时间及购买进场机会的费用。
5. **开启 · 积攒 XP** 表示取消 RNG Meter 目标后开启。**RNG 策略图**标出不同 XP 下推荐的下一具 Corpse 和目标，明细表的网格区间包含两端。当前操作按输入的实际 XP 单独计算。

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

默认卖出所有掉落。如果会用掉获得的钥匙，可以在**保留掉落的钥匙供后续开启使用**中勾选。获得时按省下的买入价计值，开启时扣除预期消耗。多余钥匙可继续按卖价估值。卖出收入取 NPC 收购价和市场税后价两者的较高值。Bazaar 卖出税率默认 1.125%，AH 估算费率默认 3%。手动输入正数会同时覆盖该物品的税前买价和卖价，清空即可恢复自动取价。

每次打开页面都会请求新报价。启用自动刷新后，页面在前台且求解器空闲时每 60 秒刷新。也可点**刷新价格**立即更新。首次打开使用带时间戳的 39 件物品参考报价，之后可在刷新期间使用浏览器已保存的报价。状态栏显示 Bazaar 报价时间，并标记延迟或不可用的来源。若请求成功但某一侧没有挂单，该侧报价会清空。任何必需卖价或钥匙买价仍缺失时，求解会暂停，明细表会标出对应物品。

## 两种收益目标

| 目标 | 如何选择 | 显示的收益 |
| --- | --- | --- |
| 每座 Mineshaft（默认） | 观察整座矿井，可从剩余 Corpse 中任选一具积攒 XP 或指定目标，也可离开。每具只能开一次。 | 每座生成的矿井平均净赚多少 coins，包含整座跳过的矿井 |
| 每具已开启的 Corpse | 每次都从勾选的类型中开一具，同一类型可反复选择，同时优化 RNG Meter 目标。 | 每开一具平均净赚多少 coins，所有可选策略均亏损时显示负值 |

矿井模式按整座 Mineshaft 的生成组合加权。Fairy Mineshaft 只有一具 Vanguard。普通 Mineshaft 固定生成两具，另有两次相互独立的额外生成机会，概率分别为 50% 和当前 Perk 加成。每具独立抽取类型，Lapis 占 50%，Tungsten 和 Umber 各占 25%。模型假设开启前已知整座矿井的类型，并按每次开启后的 XP 重新比较剩余选项，因此可以先用一具攒 XP，再在同一矿井的另一具上兑换保底。

输入剩余数量后，**开启边际价值**表示先开这一具，比跳过它、继续最优处理其余 Corpse 多赚多少。**下一步**按整组剩余 Corpse 的总收益选择。在按具模式中，各行显示这次净收入加上未来 RNG Meter 价值的变化。两种模式的主数字都是长期平均值。移动 XP 滑块会更新当前决策。

例如，使用仓库自带的 2026 年 11 月 25 日报价、默认满级 Perk 与费率、Instant Buy / Instant Sell，且卖出所有掉落时，模型估算约为**每座 Mineshaft 1.59M coins**。若每次均可自由选取四类 Corpse，估算为**每具 4.63M coins**。在后一种模式下，27,500 XP 时建议开 Vanguard 并选 Shattered Locket。1,500,000 XP 时建议开 Vanguard 并积攒 XP，达到 2,500,000 XP 时选回 Shattered Locket。行情和可选类型都会影响切换点。

## 掉落与计算模型

- 保留加权掉落表、堆叠数量、NPC 收购价下限、预期钥匙成本和完整的抽取次数分布。Lapis 的基础次数为 3–6，Tungsten 和 Umber 为 4–7，Vanguard 为 5–8，再独立抽取一次额外机会。Pity 按比例增加基础 XP，四类依次为 500、2,500、2,500、25,000。Lapis 的小份 Peridot 采用官方表中的 Fine 等级。[Hypixel 掉落表](https://hypixel.net/threads/6063723/)
- 选中掉落包的权重乘以 `1 + min(2 × 已存 XP / 所需 XP, 2)`，随后归一化。模型将加成持续至首次命中目标。Frostbitten Dye 独立替换普通抽取，选中时直接缩放其概率。自然命中清空原有余额。保底替换一次抽取并扣除门槛 XP，保留溢出部分。模型假设本具 XP 在结算后发放，保底时按匹配堆叠的权重计算平均数量。公开资料未详述这些结算细节。
- **最高保底兑换率**按适用奖池计算，等于保底掉落包价值减去被替换的一次抽取价值，再除以门槛 XP。实际开启建议还会计入自然命中、钥匙成本和 XP 的后续用途。
- Web Worker 先用粗网格预热，再以 **500 XP** 的步长做修正策略迭代，计算至 **5,050,000 XP**。中间状态用线性插值，超出上限按边界取值。利润区间取最后一次完整贝尔曼更新的最小与最大残差，只衡量该有限网格内的求解误差。网格近似、游戏机制假设与市场波动均可能让实际收益超出区间。
- 已锁定的 Crystal 从奖池移除，未锁定的保留权重并计为 0 coins。Tungsten 和 Umber 在锁定时总权重为 6,440，未锁定时为 6,640。Vanguard 的 Dead Man's Chestplate 自然掉落权重未知。默认取零，同时保留该奖池内的保底资格。保底默认限于适用奖池，任意 Corpse 模式为实验选项。
- 两种模式都按 coins 计算 Corpse 掉落与钥匙成本。忽略路程时间、Powder、一次性里程碑奖励、实际成交滑点与资金限制。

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
