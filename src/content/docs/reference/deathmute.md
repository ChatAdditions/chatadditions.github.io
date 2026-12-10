---
title: DeathMute configuration reference
description: Look up DeathMute ConVars, actual voice routing, and listener immunity.
---

Configuration file: `addons/amxmodx/configs/plugins/ChatAdditions/CA_Addon_DeathMute.cfg`. Behavior checked against the [add-on source](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_DeathMute.sma) and [bundled configuration](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Addon_DeathMute.cfg).

| ConVar | Default | Meaning |
| --- | --- | --- |
| `ca_deathmute_time` | `5.0` | Delay after death in seconds, from 0 to 240. `0` disables the add-on's voice rules and skips scheduling new death timers. |
| `ca_deathmute_dead_hear_alive` | `1` | `1` leaves alive-to-dead voice unchanged; `0` blocks it unless the listener has immunity. The config comments have these values reversed. |
| `ca_deathmute_notify_type` | `1` | `0`: none; `1`: chat; `2`: HUD. |
| `ca_deathmute_notify_show_progressbar` | `1` | Set to `0` to hide the death timer progress bar. With notification type `0`, it is not shown regardless of this value. |
| `ca_deathmute_notify_hud_x`, `ca_deathmute_notify_hud_y` | `-1.0`, `0.15` | HUD position from −1.0 to 1.0; −1.0 centers that axis. |
| `ca_deathmute_notify_hud_r`, `ca_deathmute_notify_hud_g`, `ca_deathmute_notify_hud_b` | `200`, `50`, `0` | HUD color channels from 0 to 255. |
| `ca_deathmute_immunity_flags` | `a` | A listener with **any** listed flag bypasses this add-on's restrictions. An empty value gives no listener immunity. |

## Voice decisions

For a listener without immunity and a positive delay:

| Speaker → listener | What DeathMute does |
| --- | --- |
| Dead → alive, before the death timer expires | Leaves the game decision unchanged for a player who spawned normally. |
| Dead → alive, after the timer expires | Blocks voice. |
| Alive → dead | Blocks only when `ca_deathmute_dead_hear_alive` is `0`. |
| Both alive or both dead | Leaves the game decision unchanged. |

The grace period starts on death after a successful spawn. A player who has not spawned since connecting does not get that grace period. A successful respawn or disconnect clears the pending timer for that slot.

See the [setup and two-client verification guide](/guides/configure-deathmute/).
