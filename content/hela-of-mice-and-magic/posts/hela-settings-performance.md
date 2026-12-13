---
title: "Hela of Mice and Magic Settings and Performance"
mainKeyword: "Hela of Mice and Magic settings"
description: "Hela performance guide: the 40 fps target, split-screen cost, Steam Deck status, console labels and the setting categories worth changing first."
lastUpdated: "2026-12-09"
date: "2026-11-30"
img: "/images/hela-of-mice-and-magic/settings-lake.webp"
related: ["hela-pc-requirements", "hela-coop-guide", "hela-switch-2-guide", "hela-faq"]
faq: true
humanized: true
humanizedAt: "2026-12-09"
---

# Hela of Mice and Magic Settings and Performance

Hela is a slow game about small things, which makes image clarity and camera comfort matter more than raw frame rate. A soft image hides the ledges you need to see, and a fast camera makes the glide sections uncomfortable. The published PC target is 40 fps at 1440p on the recommended build, and split-screen drops that to 30.

This page covers the numbers the stores publish, the setting categories worth changing, the console differences and the launch-week bug situation. The [PC requirements page ->](/guides/hela-pc-requirements) has the hardware table if you are still buying.

> [!guide] hela-pc-requirements

> [!note] What is confirmed
> PC requirements, targets and Steam Deck status come from Steam and SteamDB. PS5 labels come from the PlayStation Store. Switch 2 features come from Nintendo. The retail menu labels are not published, so the advice below names categories rather than exact menu strings.

![A calm lake in the Hela forest](/images/hela-of-mice-and-magic/settings-lake.webp)

