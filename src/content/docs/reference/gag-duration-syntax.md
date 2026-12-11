---
title: "Duration units in CA Gag"
description: "Compare minutes in the command and Pawn API with composite duration strings used by menu presets."
---

| Where you specify time | Format | Equivalent 90 minutes |
| --- | --- | --- |
| `amx_gag` | Numeric minutes. | `90` |
| `ca_set_user_gag` | Numeric minutes. | `90` |
| `ca_gag_times` menu values | Comma-separated duration strings. | `1h30i` as one entry |
| `ca_gag_add_reason` template time | One duration string. | `"1h30i"` |

In a duration string, the supported lowercase suffixes are `i` (minute), `h` (hour), `d` (day), `w` (week), `m` (30 days), and `y` (365 days). Unqualified trailing digits add seconds. These are elapsed durations, not calendar arithmetic.

The parser is permissive: unrecognized characters are ignored instead of raising a validation error. Do not copy times written for a different tool. For example, `10m` is **300 days**, not 10 minutes. Use `10i`, reload the config, and run `ca_gag_show_templates` to confirm reason-template durations before testing them on a live server.

## Upstream sources

- [Duration parser in ChatAdditions.inc](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc#L64-L116)
- [CA Gag console command](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1169-L1235)
- [CA Gag native adapter](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1808-L1822)
