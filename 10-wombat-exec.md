## CompassDir
**Source:** wombat_exec.c:703-735, 7491-7523
**Usage:** Discriminates the 8 compass directions returned by `CalcDirection()`, used to produce directional strings
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| DIR_NORTH | 0 | "to the north" |
| DIR_NORTHEAST | 1 | "to the northeast" |
| DIR_EAST | 2 | "to the east" |
| DIR_SOUTHEAST | 3 | "to the southeast" |
| DIR_SOUTH | 4 | "to the south" |
| DIR_SOUTHWEST | 5 | "to the southwest" |
| DIR_WEST | 6 | "to the west" |
| DIR_NORTHWEST | 7 | "to the northwest" |

---

## WombatType
**Source:** wombat_exec.c:778-810, 1098-1115, 1321-1392 (subType cases), 2056-2083
**Usage:** Discriminates the runtime type of a Wombat script variable or expression result; used as `typeId` in `CNamedScopeEntry`, as `retType` in the return dispatch, and as `subType` in the complex-param resolver. The names `WTYPE_INT`, `WTYPE_STRING`, `WTYPE_USTRING`, `WTYPE_UNKNOWN` already appear as constants in comments; `WTYPE_OBJ` is named in a `DEBUG_TELEPORT` comment.
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| WTYPE_INT | 0 | integer; default size from `g_WombatTypeSizes[0]` |
| WTYPE_STRING | 1 | `CString`; `CScope_PushDefaultString` on declaration |
| WTYPE_USTRING | 2 | `CUString`; `CScope_PushDefaultUString` on declaration |
| WTYPE_LOC | 3 | 6-byte location struct; `CScope_PushValue` 6 bytes |
| WTYPE_OBJ | 4 | object reference; named in `DEBUG_TELEPORT` comment |
| WTYPE_LIST | 5 | `CList`; `CScope_PushDefaultList` on declaration |

---

## WombatNodeType
**Source:** wombat_exec.c:778-869, 926-1053
**Usage:** Discriminates the kind of node in a compiled Wombat `ResultNode` stream; drives the execution engine's per-node dispatch and size-calculation passes
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| WNODE_HANDLER_REF | 0 | reference to a `BuiltinHandlerEntry`; calls `GetVarType` for type |
| WNODE_FUNC_CALL | 1 | reference to a script `CFunction`; calls `GetFuncRetType` |
| WNODE_TRIG_VAR_RVAL | 2 | trigger-scope variable, read-only; `flag` stays 0 |
| WNODE_LOCAL_VAR_LVAL | 3 | local-scope variable, lvalue; `flag` set to 1 |
| WNODE_LOCAL_VAR_RVAL | 4 | local-scope variable, read-only |
| WNODE_TRIG_VAR_LVAL | 5 | trigger-scope variable, lvalue; `flag` set to 1 |
| WNODE_INT_LITERAL | 6 | integer constant; type = `WTYPE_INT` |
| WNODE_STRING_LITERAL | 7 | `CString` constant; type = `WTYPE_STRING` |
| WNODE_USTRING_LITERAL | 8 | `CUString` / member-string constant; type = `WTYPE_USTRING` |
| WNODE_GOTO_LABEL | 9 | goto target; no runtime data (size = 0) |
| WNODE_SEMI | 10 | statement separator / semi-colon node; size = `sizeof(void*)` |

---

## MobTypeClass
**Source:** wombat_exec.c:178-512 (`*outType`), 596-620 (`typeClass`)
**Usage:** Classifies a creature into a broad category for tracking/spawning queries; output of `classifyCreature()` and input to the OBJPICKER category switch
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| MOB_CLASS_UNKNOWN | 0 | default / unrecognised body type; `*outDiff` = 4 |
| MOB_CLASS_ANIMAL | 1 | animal — corresponds to OBJPICKER graphic 0x2122 |
| MOB_CLASS_MONSTER | 2 | monster — corresponds to OBJPICKER graphic 0x20D8 |
| MOB_CLASS_PERSON | 3 | humanoid / person — corresponds to OBJPICKER graphic 0x2106; body types 400/401 |

---

## MobileSex
**Source:** wombat_exec.c:9581-9647
**Usage:** Discriminates mobile gender to select pronoun strings (he/she/it, him/her, his/her/its)
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SEX_MALE | 0 | he / him / his |
| SEX_FEMALE | 1 | she / her / her |

---