> Official source: [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the performance targets, checked 9 December 2026.

## The published performance targets

| Platform | Target | Source |
|---|---|---|
| PC minimum | Split-screen, Low, 1080p, 30 fps | Steam |
| PC recommended | Solo, High, 1440p, 40 fps | Steam |
| PC recommended split-screen | High, 1440p, 30 fps | Steam |
| PS5 | PS5 Pro Enhanced, Power Saver supported | PlayStation Store |
| Xbox Series X\|S | Optimized for Series X\|S | Xbox Store |
| Switch 2 | HDR, touch screen, 5.6 GB | Nintendo |
| Steam Deck | Verified, default config performs well | Valve test, 27 November 2026 |

Sony, Microsoft and Nintendo do not publish resolution or frame-rate numbers for this game. Any claim of a locked 60 on console is unverified. The Xbox store labels the game Optimized for Series X|S, which is a compatibility label, not a frame-rate promise.

## The settings order that protects clarity

Change settings in this order. Each step costs more visual quality than the one after it, so stop when the frame rate is stable.

1. **Resolution.** Set the display's native resolution first. Hela's thin ledges and branches shimmer badly when upscaled.
2. **Frame-rate cap.** Pick 30, 40 or 60 to match your display. A stable 40 beats a fluctuating 55, and 40 divides evenly into 120.
3. **Shadows.** The first real cost. Drop one tier before touching foliage.
4. **Draw distance and foliage.** These affect collectible spotting. Drop draw distance before foliage if you are hunting, and foliage first if you are not.
5. **Anti-aliasing.** Keep it on. Grass and branches alias badly, and the game asks you to read both.
6. **Motion blur.** Off for comfort, on for a smoother-looking 30 fps.
7. **V-Sync.** On unless you have a variable-refresh display.

If split-screen is your main mode, test the frame rate with two players before you settle. The second viewport is the expensive part, and a solo benchmark does not show it.

## Split-screen is the real performance test

Hela renders two cameras in local co-op, which is why the developer publishes a separate split-screen target. On PC, the recommended build goes from 40 fps solo to 30 fps in split-screen at the same resolution. The minimum build assumes split-screen from the start.

The practical advice is to set the game up in co-op, not solo, if you plan to play with someone. Drop shadows and draw distance until both viewports hold a steady cap. The [local co-op guide ->](/guides/hela-local-co-op) covers the setup.

## Steam Deck

Valve tested Hela on 27 November 2026 and marked it Verified. The report says the default graphics configuration performs well, the text is legible, and Deck controller icons appear.

The one note is controller switching. The game does not default to an external Bluetooth or USB controller on Deck, so you may need to open the Quick Access menu and change the active controller. The built-in controls work without changes.

There is no native Linux build. SteamOS runs the Windows build through Proton.

## PS5 and Xbox

The PS5 version carries the PS5 Pro Enhanced label and supports Power Saver. The store does not say what the Pro patch changes, so the benefit could be resolution, frame rate or visual settings. Power Saver reduces power draw and may lower resolution or frame rate; turn it off if you care about image quality.

The Xbox version is Optimized for Series X|S, supports Play Anywhere and cloud saves, and is included with Game Pass. The store page does not publish a resolution or frame-rate table.

Both consoles support 1-2 players locally and up to 4 online. PS5 online play needs PS Plus; Xbox online multiplayer needs an eligible Game Pass plan.

## Switch 2

Nintendo lists HDR output and touch screen support, plus TV, tabletop and handheld modes. The download is 5.6 GB. Nintendo does not list docked or handheld resolution, frame rate or performance modes.

Handheld mode is the natural fit for a game about tiny animals. The trade-off is text size on ritual cards and the crafting menu. If the UI is hard to read, play the first session docked and adjust before committing to handheld.

GameShare works locally and online. Online GameShare needs GameChat and a Nintendo Switch Online membership.

## Launch-week bugs

Windup published a launch-week update acknowledging bugs reported since 1 December. Patch 1.3 followed on 11 December with crash fixes, a higher internal rendering resolution on PC and repairs for four quest blockers. The [patch 1.3 notes ->](/guides/hela-of-mice-and-magic-patch-1-3) list every change.

If you hit a repeatable bug, note the platform, the area and the quest stage before reporting it. The developer asks for that context through the support page and Discord.

Common workarounds for open-world glitches apply here: reload the last save, fast travel away and back, and restart the game before assuming a quest is broken. The [stuck points guide ->](/guides/hela-stuck-points) covers the puzzles that look broken but are not.

## Comfort and accessibility

The PS5 store lists two accessibility features: basic subtitles for the main story and main characters, and a basic adjustable difficulty preset. The difficulty setting reduces the overall challenge, which in a game without combat means puzzle timing and assist rules rather than enemy health.

Sony's page does not list colour-blind modes, remappable controls or a screen reader. That does not prove they are absent; they are not advertised as accessibility features.

For motion comfort, the usual choices apply: a stable frame cap, motion blur off, and a camera sensitivity you can live with. Hela's camera sits close to the ground, so small sensitivity changes feel larger than they do in a third-person action game.

## What to change first on a weak PC

If you are near the minimum spec, start with the frame cap at 30, shadows at Low and draw distance one step down. Leave anti-aliasing on. Test in the opening cave and again at the first lake, since water and foliage are the two heaviest scenes.

Do not chase 60 fps on a minimum build. The developer targets 30 in split-screen at 1080p on Low, and a stable 30 looks better than a fluctuating 45.

## FAQ

### Why does Hela run at 40 fps?

40 fps is the developer's recommended target at 1440p on High in single-player. It is a deliberate cap target, not a bug.

### Is Hela 60 fps on PS5 or Xbox?

The stores do not publish a frame rate. Treat 60 as unverified until a technical outlet tests the retail build.

### Is Hela good on Steam Deck?

Valve marked it Verified on 27 November 2026, with the default configuration performing well. External controllers may need a manual switch.

### Does the Switch 2 version have HDR?

Yes. Nintendo lists HDR output for compatible TVs, along with touch screen support.

### How do I fix stuttering?

Cap the frame rate, lower shadows and draw distance, update the GPU driver, and test in split-screen if you play co-op. If the stutter is tied to one area, reload the save before reporting it.

## Sources and further reading

- [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for requirements and targets.
- [SteamDB app record](https://steamdb.info/app/3161310/) for the Steam Deck compatibility report.
- [PlayStation Store listing](https://store.playstation.com/en-us/concept/10012485) for Pro Enhanced, Power Saver and accessibility.
- [Nintendo product page](https://www.nintendo.com/us/store/products/hela-of-mice-and-magic-switch-2/) for HDR, touch and file size.

> [!next] Keep reading
> - [PC requirements ->](/guides/hela-pc-requirements): the full hardware table.
> - [Local co-op ->](/guides/hela-local-co-op): split-screen setup and costs.
> - [Stuck points ->](/guides/hela-stuck-points): puzzles that look like bugs.
