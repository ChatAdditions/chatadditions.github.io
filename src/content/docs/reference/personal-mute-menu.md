---
title: "CA Mute command, menu, and settings"
description: "Look up supported mute triggers, menu state indicators, and cooldown and storage settings."
---

CA Mute is a player command, not an administrative gag. Open `/mute` with at least two connected human players: bots and HLTV do not count. The trigger macro registers `/mute`, `!mute`, `.mute` and `\mute` as console, public chat, and team chat invocations in the checked source.

| What you see | Meaning |
| --- | --- |
| A plus next to the target | You muted that player using CA Mute, or the game client's voice block already marks that player. |
| The target is visible but cannot be selected | The game's voice setting already blocks that player, or your Mute All option is active. |
| A note that the player muted you | The target muted you, muted everyone, or already blocked you through the game client's voice control. |
| You selected too quickly | `ca_mute_use_delay` sets the delay between menu actions, not how long a mute lasts. Default 3 seconds, permitted 0–120. |

`ca_mute_use_storage` defaults to `1`. See [how mute preferences persist](/concepts/personal-mute-persistence/) for what disabling it does and for the direction of Mute All.

## Upstream sources

- [CA Mute by Sergey Shorokhov](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L34-L80)
- [Menu construction and action handling](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L83-L226)
- [Chat trigger implementation](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc#L53-L61)
