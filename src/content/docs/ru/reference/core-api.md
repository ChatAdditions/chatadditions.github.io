---
title: API ядра ChatAdditions
description: Нативы и форварды ядра для журнала, текстового и голосового чата и смены имени.
---

Подключите [`<ChatAdditions>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc). Для него нужна библиотека `ChatAdditions_Core`, которую загружают перед дополнениями. Справочник описывает [реализацию ядра](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma) на указанном коммите, а не только комментарии в include.

## Нативы

```pawn
native bool: CA_Log(logLevel_s: level, const message[], any:...)
native bool: CA_PlayerHasBlockedPlayer(const receiver, const sender)
```

| Натив | Аргументы и результат |
| --- | --- |
| [`CA_Log`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L292-L337) | `level` — значение `logLevel_s`, `message` — строка формата, остальные аргументы подставляются в неё. Возвращает false, если сообщение отсеял настроенный уровень. True значит, что сообщение передано механизму журналирования, а не что запись на диск подтверждена. |
| [`CA_PlayerHasBlockedPlayer`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L339-L369) | `receiver` — слот слушателя, `sender` — слот говорящего. Проверяет, включён ли говорящий в клиентскую маску голосовых блокировок слушателя. Возвращает false для слота вне диапазона. Это проверка в одном направлении. Она не читает собственное состояние CA Mute, CA Gag или итоговый маршрут голоса. Передавайте слоты подключённых игроков. |

## Форварды

```pawn
forward CA_Client_Say(index, const bool: isTeamMessage, const message[])
forward CA_Client_Voice(const listener, const sender)
forward CA_Client_ChangeName(const id, const newName[])
```

| Форвард | Когда вызывается и что получает |
| --- | --- |
| [`CA_Client_Say`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L225-L235) | Перед тем как ядро пропустит команду `say` или `say_team`. `index` — слот отправителя, `isTeamMessage` — признак командного чата, `message` — прочитанный ядром текст без внешних кавычек. Это не перехват всех сообщений, которые отправляют плагины. |
| [`CA_Client_Voice`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L237-L253) | Перед обновлением движком голосового маршрута для пары `listener` и `sender`. Ядро пропускает пары с одинаковыми слотами, отключённых клиентов и слушателей, не включивших голос в игре. Это не однократное уведомление о нажатии кнопки микрофона. Возврат continue не заставляет игроков слышать друг друга. |
| [`CA_Client_ChangeName`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L256-L272) | При изменении информации о клиенте, если новое имя отличается. `id` — слот клиента, `newName` — предложенное имя. При блокировке ядро возвращает прежнее имя. |

Верните `CA_CONTINUE` (0), чтобы не препятствовать действию, или `CA_SUPERCEDE` (1), чтобы заблокировать его. В этой версии ядро проверяет **точно** `CA_SUPERCEDE`, хотя в комментарии к include написано «или выше». Не полагайтесь на другие значения.

## Публичные константы

- `logLevel_Off` = 0, `logLevel_Info` = 1, `logLevel_Warning` = 2, `logLevel_Debug` = 3. Для сообщения нужен уровень Info, Warning или Debug; Off — порог фильтра.
- `CA_MAX_MESSAGE_SIZE` = 188 ячеек с учётом конца строки в буфере ядра.
- `CA_VERSION` — макрос времени сборки, а не запрос версии другого запущенного плагина.

CA Mute и дополнения используют хуки ядра, но не регистрируют отдельный публичный API в этой версии. См. [настройку ядра и журналов](/ru/configuration/core/) и [API CA Gag](/ru/reference/ca-gag-api/).
