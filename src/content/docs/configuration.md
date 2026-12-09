---
title: Modules and configuration
description: Choose the ChatAdditions modules and storage needed for your moderation workflow.
---

## Choose the modules

ChatAdditions consists of a core and optional modules. Use the load-order file bundled with your release as the starting point. Enable only the modules that fit your server. For the available plugin list and ordering, see [Module load order](/configuration/modules/).

CA_Gag applies chat restrictions. Its templates can store preset reasons, punishment durations, and restriction types. Test a new policy with a non-admin account and separately with an account that should be immune.

## Choose a storage backend

The project lists storage integrations including SQLite, MySQL, CSBans, and GameCMS. Check your release for the exact module and configuration: support differs by version. Keep a backup before changing backends; do not assume moderation history carries over automatically.

## Check the result

- Run `amxx plugins` to see which modules loaded.
- On a private test server, check that the intended channels are restricted and unrelated channels still work.
- Check server logs if a module cannot start or connect to its storage.

## Next steps

- [Try your first chat restriction](/tutorials/first-gag/)
- [How the pieces fit together](/concepts/chatadditions-layers/)
- [Module load order](/configuration/modules/)
- [Core and logging](/configuration/core/)
- [Choose a storage backend](/configuration/storage/)
- [CA Gag commands and settings](/reference/ca-gag/)

The [historical Wiki archive](https://github.com/ChatAdditions/chatadditions.github.io/tree/master/archive/chatadditions-wiki) preserves the original articles and their Git history.