## MaxStatId
**Source:** wombat_exec.c:10536-10577
**Usage:** Selects which mobile cap-stat to get or set via `Script_GetMaxStat` / `Script_SetMaxStat`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| STAT_MAX_HP | 0 | `CMobile_GetMaxHp` / `VT_SET_MAX_HP` |
| STAT_MAX_STAMINA | 1 | `CMobile_GetMaxStamina` / `VT_SET_MAX_STAMINA` |
| STAT_MAX_MANA | 2 | `CMobile_GetMaxMana` / `VT_SET_MAX_MANA` |

---

## DistanceRating
**Source:** wombat_exec.c:7558-7584
**Usage:** Encodes bucketed proximity into a verbal description; values come from `distTable[idx]` indexed by tile distance
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| DIST_HERE | 0 | "right here" |
| DIST_SHORT | 1 | "just a short way" |
| DIST_WAYS | 2 | "a ways" |
| DIST_FAIR | 3 | "a fair distance" |
| DIST_LONG | 4 | "a long way" |
| DIST_QUITE_LONG | 5 | "quite a long distance" |

---

## SortListType
**Source:** wombat_exec.c:3474-3491
**Usage:** Selects the comparator function for script list sorting; extracted from flags via `flags & ~1` (bit 0 is the reverse flag)
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| SORT_INT | 0 | `sortList_cmpInt` |
| SORT_STRING | 2 | `sortList_cmpStr`; value is 2 because bit 0 is reserved for reverse |
| SORT_OBJ | 4 | `sortList_cmpObj` |

---

## ResourceNameId
**Source:** wombat_exec.c:14639-14656
**Usage:** Selects which name string to retrieve from a `CResourceType` definition
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| RESNAME_FOOD | 0 | `CResourceType_GetFoodName` |
| RESNAME_1 | 1 | `CResourceType_GetName1` |
| RESNAME_2 | 2 | `CResourceType_GetName2` |
| RESNAME_3 | 3 | `CResourceType_GetName3` |

---

## WombatSigCode
**Source:** wombat_exec.c:1321-1392 (`paramTypeLookup`), 2026-2050 (`resultTypeLookup`)
**Usage:** Maps typeSig characters to an internal code used by the handler-dispatch parameter marshalling loop; the `paramTypeLookup[]` and `resultTypeLookup[]` tables are keyed by character and return these values
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| WSIG_LOC | 0 | `'c'` / `'C'` — 6-byte location, passed as struct pointer |
| WSIG_INT | 1 | `'i'` / `'I'` — integer, passed by value |
| WSIG_INT2 | 2 | `'j'` — secondary/auxiliary integer |
| WSIG_LIST | 3 | `'l'` — `CList` pointer |
| WSIG_OBJ | 4 | `'o'` / `'O'` — object serial, by value |
| WSIG_USTRING | 5 | `'q'` — `CUString` pointer |
| WSIG_STRING | 6 | `'s'` — `CString` pointer |
| WSIG_COMPLEX | 7 | `'u'` — unresolved/polymorphic; walks param list to resolve |
| WSIG_SEP | 8 | `'\|'` / result `'\|'` — separator, does not consume a slot |

---

