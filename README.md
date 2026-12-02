# Glacite Lab

[Open the optimizer](https://exhaust-pipe.github.io/Glacite_Lab/) · **English** · [简体中文](./README.zh-CN.md)

Glacite Lab helps Hypixel SkyBlock players decide whether to open a Lapis, Tungsten, Umber or Vanguard corpse and which RNG Meter target to select. It defaults to long-run net coins per mineshaft. If you can repeatedly choose which corpse to open, switch to profit per opened corpse.

## Use the optimizer

1. Set your **Perk loadout**. Each level is editable. **No perks** and **Max perks** change the six perk settings together. A first visit starts with max perks and an English interface.
2. Under **Market prices**, choose how you buy keys and sell loot. Expand **Fees and model assumptions** to set taxes, the Fairy mineshaft share, crystal locks, the unknown drop weight of Dead Man's Chestplate and guarantee eligibility.
3. Enter your **Shared RNG Meter** XP. Under **Per mineshaft**, the table initially evaluates each corpse as the last one in the shaft. Expand **Plan this mineshaft** and enter the remaining counts to see which one to open first and which target to select. Update the counts and XP after each opening.
4. Switch to **Per opened corpse** when you can repeatedly choose a type. Check the types you can source. The solver chooses one of them at each XP and includes its key cost. The result is net coins per opening under that availability assumption. Time spent finding or buying access to a corpse is outside this calculation.
5. **Open · Bank XP** leaves the meter unselected. The **RNG policy map** shows when to change the next corpse or its target. The intervals include both grid endpoints. The current decision uses the XP you enter.

Item names, corpse types and perk names appear in English in both interfaces. Both use the same currency notation, such as **1.25M coins** and **coins / XP**. The market search accepts English names, Chinese aliases and Hypixel item IDs.

The page recalculates after changes. Switching between **EN** and **中文** keeps your inputs and the current solution. This browser remembers your language, settings, XP and price overrides.

## Perks and defaults

| Setting | Range | Effect in the model |
| --- | --- | --- |
| Resourceful | 0–5 | Each level gives a 1% chance to keep the key. |
| Gifts from the Departed | 0–100 | Each effective level adds 0.2 percentage points to the chance of one extra loot roll. |
| Dead Man's Chest | 0–50 | Each effective level adds 0.5 percentage points to the chance of one extra corpse in a regular mineshaft. |
| Corpse milestone | None, I–VII | II and V each add 10 points to the extra-corpse chance. III and VI each add 10 points to the extra-roll chance. |
| Blue Cheese Goblin Omelette | Off / on | Adds one effective level to each learned HotM perk above, including at its trained cap. A level-zero perk stays locked. |
| Pity | 0–10 | Each level adds 1% to corpse RNG Meter XP. |

A regular shaft starts with two corpses and a 50% chance for a third. With all six settings maximized, the expected regular-shaft count is **2.955**, the extra-roll chance is **40.2%**, and keys are consumed **95%** of the time. With all perks off, those values are **2.5**, **0%** and **100%**. A Fairy shaft contains one Vanguard. Its default scenario share is 8.6%.

## Prices

The browser fetches Bazaar order books and the NPC item catalog from Hypixel. Instant Buy and Sell Offer use the lowest ask. Instant Sell and Buy Order use the highest bid. Auction House items use SkyHelper prices with Coflnet lowest BIN as a fallback. An AH listing or Bazaar order represents a quote; the eventual fill can differ.

By default all drops are sold. If you routinely consume a dropped key, enable it under **Keep dropped keys for future openings**. The model credits its replacement purchase price on drop and charges the expected consumed key cost on opening. Use sale valuation for surplus keys. Sale proceeds use the greater of the NPC floor and the market quote after tax. The default Bazaar sale tax is 1.125% and the estimated AH fee is 3%. An item override supplies a positive, pre-tax unit price for both purchase and sale. Clear the field to resume market pricing.

Opening the page requests fresh prices. Automatic updates run every 60 seconds while the page is visible and the solver is idle. **Refresh prices** requests an update immediately. A dated snapshot supplies the initial 39 item quotes on first use. On later visits, the browser can use saved quotes while refreshing. The status shows the Bazaar timestamp and identifies delayed data or unavailable feeds. A successful empty order book clears that side. An unresolved required sale or key purchase price pauses the solver and is marked in the price table.

## What the two profit figures measure

| Objective | Choices | Unit |
| --- | --- | --- |
| Per mineshaft (default) | Observe the full shaft, open any remaining corpse with a target or an empty meter, or leave. Each corpse can be opened once. | Long-run net coins per generated shaft, including shafts you skip |
| Per opened corpse | Choose one enabled type and its meter action on every opening. The same type can be chosen again. | Long-run net coins per opened corpse, including a loss if every available choice loses money |

The shaft solver averages over whole layouts. A Fairy shaft has one Vanguard. A regular shaft has two fixed spawns and independent extra chances of 50% and the selected perk bonus. Each regular spawn is drawn independently as Lapis (50%), Tungsten (25%) or Umber (25%). For each possible composition the solver checks the remaining corpses after every possible XP outcome. This preserves the opportunity to bank XP on one corpse and redeem it on another in the same shaft.

**Opening value** in a known shaft compares opening a corpse first with leaving it behind and playing the remaining inventory optimally. **Next opening** chooses the best total result for the whole inventory. In per-opening mode the table compares the immediate profit plus the change in future meter value for each available type. The headline in either mode averages over repeated play. Moving the XP slider changes the next decision.

For example, with the bundled November 25, 2026 quotes, default perks and fees, Instant Buy / Instant Sell and all drops sold, the model gives about **1.59M coins per mineshaft**. With all four types available to choose every time, it gives **4.63M coins per opening**. At 27,500 XP the latter policy opens Vanguard targeting Shattered Locket. At 1,500,000 XP it banks on Vanguard, then selects Shattered Locket at 2,500,000 XP. Live prices or changing the available types can move these switches.

## Loot and numerical model

- The solver retains the weighted loot tables, stack sizes, NPC sale floors, expected key costs and the complete distribution of roll counts. Lapis rolls 3–6 times, Tungsten and Umber 4–7, and Vanguard 5–8, plus the independent bonus roll. Pity scales the respective base XP awards of 500, 2,500, 2,500 and 25,000. The small Lapis Peridot stacks use the Fine tier in the [Hypixel loot table](https://hypixel.net/threads/6063723/).
- The selected bundle weight scales by `1 + min(2 × stored XP / required XP, 2)` and the pool is renormalized. The model applies this boost until the first selected hit. Frostbitten Dye replaces a normal roll with its own probability, scaled directly when targeted. A natural hit clears the old balance. A guarantee replaces one roll, pays the required XP and retains the excess. The model assumes this corpse's XP is awarded after loot settles and uses the weight-averaged matching stack on a guarantee. The public descriptions leave these settlement details open.
- **Best redemption rate** subtracts the displaced roll value from the guaranteed bundle value and divides by the XP threshold, using only eligible pools. The next-opening recommendation also accounts for natural hits, key cost and the future use of XP.
- A Web Worker uses modified policy iteration, a coarse starting grid, then **500 XP** spacing up to **5,050,000 XP**. Continuations use linear interpolation and clamp at the grid cap. The displayed bounds are the minimum and maximum residuals of the final full Bellman update for the selected objective. They measure solve accuracy within this finite model. Grid approximation, game assumptions and market fluctuations can move realized profit outside that interval.
- Locked crystals are excluded. Unlocked crystals retain weight and have zero coin value. The Tungsten/Umber total weight is 6,440 locked and 6,640 unlocked. Vanguard's Dead Man's Chestplate has unknown weight. Its default of zero omits the natural roll while keeping the known pool eligible for a guarantee. Guarantees default to eligible pools. The any-corpse setting is experimental.
- The model values corpse drops and keys in coins. Travel, powder, one-time milestone rewards, execution slippage and capital limits are outside both objectives.

## Run locally

The site uses static HTML, CSS and JavaScript modules. From the repository root, run a local HTTP server and open [localhost:8000](http://localhost:8000/).

```sh
python3 -m http.server 8000
```

Run the regression suite with Node.js 18 or newer. The page and tests have no npm dependencies.

```sh
node --test
```

GitHub Pages serves the root of `main`. `js/data.js` holds the bundles and targets, `js/model.js` implements the solver, `js/market.js` resolves quotes, and `js/i18n.js` contains the interface translations.

## Wiki artwork

| Where it appears | Original file on the Hypixel SkyBlock Wiki | Wiki uploader |
| --- | --- | --- |
| Header scene | [Glacite Mineshafts](https://hypixelskyblock.minecraft.wiki/w/File:Glacite_Mineshafts.png) | LunaBot |
| Site icon | [Glacite Jewel](https://hypixelskyblock.minecraft.wiki/w/File:Glacite_Jewel.png) | LunaBot |
| Opening strategy | [Lapis](https://hypixelskyblock.minecraft.wiki/w/File:Lapis_Corpse_%28standing%29.PNG) · [Tungsten](https://hypixelskyblock.minecraft.wiki/w/File:Tungsten_Corpse_%28standing%29.PNG) · [Umber](https://hypixelskyblock.minecraft.wiki/w/File:Umber_Corpse_%28standing%29.PNG) · [Vanguard](https://hypixelskyblock.minecraft.wiki/w/File:Vanguard_Corpse_%28standing%29.PNG) | AAAHHHHAHHAAHAAH |

The header uses a 960 px WebP version of the Wiki screenshot. The item and corpse icons use the original PNGs. The file pages credit the artwork. The Wiki cites [CC BY-NC-SA 3.0](https://creativecommons.org/licenses/by-nc-sa/3.0/) for its contributions. The Glacite Jewel texture belongs to Hypixel Inc. and is covered by the [SkyBlock Resource Pack License](https://hypixelskyblock.minecraft.wiki/w/Template:License/SkyBlockResourcePack/Text).

## Sources and license

[Frozen Corpses](https://hypixelskyblock.minecraft.wiki/w/Frozen_Corpses) · [RNG Meters](https://hypixelskyblock.minecraft.wiki/w/RNG_Meter) · [Blue Cheese Goblin Omelette](https://hypixelskyblock.minecraft.wiki/w/Blue_Cheese_Goblin_Omelette) · [Hypixel API](https://api.hypixel.net/) · [SkyHelper Prices](https://github.com/SkyHelperBot/Prices) · [Coflnet API](https://sky.coflnet.com/wiki/api)

Independent fan project. Code is distributed under the [GNU AGPL v3](./LICENSE). The bundled DM Sans font uses the [SIL Open Font License](./assets/DM-Sans-OFL.txt).
