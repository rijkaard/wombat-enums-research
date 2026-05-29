## TimerEventType

**Source:** timer.h:26–45
**Usage:** Dispatch table index selecting which callback fires when a timer node expires; 21-entry table at 0x00613C18
**Confidence:** high

*(These are already named `#define`s — this is a formal proposal to promote them to a proper `enum`.)*

| Member | Value | Notes |
|--------|-------|-------|
| TIMER_EVENT_DELETE | 1 | Delete entity on expiry |
| TIMER_EVENT_DECAY_CONTAINER | 2 | Decay container contents |
| TIMER_EVENT_IDLE_DISCONNECT | 3 | Disconnect idle client |
| TIMER_EVENT_DOOR_CLOSE | 4 | Auto-close door |
| TIMER_EVENT_CALLBACK | 5 | Generic script callback |
| TIMER_EVENT_AI_SCHED_DELETE | 6 | Delete entity after AI schedule end |
| TIMER_EVENT_SPEECH | 7 | Deliver delayed NPC speech (uses extraData) |
| TIMER_EVENT_VALUELESS_DECAY | 8 | Decay zero-value item |
| TIMER_EVENT_ONLINE_CHECK | 9 | Periodic connection keep-alive check |
| TIMER_EVENT_NPC_TICK | 10 | NPC AI tick |
| TIMER_EVENT_SET_STRING_PROP | 11 | Set a string object-variable property |
| TIMER_EVENT_WAR_MODE_CLEAR | 12 | Clear war-mode flag |
| TIMER_EVENT_SET_STRING_DETACH | 13 | Set string property then detach timer |
| TIMER_EVENT_UNFREEZE | 14 | Remove frozen status |
| TIMER_EVENT_UNSQUELCH | 15 | Remove squelch |
| TIMER_EVENT_CLR_INVULN | 16 | Clear invulnerability |
| TIMER_EVENT_CRIMINAL | 17 | Criminal-flag expiry (0x11) |
| TIMER_EVENT_SET_CHAOS | 18 | Set chaos allegiance |
| TIMER_EVENT_SET_ORDER | 19 | Set order allegiance |
| TIMER_EVENT_CTRL_TIMEOUT | 20 | Pet/control timeout |

---

## GCMServerEventType

**Source:** gamecentmon.c:498–591
**Usage:** Discriminates inbound GCM orchestrator → server management commands (spawn control, server-status query, NPC tick trigger); switched as `eventType - 1`
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| GCM_SRV_STATUS_QUERY | 1 | Responds with player/NPC counts, map extents, timing fields |
| GCM_SRV_UNKNOWN2 | 2 | Unhandled — falls to default |
| GCM_SRV_SPAWN_ENABLE | 3 | `g_SpawnEnabled = 1` |
| GCM_SRV_SPAWN_DISABLE | 4 | `g_SpawnEnabled = 0` |
| GCM_SRV_INITIAL_SPAWN_CLEAR | 5 | `g_IsInitialSpawn = 0` |
| GCM_SRV_INITIAL_SPAWN_SET | 6 | `g_IsInitialSpawn = 1` |
| GCM_SRV_TICK_NPCS | 7 | Calls `GameCentMon_TickAllNPCs()` |

---

## GCMMonEventType

**Source:** gamecentmon.c:819–988
**Usage:** Discriminates inbound GCM monitor → server resource/template management commands; switched as `eventType - 1`. Distinct from GCMServerEventType — overlapping values have entirely different semantics
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| GCM_MON_BROADCAST_REGIONS | 1 | Streams all resource-bank regions to the requesting client; responds with event 0xA |
| GCM_MON_ENTITY_LIST | 2 | Builds entity list via `GameCentMon_BuildEntityList`; responds event 0xC |
| GCM_MON_CLEAR_STATE | 3 | `g_gcmState = 0` |
| GCM_MON_REGION_TMPL_UPDATE | 4 | Writes template counts/maxSpawns into a `CResBankRegion`; responds event 0xE |
| GCM_MON_SPAWN_PASSTHROUGH | 5 | Forwards raw spawn-data payload (12-byte records); responds event 0xB |
| GCM_MON_ACK | 6 | Empty ack; responds event 0xC, flag=0xFFFF |
| GCM_MON_REBUILD_SPAWN | 7 | Calls `BuildSpawnEntries()` |
| GCM_MON_RESET_DECAY | 8 | Calls `GameCentMon_ResetDecay()` |
| GCM_MON_RELOAD_TEMPLATES | 9 | `CTemplateManager_Shutdown()` + `startup()` |
| GCM_MON_TICK_TEMPLATE | 10 | `GameCentMon_TickTemplateChains(templateId)` |
| GCM_MON_SET_AI_TIMER | 11 | Writes `g_npcAITimerReset` from packet |

---

## GCMNPCActionType