## HandlerCallConv
**Source:** wombat_exec.c:1413-2018
**Usage:** Encodes the exact ABI for invoking a `BuiltinHandlerEntry`'s function pointer — argument count, which arguments are passed by address vs. value, and how the return value is captured (direct, via temp `CString`/`CUString`/`CLocation`, or via `typeId`+`addr` pair)
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| HCALL_VOID_0 | 0 | void, 0 args |
| HCALL_RET_0 | 1 | returns `uintptr_t`, 0 args |
| HCALL_VOID_1V | 2 | void, 1 arg by value |
| HCALL_VOID_2V | 3 | void, 2 args by value |
| HCALL_VOID_1A | 4 | void, 1 arg by address |
| HCALL_VOID_1A_1V | 5 | void, arg1 by address, arg2 by value |
| HCALL_VOID_1A_1V_b | 6 | same signature as 5 (distinct handler variant) |
| HCALL_VOID_1V_b | 7 | void, 1 arg by value (variant) |
| HCALL_VOID_1V_c | 8 | void, 1 arg by value (variant) |
| HCALL_VOID_2V_b | 9 | void, 2 args by value |
| HCALL_VOID_2V_c | 10 | void, 2 args by value (variant) |
| HCALL_VOID_2V_d | 11 | void, 2 args by value (shares case with 9) |
| HCALL_VOID_2V_e | 12 | void, 2 args by value |
| HCALL_VOID_2V_f | 13 | void, 2 args by value |
| HCALL_VOID_1A_1V_c | 14 | void, arg1 by address, arg2 by value |
| HCALL_VOID_2A | 15 | void, both args by address |
| HCALL_VOID_2V_g | 16 | void, 2 args by value |
| HCALL_VOID_7V | 17 | void, 7 args by value |
| HCALL_VOID_6V | 18 | void, 6 args by value |
| HCALL_VOID_1A_3V | 19 | void, arg1 by address, args 2-4 by value |
| HCALL_RET_1V | 20 | returns obj, 1 arg by value |
| HCALL_RET_2V | 21 | returns obj, 2 args by value |
| HCALL_RET_2V_b | 23 | returns obj, 2 args by value (22 unused) |
| HCALL_RETSTR_2V | 24 | returns `CString` via temp, 2 args by value |
| HCALL_RETUSTR_2V | 25 | returns `CUString` via temp, 2 args by value |
| HCALL_RETLOC_2V | 26 | returns `CLocation` via temp, 2 args by value |
| HCALL_RET_2V_c | 27 | returns obj, 2 args by value |
| HCALL_RETSTR_2V_b | 28 | returns `CString` via temp (variant) |
| HCALL_RETLOC_2V_b | 29 | returns `CLocation` via temp (variant) |
| HCALL_RET_2V_d | 30 | returns obj, 2 args by value |
| HCALL_VOID_TYPEDPAIR_1V | 31 | void, arg1 by value, arg2 as `(typeId, addr)` |
| HCALL_VOID_TYPEDPAIR_2V | 32 | void, arg1 by value, arg2 as `(typeId, addr)`, arg3 by value |
| HCALL_RET_2V_e | 33 | returns obj, 2 args by value |
| HCALL_RET_1V_b | 34 | returns obj, 1 arg by value |
| HCALL_RET_TYPEDPAIR | 35 | returns obj, arg1 by value, arg2 as `(typeId, addr)` |
| HCALL_VOID_2V_h | 36 | void, 2 args by value |
| HCALL_VOID_2V_i | 37 | void, 2 args by value |
| HCALL_VOID_2V_j | 38 | void, 2 args by value |
| HCALL_RET_1V_1A | 39 | returns obj, arg1 by value, arg2 by address |
| HCALL_RET_1V_1A_1V | 40 | returns obj, arg1 by val, arg2 by addr, arg3 by val |
| HCALL_VOID_1V_1A_1V | 41 | void, arg1 by val, arg2 by addr, arg3 by val |
| HCALL_VOID_1V_1A_2V | 42 | void, arg1 by val, arg2 by addr, arg3-4 by val |
| HCALL_RET_1V_c | 43 | returns obj, 1 arg by value |
| HCALL_RET_1V_d | 44 | returns obj, 1 arg by value |
| HCALL_RET_2V_f | 45 | returns obj, 2 args by value |
| HCALL_RET_3V | 46 | returns obj, 3 args by value |
| HCALL_RET_3V_b | 47 | returns obj, 3 args by value |
| HCALL_VOID_3V | 48 | void, 3 args by value |
| HCALL_RET_2V_g | 49 | returns obj, 2 args by value |
| HCALL_VOID_2V_k | 50 | void, 2 args by value |
| HCALL_VOID_3V_b | 51 | void, 3 args by value |
| HCALL_VOID_4V | 52 | void, 4 args by value |
| HCALL_VOID_5V | 53 | void, 5 args by value |
| HCALL_VOID_1V_4A | 54 | void, arg1 by val, args 2-5 by address |
| HCALL_VOID_6V_b | 55 | void, 6 args by value |
| HCALL_VOID_8V | 56 | void, 8 args by value |
| HCALL_VOID_1A_2V | 57 | void, arg1 by addr, args 2-3 by value |
| HCALL_RET_1A_1V | 58 | returns obj, arg1 by addr, arg2 by value |
| HCALL_RET_1A_2V | 59 | returns obj, arg1 by addr, args 2-3 by value |
| HCALL_RET_1A_4V | 60 | returns obj, arg1 by addr, args 2-5 by value |
| HCALL_RET_1A_3V | 61 | returns obj, arg1 by addr, args 2-4 by value |
| HCALL_RET_1A_4V_b | 62 | returns obj, arg1 by addr, args 2-5 by value |
| HCALL_RET_1A_5V | 63 | returns obj, arg1 by addr, args 2-6 by value |
| HCALL_RET_1A_2V_b | 64 | returns obj, arg1 by addr, args 2-3 by value |
| HCALL_RET_1A_1V_3A_3V | 65 | returns obj, complex mixed addr/val pattern, 8 params |
| HCALL_RET_3V_c | 66 | returns obj, 3 args by value |
| HCALL_RET_3V_d | 67 | returns obj, 3 args by value |
| HCALL_RET_4V | 68 | returns obj, 4 args by value |
| HCALL_VOID_1A_1V_d | 69 | void, arg1 by addr, arg2 by value |
| HCALL_RET_2A | 70 | returns obj, both args by address |
| HCALL_RETLOC_2A | 71 | returns `CLocation` via temp, both args by address |
| HCALL_VOID_2V_l | 72 | void, 2 args by value |
| HCALL_VOID_2V_m | 73 | void, 2 args by value |
| HCALL_RET_2V_h | 74 | returns obj, 2 args by value |
| HCALL_VOID_3V_c | 75 | void, 3 args by value |
| HCALL_VOID_3V_d | 76 | void, 3 args by value |
| HCALL_VOID_4V_b | 77 | void, 4 args by value |
| HCALL_RET_3V_e | 78 | returns obj, 3 args by value |
| HCALL_RETLOC_1V | 79 | returns `CLocation` via temp, 1 arg by value |
| HCALL_RETLOC_1V_b | 80 | returns `CLocation` via temp, 1 arg by value (variant) |
| HCALL_VOID_1V_e | 81 | void, 1 arg by value |
| HCALL_VOID_2V_n | 82 | void, 2 args by value |
| HCALL_RET_0_b | 83 | returns obj, 0 args |
| HCALL_VOID_2V_o | 84 | void, 2 args by value |
| HCALL_RET_1A_b | 85 | returns obj, arg1 by address |
| HCALL_VOID_1A_b | 86 | void, arg1 by address |
| HCALL_VOID_1V_1A_b | 87 | void, arg1 by val, arg2 by addr |
| HCALL_VOID_1V_1A_1V_b | 88 | void, arg1 by val, arg2 by addr, arg3 by val |
| HCALL_RET_1V_1A_2V | 89 | returns obj, arg1 by val, arg2 by addr, args 3-4 by val |
| HCALL_VOID_1V_1A_2V_b | 90 | void, arg1 by val, arg2 by addr, args 3-4 by val |
| HCALL_RET_3V_f | 91 | returns obj, 3 args by value |
| HCALL_RET_4V_b | 92 | returns obj, 4 args by value |
| HCALL_RETSTR_2A | 93 | returns `CString` via temp, both args by address |
| HCALL_RETSTR_1V_b | 94 | returns `CString` via temp, 1 arg by value |
| HCALL_RETSTR_2V_c | 95 | returns `CString` via temp, 2 args by value |
| HCALL_VOID_7V_b | 96 | void, 7 args by value |
| HCALL_RET_1V_e | 97 | returns obj, 1 arg by value |
| HCALL_RET_2V_i | 98 | returns obj, 2 args by value |
| HCALL_VOID_2V_p | 99 | void, 2 args by value |
| HCALL_VOID_4V_1A | 100 | void, args 1-4 by val, arg5 by address |
| HCALL_VOID_3V_e | 101 | void, 3 args by value |
| HCALL_VOID_3V_f | 102 | void, 3 args by value |
| HCALL_VOID_1A_2V_b | 103 | void, arg1 by addr, args 2-3 by value |
| HCALL_VOID_5V_b | 104 | void, 5 args by value |
| HCALL_RET_4V_c | 105 | returns obj, 4 args by value |
| HCALL_VOID_1A_3V_b | 106 | void, arg1 by addr, args 2-4 by value |
| HCALL_VOID_2V_TYPEDPAIR | 107 | void, args 1-2 by val, arg3 as `(typeId, addr)` |
| HCALL_RET_2V_TYPEDPAIR | 108 | returns obj, args 1-2 by val, arg3 as `(typeId, addr)` |
| HCALL_RET_1V_f | 110 | returns obj, 1 arg by value (109 unused) |
| HCALL_RET_2V_j | 111 | returns obj, 2 args by value |
| HCALL_RET_2V_k | 112 | returns obj, 2 args by value |
| HCALL_RET_1V_1A_c | 113 | returns obj, arg1 by val, arg2 by addr |
| HCALL_VOID_2A_2V | 114 | void, args 1-2 by addr, args 3-4 by value |
| HCALL_VOID_4V_1A_b | 115 | void, args 1-4 by val, arg5 by address |
| HCALL_VOID_4V_b | 116 | void, 4 args by value |
| HCALL_VOID_4V_c | 117 | void, 4 args by value |
| HCALL_VOID_4V_d | 118 | void, 4 args by value |
| HCALL_VOID_4V_e | 119 | void, 4 args by value |
| HCALL_VOID_4V_f | 120 | void, 4 args by value |
| HCALL_RET_3V_g | 121 | returns obj, 3 args by value |
| HCALL_RETSTR_3V | 122 | returns `CString` via temp, 3 args by value |
| HCALL_RETUSTR_3V | 123 | returns `CUString` via temp (from CString), 3 args by value |
| HCALL_VOID_1V_1A_c | 124 | void, arg1 by val, arg2 by addr |
| HCALL_RET_2V_l | 125 | returns obj, 2 args by value |
| HCALL_RETSTR_1V_c | 126 | returns `CString` via temp, 1 arg by value |
| HCALL_VOID_3V_g | 127 | void, 3 args by value |
| HCALL_VOID_1A_1V_e | 128 | void, arg1 by addr, arg2 by value |
| HCALL_RET_1A_2V_c | 129 | returns obj, arg1 by addr, args 2-3 by value |
| HCALL_RET_1A_1V_b | 130 | returns obj, arg1 by addr, arg2 by value |
| HCALL_RET_1V_1A_d | 131 | returns obj, arg1 by val, arg2 by addr |
| HCALL_VOID_3V_h | 132 | void, 3 args by value |
| HCALL_VOID_2A_4V | 133 | void, args 1-2 by addr, args 3-6 by value |
| HCALL_VOID_1A_5V | 134 | void, arg1 by addr, args 2-6 by value |
| HCALL_VOID_1V_1A_4V | 135 | void, arg1 by val, arg2 by addr, args 3-6 by val |
| HCALL_VOID_6V_c | 136 | void, 6 args by value |
| HCALL_VOID_4V_g | 137 | void, 4 args by value |
| HCALL_VOID_5V_c | 138 | void, 5 args by value |
| HCALL_VOID_8V_b | 139 | void, 8 args by value |
| HCALL_VOID_1A_5V_b | 140 | void, arg1 by addr, args 2-6 by value |
| HCALL_RET_3V_h | 141 | returns obj, 3 args by value |
| HCALL_RET_1A_4V_c | 142 | returns obj, arg1 by addr, args 2-5 by value |
| HCALL_RET_1A_6V | 143 | returns obj, arg1 by addr, args 2-7 by value |
| HCALL_RET_5V | 144 | returns obj, 5 args by value |
| HCALL_RET_1A_1V_c | 145 | returns obj, arg1 by addr, arg2 by value |
| HCALL_RET_1A_2V_d | 146 | returns obj, arg1 by addr, args 2-3 by value |
| HCALL_RET_3V_i | 147 | returns obj, 3 args by value |
| HCALL_VOID_5V_1A_3V | 148 | void, 9 params, arg6 by addr |
| HCALL_RET_COMPLEX_11 | 149 | returns obj, 11 params, complex mix of by-addr and by-val |
| HCALL_RETSTR_2V_d | 150 | returns `CString` via temp, 2 args by value |
| HCALL_RETSTR_1V_1A | 151 | returns `CString` via temp, arg1 by val, arg2 by addr |
| HCALL_RET_1V_3A | 152 | returns obj, arg1 by val, args 2-4 by addr |
| HCALL_VOID_3V_i | 153 | void, 3 args by value |
| HCALL_VOID_6V_d | 154 | void, 6 args by value |
| HCALL_VOID_2V_2A_1V_1A | 155 | void, 6 params, mixed addr/val |
| HCALL_RET_5V_b | 156 | returns obj, 5 args by value |
| HCALL_RET_1V_2A | 157 | returns obj, arg1 by val, args 2-3 by addr |
| HCALL_RET_1V_1A_1V_1A | 158 | returns obj, 5 params, alternating val/addr |
| HCALL_VOID_4V_h | 159 | void, 4 args by value |
| HCALL_VOID_3V_j | 160 | void, 3 args by value |
| HCALL_VOID_3V_k | 161 | void, 3 args by value |
| HCALL_VOID_4V_i | 162 | void, 4 args by value |
| HCALL_RET_1V_1A_1V_b | 163 | returns obj, arg1 by val, arg2 by addr, arg3 by val |
| HCALL_RET_1A_c | 164 | returns obj, arg1 by address |
| HCALL_RET_1V_1A_1V_c | 165 | returns obj, arg1 by val, arg2 by addr, arg3 by val |
| HCALL_RET_1V_1A_d | 166 | returns obj, arg1 by val, arg2 by addr |
| HCALL_VOID_4V_j | 167 | void, 4 args by value |
| HCALL_RET_1A_3V_b | 168 | returns obj, arg1 by addr, args 2-4 by value |
| HCALL_RET_4V_d | 169 | returns obj, 4 args by value |

---
