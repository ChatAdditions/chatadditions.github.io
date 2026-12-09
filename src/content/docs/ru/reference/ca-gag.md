---
title: Команды и настройки CA Gag
description: Управляйте ограничениями чата, шаблонами и правами администратора.
---

## Команды игрока и администратора

Введите `/gag` в обычный или командный чат. Работают и варианты `!gag`, `.gag`, `?gag`, `gag` и `\gag`. Добавьте часть ника, чтобы сузить список: `/gag me` покажет и `megaPlayer`, и `megaNoob`. Из клиентской консоли меню открывается командой `amx_gagmenu`.

Формат ручной команды: `amx_gag [nickname | STEAM_ID | userID | IP] <reason> <time> <flags>`. Для `amx_gag` время указывается в **минутах**. Флаги: `a` — общий текстовый чат, `b` — командный текстовый чат, `c` — голосовой чат.

При стандартном `ca_gag_common_chat_block "1"` флаг `a` блокирует **оба** текстовых чата. Чтобы `a` относился только к общему чату, а `b` — к командному, задайте `ca_gag_common_chat_block "0"`. [Конфиг проекта](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg#L74-L79).

```text
amx_gag "Player" "Флуд" "60" "ac"
```

Пример ограничивает голос на час. При `ca_gag_common_chat_block "0"` он блокирует только общий текстовый чат, при `1` — оба текстовых чата.

![Игра показывает подтверждение ограничения с указанной администратором причиной](/media/gag-custom-reason.webp)

Кадр из оригинальной демонстрации.

## Шаблоны в консоли сервера

- `ca_gag_add_reason <reason> [flags] [time]` — объявить шаблон с причиной, флагами и временем.
- `ca_gag_show_templates` — показать загруженные шаблоны.
- `ca_gag_reload_config` — перечитать конфигурацию.

```text
ca_gag_add_reason "Флуд" "abc" "10i"
```
Шаблон ограничивает все три канала на 10 минут. Для постоянной настройки добавьте такую строку в [`ca_gag_reasons.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg).

## Консольные переменные

Настройки находятся в `amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg`. Для шаблонов времени используются `1` (секунда), `1i` (минута), `1h` (час), `1d` (день), `1w` (неделя), `1m` (месяц), `1y` (год).

| Переменная | По умолчанию | Назначение |
| --- | --- | --- |
| `ca_gag_times` | `1i, 5i, 10i, 30i, 1h, 1d, 1w, 1m` | Варианты длительности в меню. Перечитайте конфигурацию или смените карту. |
| `ca_gag_immunity_flags` | `a` | Защищает от обычных администраторов. |
| `ca_gag_access_flags` | `c` | Доступ администратора к ограничениям обычных игроков. Сам администратор защищён от обычных администраторов. |
| `ca_gag_access_flags_own_reason` | `d` | Разрешает ввести свою причину. |
| `ca_gag_access_flags_own_time` | `e` | Разрешает ввести своё время. |
| `ca_gag_access_flags_high` | `l` | Расширенные права, в том числе на действия с иммунными игроками и другими администраторами. |
| `ca_gag_remove_only_own_gag` | `1` | Снимать только свои ограничения; старший администратор может снять любое. |
| `ca_gag_sound_ok` | `buttons/blip2.wav` | Звук успешного действия. Пустое значение отключает звук. |
| `ca_gag_sound_error` | `buttons/button2.wav` | Звук ошибки. Пустое значение отключает звук. |
| `ca_gag_block_nickname_change` | `1` | Блокирует смену имени игроком с ограничением. |
| `ca_gag_block_admin_chat` | `1` | Блокирует команды админ-чата вроде `amx_csay`. |

Звуки загружаются при начале карты. После их изменения смените карту.

Сверяйте значения с [`CA_Gag.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/1d864810cf136bca682e22288d9fba74e2b59264/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Gag.cfg).

[История: исходная страница вики](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9E%D0%BF%D0%B8%D1%81%D0%B0%D0%BD%D0%B8%D0%B5-CA-Gag.md).

Расширенный интерфейс Pawn описан в [справке API CA Gag](/ru/reference/ca-gag-api/).
