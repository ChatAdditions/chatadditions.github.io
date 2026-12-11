---
title: "Client voice blocks are not server gags"
description: "Understand why the same speaker can be audible to one player and silent to another without a server gag."
---

Consider three players: Ada speaks; Boris and Clara listen. If Boris blocks Ada in the game client, Clara may still hear Ada. A voice gag against Ada instead makes the gag rule object to Ada as a sender, not to one particular receiver.

| Question | Appropriate check |
| --- | --- |
| Did Boris block Ada in the game client's voice list? | `CA_PlayerHasBlockedPlayer(boris, ada)` with connected slots. It reads the receiver's reported voice-ban mask. |
| Did Boris also mute Ada in the CA Mute menu? | Inspect the [CA Mute menu](/reference/personal-mute-menu/); the client-mask native does not include that addon's own rules. A plus alone can represent either layer. |
| Is Ada under a server gag? | Inspect CA Gag and confirm its voice flag. A text-only gag does not explain missing microphone audio. |
| Can Clara hear Ada right now? | Run an actual voice check. Game rules, client settings, and other addons may still prevent routing. |

This also explains an apparent contradiction: `CA_PlayerHasBlockedPlayer` can return false for a pair that still cannot hear each other. It's a query about one layer, not a way to calculate the engine's final decision. Implement your own rule using the [Core API](/reference/core-api/) without treating that result as a global permission.

## Upstream sources

- [Client voice commands and hook](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L237-L289)
- [Querying the receiver’s mask](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L339-L369)
- [CA Mute integrates the game block into its menu](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L117-L168)
- [CA Gag checks the speaking player’s gag flags](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1349-L1359)
