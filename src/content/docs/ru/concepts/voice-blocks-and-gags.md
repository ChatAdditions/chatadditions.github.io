---
title: "Почему блокировка голоса в клиенте не равна серверному гагу"
description: "Разберитесь, почему одного говорящего могут слышать не все, даже когда гага нет."
---

Пусть Аня говорит, а Борис и Вера слушают. Если Борис заблокировал Аню средствами клиента игры, Вера всё ещё может её слышать. Голосовой гаг Ани проверяет уже отправителя и не привязан к одному слушателю.

| Вопрос | Как проверить |
| --- | --- |
| Борис заблокировал Аню средствами игры? | Вызовите `CA_PlayerHasBlockedPlayer(boris, ada)` для подключённых слотов. Функция читает маску блокировок клиента слушателя. |
| Борис ещё и заглушил Аню через CA Mute? | Проверьте [меню CA Mute](/ru/reference/personal-mute-menu/). Натив для маски не учитывает отдельные правила дополнения, а плюс может означать любую из этих двух блокировок. |
| На Ане висит серверный гаг? | Проверьте CA Gag и убедитесь, что есть флаг голоса. Текстовый гаг не объясняет проблему с микрофоном. |
| Вера сейчас слышит Аню? | Проверьте голос в игре. Его передаче могут мешать правила движка, настройки клиента и другие дополнения. |

Поэтому `CA_PlayerHasBlockedPlayer` может вернуть false для пары, которая всё равно не слышит друг друга. Это запрос к одному источнику данных, а не итоговое решение движка. Если пишете собственное правило на [API ядра](/ru/reference/core-api/), не используйте ответ этой функции как общее разрешение на голос.

## Исходный код

- [Client voice commands and hook](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L237-L289)
- [Querying the receiver’s mask](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/ChatAdditions_Core.sma#L339-L369)
- [CA Mute integrates the game block into its menu](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Mute.sma#L117-L168)
- [CA Gag checks the speaking player’s gag flags](https://github.com/ChatAdditions/ChatAdditions_AMXX/blob/3fbafda4780530a1ea846aa338de909d976d3d1d/cstrike/addons/amxmodx/scripting/ChatAdditions/CA_Gag.sma#L1349-L1359)
