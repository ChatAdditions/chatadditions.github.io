---
title: Установка и обновление ChatAdditions
description: Установите релиз на сервер Counter-Strike 1.6, проверьте порядок плагинов и безопасно обновите их.
---

## Требования

- Работающий сервер HLDS с [ReGameDLL_CS](https://github.com/rehlds/ReGameDLL_CS).
- [AMX Mod X](https://www.amxmodx.org/downloads-new.php) версии 1.9 или 1.10.
- Для подключаемых функций проверьте зависимости в примечаниях к релизу, включая [ReAPI](https://github.com/rehlds/ReAPI), когда он нужен. Не переносите требования от другой версии.

## Установка

1. Скачайте [последний стабильный релиз](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases/latest).
2. Распакуйте папку `cstrike` в корень сервера HLDS, сохранив структуру каталогов.
3. Проверьте `addons/amxmodx/configs/plugins-ChatAdditions.ini` внутри `cstrike`. Сохраните порядок загрузки из релиза.
4. Смените карту или перезапустите сервер. В серверной консоли выполните `amxx plugins` и проверьте, что включённые плагины ChatAdditions работают. Если какой-то не запустился, найдите сообщение в консоли и проверьте зависимости и порядок загрузки.

## Обновление

Сделайте резервную копию настроек и хранилища. Проверьте примечания к релизу, замените плагины и языковые файлы. Сравните конфиги с новыми версиями, прежде чем заменять свои настройки. Смените карту или перезапустите сервер и проверьте версии командой `amxx plugins`.

## Загрузки

[![Всего скачиваний релизов GitHub](https://img.shields.io/github/downloads/ChatAdditions/ChatAdditions_AMXX/total?label=release%20downloads)](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases)

- [Стабильные версии](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases)
- [Сборки CI](https://github.com/ChatAdditions/ChatAdditions_AMXX/actions/workflows/CI.yml)

Далее: [Модули и настройка](/ru-ru/configuration/).
