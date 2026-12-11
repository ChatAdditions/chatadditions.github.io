---
title: "Give moderators only the gag permissions they need"
description: "Set up ordinary and senior gag moderators and test gag ownership with the minimum required flags."
---

Set up separate test accounts for two ordinary moderators, one senior moderator, and one ordinary player. In `CA_Gag.cfg`, retain the default division: `ca_gag_access_flags "c"`, `ca_gag_access_flags_high "l"`, and `ca_gag_remove_only_own_gag "1"`. Verify existing AMXX permissions before reusing flags: changing the account's flags can grant unrelated commands elsewhere.

| Test | Expected |
| --- | --- |
| Ordinary moderator opens `amx_gagmenu` and gags an ordinary player. | The menu is available and the restriction applies. |
| A second ordinary moderator opens that restriction. | The second moderator cannot remove the first moderator's gag. |
| The ordinary moderator targets another moderator or a player with `ca_gag_immunity_flags`. | The target is protected. |
| Senior moderator reviews the first restriction. | The senior moderator can remove it and bypasses the normal target-immunity rule. |
| Ordinary moderator attempts the direct `amx_gag` console command. | Direct command access is reserved for the high-access flags. |

Access to enter a custom reason or time has separate flags. After changing access flags, change the map before running this matrix; command registration reads flags during initialization. Keep your server console available so you can restore the old config if you lock yourself out. See the [complete setting list](/reference/ca-gag/).

## Upstream sources

- [Command permission registration](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L104-L132)
- [Removal ownership](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L831-L852)
- [Target immunity](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1609-L1633)
