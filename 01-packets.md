## SpeechMode
**Source:** packet_handler.c:2826-2884, 3901-3970 (TEXT_ENTRY macro case 0x26)
**Usage:** Discriminates speech delivery range, broadcast audience, and dead-player filter in HandlePacket_SPEECH
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SPEECH_REGULAR | 0 | Range 9; falls through with 3 and 4 |
| SPEECH_BROADCAST | 1 | GM only; sent to all players globally |
| SPEECH_EMOTE | 2 | Range 7; dead players cannot emote |
| SPEECH_SYSTEM | 3 | Range 9; shares path with REGULAR |
| SPEECH_FOCUSED | 4 | Range 9; shares path with REGULAR |
| SPEECH_SPELL | 6 | Spell incantation; used in TEXT_ENTRY macro case 0x26 via PacketManager_MakePacket_TEXT |
| SPEECH_WHISPER | 8 | Range 1 |
| SPEECH_YELL | 9 | Range 18; also triggers CWorld_SpeechNotifyNearby |

---

## BBoard_SubCmd
**Source:** packet_handler.c:5431-5526
**Usage:** Discriminates bulletin board operations in HandlePacket_BBOARD (0x71)
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| BBOARD_REQ_POST_BODY | 3 | Client requests full body of a specific post |
| BBOARD_REQ_BOARD_SUMMARY | 4 | Client requests board header/summary |
| BBOARD_POST_MESSAGE | 5 | Client submits new message or reply; supports broadcast mode |
| BBOARD_REMOVE_POST | 6 | Client deletes a post via CBulletinBoard_RemovePost |

---

## GodCmdSubType
**Source:** packet_handler.c:924-1085
**Usage:** Discriminates GM world-editing operations in HandlePacket_GODCOMMAND (0x12)
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| GCMD_OUTDATED | 0 | Logs "Outdated form of editing"; no-op |
| GCMD_1 | 1 | No-op (falls to default) |
| GCMD_2 | 2 | No-op |
| GCMD_3 | 3 | No-op |
| GCMD_CREATE_DYNAMIC | 4 | Create dynamic CItem via CWorld_CreateItem at coords |
| GCMD_DELETE_TOP | 5 | Delete highest item at X,Y via FreeStaticItem or dtor |
| GCMD_SET_HIDDEN | 6 | SetHiddenFlag on player; falls through to default |
| GCMD_CREATE_NPC | 7 | Create NPC from template via CTemplateManager_CreateFromTemplate |
| GCMD_8 | 8 | No-op |
| GCMD_9 | 9 | No-op |
| GCMD_10 | 10 | No-op |
| GCMD_CREATE_STATIC | 11 | Create static entity; sets g_EditorStaticCreateFlag=1 |

---

## MacroSubCmd
**Source:** packet_handler.c:3901-4145
**Usage:** Discriminates macro actions in HandlePacket_TEXT_ENTRY (0x9A) subcommand dispatch
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| MACRO_STUB_07 | 0x07 | Stub — immediate return in binary |
| MACRO_STUB_08 | 0x08 | Stub |
| MACRO_STUB_09 | 0x09 | Stub |
| MACRO_USE_SKILL | 0x24 | UseSkillByMacro: parse "skillId skillArg", attach skill handler |
| MACRO_CAST_SPELL_NAME | 0x26 | CastSpellByName: normalise text, broadcast as SPEECH_SPELL |
| MACRO_OPEN_SPELLBOOK | 0x27 | OpenSpellbookToSpell: open book to a specific spell page |
| MACRO_OPEN_DOOR_EQUIP | 0x43 | OpenDoor_Equipment: double-click door from equipment slots |
| MACRO_CAST_SPELL_ID | 0x56 | CastSpellByID: search spellbook/backpack by integer spell ID |
| MACRO_TOGGLE_DIR_FLAG | 0x57 | Toggle a player direction flag by index |
| MACRO_OPEN_DOOR_SPATIAL | 0x58 | OpenDoor: spatial search one tile in facing direction |
| MACRO_LAST_SPELL | 0x59 | Recast last spell via LastSpell() |
| MACRO_SET_COMBAT_BYTES | 0x5C | Write combatByte2/3/4 from sscanf "%d %d %d" |
| MACRO_BOW_SALUTE | 0xC7 | Play bow (anim 0x20) or salute (0x21) animation if unarmed |

