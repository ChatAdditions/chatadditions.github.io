---
title: Configure and test DeathMute
description: Give eliminated players time for a voice callout, then verify which players can hear each other.
---

DeathMute can stop living players from hearing a teammate after that teammate dies. It affects **voice**, not public or team text. It can block voice that the game would otherwise deliver; it does not open a voice route the game or another restriction has already blocked.

## Give players five seconds for a callout

1. In `addons/amxmodx/configs/plugins-ChatAdditions.ini`, enable `ChatAdditions/Addons/CA_Addon_DeathMute.amxx` below the ChatAdditions core. Match the filename to the installed release.
2. In `addons/amxmodx/configs/plugins/ChatAdditions/CA_Addon_DeathMute.cfg`, set:

   ```ini
   ca_deathmute_time "5.0"
   ca_deathmute_dead_hear_alive "1"
   ca_deathmute_notify_type "1"
   ca_deathmute_notify_show_progressbar "0"
   ```

3. Change the map and check that DeathMute is running in `amxx plugins`. If another plugin sets these ConVars, check their final values in the server console.

In the [checked build](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_DeathMute.sma#L207-L230), `ca_deathmute_dead_hear_alive "1"` leaves alive-to-dead routing up to the game and other policies. `"0"` blocks that direction. **The bundled configuration comments describe these values in reverse.**

## Test both directions

Use two players on the same team without immunity, CA Mute, or a voice gag, on a test server. Confirm they hear one another while both are alive. For this test use a game voice policy that permits voice in both directions across death; in Counter-Strike 1.6, temporarily use `sv_alltalk 1` and restore your normal policy afterwards.

1. Have the first player die after spawning. The other player should still hear their callout before the five seconds elapse.
2. After five seconds, the living player should no longer hear the eliminated player. Reverse speaker and listener; with the setting at `"1"`, the eliminated player should still hear the living player under this test policy.
3. Set `ca_deathmute_dead_hear_alive "0"` and repeat: the eliminated player should no longer hear the living player either. After respawn on the same team, confirm normal voice returns.

If only an admin can hear eliminated teammates after the timer, check the **listener's** immunity flags. If nobody hears the callout even before the timer, check game voice routing and other restrictions first. Set `ca_deathmute_time "0"` to disable DeathMute's voice rules, or comment out the plugin and change the map to disable the add-on entirely.

See [DeathMute settings and defaults](/reference/deathmute/).
