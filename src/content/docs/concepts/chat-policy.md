---
title: Why chat policy depends on order and scope
description: Separate the scope of a chat restriction from when a plugin can still enforce it.
---

When a player says “mute is broken,” ask **which listener**, **which speaker**, **which channel**, and **when**. Those questions describe different parts of the policy.

## Scope

CA Mute is a listener's choice: other listeners can still hear the speaker. CA Gag is an administrator's rule for selected channels, not a setting local to the administrator. Public text, team text and voice are separate. A test that confirms one channel is blocked says nothing about another.

## Timing

A plugin can stop a chat command while another chat manager has not yet handled and redistributed it. If that manager took the command first, a later check cannot recall a message already sent. The [bundled load order](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini) therefore puts chat managers and custom admin-chat plugins below ChatAdditions. Correct order alone is not a compatibility guarantee for every third-party plugin; observe the actual result.

## Persistence

Scope answers which message gets blocked. [Storage](/concepts/gag-storage/) solves a different problem: whether a still-active restriction can be recovered when the player signs in again with the same authentication ID. If the restriction works until the reconnect, check persistence before rearranging chat managers.

See the [mute-versus-gag exercise](/tutorials/compare-mute-and-gag/) and the [CA Gag reference](/reference/ca-gag/).

For a voice rule that depends on when the speaker died, see [Configure and test DeathMute](/guides/configure-deathmute/).
