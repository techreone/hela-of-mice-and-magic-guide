# Intent: hela-pc-requirements

## Basic

- Page type: system-requirements
- Primary keyword: Hela of Mice and Magic system requirements
- Search job: 我的 PC 能不能跑、最低/推荐配置、多大。
- Reader: Steam 玩家，准备下载或升级硬件。
- Funnel: 购买前确认。

## Primary job

用 Steam 官方表回答最低/推荐，并解释“推荐 40 fps”不是 60。

## Reader blockers

1. 只看 GPU，忽略 16 GB 内存。
2. 以为推荐配置等于 1440p60。
3. 不知道分屏会掉到 30。
4. 不知道安装体积 15 GB。

## Next questions

1. What are the minimum PC requirements?
2. Can I run Hela on a GTX 1060?
3. How much storage does Hela need?
4. Does Hela run on Steam Deck?

## Success criteria

- 前 60 词：GTX 1060 6GB / RX 580 8GB, 16 GB RAM, 15 GB。
- 最低/推荐对照表。
- 引用官方目标：分屏 Low 1080p30；推荐单人 High 1440p40、分屏 High 1440p30。
- Steam Deck 写“demo 支持，但商店无 Verified 徽章”。

## Facts

| Fact | Value | Source | Status |
|---|---|---|---|
| OS | Win10 x64 / Win11 x64 | Steam | Confirmed |
| CPU min | i5-8600K / R5 2600 | Steam | Confirmed |
| CPU rec | i7-12700K / R7 7800X3D | Steam | Confirmed |
| RAM | 16 GB both | Steam | Confirmed |
| GPU min | GTX 1060 6GB / RX 580 8GB | Steam | Confirmed |
| GPU rec | RTX 3070 / RX 6700XT | Steam | Confirmed |
| Storage | 15 GB | Steam | Confirmed |
| Targets | min split Low 1080p30; rec solo High 1440p40, split High 1440p30 | Steam | Confirmed |

## Judgments

- 1060 级别是“能玩”，不是“高画质”。
- 16 GB 是硬门槛，8 GB 机器不建议。
- 分屏比单人更吃 GPU；两个人玩先降画质。

## Unknowns

- 正式版是否改需求：以发售日 Steam 为准。
- Steam Deck Verified：商店未标。
- 帧率上限/菜单项：未公开。

## Sources

- https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/
- https://hela.jindermanpublishing.com/
- https://store.steampowered.com/hwsurvey/

## Outline

1. H1: Hela: of Mice & Magic PC Requirements
2. Quick answer
3. Minimum vs recommended table
4. What the targets mean
5. Laptop and Steam Deck
6. Upgrade priorities
7. FAQ ×3

## Internal links

- `hela-settings-performance`（设置）
- `hela-release-time-platforms`（平台）
- `hela-price-editions`（买哪版）
- guide 卡：`hela-settings-performance`

## Humanizer notes

- 不写“potato PC”.
- 不承诺 60 fps.
- 把“官方标注”与“我的判断”分开。
