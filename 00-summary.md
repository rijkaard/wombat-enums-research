# Enum Candidates — Master Summary

## All Candidates Table

| Name | Source File(s) | Confidence | Status |
|------|---------------|-----------|--------|
| StatIndex | mobile.c, skill.c (05-combat-anim-skill.md, 02-mobile-player.md) | high | NEW (merged) |
| StatUpdateType | mobile.c | high | NEW |
| MovementType | mobile.c | high | NEW — locomotion class (values 1/3/5) |
| MoveType | entity.c | high | NEW — passability mode (values 0-8, distinct from MovementType) |
| SwingState | combat.c (4 values) / mobile.h (3 values) | high | NEW (use combat.c version — more complete) |
| NotorietyLevel | mobile.c | medium | NEW |
| Direction | mobile.c, wombat_exec.c | medium | NEW (merged — CompassDir is same values) |
| MobileSex | player.c, wombat_exec.c | medium | NEW (merged — identical values) |
| CounselorType | player.c | high | NEW |
| BusyType | player.c | medium | NEW |
| SkillProficiencyRank | player.c | medium | NEW |
| SkillId | player.c (02), skills.txt (05) | high | NEW (use skills.txt order — authoritative) |
| AnimSeqCmdType | anim.c | high | NEW |
| EffectType | anim.c | high | NEW |
| SwingAnimType | combat.c | high | NEW |
| NPCScanActionType | npc.c | high | NEW |
| NPCIdleScanState | npc.c | high | NEW |
| NPCAnimAction | npc.c | high | NEW |
| NPCAIByte3Mode | npc.c | low | NEW |
| ContainerGumpId | container.c | high | NEW |
| SurfaceMoveType | item.c | medium | NEW |
| ItemArticle | item.c | medium | NEW |
| MobTypeClass | wombat_exec.c | high | NEW |
| WombatNodeType | wombat_exec.c | high | NEW |
| MaxStatId | wombat_exec.c | high | NEW |
| DistanceRating | wombat_exec.c | high | NEW |
| SortListType | wombat_exec.c | medium | NEW |
| ResourceNameId | wombat_exec.c | medium | NEW |
| WombatSigCode | wombat_exec.c | medium | NEW |
| HandlerCallConv | wombat_exec.c (169 values) | medium | NEW |
| SpeechMode | packet_handler.c | high | NEW |
| BBoard_SubCmd | packet_handler.c | high | NEW |
| GodCmdSubType | packet_handler.c | high | NEW |
| MacroSubCmd | packet_handler.c | medium | NEW |
| TriggerEditCmd | packet_handler.c | high | NEW |
| ObjVarType | packet_handler.c, help_queue.c | high | NEW (merged — values agree) |
| ClientQuerySubType | packet_handler.c | medium | NEW |
| DoorFacing | packet_handler.c | medium | NEW |
| GCMServerEventType | gamecentmon.c | medium | NEW |
| GCMMonEventType | gamecentmon.c | medium | NEW |
| GCMNPCActionType | gamecentmon.c | low | NEW |
| SetTargetStatCmd | help_queue.c | high | NEW (values unknown — omitted from header) |
| SaveTypeChar | dynamic.c | high | NEW |
| DecayMode | world.c | medium | NEW |
| NPCTemplateType | resbank.h | high | NEW |
| NPCAlignment | resbank.h | high | NEW |
| ResBankSetType | bankdefs.h | high | NEW |
| WallMemberSubtype | bankdefs.c | medium | NEW |
| RoofMemberSubtype | bankdefs.c | high | NEW |
| CoastlineMemberSubtype | bankdefs.c | high | NEW |
| TransitionMemberSubtype | bankdefs.c | high | NEW |
| TimerEventType | timer.h (TIMER_EVENT_* #defines) | high | PROMOTED_FROM_DEFINES |
| WombatType | wombat.h (WTYPE_* #defines) | high | PROMOTED_FROM_DEFINES |
| StatementType | wombat.h (STMT_* #defines) | high | PROMOTED_FROM_DEFINES |
| ResultNodeType | wombat.h (RNODE_* #defines) | high | PROMOTED_FROM_DEFINES |
| EquipQualifier | resbank.h (EQ_QUAL_* #defines) | high | PROMOTED_FROM_DEFINES |
| WombatArrayColType | wombat.h (WOMBAT_ARRAY_TYPE_* #defines) | medium | PROMOTED_FROM_DEFINES |
| EntityTypeTag | entity.h | — | DUPLICATE (already enum) |
| EventType | entity.h | — | DUPLICATE (already enum) |
| AccountFlag | account.h | — | DUPLICATE (already enum) |
| ItemFlag | item.h | — | DUPLICATE (already enum) |
| MobileFlag | mobile.h | — | DUPLICATE (already enum) |
| PlayerFlag | player.h | — | DUPLICATE (already enum) |
| TileFlag | terrain.h | — | DUPLICATE (already enum) |
| LandTileFlag | terrain.h | — | DUPLICATE (already enum) |
| TerrainTileFlag | terrain.h | — | DUPLICATE (already enum) |
| PacketType_* | packet_handler.h | — | DUPLICATE (already anonymous enum) |

---

## Merge Notes

### SkillId (groups 02 and 05)

Group 02 (player.c) lists 46 entries (0–45) using names like SKILL_REMOVETRAP at index 24, SKILL_DISCORDANCE at 15.  
Group 05 (skills.txt) is the authoritative source with 49 entries (0–48, slot 49 unused = SKILL_MAX).  
**Resolution:** Use skills.txt order (group 05). Note that the name mapping differs from player.c title strings — the groups have different orderings for some skills (e.g., SKILL_HERDING is 20 in skills.txt but SKILL_HIDING is 20 in player.c). The skills.txt file is ground truth.

### StatIndex (groups 02 and 05)

Both sources agree: STR=0, DEX=1, INT=2. Single definition retained.

### SwingState (groups 02 and 05)

- mobile.h (group 02) documents 3 values: READY=0, ACTIVE=1, RECOVER=2.
- combat.c (group 05) documents 4 values: IDLE=0, WINDUP=1, READY=2, FIRED=3 (return-only).
- **Resolution:** Use the combat.c version (4 values). It is more detailed and SWING_FIRED=3 is a return value only, not stored to `swingState`.

### Direction / CompassDir (groups 02 and 10)

Both are identical 8-way compass with values 0–7. CompassDir in wombat_exec.c uses the same mapping with string output labels ("to the north", etc.).  
**Resolution:** Single `Direction` enum covering both uses.

### MobileSex (groups 02 and 10)

Both agree: MALE=0, FEMALE=1. Single definition.

### ObjVarType (groups 01 and 08)

packet_handler.c and help_queue.c agree on INT=0, STR/STRING=1, OBJ=4. Group 01 adds LOC=3 (wire type 2). Group 08 observes a gap at 2–3.  
**Resolution:** Use group 01's values (INT=0, STR=1, LOC=3, OBJ=4).

### WombatType (groups 09 and 10)

Both agree on values 0–5. Group 09 adds VOID=6, UNKNOWN=7, COUNT=8 (sentinel).  
**Resolution:** Full 9-value version from group 09.

---

## Existing Defines to Promote

The following are currently `#define` sequences and should become proper `enum` types in `enumerations.h`:

| Existing prefix | Proposed enum name | Source header |
|-----------------|-------------------|---------------|
| `TIMER_EVENT_*` | `TimerEventType` | timer.h |
| `WTYPE_*` | `WombatType` | wombat.h |
| `STMT_*` | `StatementType` | wombat.h |
| `RNODE_*` | `ResultNodeType` | wombat.h |
| `EQ_QUAL_*` | `EquipQualifier` | resbank.h |
| `WOMBAT_ARRAY_TYPE_*` | `WombatArrayColType` | wombat.h |

When these enums are added, the original `#define` blocks in their respective headers should be replaced with `#include "enumerations.h"` references.

---

## SaveTypeChar Conflict Note

`dynamic.c` (group 06) documents the save-type dispatch switch. The character literals are normalized to lowercase before the switch (`+= 0x20`), so the enum uses lowercase values.

**Conflict with entity.h comments:**

| Char | dynamic.c interpretation | entity.h comment |
|------|--------------------------|-----------------|
| `'x'` | `SAVE_CORPSE` → CCorpse_Constructor | `@=X=ETYPE_MULTI` (CMulti) |
| `'b'` | `SAVE_BBOARD` → CBulletinBoard_Constructor | `@=B=ETYPE_BOAT` (CItem boat variant) |

Both conflicts are noted in a comment in the enum. Either the entity.h comments are wrong, or the `'x'`/`'b'` slots were reused when Boat and Multi were merged into ETYPE_MULTI. The save dispatch in dynamic.c is the runtime source of truth.

---

## Enums Excluded (No Integer Values Available)

- **SetTargetStatCmd** (help_queue.c): symbolic names documented but underlying integer constants not recoverable from the provided source excerpt. Omitted from the header.

## Enums Excluded (Low Confidence / Sparse)

- **NPCAIByte3Mode**: only 3 values with "unknown semantics". Included with a low-confidence caveat comment.
- **GCMNPCActionType**: low confidence, included with note.
