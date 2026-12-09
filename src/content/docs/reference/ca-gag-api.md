---
title: CA Gag plugin API
description: Apply, inspect, and remove chat restrictions from another Pawn plugin.
---

Include [`<CA_GAG_API>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_GAG_API.inc) and load `CA_Gag.amxx` with its storage provider. Use the CA Gag API rather than writing to the database when you want to affect a player in the running game. For `CA_CONTINUE` and `CA_SUPERCEDE`, include [`<ChatAdditions>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc).

## Natives

```pawn
native bool: ca_set_user_gag(const index, const reason[], const minutes, const gag_flags_s: flags)
native bool: ca_get_user_gag(const index, reason[], &minutes, &gag_flags_s: flags)
native bool: ca_has_user_gag(const index)
native bool: ca_remove_user_gag(const target, admin = 0)
```

| Native | Arguments and result |
| --- | --- |
| [`ca_set_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1808-L1823) | `index`: connected target; `reason`: text; `minutes`: integer duration; `flags`: channel mask. Runs as the server. True means the game-side save path proceeded; the database write is asynchronous. False means the save was vetoed. |
| [`ca_get_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1825-L1840) | Looks up the current in-memory flag state by `index`. True writes the reason, original duration in whole minutes (not time remaining), and flags. False leaves the outputs untouched. The native has no buffer-length argument; allocate at least `MAX_REASON_LEN` cells for `reason`. |
| [`ca_has_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1842-L1849) | True when the current in-memory mask for `index` is nonzero. No database lookup. |
| [`ca_remove_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1851-L1866) | `target`: connected target; `admin`: connected admin slot or 0 for the server. False if no gag is present or removal was vetoed. True means the game-side removal proceeded and requested database deletion, not that the database confirmed it. |

Check the slots before calling. The header advertises validation for invalid or disconnected clients, but this revision's handlers do not consistently implement it. Menu access and immunity checks are not a permission boundary for callers of these natives; enforce your own policy in the calling plugin.

## Forwards

```pawn
forward CA_gag_setted(const target, name[], authID[], IP[],
    adminName[], adminAuthID[], adminIP[], reason[], time, gag_flags_s: flags, expireAt)
forward CA_gag_removed(const target, reason[], minutes, gag_flags_s: flags)
```

- [`CA_gag_setted`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1660-L1698) runs before the storage save request. `target` is the slot; the next six strings identify the target and admin by name, authentication ID, and IP. `reason` is the restriction text, `time` is the duration in **seconds**, `flags` is the mask, and `expireAt` is a Unix timestamp. It is not a notification that persistence succeeded.
- [`CA_gag_removed`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1707-L1734) runs before the removal. `target` is the slot, `reason` and `flags` describe the existing gag, and `minutes` is passed as **seconds** despite the parameter name.

Return `CA_CONTINUE` to leave the operation alone or exactly `CA_SUPERCEDE` to veto the path. Do not treat a save veto as a transaction rollback: the current implementation copies temporary data before calling the forward.

## Channel flags and data

| Constant | Value | Channel |
| --- | --- | --- |
| `gagFlag_Removed` | 0 | No flags; use the removal native to remove a gag. |
| `gagFlag_Say` | 1 | Public text (`a`). |
| `gagFlag_SayTeam` | 2 | Team text (`b`). |
| `gagFlag_Voice` | 4 | Voice (`c`). |

Combine flags with bitwise OR. The header also exposes compile-time stocks `flags_to_bit` and `bits_to_flags` for `abc` strings, `MAX_REASON_LEN` (128), `MAX_WHITELIST_CMD_LEN` (32), and the `reason_s`/`gagData_s` array layouts. The layouts and `GagData_*` helper stocks are shared source representation, not a way to access the running plugin's private state.

See [server commands and settings](/reference/ca-gag/) and the [storage adapter API](/reference/storage-api/).
