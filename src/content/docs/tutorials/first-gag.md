---
title: Try your first chat restriction
description: Apply a short test gag and verify which chat channels are restricted.
---

In this tutorial you will block public text chat for one minute, check that team chat still works, and confirm that the restriction expires.

## Before you start

You need [ChatAdditions installed](/install/), a private test server, and two game accounts: a senior CA Gag administrator and an ordinary non-immune player. Run `amxx plugins` in the server console and check that the core, CA Gag, and one storage plugin are running. Leave the default SQLite backend in place for this exercise.

## Apply a one-minute restriction

1. Join with the ordinary account using the name `GagDemo`. Send a message in public and team chat and confirm that the administrator sees both. Put both accounts on the same team to test team chat.
2. In the server console, or as the senior administrator, run:

   ```text
   amx_gag "GagDemo" "Practice" "1" "a"
   ```

   `1` means one minute. `a` restricts public text chat only.
3. Immediately send both messages again. The administrator should not receive the public message, but should still see the team message.
4. After a minute, send another public chat message. It should get through again.

![In-game chat notifications for applying and removing a gag](/media/gag-notifications.webp)

This frame is from the original demo with a different duration and reason. It shows what the notifications look like, not the output of this exact command.

If both messages still get through immediately, check the exact nickname, the target's immunity, and [chat-manager load order](/configuration/modules/). If the client console refuses the command, check senior CA Gag access. Next, try `/gag` and see the [command reference](/reference/ca-gag/) for other channels and durations.
