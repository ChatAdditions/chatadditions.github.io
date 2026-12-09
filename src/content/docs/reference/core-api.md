---
title: ChatAdditions Core API
description: Natives and forwards for shared logging, chat commands, voice routing, and name changes.
---

Include [`<ChatAdditions>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc); it requires the `ChatAdditions_Core` library. Load the core before add-ons. This reference follows the [core implementation](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma) at the pinned revision, not just comments in the header.

## Natives

```pawn
native bool: CA_Log(logLevel_s: level, const message[], any:...)
native bool: CA_PlayerHasBlockedPlayer(const receiver, const sender)
```

| Native | Arguments and result |
| --- | --- |
| [`CA_Log`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L292-L337) | `level` is a `logLevel_s` value, `message` is a format string, and the remaining arguments supply its values. Returns false if the configured level filters the message. True means the message went through the logging path, not that a file write is confirmed. |
| [`CA_PlayerHasBlockedPlayer`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L339-L369) | `receiver` is the listener's slot; `sender` is the speaker's. Returns whether the receiver's client voice-ban mask includes the sender. Returns false for an out-of-range slot. This is directional and does not report CA Mute's own state, CA Gag, or the final voice routing decision. Pass connected slots. |

## Forwards

```pawn
forward CA_Client_Say(index, const bool: isTeamMessage, const message[])
forward CA_Client_Voice(const listener, const sender)
forward CA_Client_ChangeName(const id, const newName[])
```

| Forward | When it runs and what it receives |
| --- | --- |
| [`CA_Client_Say`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L225-L235) | Before the core allows its `say` or `say_team` command to continue. `index` is the sender slot, `isTeamMessage` distinguishes team chat, and `message` is the text read by the core with the outer quotes removed. It does not intercept every plugin-generated message. |
| [`CA_Client_Voice`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L237-L253) | Before an eligible engine voice-listening update for one `listener` and one `sender`. The core skips self-pairs, disconnected clients, and receivers who have not enabled voice in the mod. This is not a one-time microphone-start event. Returning continue does not force the pair to hear each other. |
| [`CA_Client_ChangeName`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L256-L272) | On a client user-info update where the new name differs. `id` is the client slot and `newName` is the proposed name. When blocked, the core writes the old name back. |

Return `CA_CONTINUE` (0) for no objection or `CA_SUPERCEDE` (1) to block. At this revision the core checks **exactly** `CA_SUPERCEDE`, despite the header saying “or higher”. Do not depend on other return values.

## Public constants

- `logLevel_Off` = 0, `logLevel_Info` = 1, `logLevel_Warning` = 2, `logLevel_Debug` = 3. Use a message level (Info, Warning, Debug) for logging; Off is a threshold.
- `CA_MAX_MESSAGE_SIZE` = 188 cells including the string terminator in the core buffer.
- `CA_VERSION` is a build-time macro. It is not a runtime query for another loaded plugin's version.

CA Mute and the add-ons consume the core hooks; they do not have independent native/forward contracts at this revision. See [the core and logging guide](/configuration/core/) and [the CA Gag API](/reference/ca-gag-api/).
