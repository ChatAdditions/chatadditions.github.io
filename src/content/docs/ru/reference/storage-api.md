---
title: API адаптеров CA Storage
description: Асинхронные нативы хранилища и семантика колбэков адаптеров ChatAdditions.
---

[Публичный include](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI.inc) объявляет единый контракт для выбранного адаптера. Загружайте только один адаптер. Это низкоуровневый интерфейс хранения: чтобы выдать или снять ограничение в игре, используйте [API CA Gag](/ru/reference/ca-gag-api/). Таблицы и драйверы перечислены в [справочнике по хранилищам](/ru/reference/gag-storage/).

## Нативы

```pawn
native CA_Storage_Save(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[], const expireAt, const flags)
native CA_Storage_Load(const authID[])
native CA_Storage_Remove(const authID[])
```

| Натив | Аргументы и действие |
| --- | --- |
| `CA_Storage_Save` | `name`, `authID`, `IP` — данные игрока; `reason` — причина; `adminName`, `adminAuthID`, `adminIP` — данные администратора; `expireAt` — время окончания в секундах Unix; `flags` — маска каналов CA Gag. Запрашивает сохранение. Некоторые поля могут не храниться в базе адаптера, например у GameCMS. |
| `CA_Storage_Load` | `authID` — идентификатор авторизованного игрока, не слот, ник или временный user ID. Запрашивает действующую запись. |
| `CA_Storage_Remove` | `authID` — идентификатор авторизованного игрока. Запрашивает удаление; сам по себе не сбрасывает состояние подключённого игрока в игре. |

Нативы не возвращают синхронный статус операции. См. [общие обработчики](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc). У вызова нет ID запроса, колбэка ошибок или гарантированного колбэка завершения.

## Форварды

```pawn
forward CA_Storage_Initialized()
forward CA_Storage_Saved(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[],
    const createdAt, const expireAt, const flags)
forward CA_Storage_Loaded(const name[], const authID[], const IP[], const reason[],
    const adminName[], const adminAuthID[], const adminIP[],
    const createdAt, const expireAt, const flags)
forward CA_Storage_Removed()
```

| Форвард | Когда вызывается |
| --- | --- |
| `CA_Storage_Initialized` | Адаптер завершил запросы инициализации. При неудачном подключении уведомление не отправляется. |
| `CA_Storage_Saved` | Адаптер возвращает прочитанную после записи логическую запись. |
| `CA_Storage_Loaded` | Найдена действующая запись; если совпадений нет или запрос завершился с ошибкой, колбэка **не будет**. Он может прийти уже после отключения игрока. Не используйте ранее сохранённый слот для сопоставления ответа. |
| `CA_Storage_Removed` | Запрос удаления завершён без ошибки SQL. Нет ID игрока или числа удалённых строк; уведомление не доказывает, что запись существовала. |

Порядок аргументов у Saved и Loaded одинаков. `createdAt` и `expireAt` — метки времени Unix в секундах, `flags` — приведённая к формату CA Gag маска каналов. Состав данных зависит от схемы: [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma) может брать часть значений у подключённых клиентов вместо чтения их из таблицы. В общей реализации форварды зарегистрированы с `ET_IGNORE`: возвращаемое значение не отменяет операцию.

## Доступность и особенности реализации

- Endpoint регистрирует внутренний `CA_Storage_IsInitialized`, но публичный include его не объявляет. Это не переносимый API: например, [адаптер SQLite](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma) вызывает форвард инициализации, не устанавливая флаг endpoint.
- [CSBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma), [GameCMS](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma) и [PGBans](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma) могут ставить часть запросов в очередь до инициализации. Это очередь в памяти, а не гарантия доставки. См. [как работает хранилище](/ru/concepts/gag-storage/).
