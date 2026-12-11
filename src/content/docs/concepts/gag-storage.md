---
title: How gag persistence works
description: Understand the difference between enforcing a chat restriction and persisting it in a database.
---

CA Gag enforces restrictions in the running game. The storage adapter lets it find the restriction again when a player authenticates after reconnecting or a map change. The adapter does not intercept chat. CA Mute stores personal listener preferences in its own SQLite database. Changing the gag database does not transfer those per-listener preferences.

See [why CA Gag storage queues requests at startup](/concepts/gag-storage-startup-queues/) for the explicit buffers in the MySQL adapters.

## From authentication to enforcement

1. CA Gag reads the player's authentication ID in `client_putinserver` and calls `CA_Storage_Load`.
2. The selected adapter submits an AMX Mod X threaded SQL query; the native call does not synchronously return a punishment record.
3. When a matching active record is found, the adapter emits `CA_Storage_Loaded`. CA Gag resolves the player by authentication ID and applies the returned expiration and channel flags if the player is still present.
4. Adding a gag calls `CA_Storage_Save`; removing it calls `CA_Storage_Remove` when appropriate. Do not equate clicking a menu option with a confirmed database write. The storage callbacks and the server logs tell you what finished.

A restriction expiring in-game or not being returned by an expiry filter does not prove that the corresponding row was physically deleted. Don't use a raw row count as the number of currently gagged players.

## Startup and outages are different

The upstream CSBans, GameCMS and PGBans adapters hold pending loads and saves in memory while their storage is not initialized. On a successful initialization they submit that work; GameCMS does additional server lookup during startup. This is not a durable queue or an offline fallback. In those adapters a removal before initialization logs that its query was not executed, instead of entering the same queue. The SQLite implementation issues its threaded queries without those startup queues. Read the actual server logs after a failure rather than assuming anything pending was saved.

## A shared database is not immediate synchronization

Two servers can use the same compatible database and table, but CA Gag loads records on player entry by authentication ID and responds to its own callbacks. The reviewed adapters do not implement a push channel that automatically updates every already-connected player when another game server or web panel changes a row. Test application, removal and reconnection on each server before relying on shared storage. GameCMS additionally has its own server/admin identities and type mapping, so verify your panel's actual behavior rather than inferring it from a successful SQL connection.

Source: [CA_Gag.sma](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma), [adapter code](https://github.com/ChatAdditions/ChatAdditions_AMXX/tree/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage), [storage API](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI.inc). See the [provider and schema reference](/reference/gag-storage/) and [practice on one test restriction](/tutorials/first-gag/).
