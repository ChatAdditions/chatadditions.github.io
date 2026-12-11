---
title: "Require a rank or kill count for chat"
description: "Configure a minimum number of kills or level and verify text and voice access separately."
---

Use CA Rank Restrictions to gate what players can send, not what they can receive. Choose one mode for the server: level or kills. The two channels have independent thresholds.

## Allow text after 3 kills and voice after 10

On a test server with the CSX module enabled, enable the Rank Restrictions addon in your [module list](/configuration/modules/). In `CA_Addon_RankRestrictions.cfg`, set:

```ini
ca_rankrestrictions_type "2"
ca_rankrestrictions_type_kills "1"
ca_rankrestrictions_type_level "6"
ca_rankrestrictions_min_kills_text_chat "3"
ca_rankrestrictions_min_kills_voice_chat "10"
ca_rankrestrictions_steam_immunity "0"
```

The example points both selectors at CSX: in the checked source, the refresh reads **both** providers regardless of mode. Do not leave an unused selector pointing to a native you do not have. In level mode (`1`), use the matching level provider and test its ordering: CSX returns a rank position rather than an experience level. Type `0` disables the gate.

## Verify the boundaries

Use a non-immune test client and another client as the observer. Check both channels below 3 kills, then again at 3 and 10; wait for statistics to reach the provider and allow for the addon's 30-second refresh. Below the threshold, the text hook can notify the sender; the voice hook deliberately does not. Repeat with an account that has the configured immunity flag. If everyone is unexpectedly blocked, restore the previous settings or disable the addon while you verify both statistics providers and inspect AMXX logs.

## Upstream sources

- [Bundled config](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Addon_RankRestrictions.cfg)
- [CA Rank Restrictions by steelzzz](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_RankRestrictions.sma#L170-L335)
