---
title: "Hela of Mice and Magic Patch 1.3: Full Notes"
mainKeyword: "Hela of Mice and Magic patch 1.3"
description: "Patch 1.3 landed on 11 December 2026 with crash fixes, quest-blocker repairs, a 20-second sniff marker and earlier fast travel. What changed."
lastUpdated: "2026-12-18"
date: "2026-12-13"
img: "/images/hela-of-mice-and-magic/patch-memory-orb.webp"
related: ["hela-stuck-points", "hela-coop-guide", "hela-settings-performance", "hela-full-walkthrough"]
faq: true
humanized: true
humanizedAt: "2026-12-18"
---

# Hela of Mice and Magic Patch 1.3: Full Notes

Windup published the 1.3 notes on Steam on 11 December 2026, ten days after launch. Crashes are down, a few broken quest flags are repaired, sniffed quest markers last longer, and fast travel to the witch's house unlocks at the start instead of after the first chapter. The post is written for the Steam build, and it does not break the update down by console, so treat the PS5, Xbox and Switch 2 timings as unconfirmed until your store shows the download.

The fixes matter most to players who hit a blocked quest in the first week. One of those blockers has no retroactive repair, which is covered below. If you are stuck right now, the [stuck points checklist ->](/guides/hela-stuck-points) lists the symptoms and the workarounds, and the [co-op guide ->](/guides/hela-coop-guide) covers the multiplayer errors this patch addresses.

