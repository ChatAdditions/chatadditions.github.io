---
title: CA Storage adapter API
description: Asynchronous storage natives and callback semantics across ChatAdditions adapters.
---

The [public include](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI.inc) declares one contract for the selected adapter. Load only one provider. This API is a low-level persistence interface; use [CA Gag's plugin API](/reference/ca-gag-api/) if you want to apply or remove a gag on the running server. Adapter table names and drivers are listed in the [storage reference](/reference/gag-storage/).

## Natives

```pawn
native CA_Storage_Save(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[], const expireAt, const flags)
native CA_Storage_Load(const authID[])
native CA_Storage_Remove(const authID[])
```

| Native | Arguments and effect |
| --- | --- |
| `CA_Storage_Save` | `name`, `authID`, `IP`: target identity; `reason`: stored reason; `adminName`, `adminAuthID`, `adminIP`: moderator identity; `expireAt`: Unix timestamp in seconds; `flags`: CA Gag channel bitmask. Requests a write. The adapter may omit some identity fields, notably with GameCMS. |
| `CA_Storage_Load` | `authID`: authenticated player ID, not a slot, nickname, or transient user ID. Requests the corresponding active record. |
| `CA_Storage_Remove` | `authID`: authenticated player ID. Requests deletion; it does not by itself clear a currently connected player's state. |

None of these natives returns a meaningful synchronous operation status. See the [common native handlers](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc). There is no per-call request ID, error callback, or guaranteed completion callback.

## Forwards

```pawn
forward CA_Storage_Initialized()
forward CA_Storage_Saved(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[],
    const createdAt, const expireAt, const flags)
forward CA_Storage_Loaded(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[],
    const createdAt, const expireAt, const flags)
forward CA_Storage_Removed()
```

| Forward | When it fires |
| --- | --- |
| `CA_Storage_Initialized` | The adapter emits this after its initialization queries succeed. It is not emitted for a failed connection. |
| `CA_Storage_Saved` | Reports the logical record read back by the adapter after its write flow. |
| `CA_Storage_Loaded` | Reports a matching active record; **no** callback if nothing matched or the query failed. This notification can arrive after the player has disconnected. Do not retain a player slot to correlate it. |
| `CA_Storage_Removed` | A deletion query completed without a reported SQL failure. No player ID or affected-row count is provided; this does not prove a record existed. |

Saved and loaded use the same parameter order as each other. `createdAt` and `expireAt` are Unix timestamps in seconds, and `flags` is the normalized channel mask. Identity details differ by schema: [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma) may recover some values from clients currently connected rather than storing them in its table. The shared implementation registers these forwards with `ET_IGNORE`; return values cannot veto the operation.

## Availability and implementation notes

- The endpoint internally registers `CA_Storage_IsInitialized`, but it is not declared in the public include. It is not a portable API; notably the reviewed [SQLite provider](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma) emits the initialized forward without setting the endpoint flag.
- [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma), [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma), and [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma) can queue some requests before initialization. This queue is in memory, not a durable delivery guarantee. See [how persistence works](/concepts/gag-storage/).
