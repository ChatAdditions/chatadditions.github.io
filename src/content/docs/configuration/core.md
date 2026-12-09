---
title: Core and logging
description: Set the core log destination and change the verbosity without restarting the map.
---

Core settings live in [`amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg`](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/master/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg).

```ini
ca_log_type "1"
ca_log_level "1"
```

## Log destination

- `0`: the shared AMX Mod X log.
- `1` (default): a separate log for each ChatAdditions module.

- `2`: write separate logs without echoing to the console (in releases with this mode).

Changes take effect without restarting the map. Example with per-module logs:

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

With the shared log:

```text
amxmodx/
└── data/
    └── logs/
        └── L20210716.log
```

## Log level

- `0`: turn off logging.
- `1`: include informational messages.
- `2`: also include warnings.
- `3`: also include debug messages.

Changes take effect without restarting the map. The example uses level `1` from the bundled configuration; the internal default is `3`.

[History: original wiki page](https://github.com/ChatAdditions/chatadditions.github.io/blob/master/archive/chatadditions-wiki/pages/%D0%9A%D0%BE%D0%BD%D1%84%D0%B8%D0%B3%D1%83%D1%80%D0%B8%D1%80%D0%BE%D0%B2%D0%B0%D0%BD%D0%B8%D0%B5-%D1%8F%D0%B4%D1%80%D0%B0.md).
