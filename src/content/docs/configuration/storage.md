---
title: Choose a storage backend
description: Set up SQLite, CSBans, or GameCMS and troubleshoot database connectivity.
---

Enable exactly one backend in the [module load order](/configuration/modules/).

## SQLite

SQLite creates `amxmodx/data/sqlite3/ChatAdditions.sq3` on the game server. It needs no database server or connection settings. Manage restrictions through the game menu or console. If you need a SQLite tool, inspect a backup instead of editing the live database.

## MySQL

For CSBans and GameCMS, provide credentials for an existing database. `ca_storage_dbname` is the **database name**, not a table name. The plugin creates the required table inside that database if it does not yet exist and the account has permission. Use a dedicated account limited to that database, not the MySQL `root` account.
 Current source uses `chatadditions_gags` for CSBans and `comms` for GameCMS.

- [`CA_Storage_CSBans.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_CSBans.cfg)
- [`CA_Storage_GameCMS.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_GameCMS.cfg)

```ini
ca_storage_host "127.0.0.1"
ca_storage_user "chatadditions"
ca_storage_pass "<your_password>"
ca_storage_dbname "<your_database_name>"
```

For a CSBans or GameCMS web panel, use its matching adapter. Back up your data before switching backends: existing restrictions are not migrated automatically.

### What to look for in the logs

When a connection is slow at map start, the CSBans and GameCMS adapters queue reads and writes. After connecting, they look up restrictions for players already present and send the pending writes:

```text
Loaded 12 queue gags from DB (slow DB connection issue)
Saved 2 queue gags to DB (slow DB connection issue)
```

If you see `SQL: connection failed [2003]`, check the address, whether MySQL is reachable from the game server, and the connection settings. Error 2003 means the client could not connect to the server; see [MySQL's explanation](https://dev.mysql.com/doc/refman/8.4/en/can-not-connect-to-server.html).

[History: original wiki page](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9A%D0%BE%D0%BD%D1%84%D0%B8%D0%B3%D1%83%D1%80%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B0-%28%D0%B1%D0%B0%D0%B7%D1%8B-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85%29.md).
