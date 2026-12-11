---
title: "Разделение прав модераторов CA Gag"
description: "Назначьте обычных и старших модераторов и проверьте, кто может снимать чужие гаги."
---

Подготовьте тестовые учётные записи двух обычных модераторов, одного старшего и одного игрока. В `CA_Gag.cfg` оставьте штатное разделение: `ca_gag_access_flags "c"`, `ca_gag_access_flags_high "l"` и `ca_gag_remove_only_own_gag "1"`. Перед выдачей флагов проверьте другие права AMXX: тот же флаг может открывать команды в других плагинах.

| Проверка | Ожидаемый результат |
| --- | --- |
| Обычный модератор открывает `amx_gagmenu` и выдаёт гаг обычному игроку. | Меню доступно, ограничение действует. |
| Второй обычный модератор открывает тот же гаг. | Он не может снять гаг первого модератора. |
| Обычный модератор выбирает коллегу или игрока с флагом из `ca_gag_immunity_flags`. | Цель защищена. |
| Старший модератор проверяет первый гаг. | Он может снять его и не ограничен обычным иммунитетом цели. |
| Обычный модератор вызывает прямую команду `amx_gag`. | Команда доступна только с флагами старшего доступа. |

Для собственного текста причины и времени есть отдельные флаги. После изменений смените карту перед проверкой: регистрация команд читает права при запуске. Сохраните доступ к серверной консоли, чтобы вернуть предыдущую конфигурацию при необходимости. См. [полный список настроек](/ru/reference/ca-gag/).

## Исходный код

- [Command permission registration](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L104-L132)
- [Removal ownership](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L831-L852)
- [Target immunity](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1609-L1633)
