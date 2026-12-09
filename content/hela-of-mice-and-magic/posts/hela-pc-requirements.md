---
title: "Hela of Mice and Magic System Requirements"
mainKeyword: "Hela of Mice and Magic system requirements"
description: "Hela needs 16 GB RAM, a GTX 1060 6 GB or RX 580 8 GB and 15 GB storage. The recommended target is 1440p at 40 fps, and Steam Deck is Verified."
lastUpdated: "2026-12-09"
date: "2026-11-30"
img: "/images/hela-of-mice-and-magic/pc-cart.webp"
related: ["hela-settings-performance", "hela-release-time-platforms", "hela-price-editions", "hela-faq"]
faq: true
humanized: true
humanizedAt: "2026-12-09"
---

# Hela of Mice and Magic System Requirements

Hela asks for **16 GB of RAM**, a **GTX 1060 6 GB or RX 580 8 GB** at minimum, and **15 GB of storage**. The recommended build steps up to an **RTX 3070 or RX 6700XT**. The published targets are **1080p at 30 fps on Low in split-screen** and **1440p at 40 fps on High in single-player**, with split-screen dropping to 30 fps at the same resolution.

Those targets matter more than the parts list. A machine that meets the recommended hardware is still only promised 40 fps solo, so do not buy a GPU expecting a locked 60. The [settings and performance guide ->](/guides/hela-settings-performance) explains what to change after installation.

> [!guide] hela-settings-performance

> [!note] No 60 fps promise
> The developer's published target stops at 40 fps in single-player. A faster card may push higher, but 40 is the number the store page commits to.

![A wooden cart on a forest path in Hela](/images/hela-of-mice-and-magic/pc-cart.webp)

> Official source: [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the minimum, recommended and performance targets, checked 9 December 2026.

## Minimum and recommended

| Component | Minimum | Recommended |
|---|---|---|
| OS | Windows 10 64-bit | Windows 11 64-bit |
| CPU | Intel Core i5-8600K or AMD Ryzen 5 2600 | Intel Core i7-12700K or AMD Ryzen 7 7800X3D |
| RAM | 16 GB | 16 GB |
| GPU | NVIDIA GTX 1060 6 GB or AMD RX 580 8 GB | NVIDIA RTX 3070 or AMD RX 6700 XT |
| Storage | 15 GB | 15 GB |
| Target | Split-screen, Low, 1080p, 30 fps | Solo High 1440p 40 fps; split-screen High 1440p 30 fps |

The 16 GB RAM figure is the same at both tiers. An 8 GB machine is below the supported floor, and a strong GPU does not make up for it. The 15 GB storage figure is also unchanged between tiers, though you should leave more free space for saves, shader caches and patches.

## What the targets mean in practice

The minimum tier already assumes split-screen. Two viewports are the expensive case, so a solo player on minimum hardware has some headroom.

The recommended tier is a 1440p target. On a 1080p monitor, the same build can run faster, but the developer has not published a 1080p recommended number. On a 60 Hz display, a 40 fps cap looks uneven because 40 does not divide into 60. If the game offers 30 or 60, try those instead. On a 120 Hz display, 40 divides cleanly.

Split-screen is the setting to test before you settle. The second camera does not show up in a solo benchmark, and the drop from 40 to 30 fps at the same resolution is the developer's own estimate. The [local co-op guide ->](/guides/hela-local-co-op) covers the setup side.

## Steam Deck and handheld PCs

Valve tested Hela on 27 November 2026 and marked it **Steam Deck Verified**. The compatibility report says the default graphics configuration performs well, the interface text is legible, and the game shows Deck controller icons.

The one caveat is controller switching. Hela does not default to an external Bluetooth or USB controller on Deck, so you may need to change the active controller in the Quick Access menu. The built-in controls work without changes.

SteamOS compatibility is listed as Compatible. There is no native Linux build; the game runs through Proton.

Windows handhelds are a different case. The Xbox store page marks the game Handheld Optimized, but that label covers the Windows build, not the Steam Deck. Check the specific device's performance rather than assuming the Deck result carries over.

## Laptops and small-form-factor PCs

Laptop versions of the listed GPUs are not directly comparable to the desktop cards. A laptop RTX 3070 can be slower than a desktop RTX 3060 Ti depending on power limits and cooling, so check the wattage and the exact GPU model.

Many thin-and-light laptops solder 8 GB of RAM and cannot be upgraded. Since 16 GB is the floor, those machines are out unless the vendor offers a 16 GB configuration.

Small-form-factor builds have the same issue with GPU length and power supply. The recommended cards are physically large, and a 450 W PSU may not be enough for an RTX 3070. The minimum cards are easier to fit.

## Can an older PC run it?

A GTX 1060 6 GB is a 2016 card, and the CPU floor is a six-core part from the same era. That is an older gaming PC, but not a very old one. The 3 GB GTX 1060 is a different card and does not meet the 6 GB requirement.

If you are below the floor, the console versions are the cheaper route. The Switch 2 build is 5.6 GB and runs on the handheld, and the PS5 and Xbox versions avoid the hardware question entirely. The [release time and platforms page ->](/guides/hela-release-time-platforms) compares the four storefronts.

## Storage and download size

The PC install is 15 GB. The download can be larger than the installed size, and a day-one patch adds to both. A drive with 20 GB free is a safer target than one with exactly 15 GB.

The Switch 2 download is 5.6 GB, which is smaller than the PC build. The Xbox install size is not published on the store page.

## Mac, Linux and Epic

There is no macOS build. There is no native Linux build. SteamOS support comes through Proton, and Valve's Verified rating is the current evidence for it.

The game is also sold on the Epic Games Store. The system requirements are the same because it is the same Windows build. A Steam purchase and an Epic purchase are separate, and saves do not move between them.

## What to upgrade first

If you are building around this game, the GPU matters more than the CPU at 1440p. A card at the RX 6700 XT level covers the recommended target. The CPU floor is low enough that most six-core gaming CPUs from the last few years clear it.

RAM is the one place not to compromise. 16 GB is the requirement at both tiers, and 8 GB machines are unsupported. If you are on a laptop with soldered 8 GB, plan on a different platform.

The [settings and performance guide ->](/guides/hela-settings-performance) covers the in-game options and the comfort settings once the game is installed.

## FAQ

### Is 16 GB of RAM really required?

Yes. Both the minimum and recommended tiers list 16 GB. 8 GB is below the supported floor.

### Can Hela run at 60 fps?

The developer targets 40 fps in single-player at 1440p on the recommended build. Faster hardware may exceed that, but 60 is not a published target.

### Is Hela Steam Deck Verified?

Yes. Valve tested it on 27 November 2026 and marked it Verified, with a note about manually switching external controllers.

### Does Hela run on Mac?

No. The Steam page lists Windows only. There is no macOS build.

### Does the Epic version have different requirements?

No. It is the same Windows build, so the hardware floor is identical.

## Sources and further reading

- [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the system requirements and Steam Deck status.
- [SteamDB app record](https://steamdb.info/app/3161310/) for the Deck compatibility report and test date.
- [Official Hela site](https://www.helagame.com/) for the game overview.

> [!next] Keep reading
> - [Settings and performance ->](/guides/hela-settings-performance): what to change after installation.
> - [Release time and platforms ->](/guides/hela-release-time-platforms): storefronts, prices and file sizes.
> - [Co-op guide ->](/guides/hela-coop-guide): split-screen costs and setup.
