---
title: "Настройка уведомлений об обновлениях"
description: "Выберите, разрешать ли исходящую проверку версии или обновлять изолированный сервер вручную."
---

Уведомления сверяют установленную версию с последним релизом, но не обновляют плагины. Решите, может ли сервер выполнять исходящий запрос при запуске карты.

- **Сервер с сетью:** задайте `ca_update_notify "1"` в `addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg`, установите AmxxEasyHttp и смените карту. Релизная сборка обращается к GitHub API. Если вывода нет, проверьте [настройки журналов](/ru/configuration/core/): отсутствие сообщения не доказывает, что версия актуальна.
- **Изолированный сервер:** задайте `ca_update_notify "0"` в том же файле и смените карту. Следите за [релизами](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases) с подключённой машины и при необходимости используйте [инструкцию по обновлению](/ru/install/).

Проверьте установленную версию через `amxx plugins` или серверную переменную `ChatAdditions_version`. Проверенная реализация пропускает запрос в сборках с неподставленным значением версии или строкой без номера. Отсутствие AmxxEasyHttp объясняет сбой этой проверки, но само по себе ничего не говорит о работе чата или хранилища. После обновления отдельно проверьте модерацию.

## Исходный код

- [ChatAdditions Core by Sergey Shorokhov](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L41-L58)
- [Version check and HTTP callback](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L371-L431)
- [Core config](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg)
