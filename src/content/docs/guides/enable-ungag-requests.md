---
title: "Let gagged players request a review"
description: "Configure /sorry, verify staff notifications, and keep the request separate from actually removing a gag."
---

CA Addon Request UnGag gives a gagged player a short way to contact staff. The command does not cancel the gag, create a ticket, or queue a message for offline administrators.

## Configure and verify

1. On a test server, enable `CA_Addon_RequestUnGag.amxx` above CA Gag in the [module list](/configuration/modules/). Ensure a staff test account has a flag from `ca_gag_access_flags` or `ca_gag_access_flags_high`.
2. In `CA_Addon_RequestUnGag.cfg`, set `ca_requestungag_cmd "/sorry"` and `ca_requestungag_delay "40.0"`. Change the map.
3. Apply a gag to an ordinary test player. Type the exact command, without arguments or extra words. Staff should see the request and its server user ID; the test player should see confirmation. Verify that ordinary observers do not see the request and that the gag is still active.
4. Repeat immediately: the sender should see the remaining cooldown. Try it without a gag: the addon should explicitly reject the request.

If the command is blocked before the addon handles it, check competing chat hooks and [module order](/configuration/modules/). If the player gets confirmation but staff see nothing, test with a connected, eligible human staff member other than the requester; confirmation alone does not mean someone received it.

## Upstream sources

- [Request UnGag by steelzzz](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_RequestUnGag.sma#L31-L98)
- [Bundled module order](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini)
