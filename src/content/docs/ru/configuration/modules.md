---
title: Порядок загрузки модулей
description: Настройте модули ChatAdditions, оставьте одно хранилище и правильно разместите чат-менеджер.
---

Откройте [`amxmodx/configs/plugins-ChatAdditions.ini`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/master/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini) из своего релиза. Строки с `;` в начале отключены.

1. Оставьте ядро выше всех дополнений ChatAdditions.
2. Включите **ровно один** [плагин хранилища](/ru/configuration/storage/).
3. Включите только нужные серверу дополнения.
4. Поставьте чат-менеджер **ниже** ChatAdditions. Иначе он может обработать сообщение раньше ChatAdditions, и ограничение на текстовый чат не сработает.

В поставляемом списке используются пути вида `ChatAdditions/ChatAdditions_Core.amxx` и `ChatAdditions/Storage/CA_Storage_SQLite.amxx`. Плагины, которые перехватывают команды админ-чата, тоже ставьте ниже CA Gag.

## Пример порядка загрузки

Это пример из прежней вики, а не гарантированный список файлов любого релиза. Сверьте имена файлов и набор модулей со своим архивом.

```ini
 ; Ядро системы для контроля различных типов чатов.
ChatAdditions_Core.amxx     debug

 ; Выбор места хранилища Gag'ов (отключите не используемые)
 ; ВАЖНО: вы должны оставить ТОЛЬКО ОДИН плагин.
CA_Storage_SQLite.amxx      debug ; SQLite хранилище
; CA_Storage_CSBans.amxx      debug ; CSBans (MySQL) хранилище
; CA_Storage_GameCMS.amxx     debug ; GameCMS (MySQL) хранилище

 ; Дополнения
CA_Mute.amxx                debug ; Индивидуальная настройка слышимости игроков
CA_Addon_DeathMute.amxx     debug ; Живые игроки не слышат мёртвых после 5 cекунд с момента смерти
CA_Gag.amxx                 debug ; Упрвление чатами игроков для админа

 ; ВАЖНО: Расположите используемый вами чат-менеджер ниже (Chat RBS plugins, Lite Translit, Colored Translit и т.д)
 ; Большинство чат-менеджеров не умеют правильно обрабатывать текстовый чат на сервере
 ;  по этой причине клиентские сообщения могут не блокироваться системой.
 ;  Необходимо поместить плагин чат-менеджмента ниже, во избежание проблем с блокировкой чата.
; chat_rbs.amxx
; crx_chatmanager.amxx
; lite_translit.amxx
; colored_translit.amxx
```

Обычно вручную включать `sqlite` или `mysql` в `amxmodx/configs/modules.ini` не нужно: плагин хранилища запрашивает нужный драйвер. После смены карты выполните `amxx plugins` и проверьте текстовые ограничения вместе с чат-менеджером.

[История: исходная страница вики](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9A%D0%BE%D0%BD%D1%84%D0%B8%D0%B3%D1%83%D1%80%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D0%BD%D0%B0%D0%B1%D0%BE%D1%80%D0%B0-%D0%BF%D0%BB%D0%B0%D0%B3%D0%B8%D0%BD%D0%BE%D0%B2.md).
