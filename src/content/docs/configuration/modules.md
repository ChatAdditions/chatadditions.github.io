---
title: Module load order
description: Enable ChatAdditions modules, choose one storage plugin, and order the chat manager correctly.
---

Edit [`amxmodx/configs/plugins-ChatAdditions.ini`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/master/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini) from your release. Lines starting with `;` are disabled.

1. Keep the core above every ChatAdditions add-on.
2. Enable **exactly one** [storage plugin](/configuration/storage/).
3. Enable optional modules only where you need them.
4. Put your chat manager **below** ChatAdditions. Otherwise, a chat manager can handle a text message before ChatAdditions sees it and a gag may not block it.

The bundled list uses paths such as `ChatAdditions/ChatAdditions_Core.amxx` and `ChatAdditions/Storage/CA_Storage_SQLite.amxx`. It also puts any plugin handling admin chat commands below CA Gag.

## Example load order

This is a historical configuration example, not a list of files guaranteed to ship with every release. Match filenames and enabled modules against your archive.

```ini
 ; Core plugin for controlling various types of chats.
ChatAdditions_Core.amxx     debug

 ; Choosing where to store your Gag's (disable unused)
 ; IMPORTANT: you must leave ONLY ONE plugin.
CA_Storage_SQLite.amxx      debug ; SQLite storage
; CA_Storage_CSBans.amxx      debug ; CSBans (MySQL) storage
; CA_Storage_GameCMS.amxx     debug ; GameCMS (MySQL) storage

 ; Addons
CA_Mute.amxx                debug ; Individual customizing of player audibility
CA_Addon_DeathMute.amxx     debug ; Alive players do not hear dead players after 5 seconds of death
CA_Gag.amxx                 debug ; Managing player chats for admin

 ; IMPORTANT: Place the chat manager that you are using, lower in the plugin list than ChatAdditions (such as Chat RBS plugins, Lite Translit, Colored Translit etc)
 ; Most chat managers are unable to properly handle text chat on the server
 ;  for this reason, client messages may not be blocked by this system.
 ;  Therefore, it is necessary to put your chat manager plugin below, in order to avoid problems with chat blocking.
; chat_rbs.amxx
; crx_chatmanager.amxx
; lite_translit.amxx
; colored_translit.amxx
```

You normally do not need to turn on `sqlite` or `mysql` manually in `amxmodx/configs/modules.ini`: the storage plugin requests the driver it uses. After a map change, check `amxx plugins` and test text restrictions with your chat manager enabled.

[History: original wiki page](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/Configuring-plugins.md).
