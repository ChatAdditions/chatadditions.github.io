---
title: "Configure ChatAdditions update notifications"
description: "Decide whether to allow an outbound version check or handle updates manually on an isolated server."
---

An update notification checks the upstream latest release. It does not update the installed plugins. Decide whether this server can make outbound requests during map startup.

- **Connected server:** set `ca_update_notify "1"` in `addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg`, make AmxxEasyHttp available, and change the map. The release build asks GitHub's API for the latest release. If nothing is printed, check [core log routing](/configuration/core/); no output is not proof the installed version is current.
- **Isolated server:** set `ca_update_notify "0"` in the same file and change the map. Check the [releases page](https://github.com/ChatAdditions/ChatAdditions_AMXX/releases) from a connected machine and follow the [update instructions](/install/) when needed.

Compare the installed version using `amxx plugins` or the server cvar `ChatAdditions_version`. The checked code skips the check for unexpanded or non-version build strings. A missing AmxxEasyHttp module prevents this version check, but does not by itself diagnose a chat or storage failure. Test moderation independently after a release update.

## Upstream sources

- [ChatAdditions Core by Sergey Shorokhov](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L41-L58)
- [Version check and HTTP callback](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L371-L431)
- [Core config](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/configs/plugins/ChatAdditions/ChatAdditions_core.cfg)