**Source:** gamecentmon.c:317–410
**Usage:** Canonical NPC/mobile action dispatched by the GCM after `byteTable[switchIndex]` normalization; values 0–9 (value 10 → default/no-op)
**Confidence:** low

Values of `caseIndex` (0–9) after the 18-entry `byteTable` lookup; the raw `switchIndex` range is 0–17.

| Member | Value | Notes |
|--------|-------|-------|
| GCM_NPC_BROADCAST_SUBTYPE | 0 | Broadcasts `subtype & 0xFF` via `BroadcastAll`; shared with value 2 |
| GCM_NPC_TELEPORT | 1 | Reads (x,y), validates, hides entity, drops at new location |
| GCM_NPC_BROADCAST_SUBTYPE2 | 2 | Same broadcast-all path as 0 (multiple raw indices map here) |
| GCM_NPC_SELECT_TARGET | 3 | 0xFF → `DeselectTarget`; else `SelectTarget(param1)` |
| GCM_NPC_BROADCAST_1 | 4 | Sends broadcast code 1 |
| GCM_NPC_BROADCAST_DEATH | 5 | Sends broadcast codes 2 then 6 (death + follow-up) |
| GCM_NPC_DATA_PASSTHROUGH | 6 | Swaps int32 payload endian-safe, overrides serial/code 4, re-broadcasts |
| GCM_NPC_BROADCAST_7 | 7 | Sends broadcast code 7 |
| GCM_NPC_BROADCAST_8 | 8 | Sends broadcast code 8 |
| GCM_NPC_BROADCAST_9 | 9 | Sends broadcast code 9 |

---

## SetTargetStatCmd

**Source:** help_queue.c:491–794
**Usage:** Identifies which mobile stat or property the `.settarget` / `.set` GM command modifies; switch discriminant named `type`
**Confidence:** high

Integer values not recoverable from this excerpt alone — symbolic names are present but their underlying integers must be read from the binary or the defining header.

| Member | Value | Notes |
|--------|-------|-------|
| SET_STR | ? | Base strength; also resets maxHP and current HP |
| SET_DEX | ? | Base dexterity; also resets max/current stamina |
| SET_INT | ? | Base intelligence; also resets max/current mana |
| SET_HITS | ? | Current HP (clamp 0–maxHp); no-arg refills |
| SET_MANA | ? | Current mana; no-arg refills |
| SET_STAM | ? | Current stamina; no-arg refills |
| SET_FAME | ? | Fame 0–20000 |
| SET_KARMA | ? | Karma −20000–20000 |
| SET_SKILL | ? | Single skill by ID, value 0–1000 |
| SET_ALL_SKILLS | ? | All skills simultaneously |
| SET_MAXHP | ? | Max HP via `VT_SET_MAX_HP` |
| SET_MAXMANA | ? | Max mana via `VT_SET_MAX_MANA` |
| SET_MAXSTAM | ? | Max stamina via `VT_SET_MAX_STAMINA` |
| SET_STRMOD | ? | Str bonus via `VT_SET_STAT_BONUS(mob, 0, v)` |
| SET_DEXMOD | ? | Dex bonus via `VT_SET_STAT_BONUS(mob, 1, v)` |
| SET_INTMOD | ? | Int bonus via `VT_SET_STAT_BONUS(mob, 2, v)` |
| SET_NOTORIETY | ? | Notoriety via `VT_SET_NOTORIETY` |
| SET_HUNGER | ? | Raw hunger byte |
| SET_STOMACH | ? | Raw stomach byte |
| SET_SKILLMOD | ? | Per-skill bonus |
| SET_ATTITUDE | ? | NPC only — sets `attackMode` byte |
| SET_CHANGEFAME | ? | Delta to fame via `CMobile_ChangeFame` |
| SET_CHANGEKARMA | ? | Delta to karma via `CMobile_ChangeKarma` |
| SET_NAC | ? | Natural AC bonus via `CMobile_SetBonusAC` |
| SET_NWC | ? | Natural WC dice string via `CMobile_SetArmorRating` |
| SET_BODY | ? | Body/graphic ID; hides + re-shows entity |
| SET_PHUE | ? | Partial hue (OR'd with 0x8000) |
| SET_HOMEX | ? | NPC home X coordinate |
| SET_HOMEY | ? | NPC home Y coordinate |

---

## ObjVarType

**Source:** help_queue.c:4036–4053
**Usage:** Discriminates the storage type of a `TagNode` (object variable) for debug display; field `tag->type`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| OBJVAR_INT | 0 | Integer value; printed as `%d` |
| OBJVAR_STRING | 1 | Heap string; value is pointer to `CString`, fetched via `CString_GetBuffer` |
| *(gap)* | 2–3 | No cases defined; unobserved |
| OBJVAR_OBJ | 4 | Object reference; value printed as 32-bit hex serial |

---

*No new enum candidates from gmedit.c, scommand.c, magicfactory.c, magiclist.c, or trade.c.*
