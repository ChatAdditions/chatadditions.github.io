---
title: "Команда, меню и настройки CA Mute"
description: "Варианты вызова мута, метки в меню, интервал действий и сохранение настроек."
---

CA Mute — команда игрока, а не административный гаг. Для `/mute` нужны два подключённых живых игрока: боты и HLTV не учитываются. В проверенном коде макрос регистрирует `/mute`, `!mute`, `.mute` и `\mute` для консоли, общего и командного чата.

| Что видно в меню | Значение |
| --- | --- |
| Плюс рядом с игроком | Вы выключили его голос в CA Mute или уже заблокировали его средствами самого клиента игры. |
| Пункт виден, но недоступен | Игрок уже заблокирован в настройках голоса клиента либо у вас включён Mute All. |
| Отметка о том, что игрок заглушил вас | Он заглушил именно вас, включил Mute All или заблокировал вас средствами игры. |
| Сообщение о слишком частом выборе | `ca_mute_use_delay` задаёт задержку между действиями, а не срок мута. По умолчанию 3 секунды, диапазон 0–120. |

`ca_mute_use_storage` по умолчанию равен `1`. См. [как сохраняется личный мут](/ru/concepts/personal-mute-persistence/): там разобраны отключение записи и направление правила Mute All.

## Исходный код

- [CA Mute by Sergey Shorokhov](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L34-L80)
- [Menu construction and action handling](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L83-L226)
- [Chat trigger implementation](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/include/ChatAdditions.inc#L53-L61)
