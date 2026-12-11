---
title: Why CA Gag storage queues requests at startup
description: How CSBans, GameCMS, and PGBans buffer gag work until MySQL storage is ready, and what the queues do not guarantee.
---

The CSBans, GameCMS, and PGBans adapters use two in-memory **first-in, first-out (FIFO)** queues to bridge the interval between a request from CA Gag and the storage adapter becoming ready. These are not the queue inside SQLx, and they are not used by [CA Mute’s personal SQLite storage](/concepts/personal-mute-persistence/) or the CA Gag SQLite adapter.

## What goes into each queue

| Queue | Entry | When it is used |
| --- | --- | --- |
| `g_queueLoad` | One authentication ID, copied as a string. | A load arrives before the adapter sets its initialized flag. |
| `g_queueSave` | A copy of the `gagData_s` record: player and admin identity, reason, flags, and expiry. | A save arrives before the adapter sets the same flag. |

Both queues use the project’s [`cellqueue.inc`][fifo], a wrapper over AMXX cellarrays. Push appends to the array. Pop reads and removes index zero. There is no coalescing by auth ID, so two pending loads for the same ID occupy two entries. This buffer lives in memory and is destroyed on plugin unload.

## Follow one slow startup

1. A player joins before the MySQL adapter is ready. CA Gag calls `CA_Storage_Load(authID)`; the adapter stores the ID instead of immediately submitting a SQL query. If a moderation action calls save in the same interval, its data goes into the separate save queue.
2. CSBans and PGBans become ready after the table-creation query succeeds. GameCMS additionally needs to find the configured game server in its database. It fails its startup if the server lookup returns no row.
3. The adapter marks itself ready and emits `CA_Storage_Initialized`, then drains the queued **loads first, saves second**. FIFO describes the order within each queue, not the original order across matching reads and writes. The drain submits threaded queries; it does not wait for each callback to finish before the next submission. New requests after readiness go directly to SQLx. A listener called by `CA_Storage_Initialized` can therefore submit work ahead of the buffered loads and saves.
4. A load with a matching row is applied only if CA Gag can find a current player with the returned auth ID. A save is sent to SQLx, then the adapter reads back the result before emitting `CA_Storage_Saved`. The gag can already be active in memory before that callback. A queued read for an ID is not a read-after-write guarantee for a queued save of the same ID.

## What happens when something fails

An initialization error does not unlock the queues. A failed submitted query is logged and the callback returns; these adapters do not reinsert the popped item into the queue or automatically retry it. A delete requested before readiness is skipped with a warning instead of being buffered. Do not treat a “Loaded … queue gags” or “Saved … queue gags” log line as a receipt from the database: the drain counts dispatches, not successful callbacks.

To check startup on a test server, join immediately after a map change with a test account that has an existing active gag. Compare when the adapter announces readiness with when the restriction becomes visible, then verify the matching row and logs. If readiness never arrives, follow [Diagnose gag storage problems](/guides/diagnose-gag-storage/) instead of waiting for a retry that does not exist. See [How gag persistence works](/concepts/gag-storage/) for the full backend lifecycle.

## Upstream sources

- [Queue stocks][fifo] · [CSBans setup and drain][csbans] · [PGBans setup and drain][pgbans] · [GameCMS readiness][gamecms]
- [Buffered load][load] · [Applying a loaded gag][apply] · [Save callback][save] · [In-memory gag][gag]
- [Removal gate][remove] · [SQL failure handling][errors] · [CA Mute SQLite][mute] · [CA Gag SQLite][sqlite]

[fifo]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/cellqueue.inc#L7-L50
[csbans]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L126-L192
[pgbans]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma#L126-L192
[load]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L285-L314
[gamecms]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma#L405-L465
[save]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L232-L282
[remove]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L343-L356
[errors]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc#L11-L30
[apply]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1478-L1505
[gag]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1660-L1705
[mute]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L279-L347
[sqlite]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma#L74-L125
