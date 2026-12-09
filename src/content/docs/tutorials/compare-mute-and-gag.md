---
title: Compare a personal mute and a voice gag
description: Use three test players to see which listeners lose voice under CA Mute and CA Gag.
---

A personal mute changes what one listener hears. An administrator's voice gag restricts the speaker. You will make the difference visible by observing the same speaker from two accounts.

## Set up the experiment

Use a private voice-enabled server running the ChatAdditions core, CA Mute, CA Gag, and one gag storage adapter. Use three human accounts on the same team: **Alice** (a listener), **Bob** (the non-immune speaker, in-game name `VoiceDemo`), and **Chris** (the second listener and senior administrator). Keep all three alive and remove any existing voice restrictions on the test accounts. Start by having Bob speak and let Alice and Chris confirm that both hear him. If you cannot establish that baseline, check the game microphone, voice settings, team rules, and other plugins first.

## Mute only for Alice

1. On Alice's account, type `/mute` in the public chat and select Bob in the menu. Do not select the option to mute everyone.
2. Ask Bob to speak again. Alice should no longer hear Bob; Chris should still hear him. Tell Bob that his microphone still works for the other listener.
3. Wait if the menu reports a cooldown, then select Bob again as Alice to undo the mute. Both listeners should hear him again before you move on.

## Restrict Bob as an administrator

1. In the server console or as Chris, apply a one-minute **voice-only** gag:

   ```text
   amx_gag "VoiceDemo" "Voice comparison" "1" "c"
   ```

2. Have Bob start transmitting again. Alice and Chris should now both stop hearing him. Have Bob send a public text message as a control: the `c` flag is for voice, not text.
3. Wait until it expires or remove the gag as Chris from `amx_gagmenu`. Ask Bob to speak again to verify that both listeners hear him.

| Action | Alice hears Bob | Chris hears Bob |
| --- | --- | --- |
| No restrictions | Yes | Yes |
| Alice mutes Bob | No | Yes |
| Chris applies a voice gag to Bob | No | No |

You can also compare the implementations: [CA Mute](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L243-L257) checks the selected listener–speaker pair, while [CA Gag](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1349) checks the speaker's moderation flags. CA Mute can store player preferences separately; it does not use the gag adapter you select for CA Gag. See the [CA Gag reference](/reference/ca-gag/) for other channels.
