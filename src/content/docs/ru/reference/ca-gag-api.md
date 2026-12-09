---
title: API плагина CA Gag
description: Выдача, проверка и снятие гагов из другого плагина Pawn.
---

Подключите [`<CA_GAG_API>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_GAG_API.inc) и загрузите `CA_Gag.amxx` с адаптером хранилища. Чтобы изменить ограничение у игрока в текущей игре, используйте API CA Gag, а не прямую запись в базу. Для `CA_CONTINUE` и `CA_SUPERCEDE` подключите [`<ChatAdditions>`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc).

## Нативы

```pawn
native bool: ca_set_user_gag(const index, const reason[], const minutes, const gag_flags_s: flags)
native bool: ca_get_user_gag(const index, reason[], &minutes, &gag_flags_s: flags)
native bool: ca_has_user_gag(const index)
native bool: ca_remove_user_gag(const target, admin = 0)
```

| Натив | Аргументы и результат |
| --- | --- |
| [`ca_set_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1808-L1823) | `index` — подключённый игрок, `reason` — причина, `minutes` — целые минуты, `flags` — маска каналов. Действует от имени сервера. True означает, что игровая часть выдачи продолжилась; запись в базу асинхронна. False означает, что выдача заблокирована форвардом. |
| [`ca_get_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1825-L1840) | Проверяет текущее состояние флагов в памяти по `index`. При true записывает причину, исходную длительность в целых минутах (не остаток времени) и флаги. При false не меняет выходные аргументы. Натив не принимает длину буфера: выделите не менее `MAX_REASON_LEN` ячеек для `reason`. |
| [`ca_has_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1842-L1849) | True, если у `index` в памяти ненулевая маска. Не обращается к базе. |
| [`ca_remove_user_gag`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1851-L1866) | `target` — подключённый игрок, `admin` — слот подключённого администратора или 0 для сервера. False означает отсутствие гага или запрет на снятие. True означает, что гаг снят в игре и отправлен запрос на удаление из базы, но не подтверждение удаления из базы. |

Проверяйте слоты до вызова. В include заявлены проверки неверного слота и отключённого игрока, но обработчики этой версии не выполняют их последовательно. Права и иммунитет в меню не ограничивают прямой вызов нативов: реализуйте свою проверку на стороне вызывающего плагина.

## Форварды

```pawn
forward CA_gag_setted(const target, name[], authID[], IP[],
    adminName[], adminAuthID[], adminIP[], reason[], time, gag_flags_s: flags, expireAt)
forward CA_gag_removed(const target, reason[], minutes, gag_flags_s: flags)
```

- [`CA_gag_setted`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1660-L1698) вызывается до отправки запроса на запись. `target` — слот; следующие шесть строк содержат имя, AuthID и IP игрока и администратора. `reason` — причина, `time` — длительность в **секундах**, `flags` — маска, `expireAt` — метка Unix. Этот форвард не подтверждает сохранение.
- [`CA_gag_removed`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1707-L1734) вызывается до снятия. `target` — слот; `reason` и `flags` относятся к действующему гагу; в `minutes`, несмотря на название, передаются **секунды**.

Верните `CA_CONTINUE`, чтобы не вмешиваться, или ровно `CA_SUPERCEDE`, чтобы прервать операцию. Не считайте запрет на выдачу откатом транзакции: реализация копирует временные данные ещё до вызова форварда.

## Флаги и структуры данных

| Константа | Значение | Канал |
| --- | --- | --- |
| `gagFlag_Removed` | 0 | Нет флагов; для снятия используйте натив удаления. |
| `gagFlag_Say` | 1 | Общий текстовый чат (`a`). |
| `gagFlag_SayTeam` | 2 | Командный текстовый чат (`b`). |
| `gagFlag_Voice` | 4 | Голос (`c`). |

Объединяйте флаги побитовым ИЛИ. В include также определены stock-функции `flags_to_bit` и `bits_to_flags` для строк вида `abc`, `MAX_REASON_LEN` (128), `MAX_WHITELIST_CMD_LEN` (32) и форматы массивов `reason_s`/`gagData_s`. Эти форматы и вспомогательные `GagData_*` используются в исходниках, но не дают доступа к приватному состоянию запущенного плагина.

См. [команды и настройки сервера](/ru/reference/ca-gag/) и [API адаптера хранилища](/ru/reference/storage-api/).
