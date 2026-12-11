---
title: "Ограничение чата по рангу или числу убийств"
description: "Настройте минимальное число убийств или уровень и проверьте текстовый и голосовой чат отдельно."
---

CA Rank Restrictions ограничивает отправку сообщений, а не их получение. Выберите один режим на весь сервер: уровень или убийства. Пороги для текста и голоса настраиваются отдельно.

## Откройте текст после 3 убийств, а голос после 10

На тестовом сервере с включённым модулем CSX активируйте дополнение в [списке модулей](/ru/configuration/modules/). В `CA_Addon_RankRestrictions.cfg` задайте:

```ini
ca_rankrestrictions_type "2"
ca_rankrestrictions_type_kills "1"
ca_rankrestrictions_type_level "6"
ca_rankrestrictions_min_kills_text_chat "3"
ca_rankrestrictions_min_kills_voice_chat "10"
ca_rankrestrictions_steam_immunity "0"
```

В примере оба источника указывают на CSX: проверенная версия обновляет **оба** показателя независимо от выбранного режима. Не оставляйте неиспользуемый селектор на отсутствующем нативе. В режиме уровня (`1`) выберите подходящий источник и проверьте порядок его значений: CSX возвращает позицию в рейтинге, а не уровень опыта. Режим `0` отключает ограничение.

## Проверьте пороги

Возьмите игрока без иммунитета и наблюдателя. Проверьте оба канала до 3 убийств, на 3 и на 10. Учитывайте задержку записи в самом источнике и 30-секундное обновление в дополнении. При блокировке текста отправитель может получить сообщение, а при блокировке голоса уведомления нет. Повторите проверку с учётной записью, у которой есть флаг иммунитета. Если чат неожиданно закрыт для всех, верните старые настройки или отключите дополнение, пока проверяете оба источника статистики и журналы AMXX.

## Исходный код

- [Bundled config](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/CA_Addon_RankRestrictions.cfg)
- [CA Rank Restrictions by steelzzz](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/Addons/CA_Addon_RankRestrictions.sma#L170-L335)
