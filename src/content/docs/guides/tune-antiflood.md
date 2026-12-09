---
title: Tune AntiFlood for text chat
description: Set a chat rate, test repeated messages, and diagnose conflicts with other flood filters.
---

Use CA AntiFlood to reject rapid or repeated text messages without issuing a gag. The checks apply to public and team chat and share the same per-player state; they do not limit voice chat.

## Set up the filter

1. In `addons/amxmodx/configs/plugins-ChatAdditions.ini`, verify that the release's AntiFlood entry (for example, `ChatAdditions/CA_AntiFlood.amxx`) is enabled below the core. Keep a chat manager that intercepts messages [below ChatAdditions](/configuration/modules/).
2. Save your old config. In `addons/amxmodx/configs/plugins/ChatAdditions/CA_AntiFlood.cfg`, set these values as a baseline for testing:

   ```ini
   ca_anti_flood_time "0.75"
   ca_equal_messages "2"
   ```

3. Change the map and check `amxx plugins`. CA AntiFlood attempts to pause stock `antiflood.amxx` if it is loaded; check its state, and avoid stacking a second flood filter unless you deliberately want both rules.

## Verify with two players

Use a test server or a quiet test slot. Put both players on the same team so the observer can see team chat.

| On the test client | Expected with the baseline |
| --- | --- |
| Send two different messages less than 0.75 seconds apart. | The quick message is rejected and the sender gets the AntiFlood warning. A too-fast attempt restarts the wait, so stop typing before retrying. |
| Send the same text three times, waiting a full second between attempts. | The first two are accepted, the third is rejected. Case changes alone do not make a message different. |
| Send a distinct message after the wait, then repeat the previous test. | The distinct accepted message resets the repeat count. |
| Send ordinary text in public chat and immediately follow with different text in team chat. | Switching channels does not reset the timing limit. |
| Try an installed slash command such as `/mute` during a cooldown. | That command is not rate-limited by CA AntiFlood; its own plugin and other rules can still block it. |

## Change one rule at a time

If short conversations are interrupted too often, lower `ca_anti_flood_time`. Setting it to `0.0` disables the timing rule, not the repeat rule. Increase `ca_equal_messages` to allow more consecutive copies.

:::caution[Check the repeat limit on your version]
The shipped config describes `ca_equal_messages "0"` as no limit, but [v1.9.4](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/v1.9.4/cstrike/addons/amxmodx/scripting/CA_AntiFlood.sma) and the [checked development revision](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_AntiFlood.sma) compare the counter against the limit without a zero guard. In those builds, zero rejects the first duplicate. Keep a positive value, or disable CA AntiFlood if neither rule is wanted.
:::

CA AntiFlood skips any message whose first character is `/`; it has no configurable per-command allowlist in these builds. A slash message still subject to a gag is a different case; see [CA Gag](/reference/ca-gag/). If the two-client checks are inconsistent, temporarily test without the chat manager and other filters to isolate which plugin is consuming the message. Restore the saved config and change the map to roll back.
