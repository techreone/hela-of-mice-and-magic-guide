---
title: "Hela: of Mice & Magic PC Requirements"
mainKeyword: "Hela of Mice and Magic system requirements"
description: "Hela needs 16 GB RAM, a GTX 1060 6 GB or RX 580 8 GB and 15 GB storage at minimum. The recommended target is 1440p at 40 fps, not 60."
lastUpdated: "2026-11-30"
date: "2026-11-30"
img: "/images/hela-of-mice-and-magic/pc-cart.webp"
related: ["hela-settings-performance", "hela-release-time-platforms", "hela-price-editions", "hela-faq"]
humanized: true
humanizedAt: "2026-11-30"
---

# Hela of Mice and Magic System Requirements: Minimum and Recommended

Hela's Steam page asks for **16 GB of RAM**, a **GTX 1060 6 GB or RX 580 8 GB** at minimum, and **15 GB of storage**. The recommended build steps up to an **RTX 3070 or RX 6700XT**. The part most people miss is the performance note: the minimum target is **1080p at 30 fps on Low in split-screen**, and the recommended target is **1440p at 40 fps in single-player** or **30 fps in split-screen**. This is not a game that promises 60 fps on the recommended hardware. For the settings that matter after installation, see the [settings and performance guide](/guides/hela-settings-performance).

