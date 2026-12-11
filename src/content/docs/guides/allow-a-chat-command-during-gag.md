---
title: "Allow a chat command through CA Gag"
description: "Keep a specific chat command available to gagged players without reopening all text chat."
---

Add a literal message to CA Gag's whitelist when a utility command must remain usable during a text restriction. Confirm the receiving plugin consumes that command rather than posting it as chat.

1. Back up `addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_chat_whitelist_cmds.cfg`.
2. Add one entry, for example `ca_gag_add_chat_whitelist_cmd "/rs"` for an installed score-reset command. The sample config already includes this example; don't add it twice.
3. Run `ca_gag_reload_config` in the server console. Apply a text gag to a test player.
4. Test three inputs: `/rs` should reach its handler; ordinary text should remain blocked; `/rs extra` should not inherit the exception. Test both public and team chat if your handler supports both.

The entry matches the whole message, case-sensitively. It neither grants permissions in the receiving plugin nor exempts the player from other chat policies. If observers see the raw command when you expected a private action, remove the exception until the intended handler is installed and tested. To remove an exception, delete its entry and reload; the reload rebuilds the whitelist from disk.

## Upstream sources

- [Bundled whitelist file](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_chat_whitelist_cmds.cfg)
- [Exact-match rule](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1328-L1383)
- [Configuration reload](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1515-L1537)
