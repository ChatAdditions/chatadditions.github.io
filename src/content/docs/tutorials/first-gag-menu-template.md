---
title: "Add your first gag menu preset"
description: "Add a temporary voice-only preset, inspect it in the server console, and verify it with two clients."
---

In this exercise, add a reusable five-minute voice-only rule named **Mic check**. Use a test server, your moderator account, and a second client. Put both clients on the same team; verify text and voice work before adding the restriction.

Open `addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg` and add:

```ini
ca_gag_add_reason "Mic check" "c" "5i"
```

In the server console, run `ca_gag_reload_config`, then `ca_gag_show_templates`. Find one **Mic check** row and verify its `c` flag and five-minute duration. The suffix `i` means minutes in the **template**; it is not the syntax of manual `amx_gag`, whose duration is already specified in minutes.

As the moderator, open `/gag`, select the second client, and use **Mic check**. On the second client, send a text message and speak. Text should still arrive, but your moderator client should not hear the voice. If the opposite happens, recheck the selected flags and isolate other chat addons.

Remove the test gag through the moderation menu. Delete the temporary template and reload again to leave the test server as you found it. See [CA Gag commands and settings](/reference/ca-gag/) when defining production reasons.

## Upstream sources

- [Original reason presets](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg)
- [Binding the template fields](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1236-L1268)
- [CA Gag chat and voice handling](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1349-L1383)
