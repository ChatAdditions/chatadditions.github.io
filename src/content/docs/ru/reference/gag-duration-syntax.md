---
title: "Единицы времени в CA Gag"
description: "Сопоставьте минуты в команде и Pawn API с составным временем для шаблонов меню."
---

| Где задаётся время | Формат | Эквивалент 90 минут |
| --- | --- | --- |
| `amx_gag` | Число минут. | `90` |
| `ca_set_user_gag` | Число минут. | `90` |
| Пункты `ca_gag_times` | Строки длительности через запятую. | `1h30i` как один пункт |
| Время в `ca_gag_add_reason` | Одна строка длительности. | `"1h30i"` |

В строках допускаются суффиксы в нижнем регистре: `i` — минута, `h` — час, `d` — сутки, `w` — неделя, `m` — 30 суток, `y` — 365 суток. Цифры в конце без суффикса добавляют секунды. Это интервалы, а не календарные даты.

Парсер игнорирует незнакомые символы, а не сообщает об ошибке. Не копируйте длительности из других инструментов без сверки: `10m` — **300 суток**, а не 10 минут. Используйте `10i`, перезагрузите конфигурацию и проверьте время в `ca_gag_show_templates`, прежде чем применять шаблоны на рабочем сервере.

## Исходный код

- [Duration parser in ChatAdditions.inc](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc#L64-L116)
- [CA Gag console command](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1169-L1235)
- [CA Gag native adapter](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1808-L1822)
