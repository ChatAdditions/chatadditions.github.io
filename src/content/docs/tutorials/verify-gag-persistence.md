---
title: Verify that a gag survives a map change
description: Issue a test restriction, reconnect on the same account, change the map, and verify that removal persists too.
---

A gag that works the moment you apply it has not necessarily been saved to the database. In this exercise you will test both directions: the active restriction comes back after reconnecting, and a removed restriction does not.

## Prepare a private test server

Use the two accounts from [your first gag](/tutorials/first-gag/): a senior administrator and a non-immune player called `GagDemo`. Use a disposable test database and a Steam account with the same authentication ID on each connection. In the server console, run `amxx plugins`. Check that CA Gag and only the [SQLite storage adapter](/configuration/storage/) are running as intended; do not enable a second gag adapter. Before issuing a gag, have the player send a message in public and team chat. Put both accounts on the same team so you can verify both channels.

For this exercise, separate public and team text: set `ca_gag_common_chat_block "0"` in the test server’s [`CA_Gag.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg#L74-L79) and apply it with a map change. By default, the public-chat flag can also block team chat. Restore the original setting after the exercise.

## Save a restriction, then reconnect

1. From the server console or the senior administrator account, issue this five-minute public-chat restriction:

   ```text
   amx_gag "GagDemo" "Persistence test" "5" "a"
   ```

2. Confirm that the public message is now blocked but team chat still works. If it is available at your configured log level, wait for the storage confirmation before leaving.
3. Reconnect as the **same authenticated player**. Allow the game to finish joining and the database load to complete, then try public and team chat again. Public chat should still be blocked.
4. On this private server, change to another installed map. Rejoin the same team after the switch, and repeat both messages before the five minutes expire. The restriction should still apply. If the time ran out, start the exercise again before diagnosing storage.

## Remove it and test one more reconnect

Open `amx_gagmenu` as the senior administrator, select `GagDemo`, and choose the option to remove the gag. Confirm that public chat works immediately and still works after the same player reconnects again, **before the original expiry time**. Waiting until after expiry would not distinguish successful removal from natural expiration.

| Checkpoint | Expected public chat | Expected team chat |
| --- | --- | --- |
| Before the gag | Works | Works |
| After applying, reconnecting, and changing map | Blocked | Works |
| After removing and reconnecting again | Works | Works |

If the middle row fails but the initial restriction worked, check that the correct adapter loaded, the account kept the same authentication ID, and the AMXX log has no storage errors. Use the [storage guide](/configuration/storage/) to read connection failures. Avoid manually removing or changing database rows as part of this exercise.

The [CA Gag join handler](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L242-L249) requests a record by authentication ID. The [SQLite adapter](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma) writes and loads it asynchronously, so a saved or removed message in the game and a completed SQL operation are different checkpoints.
