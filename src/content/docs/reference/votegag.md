---
title: "VoteGAG commands and thresholds"
description: "Look up VoteGAG entry points, vote timing, threshold calculation, target immunity, and resulting gag."
---

VoteGAG is the player-led voting addon. It applies sanctions through [CA Gag's Pawn API](/reference/ca-gag-api/), rather than holding a separate mute list.

| Item | Checked source |
| --- | --- |
| Entry points | `/votegag` in public or team chat, or `votegag` in the client console. |
| Ineligible targets in the menu | Already gagged players and players with `ADMIN_IMMUNITY`. The initiator is not listed. |
| Voting window | 15 seconds (`CHECK_VOTE_TIME`); the target is not shown a ballot. |
| Threshold | `floatround(g_iPnum * 60 / 100.0)`, using the count collected when the initiator opened the target menu. This count includes the target; it is not the number of submitted ballots. |
| After a completed vote | Two minutes before another vote (`REPEAT_VOTE_MIN`), shared by the server, not separately per initiator. |
| Successful result | Three-minute gag attempt covering public text, team text, and voice if the target slot is connected. |

For a menu snapshot of five players, the required yes count is three, even though only four players can be offered ballots. A departing yes voter is deducted; the original denominator is not recalculated. The current implementation checks a client slot at completion, not a retained authentication ID, and does not check the gag native's return value before showing a success message. Verify the actual gag before relying on an announcement for moderation records.

The thresholds are source constants, not cvars. To change one, rebuild this addon and change the map.

## Upstream sources

- [VoteGAG by Sergey Shorokhov, based on neygomon’s UCC plugin](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_VoteGag.sma#L1-L53)
- [Voting and result](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_VoteGag.sma#L93-L203)