![Two mice beside a glowing memory projection inside the witch's cottage](/images/hela-of-mice-and-magic/patch-memory-orb.webp)

> Official source: [Hela's 1.3 update is live](https://store.steampowered.com/news/app/3161310/view/686398872497423187) on Steam, published 11 December 2026 and checked 13 December 2026.

> [!note] The fixes people were waiting for
> The magpie quest can no longer lock itself after a reload, fast travel no longer stays locked for players who saved mid-tonic, and the compass finally appears when it is switched on.

## The headline changes

| Area | Change |
|---|---|
| Stability | Crashes fixed when opening the multiplayer menu, returning to the main menu, shaking off a tongue and switching to a Shade |
| PC | Internal rendering resolution can go above 1920x1080 before upscaling |
| PC | The game now shuts down correctly on exit, and rebinding keys no longer crashes |
| Navigation | Sniffed quest markers stay visible for 20 seconds instead of 9 |
| Navigation | The compass points at your tracked quest when it is off screen |
| Navigation | Fast travel to the witch's house unlocks as soon as you leave home the first time |
| Tutorials | Extra prompts in the Intro Cave for sniffing, Broken Harmony, swinging and Shade creation |
| Rituals | Difficulty, mouse count and claimed rewards are clearer, and finished rituals stand out from a distance |

## The quest blockers

Four progression bugs are fixed at the save-compatibility level. One of them, the magpie quest, cannot be repaired in a save that is already stuck, and the notes are honest about it.

**Befriend a Magpie.** If you reloaded while carrying the Shiny Rock, the quest could stop permanently. The fix stops it happening again, but a save that is already stuck stays stuck. Windup's workaround is to load a save from before the bug or start over; stamina and unlocked skills carry into a new game, so the second attempt is shorter. The [Help the Birds guide ->](/guides/hela-help-the-birds) covers the magpie step that triggers it.

**Glide quest.** A save-compatibility bug could stop existing players from progressing past the Glide objective. The patch repairs the flag, so loading the save after updating should move the quest forward.

**Fast travel lock.** Players who saved between the Arctic Tonic stage and the Return to Witch objective could end up with fast travel permanently locked. That is fixed for existing saves.

**Intro quest.** The opening quest could stick on Check out the customisation area. The patch clears the objective, so the door to the rest of the cottage opens normally.

Three smaller blockers are also gone: a black screen after the Witch Hands grab you near a hedgehog, a portal in the Intro Cave that could be activated more than once, and a Save and Exit bug that left the game running on Steam.

## PC changes

The resolution change is the one PC players asked for. Before 1.3, the internal render resolution topped out at 1920x1080 and was then upscaled, which left 1440p and 4K monitors with a soft image. The patch allows a higher internal resolution before upscaling, so the upscaling settings now do what the labels suggest. The [settings and performance page ->](/guides/hela-settings-performance) has the current menu order and the trade-offs.

The other two PC fixes are housekeeping. Exiting the game used to leave the process running, and rebinding a key could crash the client. Both are listed as fixed.

## Navigation and quality of life

The sniff marker change is bigger than it looks. Nine seconds was short enough that the marker often vanished while you were still climbing toward it. Twenty seconds covers most of the distance between a marker and the thing it points at.

The compass now points at the tracked quest even when the target is behind you, and a bug that stopped the compass rendering at all is fixed. Opening the Requests menu expands the tracked request automatically, which saves a click every time you check an objective.

Fast travel is the change returning players will notice first. The witch's house becomes a travel point right after you leave it for the first time, rather than after the first story beat. New loading-screen tips explain the compass and the Shade shortcut.

## Tutorials and rituals

The Intro Cave now spaces its prompts better and adds hints for sniffing, the Broken Harmony pieces, swinging and Shade creation. Wardrobe customisation gets a longer introduction. None of this changes the puzzles; it changes how often the game explains them.

Ritual information now shows difficulty, the number of mice required and whether the reward has been claimed. Completed rituals are easier to spot from a distance, so you stop walking back to ones you already finished. If you are hunting the 23-ritual gate, the [rituals guide ->](/guides/hela-rituals-guide) has the layouts that reset when you leave the area.

> [!guide] hela-stuck-points

## World, collision and visuals

The collision pass is broad. The patch closes gaps in the Snattermyra cave, above the starting cave, in the Flyttjet rocks, in the Yleön caves, in the customisation room and in the Outro Cave. These were the spots where players could climb out of the map or fall through geometry.

Visual fixes include T-posing mice, Gohar and Carl when you return to them, missing animations for KG and Gohar at their final positions, a blurry shockwave in the Hidden Instrument cutscene, low-resolution textures in ritual cutscenes, electric smoke coming from roots in the fox hole, and inconsistent pine cone shadows.

Audio and localisation got three targeted repairs: the French intro voice-over looping, a missing Bell Part prompt translation, and raw text showing instead of the hotkey for the first Ping input in Brazilian Portuguese.

## What patch 1.3 does not include

No new content, no new region and no new remedy. The patch is a repair pass. Performance on console is not mentioned, so if your frame rate changed after 1.3, the notes do not explain it.

## Steam-only co-op shipped in Patch 1.3.1

When 1.3 went live on 11 December, Windup also announced an optional Steam-only co-op mode with no release date. Patch 1.3.1 shipped it on 17 December 2026. Steam players now choose between Steam Only, which needs just a Steam account and no third-party sign-in, and the default Crossplay mode, which uses Epic Online Services and an Epic Games account. Everyone in a group has to pick the same mode, and the switch sits under Settings, then Gameplay. Players on PS5, Xbox and Switch 2 keep using the crossplay route. The [release date timeline ->](/guides/hela-of-mice-magic-release-date) records the 17 December patch and its other fixes.

## If your save is already broken

Update first, then load the last save before the bug. For the magpie block, that is the only repair. If no such save exists, start a new game; stamina and skills carry over, and the [walkthrough ->](/guides/hela-full-walkthrough) gets you back to the same point faster. Do not delete the old save until the new run passes the quest that failed.

## FAQ

### When did Hela patch 1.3 come out?

11 December 2026 on Steam. The announcement does not give separate console dates.

### Does patch 1.3 fix the Befriend a Magpie bug?

It stops the bug from happening, but it cannot repair a save that is already blocked. Load a save from before the Shiny Rock reload or start a new game.

### Can I play Hela co-op without an Epic account after 1.3?

On Steam, yes, since Patch 1.3.1 on 17 December 2026 added the optional Steam Only mode. Before that update, online co-op used Epic Online Services and asked for an EOS sign-in.

### Did the patch add 1440p or 4K rendering on PC?

It raised the internal rendering resolution cap above 1920x1080, so higher-resolution output is possible. The final image still depends on your upscaling setting.

### Is the patch out on PS5, Xbox and Switch 2?

Not officially confirmed. The notes are published on Steam and do not list console build numbers.

## Sources and further reading

- [Hela's 1.3 update is live](https://store.steampowered.com/news/app/3161310/view/686398872497423187) for the full changelog.
- [Steam-only co-op is coming to Hela](https://store.steampowered.com/news/app/3161310/view/1851729137120031) for the 11 December co-op announcement.
- [Hela Patch 1.3.1 – Smoother Adventures Together!](https://store.steampowered.com/news/app/3161310/view/1852363463728439) for the 17 December update that added Steam Only mode.
- [Steam store page](https://store.steampowered.com/app/3161310/Hela_of_Mice_and_Magic/) for the EOS account requirement and feature list.
- [SteamDB patch history](https://steamdb.info/app/3161310/patchnotes/) for build timestamps.

> [!next] Keep reading
> - [Stuck points ->](/guides/hela-stuck-points): the rooms and quests that still fail.
> - [Co-op guide ->](/guides/hela-coop-guide): EOS setup, invites and the current mode.
> - [Settings and performance ->](/guides/hela-settings-performance): upscaling and resolution after 1.3.
