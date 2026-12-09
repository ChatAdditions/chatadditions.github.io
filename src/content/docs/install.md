---
title: Install and update ChatAdditions
description: Install the release on a Counter-Strike 1.6 server, verify the plugin order, and update safely.
---

## Requirements

- A running HLDS server and [ReGameDLL_CS](https://github.com/rehlds/ReGameDLL_CS).
- [AMX Mod X](https://www.amxmodx.org/downloads-new.php) 1.9 or 1.10.
- Check the release notes for modules required by the features you enable, including [ReAPI](https://github.com/rehlds/ReAPI) when required. Do not copy requirements from a different release.

## Installation

1. Download the [latest stable release](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases/latest).
2. Extract its `cstrike` directory into the HLDS server root. Preserve the directory structure.
3. Review `addons/amxmodx/configs/plugins-ChatAdditions.ini` under `cstrike`; keep the order provided by the release.
4. Change the map or restart the server, then run `amxx plugins` in the server console. Verify that enabled ChatAdditions plugins report a running status. If one fails, read its console error and check dependencies and load order.

## Updating

Back up your configs and storage before updating. Check the release notes, replace the plugin binaries and language files, and review changes to config files instead of overwriting local settings without a comparison. Change the map or restart the server and verify the loaded versions with `amxx plugins`.

## Downloads

[![Total GitHub release downloads](https://img.shields.io/github/downloads/ChatAdditions/ChatAdditions_AMXX/total?label=release%20downloads)](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases)

- [Stable releases](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases)
- [CI builds](https://github.com/ChatAdditions/ChatAdditions_AMXX/actions/workflows/CI.yml)

Next: [Modules and configuration](/configuration/).
