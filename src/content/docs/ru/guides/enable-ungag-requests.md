---
title: "Запрос на снятие гага"
description: "Настройте /sorry, проверьте доставку модераторам и не путайте запрос со снятием гага."
---

CA Addon Request UnGag позволяет игроку с гагом обратиться к модераторам. Команда не снимает гаг, не создаёт заявку и не сохраняет сообщение для администраторов, которых сейчас нет на сервере.

## Настройка и проверка

1. На тестовом сервере включите `CA_Addon_RequestUnGag.amxx` перед CA Gag в [списке модулей](/ru/configuration/modules/). У тестового модератора должен быть флаг из `ca_gag_access_flags` или `ca_gag_access_flags_high`.
2. В `CA_Addon_RequestUnGag.cfg` задайте `ca_requestungag_cmd "/sorry"` и `ca_requestungag_delay "40.0"`. Смените карту.
3. Выдайте гаг обычному тестовому игроку. Пусть он введёт точную команду без аргументов. Модератор получит запрос с серверным user ID, а игрок увидит подтверждение. Убедитесь, что обычным наблюдателям запрос не виден и гаг остался активным.
4. Сразу повторите команду: игрок должен увидеть остаток интервала ожидания. Попробуйте без гага: дополнение должно отклонить запрос.

Если команда блокируется раньше, чем доходит до дополнения, проверьте другие обработчики чата и [порядок загрузки](/ru/configuration/modules/). Если игрок видит подтверждение, а модератор ничего не получает, проверьте с отдельным подключённым модератором с нужным флагом. Подтверждение само по себе не доказывает доставку.

## Исходный код

- [Request UnGag by steelzzz](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_RequestUnGag.sma#L31-L98)
- [Bundled module order](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins-ChatAdditions.ini)
