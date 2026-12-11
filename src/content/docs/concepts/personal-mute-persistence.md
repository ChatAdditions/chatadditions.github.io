---
title: How personal mute preferences persist
description: Understand what CA Mute changes in voice routing, what its separate SQLite database stores, and why reconnecting can restore a mute.
---

CA Mute is a player-controlled voice preference, not an administrative gag. The menu exposes two different operations. Persistence preserves the choice across connections; it does not change who the choice affects.

See [why CA Gag storage queues requests at startup](/concepts/gag-storage-startup-queues/) for the explicit buffers in the MySQL adapters.

## One player versus everyone

| A chooses | A hears B | B hears A | What changes for B and C |
| --- | --- | --- | --- |
| Mute B | Blocked | Unchanged by A's choice | Unchanged |
| Mute everyone | Blocked | Blocked | Their route to each other is unchanged |

“Unchanged” means this choice adds no block on that route. The game and other policies can still disallow voice. The first row is directional: B can still hear A if the rest of the server allows it. The second row is different: CA Mute checks the all-player flag on both the listener and speaker. It can therefore make A inaudible to everyone, not just stop incoming voice. [Menu choices and voice callback][routing] · [Compare mute and gag](/tutorials/compare-mute-and-gag/)

## Memory and SQLite serve different roles

The active rules use player slots and take effect as soon as the menu action updates memory. Disconnect clears that player's own rules and references to their slot in other players' rules. With `ca_mute_use_storage` enabled (the default), CA Mute submits threaded SQLite writes keyed by authentication ID. The local database and table are both named `ca_players_mute`. An individual row records the player who made the choice and the target's ID; mute everyone uses a special target value. This is separate from the [CA Gag storage adapters](/concepts/gag-storage/). Switching gag backends does not migrate personal mutes. [Storage code][storage]

When a player rejoins, the asynchronous lookup requests rows where they are either the owner or the target. For example, if A muted B and only B reconnects, B's join can restore A's preference once the lookup completes and the participants are present. Slot reuse alone does not restore anything. [Reconnect lookup and callback][restore]

Set `ca_mute_use_storage "0"` in `CA_Mute.cfg` for session-only choices. That setting skips new saves and loads; it does **not** erase old rows or clear choices already active in memory. Turning it back on can restore previous choices on a later join. In the cited version, SQLite still initializes when the plugin starts even with persistence switched off. [Bundled config][config] · [Initialization and storage guards][storage]

[routing]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L188-L257
[storage]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L259-L347
[restore]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L336-L382
[config]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Mute.cfg
