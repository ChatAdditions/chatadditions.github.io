---
title: CA Gag commands and settings
description: Use CA Gag moderation commands, configure presets, and set administrator access.
---

## Player and administrator commands

Type `/gag` in public or team chat. The aliases `!gag`, `.gag`, `?gag`, `gag`, and `\gag` also work. Add part of the name to filter the list: `/gag me` matches both `megaPlayer` and `megaNoob`. From the client console, open the menu with `amx_gagmenu`.

Manual syntax: `amx_gag [nickname | STEAM_ID | userID | IP] <reason> <time> <flags>`. For `amx_gag`, duration is in **minutes**. Flags: `a` is public text chat, `b` is team text chat, and `c` is voice chat.

With the shipped `ca_gag_common_chat_block "1"`, flag `a` blocks **both** text chats. Set `ca_gag_common_chat_block "0"` if you want `a` to cover only public chat and `b` to cover team chat. [Upstream configuration](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg#L74-L79).

```text
amx_gag "Player" "Spam" "60" "ac"
```

This restricts voice for one hour. It blocks only public text chat with `ca_gag_common_chat_block "0"`, or both text channels with `1`.

![In-game chat confirms a gag with a custom reason](/media/gag-custom-reason.webp)

Frame from the original in-game demo.

## Templates in the server console

- `ca_gag_add_reason <reason> [flags] [time]` defines a template with a reason, flags, and duration.
- `ca_gag_show_templates` lists the loaded templates.
- `ca_gag_reload_config` reloads the configuration.

```text
ca_gag_add_reason "Spam" "abc" "10i"
```
This template restricts all three channels for ten minutes. For persistent configuration, add the command to [`ca_gag_reasons.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg).

## Console variables

Settings live in `amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg`. Template time units are `1` (second), `1i` (minute), `1h` (hour), `1d` (day), `1w` (week), `1m` (month), and `1y` (year).

| Variable | Default | Purpose |
| --- | --- | --- |
| `ca_gag_times` | `1i, 5i, 10i, 30i, 1h, 1d, 1w, 1m` | Menu durations. Reload the config or change the map after editing. |
| `ca_gag_immunity_flags` | `a` | Protects players from ordinary administrators. |
| `ca_gag_access_flags` | `c` | Lets ordinary administrators restrict ordinary players and protects them from one another. |
| `ca_gag_access_flags_own_reason` | `d` | Allows custom reasons. |
| `ca_gag_access_flags_own_time` | `e` | Allows custom durations. |
| `ca_gag_access_flags_high` | `l` | Grants senior access, including moderation of immune players and other administrators. |
| `ca_gag_remove_only_own_gag` | `1` | Limits removal to one's own restrictions; senior admins can remove any. |
| `ca_gag_sound_ok` | `buttons/blip2.wav` | Success sound. Leave it empty to silence it. |
| `ca_gag_sound_error` | `buttons/button2.wav` | Error sound. Leave it empty to silence it. |
| `ca_gag_block_nickname_change` | `1` | Blocks nickname changes for restricted players. |
| `ca_gag_block_admin_chat` | `1` | Blocks admin chat commands such as `amx_csay`. |

Sounds are precached at map startup. Change the map after editing them.

Compare defaults with [`CA_Gag.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg).

[History: original wiki page](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5-CA-Gag.md).

For plugin integrations, see the [CA Gag Pawn API](/reference/ca-gag-api/).
