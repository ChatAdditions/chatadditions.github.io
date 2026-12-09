---
title: Справочник по хранилищам гагов
description: Имена плагинов, драйверы, настройки подключения и форматы данных ChatAdditions.
---

**Драйвер** (SQLite или MySQL) отвечает за подключение AMX Mod X к базе. **Адаптер** — плагин ChatAdditions, который знает, где и в каком виде хранить гаги. У CSBans, GameCMS и PGBans один драйвер MySQL, но разные таблицы или форматы записей.

| Адаптер | Драйвер | База или таблица | Где доступен |
| --- | --- | --- | --- |
| [SQLite](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma) | SQLite | Локальный файл `data/sqlite3/ChatAdditions.sq3`, таблица `players_gags` | Включён в списке плагинов из поставки |
| [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma) | MySQL | База из конфига, таблица `chatadditions_gags` | Строка закомментирована в списке плагинов |
| [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma) | MySQL | База из конфига, таблица `comms`; также обращается к `servers` и `admins` | Строка закомментирована в списке плагинов |
| [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma) | MySQL, **не PostgreSQL** | База из конфига, таблица `pgb_comms` | Есть исходник и конфиг, но нет строки в списке по умолчанию. Проверьте наличие собранного плагина в своём релизе. |

Отдельного универсального адаптера MySQL в этом снимке нет. Сверяйтесь со [списком загрузки](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini) и [установленным релизом](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases): наличие исходника или конфига не означает, что адаптер собран в каждом архиве.

## Подключение к MySQL

Меняйте конфиг только выбранного адаптера: [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_CSBans.cfg), [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_GameCMS.cfg) или [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Storage_PGBans.cfg). Файлы лежат в `addons/amxmodx/configs/plugins/ChatAdditions/`.

| Консольная переменная | Назначение |
| --- | --- |
| `ca_storage_host` | Адрес MySQL; в комплектном конфиге для примера указан `127.0.0.1`. |
| `ca_storage_user` | Учётная запись MySQL. Даже если в примере указан `root`, создайте отдельную запись. |
| `ca_storage_pass` | Пароль этой учётной записи. Не публикуйте конфиг, не добавляйте его в общий репозиторий и скрывайте пароль на скриншотах. |
| `ca_storage_dbname` | Имя существующей **базы**, а не таблицы. Имя таблицы определяет адаптер. |

## Поля и форматы

SQLite, CSBans и PGBans записывают имя, AuthID и IP игрока и администратора, причину, начало, окончание и битовую маску каналов. При создании таблицы их код добавляет уникальный индекс по `authid`. SQLite хранит значения в локальной базе AMXX; CSBans и PGBans используют поля даты и времени MySQL и конвертируют метки времени при чтении и записи. Это не бессрочный журнал действий: новая запись с тем же AuthID заменяет или обновляет прежнюю в этих схемах.

У GameCMS своё представление: AuthID и имя игрока, целочисленные начало, окончание и длительность, причина, ID и ник администратора, ID сервера и тип ограничения. Адаптер переводит флаги ChatAdditions в типы GameCMS и обратно. Таблицу GameCMS нельзя просто подставить вместо другой. Имена, IP, AuthID и причины могут идентифицировать людей: ограничивайте доступ к копиям и логам.

## Граница для разработчиков

В [CA_StorageAPI.inc](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI.inc) объявлены `CA_Storage_Save`, `CA_Storage_Load`, `CA_Storage_Remove` и колбэки `CA_Storage_Initialized`, `CA_Storage_Saved`, `CA_Storage_Loaded`, `CA_Storage_Removed`. Штатные адаптеры регистрируют их через [общий include](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc). Это точка расширения исходников: свой адаптер должен соблюдать этот контракт и пройти проверку **вместо**, а не вместе со штатным. Наличие интерфейса не означает поддержки новых СУБД из коробки.

См. [как работает хранилище](/ru/concepts/gag-storage/) и [руководство по настройке и переносу](/ru/configuration/storage/).

Полные сигнатуры и условия вызова см. в [справке Pawn API хранилища](/ru/reference/storage-api/).