> Official source: [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the system requirements and performance targets, checked 30 November 2026.

> [!note] Read the targets, not just the parts list
> A build that meets the recommended parts list can still run at 40 fps in single-player and 30 fps in split-screen. That is the developer's stated target, not a worst-case estimate.

## Minimum and recommended table

| Component | Minimum | Recommended |
|---|---|---|
| OS | Windows 10 64-bit | Windows 11 64-bit |
| CPU | Intel Core i5-8600K or AMD Ryzen 5 2600 | Intel Core i7-12700K or AMD Ryzen 7 7800X3D |
| RAM | 16 GB | 16 GB |
| GPU | NVIDIA GTX 1060 6 GB or AMD RX 580 8 GB | NVIDIA RTX 3070 or AMD RX 6700XT |
| Storage | 15 GB | 15 GB |
| Target | Split-screen, Low, 1080p, 30 fps | Single-player High 1440p 40 fps; split-screen High 1440p 30 fps |

If you are still deciding which storefront to use, the [release time and platform guide](/guides/hela-release-time-platforms) compares the four versions; the short version is that the Steam build is the one these numbers apply to.

The RAM figure is the same for both tiers. That is unusual for a modern PC game, and it means 8 GB machines are below the supported floor. If you have 8 GB and a strong GPU, the GPU will not save you; the game lists 16 GB as a requirement, not a suggestion.

The storage figure is also the same for both tiers. 15 GB is modest, but leave headroom for save files, shader caches and future patches. A drive with less than 20 GB free is a risk.

## What the performance targets mean

The minimum target is split-screen at 1080p and 30 fps on Low. That is a console-style target, not a high-refresh PC target. If you are playing solo, the minimum build may do better than 30 fps, but the developer does not promise it.

The recommended target is more specific:

- **Single-player, High, 1440p, 40 fps.**
- **Split-screen, High, 1440p, 30 fps.**

The drop from 40 to 30 fps in split-screen makes sense: the game renders two cameras, so the GPU has roughly twice the work. If you plan to play local co-op, budget for the split-screen number, not the single-player number.

There is no listed 60 fps target. That does not mean the game cannot reach 60 on a faster GPU; it means the developer's published target stops at 40. If you see a "60 fps build" claim before launch, treat it as unverified.

## CPU, GPU and RAM in practice

The CPU minimum is an i5-8600K or Ryzen 5 2600. Those are older six-core parts, and they are likely there to handle the physics interactions and the second camera in split-screen. The recommended jump to an i7-12700K or Ryzen 7 7800X3D is large, which suggests the game can use more CPU threads in busy scenes.

The GPU minimum is a GTX 1060 6 GB or RX 580 8 GB. Both are 1080p cards from the previous console generation. The 6 GB and 8 GB VRAM figures matter; a 3 GB GTX 1060 is not the same card as the 6 GB version, even though the name looks similar.

The recommended GPUs are RTX 3070 and RX 6700XT. Those are 1440p cards, which matches the 1440p target. If you have a 1080p monitor, you may be able to run the recommended settings at a higher frame rate, but the developer has not published a 1080p recommended target.

## Laptops and small-form-factor PCs

Laptop versions of these GPUs are not directly comparable to the desktop cards. A laptop RTX 3070 can be slower than a desktop RTX 3060 Ti depending on power limits and cooling. If you are on a laptop, check the wattage and the actual GPU model, not just the name.

The 16 GB RAM requirement is usually fine on a gaming laptop, but some thin-and-light models solder 8 GB and cannot be upgraded. Check before you buy.

Small-form-factor PCs have the same issue with GPU length and power supply. The recommended cards are physically large, and a 450 W PSU may not be enough for an RTX 3070. The minimum cards are easier to fit.

> [!guide] hela-settings-performance

## Steam Deck and handheld PCs

Valve's store page does not show a Steam Deck Verified badge for Hela. That means the retail build has not been marked Verified; it does not tell you whether the demo ran or how it performed. Treat any "runs on Deck" claim as a report to test, not a compatibility rating.

If you try it on a Steam Deck, start at 720p or 800p and the Low preset. The 16 GB RAM is shared with the GPU, so the effective VRAM is lower than a desktop card. Split-screen is the hardest case; expect to drop resolution or frame rate.

The same advice applies to Windows handhelds. They are closer to a low-power laptop than a desktop, and the 15 GB install plus shader cache can fill a small SSD quickly.

![A mouse pulling a cart through a forest in Hela](/images/hela-of-mice-and-magic/pc-cart.webp)

## Upgrade priorities

If you are below the minimum, the first upgrade is RAM to 16 GB. It is the cheapest requirement to fix and the one that affects stability.

The second is the GPU. A GTX 1060 6 GB is the floor; an RTX 3060 or RX 6600 XT is a reasonable step up if you want 1080p High. For 1440p, the recommended RTX 3070 or RX 6700XT is the target.

The CPU is the least urgent upgrade unless you are on an older four-core part. The i5-8600K is the minimum, and it is still usable for 30–40 fps targets. If you are on a Ryzen 5 2600, you are also at the minimum; a Ryzen 5 5600 is a cost-effective upgrade if your motherboard supports it.

## Should you buy the PC version?

Buy it if you want the highest resolution and the option to use a controller or keyboard, and if your machine meets the recommended spec. The PC version also has Steam Cloud and achievements, and it is the version most likely to receive community fixes or mods.

Do not buy it if you only have 8 GB of RAM or a 3 GB GTX 1060. The game lists 16 GB and 6 GB VRAM as requirements, and there is no lower spec tier listed.

If you are choosing between PC and console, the [release time guide](/guides/hela-release-time-platforms) has the platform differences, and the [price guide](/guides/hela-price-editions) has the edition comparison. The PC version is not the cheapest option; Game Pass on PC is, if you already subscribe.

## FAQ

### Can I run Hela with a GTX 1060?

Yes, if it is the 6 GB version and you have 16 GB of RAM. That is the minimum spec, targeting 1080p at 30 fps on Low in split-screen.

### How much RAM does Hela need?

16 GB, for both minimum and recommended. 8 GB is below the supported floor.

### Does Hela run at 60 fps on recommended hardware?

The developer's recommended target is 40 fps in single-player at 1440p High, and 30 fps in split-screen. There is no published 60 fps target.

## Sources and further reading

- [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the minimum and recommended specs, storage and performance targets.
- [Hela official site](https://hela.jindermanpublishing.com/) for the game's feature set and world setting.
- [Steam Hardware Survey](https://store.steampowered.com/hwsurvey/) for comparing your GPU with the current player base.

> [!next] Keep reading
> - [Settings and performance advice](/guides/hela-settings-performance)
> - [Release time by platform](/guides/hela-release-time-platforms)
> - [Price and editions](/guides/hela-price-editions)
