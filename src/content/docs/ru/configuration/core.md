---
title: Настройка ядра и журналов
description: Где ChatAdditions хранит журналы и как изменить уровень логирования.
---

Настройки ядра находятся в [`amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/master/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg).

```ini
ca_log_type "1"
ca_log_level "1"
```

## Тип логирования

- `0`: общий файл журнала AMX Mod X.
- `1` (по умолчанию): отдельный журнал для каждого модуля ChatAdditions.

- `2`: отдельные журналы без дублирования в консоль (в версиях с этим режимом).

Настройка применяется сразу, без смены карты. Пример отдельных журналов:

```text
amxmodx/
└── data/
    └── logs/
        ├── ChatAdditions/
        │   ├── CA_Gag/
        │   │   └── CA_Gag__2021-07-16.log
        │   ├── CA_Mute/
        │   │   └── CA_Mute__2021-07-16.log
        │   └── ChatAdditions_Core/
        │       └── ChatAdditions_Core__2021-07-16.log
        └── L20210716.log
```

При записи в общий журнал:

```text
amxmodx/
└── data/
    └── logs/
        └── L20210716.log
```

## Уровень логирования

- `0`: выключить логирование.
- `1`: информационные сообщения.
- `2`: также предупреждения.
- `3`: также отладочные сообщения.

Изменение применяется сразу, без смены карты. В примере указан уровень `1` из поставляемого конфига; внутреннее значение по умолчанию — `3`.

[История: исходная страница вики](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9A%D0%BE%D0%BD%D1%84%D0%B8%D0%B3%D1%83%D1%80%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D1%8F%D0%B4%D1%80%D0%B0.md).
