---
title: Choose a storage backend
description: Choose, configure, test, and safely change the database backing ChatAdditions gag restrictions.
---

**Start with SQLite** if you run one server and manage restrictions in-game or through the server console. Pick **CSBans** or **GameCMS** only when you need their corresponding database layout or panel integration. The **PGBans** adapter is a separate option present in source, not a PostgreSQL driver or part of the default list. See the [provider and schema comparison](/reference/gag-storage/).

## Use SQLite on a standalone server

1. In [`plugins-ChatAdditions.ini`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini), leave only `CA_Storage_SQLite.amxx` enabled in the storage section. Keep the core above it and CA Gag below it.
2. Keep the folder prefix used by your package (current upstream uses `ChatAdditions/Storage/`). Apply the plugin list on a map change; check `amxx plugins` for exactly one running storage adapter and a running CA Gag.
3. The plugin opens the SQLite database named `ChatAdditions`, usually at `addons/amxmodx/data/sqlite3/ChatAdditions.sq3`. SQL configuration or a separate database server is not required. The server process must be able to write to the data directory.

## Connect a supported MySQL adapter

1. Identify the matching provider and check that its `.amxx` is actually in your installation. Use an existing database; for GameCMS, use the panel database with its own server/admin tables. In the plugin list, put a semicolon before the SQLite line and uncomment **only** the chosen provider. Follow [module load order](/configuration/modules/).
2. Open that provider's config under `addons/amxmodx/configs/plugins/ChatAdditions/`. Set `ca_storage_host`, `ca_storage_user`, `ca_storage_pass`, and `ca_storage_dbname`. Use a dedicated account, rights limited to the intended database (including required creation and data operations), and make sure MySQL is reachable from the game server. Do not use the example root account. `ca_storage_dbname` names the database, not the table.
3. Change the map to reload the plugin and rebuild its connection settings. Do not assume changing a console variable or using `ca_gag_reload_config` reconnects storage; that command belongs to CA Gag.
4. Confirm the adapter and CA Gag are running, then inspect the AMXX/ChatAdditions logs. In GameCMS, confirm the game server address and port are recognized and a test restriction appears as expected in the panel. A successful connection alone is not enough.

## Verify persistence with a test player

On a private server, follow the [first-gag tutorial](/tutorials/first-gag/). For a persistence check, use a short-lived restriction that will still be active after a reconnect, such as five minutes. Reconnect with the same game account and confirm that the selected channel is still blocked, other channels work, and the restriction can be removed. Reconnect again and confirm it stays removed. Use a disposable user and test database; don't modify existing player records to check setup.

## Back up before you change providers

1. Record your old plugin list and settings. Securely back up the old database before the switch. With SQLite, use the [SQLite backup facility](https://sqlite.org/backup.html), or stop the game server before taking a consistent file backup. With MySQL, use the host's supported backup method; include any panel tables needed to restore the tested integration. Verify the backup by restoring it in a test instance.
2. Pause moderation writes for a coordinated cutover. The reviewed adapters implement save/load/remove for their own schema; enabling another adapter does **not** import older records, and two enabled adapters are not a migration mechanism. If active gags must carry over, rehearse a separately reviewed format conversion on copies (AuthID, times, flags, and GameCMS-specific mappings). Do not point a new provider at a production table just to see what happens.
3. Switch one test server, verify a saved gag and removal as above, and confirm the panel behavior if applicable. Retain the old configuration and backup for rollback. If you have to roll back, reconcile any later moderation actions written to the new store; switching back does not copy them.

## Read the logs

- **Plugin missing or bad load:** verify the actual filename, plugin ordering, and AMXX SQL driver availability. Neither a source file nor a config guarantees an installed binary.
- **`SQL: connection failed [2003]`:** check host address, listener/access rules, and network reachability. [MySQL explains connection error 2003](https://dev.mysql.com/doc/refman/8.4/en/can-not-connect-to-server.html).
- **`SQL: query failed` after connecting:** verify grants and expected schema. For GameCMS inspect the selected database and panel tables; do not make manual schema changes as your first fix.
- **`Loaded … queue gags from DB` or `Saved … queue gags to DB`:** the remote adapter processed delayed work after initialization. This does not establish that work survived a server stop or that an early remove was queued. See [startup behavior](/concepts/gag-storage/). Logs may include SQL with player data; redact them before sharing.

[History: original setup notes](https://github.com/ChatAdditions/chatadditions.github.io/tree/master/archive/chatadditions-wiki/pages).
