## NPCScanActionType
**Source:** npc.c:417-442
**Usage:** Discriminates the action a predator/scanner takes against a chosen scan target
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SCAN_ACTION_ATTACK | 0 | CombatInitiate against target; sets aiState = ATTACK_TARGET |
| SCAN_ACTION_PACK_MERGE | 1 | NPC_PackMerge — join pack with target NPC |
| SCAN_ACTION_FLEE | 2 | Project patrolTarget away from threat; sets aiState = PURSE_SHELTER, isWalking=1 |

---

## NPCIdleScanState
**Source:** npc.c:647-682, 6237-6259, 6287-6322
**Usage:** Internal state numbering used by CNPC_IdleScan while it temporarily overwrites `npc->aiState`; translated to/from NPC_STATE_* on entry and exit
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| ISCAN_WANDER | 0 | Idle wander; exit-translates to NPC_STATE_IDLE |
| ISCAN_PURSUE | 1 | Shelter pursuit (1/10 chance); exit-translates to NPC_STATE_SEEK_SHELTER |
| ISCAN_RUNAWAY | 2 | Aversion flee; exit-translates to NPC_STATE_RUNAWAY |
| ISCAN_COMBAT | 3 | Predator attack (after CombatInitiate); exit-translates to NPC_STATE_ATTACK_TARGET |
| ISCAN_FOLLOWING | 4 | Following owner; exit-translates to NPC_STATE_FOLLOWING |
| ISCAN_TALKING | 5 | Talking (string table only; no exit-translation case) |
| ISCAN_LOITER | 6 | Loiter (string table only; no exit-translation case) |
| ISCAN_SLEEP | 7 | Sleep/eating countdown; exit-translates to NPC_STATE_EAT_FOOD |
| ISCAN_IDLE | 10 | Default idle; entry-translated from NPC_STATE_IDLE (0xA) |

---

## NPCAnimAction
**Source:** npc.c:5812-5913
**Usage:** `state` parameter to `CMobile_NPC_SetAIState` (0x004ACB07); selects which animation and sound to broadcast for the current AI activity
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| NPC_ANIM_WANDER | 1 | Walk animation (body-range dependent) + sfxNotice; aiDelayCounter = 0xA or 4 |
| NPC_ANIM_IDLE_SOUND | 2 | sfxIdle only; no animation, no delay counter change |
| NPC_ANIM_WANDER_VARIETY | 3 | Randomised idle/graze/rest animation + sfxIdle; aiDelayCounter = 0xA or 4-6 |
| NPC_ANIM_COMBAT_SWING | 4 | Attack swing + melee miss SFX; aiDelayCounter = 0xA; skipped for vendors |
| NPC_ANIM_COMBAT_WANDER | 5 | Combat-walk animation + sfxNotice; aiDelayCounter = 0xA or 4 |

---

## NPCAIByte3Mode
**Source:** npc.c:2144-2157
**Usage:** `npc->aiByte3` movement speed modifier applied before the per-aiState speed table; non-zero values force 80 % speed
**Confidence:** low

| Member | Value | Notes |
|--------|-------|-------|
| AIBYTE3_DEFAULT | 0 | (implicit) no speed override; falls through to aiState-based table |
| AIBYTE3_MODE1 | 1 | speedPct forced to 80; semantics unknown beyond speed effect |
| AIBYTE3_MODE2 | 2 | speedPct forced to 80; likely a second pursuit/chase sub-mode |
