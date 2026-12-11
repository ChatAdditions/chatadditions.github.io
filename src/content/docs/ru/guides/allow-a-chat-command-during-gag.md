---
title: "Исключение для чат-команды при гаге"
description: "Оставьте одну чат-команду доступной, не открывая весь текстовый чат."
---

Добавляйте в список исключений CA Gag только точную строку команды. Перед этим убедитесь, что целевой плагин обрабатывает команду, а не публикует её как обычное сообщение.

1. Скопируйте `addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_chat_whitelist_cmds.cfg` перед правкой.
2. Добавьте одну запись, например `ca_gag_add_chat_whitelist_cmd "/rs"` для установленного сброса счёта. В поставляемой конфигурации этот пример уже есть; не дублируйте его.
3. Выполните `ca_gag_reload_config` в серверной консоли и выдайте тестовому игроку текстовый гаг.
4. Проверьте три строки: `/rs` доходит до обработчика, обычный чат остаётся закрыт, а `/rs extra` не проходит по тому же исключению. Если обработчик поддерживает оба канала, проверьте и общий, и командный чат.

Сопоставляется вся строка с учётом регистра. Исключение не выдаёт права в целевом плагине и не отключает правила остальных модулей. Если команду видят наблюдатели, хотя ожидалось приватное действие, уберите исключение, пока не проверите нужный обработчик. Чтобы удалить исключение, уберите строку и выполните перезагрузку: список собирается заново из файла.

## Исходный код

- [Bundled whitelist file](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ca_gag_chat_whitelist_cmds.cfg)
- [Exact-match rule](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1328-L1383)
- [Configuration reload](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1515-L1537)