---

## TriggerEditCmd
**Source:** packet_handler.c:7289-7697
**Usage:** Discriminates TriggerEdit/GodViewQuery operations in HandlePacket_TriggerEdit / HandlePacket_GodViewQuery
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| TEDIT_QUERY_ENTITY | 0 | Serialize entity scripts + tag defs to response buffer |
| TEDIT_ATTACH_SCRIPT | 1 | Entity_AttachScript by name; returns result string |
| TEDIT_OP_CALL | 2 | Call TriggerEdit_Op545E(entity, opData) |
| TEDIT_SET_OBJVAR | 4 | Set entity ObjVar; inner dispatch on ObjVarType |
| TEDIT_SET_STRING_PROP | 5 | TriggerEdit_SetStringProp(entity, opData) |
| TEDIT_OP_546F | 7 | TriggerEdit_Op546F(opData) |
| TEDIT_TAG_SEARCH | 8 | Scan all entities for tag defs matching name/value |
| TEDIT_SCRIPT_CALLBACK | 9 | Script_callback(serial, 1, connIndex) |
| TEDIT_DELETE_ENTITIES | 10 | Delete connIndex entities by serial list |

---

## ObjVarType
**Source:** packet_handler.c:7289-7697 (TriggerEditCmd cases 0 and 4; tagType serialisation switch)
**Usage:** Discriminates object-variable storage type in CEntity_SetObjVar and TriggerEdit wire serialisation
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| OBJVAR_INT | 0 | 32-bit integer; wire type = 0 |
| OBJVAR_STR | 1 | CString; ObjVar_SetStr with type arg 1; wire type = 1 |
| OBJVAR_LOC | 3 | CLocation (x/y/z); internal type 3, serialised as wire type 2 |
| OBJVAR_OBJ | 4 | Object reference (32-bit serial); wire type = 4 |

Note: wire value 2 is the on-the-wire encoding for OBJVAR_LOC (internal 3). Wire value 3 is the default/unknown serialisation written when tagType has no specific case.

---

## ClientQuerySubType
**Source:** packet_handler.c:4475-4568
**Usage:** Discriminates status/resource/skill sub-requests in HandlePacket_CLIENTQUERY (0x34)
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| CQUERY_MUSIC | 0x02 | Send region music for resource slot param |
| CQUERY_RESTYPE | 0x03 | GM tool: CResourceTypeManager_SendAll |
| CQUERY_STATUS | 0x04 | Send MOBILESTAT (0x11) for target entity; extended if editing |
| CQUERY_SKILLS_ALL | 0x05 | Send full skill list (extended format if ≥ 1.26.2) |
| CQUERY_SKILL_SINGLE | 0x06 | Send single skill update for skill index param |
| CQUERY_RES_NODE | 0xFD | Send resource node data for target entity |

---

## DoorFacing
**Source:** packet_handler.c:8058-8095 (door open), 8155-8192 (door close)
**Usage:** Encodes the 8 tile-art orientations of a door; obtained from tiledata layer field via CWorld_GetItemLayer; controls which adjacent cell the open/closed door occupies
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| DOOR_FACING_0 | 0 | Open: +y −x; Close: −y +x |
| DOOR_FACING_1 | 1 | Open: +y +x; Close: −y −x |
| DOOR_FACING_2 | 2 | Open: −x; Close: +x |
| DOOR_FACING_3 | 3 | Open: −y +x; Close: +y −x |
| DOOR_FACING_4 | 4 | Open: +y +x; Close: −y −x (same delta as 1) |
| DOOR_FACING_5 | 5 | Open: −y +x; Close: +y −x (same delta as 3) |
| DOOR_FACING_6 | 6 | Open: +y −x; Close: −y +x (same delta as 0) |
| DOOR_FACING_7 | 7 | Open: −y; Close: +y |

---

*No new enum candidates found for: outbound PacketType opcodes (already defined as enum in packet_manager.h), target cursor types (no switch-statement evidence in provided code), MAP_COMMAND sub-codes (handler not shown), or container/paperdoll GUMP IDs (no switch-statement evidence).*
