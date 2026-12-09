---
title: How the ChatAdditions modules fit together
description: Understand what the core, moderation rules, personal muting, and storage do.
---

ChatAdditions is a set of AMX Mod X plugins for text and voice moderation. Its modules solve different problems:

| Component | Responsibility |
| --- | --- |
| Core | Gives other modules a common interface for chat rules and logging. Loading the core does not automatically enable every policy. |
| CA Gag | Lets an administrator restrict a player in one or more channels: public text, team text, or voice. |
| CA Mute | Lets an individual listener choose whom not to hear. It is not a server-wide punishment for the speaker. |
| Storage | Records and retrieves CA Gag restrictions. SQLite keeps them locally; MySQL adapters use an external database. |
| Add-ons | Add specific policies, such as voice restrictions for dead players. |

Load order affects who handles a chat command first. If a chat manager already sent a message before CA Gag got control, CA Gag cannot take that message back. Storage addresses a different need: it lets the plugin retrieve an active restriction after a map change, but does not intercept chat.

For example, if Anna mutes Boris in CA Mute, other players can still hear him. If an administrator applies a voice gag to Boris, it is a server moderation rule rather than Anna's personal setting.

See [module load order](/configuration/modules/), [storage choices](/configuration/storage/), and [CA Gag reference](/reference/ca-gag/).
