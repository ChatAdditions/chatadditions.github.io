---
title: Выбор хранилища
description: Настройте SQLite, CSBans или GameCMS и разберите ошибки подключения.
---

Включите ровно одно хранилище в [списке модулей](/ru/configuration/modules/).

## SQLite

SQLite создаёт базу `amxmodx/data/sqlite3/ChatAdditions.sq3` на сервере. Отдельный сервер БД и настройки подключения не нужны. Выдавайте и снимайте ограничения через меню или команды. Если нужно посмотреть файл в SQLite-утилите, откройте резервную копию, а не изменяйте рабочую базу плагина.

## MySQL

Для CSBans и GameCMS укажите реквизиты существующей базы. `ca_storage_dbname` — это **имя базы**, не таблицы. Плагин создаёт нужную таблицу в этой базе, если её ещё нет и у пользователя достаточно прав. Не используйте MySQL-аккаунт `root` для игрового сервера; ограничьте права выделенного аккаунта нужной базой.
 В текущих исходниках для CSBans это `chatadditions_gags`, а для GameCMS — `comms`.

- [`CA_Storage_CSBans.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_CSBans.cfg)
- [`CA_Storage_GameCMS.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_GameCMS.cfg)

```ini
ca_storage_host "127.0.0.1"
ca_storage_user "chatadditions"
ca_storage_pass "<your_password>"
ca_storage_dbname "<your_database_name>"
```

С внешней панелью CSBans или GameCMS используйте предназначенный для неё адаптер. При смене бэкенда сначала сделайте резервную копию: история не переносится автоматически.

### Что искать в журнале

Если подключение запаздывает при смене карты, плагины CSBans и GameCMS ставят чтение и запись ограничений в очередь. После подключения они читают ограничения для игроков, которые уже успели войти, и отправляют отложенные записи:

```text
Loaded 12 queue gags from DB (slow DB connection issue)
Saved 2 queue gags to DB (slow DB connection issue)
```

Если видите `SQL: connection failed [2003]`, проверьте адрес, доступность MySQL с игрового сервера и параметры доступа. Код 2003 означает, что клиент не смог подключиться к серверу; см. [объяснение MySQL](https://dev.mysql.com/doc/refman/8.4/en/can-not-connect-to-server.html).

[История: исходная страница вики](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9A%D0%BE%D0%BD%D1%84%D0%B8%D0%B3%D1%83%D1%80%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D1%85%D1%80%D0%B0%D0%BD%D0%B8%D0%BB%D0%B8%D1%89%D0%B0-%28%D0%B1%D0%B0%D0%B7%D1%8B-%D0%B4%D0%B0%D0%BD%D0%BD%D1%8B%D1%85%29.md).
