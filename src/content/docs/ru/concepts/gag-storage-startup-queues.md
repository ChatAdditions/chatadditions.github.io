---
title: Зачем CA Gag очереди при запуске хранилища
description: Что CSBans, GameCMS и PGBans откладывают до готовности MySQL и чего эти очереди не гарантируют.
---

Адаптеры CSBans, GameCMS и PGBans используют две очереди в памяти, чтобы не потерять запрос, который CA Gag передал раньше готовности хранилища. Внутри каждой действует **FIFO: кто первым встал, тот первым выйдет**. Это не очередь самого SQLx. Таких буферов нет ни в [личных мутах CA Mute](/ru/concepts/personal-mute-persistence/), ни в SQLite-адаптере CA Gag.

## Что лежит в очередях

| Очередь | Что хранит | Когда используется |
| --- | --- | --- |
| `g_queueLoad` | Копию строки с auth ID игрока. | При запросе чтения до готовности адаптера. |
| `g_queueSave` | Копию записи `gagData_s`: данные игрока и модератора, причина, флаги и время окончания гага. | При запросе записи до готовности адаптера. |

Обе построены на [`cellqueue.inc`][fifo], обёртке над динамическими массивами AMXX. При добавлении элемент кладётся в конец; при извлечении читается и удаляется элемент с индексом ноль. Повторы не объединяются: два запроса чтения одного auth ID дадут две записи в очереди. Буферы живут в памяти и уничтожаются при выгрузке плагина.

## Что происходит, когда MySQL запускается медленно

1. Игрок заходит до готовности хранилища. CA Gag вызывает `CA_Storage_Load(authID)`, а адаптер сохраняет ID в очереди вместо немедленного SQL-запроса. Если модератор в это же время выдаёт гаг, его данные попадают в отдельную очередь записи.
2. CSBans и PGBans ждут успешного запроса создания таблицы. GameCMS после этого ещё ищет ID игрового сервера в базе. Если подходящей записи нет, адаптер сообщает об ошибке и не становится готовым.
3. Адаптер выставляет флаг готовности, вызывает `CA_Storage_Initialized` и выгружает **сначала очередь чтения, потом очередь записи**. FIFO гарантирует очерёдность внутри каждого буфера, а не исходный порядок всех операций. Цикл отправляет асинхронные запросы и не дожидается ответа на каждый перед отправкой следующего. После готовности новые запросы передаются напрямую в SQLx. Поэтому обработчик `CA_Storage_Initialized` может успеть отправить свой запрос раньше отложенных чтений и записей.
4. При чтении CA Gag применяет найденную запись только к текущему игроку с этим auth ID. При записи адаптер читает сохранённый результат и только потом вызывает `CA_Storage_Saved`. Гаг может действовать в памяти до этого коллбэка. Нельзя рассчитывать, что отложенное чтение обязательно увидит отложенную запись для того же игрока.

## Что будет при ошибке

Ошибка инициализации не запускает обработку очередей. Если уже отправленный запрос завершился с ошибкой, адаптер пишет её в журнал и выходит из коллбэка: запись обратно в очередь не возвращается, автоповтора нет. Запрос удаления до готовности пропускается с предупреждением и не сохраняется в буфере. Строки журнала «Loaded … queue gags» и «Saved … queue gags» считают отправленные запросы, а не успешные ответы базы.

На тестовом сервере зайдите сразу после смены карты с учётной записью, у которой уже есть действующий гаг. Сравните момент готовности адаптера с тем, когда ограничение восстановилось, и проверьте запись и журналы. Если хранилище так и не стало готовым, воспользуйтесь [диагностикой](/ru/guides/diagnose-gag-storage/), а не ждите автоматического повтора. Весь цикл хранения разобран в статье [«Как работает хранилище гагов»](/ru/concepts/gag-storage/).

## Исходный код

- [Стоки очереди][fifo] · [Запуск и обработка CSBans][csbans] · [Запуск и обработка PGBans][pgbans] · [Готовность GameCMS][gamecms]
- [Очередь чтения][load] · [Применение загруженного гага][apply] · [Коллбэк сохранения][save] · [Гаг в памяти][gag]
- [Условие удаления][remove] · [Ошибки SQL][errors] · [SQLite CA Mute][mute] · [SQLite CA Gag][sqlite]

[fifo]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/cellqueue.inc#L7-L50
[csbans]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L126-L192
[pgbans]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_PGBans.sma#L126-L192
[load]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L285-L314
[gamecms]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_GameCMS.sma#L405-L465
[save]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L232-L282
[remove]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_CSBans.sma#L343-L356
[errors]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/CA_StorageAPI_endpoint.inc#L11-L30
[apply]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1478-L1505
[gag]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1660-L1705
[mute]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L279-L347
[sqlite]: https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Storage/CA_Storage_SQLite.sma#L74-L125
