---
title: "Первый шаблон для меню гагов"
description: "Добавьте временный голосовой шаблон, проверьте его в серверной консоли и испытайте с двумя клиентами."
---

На тестовом сервере создайте шаблон **Mic check**, который закрывает только голос на пять минут. Возьмите учётную запись модератора и второй клиент. Подключите их за одну команду и до начала убедитесь, что голос и текст доходят.

Откройте `addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg` и добавьте:

```ini
ca_gag_add_reason "Mic check" "c" "5i"
```

В серверной консоли запустите `ca_gag_reload_config`, затем `ca_gag_show_templates`. Найдите одну строку **Mic check** и проверьте флаг `c` и время — пять минут. Суффикс `i` обозначает минуты в **шаблоне**; для ручной `amx_gag` время и так указывается в минутах.

От имени модератора откройте `/gag`, выберите второй клиент и примените **Mic check**. Со второго клиента напишите в чат и попробуйте говорить. Текст должен дойти, а голос модератор не услышит. Если это не так, проверьте выбранные флаги и исключите вмешательство других модулей.

Снимите тестовый гаг через меню, удалите шаблон и снова перезагрузите конфигурацию. Перед настройкой настоящих причин сверяйтесь со [справочником CA Gag](/ru/reference/ca-gag/).

## Исходный код

- [Original reason presets](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_reasons.cfg)
- [Binding the template fields](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1236-L1268)
- [CA Gag chat and voice handling](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1349-L1383)
