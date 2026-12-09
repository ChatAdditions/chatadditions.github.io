---
title: Diagnose gag storage problems
description: Find out why a restriction disappears after a reconnect or a map change.
---

Start with a disposable account and a short gag on a private server. The aim is to trace where persistence fails, not to edit a production database until the symptom goes away.

## Separate the symptoms

| Symptom | First thing to check |
| --- | --- |
| The gag does not work before the player reconnects | Check admin access, target immunity, the selected channel flag and [chat-manager load order](/configuration/modules/). |
| The gag works until the player leaves but disappears on return | Confirm it has not expired, the account has the same authentication ID, exactly one provider is running and the log shows no save/load failure. |
| CSBans, GameCMS or PGBans cannot connect | Check host reachability, the account and database name in the enabled adapter's config. Confirm that the binary itself loaded. |
| MySQL connects but GameCMS does not show the gag | Check that the selected database belongs to the panel, that the adapter can access its tables, and that it finds the expected game server by IP and port. The existence of `comms` alone does not confirm the integration. |
| A removed gag returns after reconnecting | Look for a failed removal in the log. Remote adapters may decline to issue a removal before initialization. |

## Collect minimal diagnostics

1. Record the AMX Mod X and ChatAdditions versions, `amxx plugins` output, and selected adapter.
2. Note the time you applied, reconnected, and removed the test gag. Match those times against [ChatAdditions logging](/configuration/core/). Increase verbosity for a short test if needed, then restore it.
3. If you need to inspect a table, use a copy and compare the table and fields with the [storage reference](/reference/gag-storage/). Do not alter live rows or disable immunity for existing players as a diagnostic.
4. Redact addresses, authentication IDs, player names, reasons, credentials and SQL containing player data before filing a public report. Preserve the error code, stage and adapter name.

See the [persistence exercise](/tutorials/verify-gag-persistence/) and the [startup queue explanation](/concepts/gag-storage/).
