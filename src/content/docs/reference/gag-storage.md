---
title: Gag storage reference
description: Plugin names, SQL drivers, configuration variables, and schemas for the ChatAdditions storage adapters.
---

The **driver** (SQLite or MySQL) is how AMX Mod X connects. The **adapter** is the ChatAdditions plugin that knows where and how to store a gag. CSBans, GameCMS, and PGBans use the same MySQL driver, but expect different tables or data formats.

| Adapter | Driver | Database or table | Availability |
| --- | --- | --- | --- |
| [SQLite](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma) | SQLite | Local `data/sqlite3/ChatAdditions.sq3`; `players_gags` table | Enabled in the shipping plugin list |
| [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma) | MySQL | Database selected in config; `chatadditions_gags` table | Commented option in the plugin list |
| [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma) | MySQL | Database selected in config; `comms` table, with lookups in `servers` and `admins` | Commented option in the plugin list |
| [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma) | MySQL, **not PostgreSQL** | Database selected in config; `pgb_comms` table | Source and config are present; not in the default list. Check the actual release for a compiled plugin before choosing it. |

No independent generic MySQL adapter is listed in this snapshot. Check the [load order](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini) and the [release you installed](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases). A config or source file alone does not mean a particular archive ships the compiled adapter.

## MySQL connection settings

Edit only the config for the enabled adapter: [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_CSBans.cfg), [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_GameCMS.cfg), or [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_PGBans.cfg). These files live under `addons/amxmodx/configs/plugins/ChatAdditions/`.

| Console variable | Meaning |
| --- | --- |
| `ca_storage_host` | MySQL host (the bundled config shows `127.0.0.1` as a starting value). |
| `ca_storage_user` | MySQL account. Even if the example says `root`, use a dedicated account. |
| `ca_storage_pass` | Password for the account. Keep the config out of shared repositories, screenshots, and support messages. |
| `ca_storage_dbname` | Existing database to connect to, **not the table name**. The chosen adapter determines the table name. |

## Stored fields and formats

SQLite, CSBans, and PGBans record player and administrator identity (name, authentication ID, IP), reason, creation and expiration, and a channel flag bitmask; their own create-table code gives `authid` a unique index. SQLite stores its values in a local AMXX database; CSBans and PGBans write MySQL date/time fields and convert timestamps on reads/writes. This is not a permanent audit log: new saves for the same authentication ID replace or update the stored record in those schemas.

GameCMS stores its own representation: player authentication ID and name, integer creation/expiration/duration fields, reason, admin ID and nickname, server ID and restriction type. The adapter translates channel flags to GameCMS types and back. The GameCMS table is **not** a drop-in replacement for the other tables. Names, IPs, authentication IDs and reasons can identify people; treat copies and logs accordingly.

## Integration boundary

[CA_StorageAPI.inc](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI.inc) declares `CA_Storage_Save`, `CA_Storage_Load`, and `CA_Storage_Remove`, with callbacks `CA_Storage_Initialized`, `CA_Storage_Saved`, `CA_Storage_Loaded`, and `CA_Storage_Removed`. The shipped adapters use a [shared endpoint include](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc) to register them. This is a source-level integration point: a custom provider would need to implement the contract and be tested in place of, not alongside, the shipped adapter. This is not a declaration of support for an additional database engine.

See [how storage works](/concepts/gag-storage/) and the [setup and migration guide](/configuration/storage/).

For full signatures and callback conditions, see the [storage Pawn API](/reference/storage-api/).
