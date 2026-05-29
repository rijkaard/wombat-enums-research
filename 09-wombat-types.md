## ResultNodeType
**Source:** wombat.h (ResultNode struct comment block)
**Usage:** Discriminates what `ResultNode.value` points to during expression evaluation and compilation
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| RNODE_HANDLER_RESULT | 0 | value = BuiltinHandlerEntry * |
| RNODE_FUNC_REF | 1 | value = script function index |
| RNODE_TVAR_RVAL | 2 | value = WombatVar *; trigger var rvalue (StoreTriggerVarResult) |
| RNODE_LVAR_LVAL | 3 | value = WombatVar *; lvalue — flagged by ResolveResultType |
| RNODE_LVAR_RVAL | 4 | value = WombatVar *; local var rvalue (StoreLocalVarResult) |
| RNODE_TVAR_LVAL | 5 | value = WombatVar *; lvalue — flagged by ResolveResultType |
| RNODE_INT_LIT | 6 | value = int literal |
| RNODE_STR_LIT | 7 | value = CString * |
| RNODE_USTR_LIT | 8 | value = CUString * (also member ref) |
| RNODE_GOTO_LABEL | 9 | value = malloc'd char * (label name) |
| RNODE_LOC_RESULT | 10 | value = packed x\|y, extra = z; already #defined |
| RNODE_OBJ_RESULT | 11 | value = serial; already #defined |

*Notes: 0–9 are only documented in comments; 10–11 already exist as RNODE_LOC_RESULT / RNODE_OBJ_RESULT #defines in wombat.h. The full set should become a named enum. Types 3 and 5 are the only lvalues; assign handlers require one on the LHS.*

---

## WombatType
**Source:** wombat.h (WTYPE_* #define block + SigCharToTypeId / GetTypeId comments)
**Usage:** Identifies the Wombat script type of a variable, parameter, list node, or tag node; used as WTYPE_* throughout; currently #defines — should become an enum like TIMER_EVENT_*
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| WTYPE_INT | 0 | sig char 'i'; size 8; list tag 0 = int |
| WTYPE_STRING | 1 | sig char 's'; size 8; list tag 1 = CString |
| WTYPE_USTRING | 2 | sig char 'q'; size 8; list tag 2 = CUString |
| WTYPE_LOC | 3 | sig char 'c'; size 6; list tag 3 = CLocation |
| WTYPE_OBJ | 4 | sig char 'o'; size 8; list tag 4 = object serial |
| WTYPE_LIST | 5 | sig char 'l'; size 8; list tag 5 = nested CList |
| WTYPE_VOID | 6 | sig char 'v'; size 0; CListNode_Match aborts thread on cases 6–7 |
| WTYPE_UNKNOWN | 7 | sig char 'u'; size 0; wildcard in sig matching |
| WTYPE_COUNT | 8 | sentinel / "not found" return from SigCharToTypeId / GetTypeId |

*Notes: CListNode.typeTag, TagNode.type, and EventParam.type all use these same values. CListNode only legitimately holds tags 0–5; cases 6–7 in CListNode_Match immediately abort the current thread (ThreadList_FinishCurrent), functioning as an assert-style guard.*

---

## CListNodeTag
**Source:** list.c:55–166, objvar.c:137–427
**Usage:** Discriminates CListNode.typeTag — what data type the node's value field holds; all three switch sites (Constructor, Destructor, Match) agree on the same values
**Confidence:** high

*This is the same value space as WombatType (0–5 are valid list values). Once WTYPE_* is promoted to a named enum, CListNode.typeTag should be typed as WombatType — no separate enum is needed. The CListNode_Match case-fall-through on 5/6/7 is a guard, not distinct tag values.*

*No new enum candidates beyond WombatType.*

---

## StatementType
**Source:** wombat.h (STMT_* #define block + ClassifyStatement comment 0x0042A5E0)
**Usage:** Return value of ClassifyStatement; selects which parse path handles the current token; currently #defines — should become an enum
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| STMT_VAR_DECL | 0 | type keyword or TK_MEMBER; byte-table → jump[0] |
| STMT_LOCAL_VAR | 1 | local variable name; byte-table → jump[1] |
| STMT_TRIGGER_VAR | 2 | trigger/context variable; byte-table → jump[1] |
| STMT_INT_LITERAL | 3 | T_BYTE / T_WORD / T_DWORD; byte-table → jump[5] |
| STMT_STR_LITERAL | 4 | starts with '"'; byte-table → jump[5] |
| STMT_USTR_LITERAL | 5 | starts with 'L"'; byte-table → jump[5] |
| STMT_BUILTIN_CALL | 6 | control-flow token, built-in name, or SM_RBRACE; byte-table → jump[2] |
| STMT_MEMBER_VAR | 7 | member variable reference; byte-table → jump[3] |
| STMT_OPERATOR | 8 | operator from g_OperatorTable; byte-table → jump[5] |
| STMT_SEMI | 9 | SM_SEMI no-op; byte-table → jump[5] |
| STMT_GOTO | 10 | TK_GOTO label; byte-table → jump[4] |
| STMT_UNKNOWN | 11 | unrecognized default |

---

## WombatArrayColType
**Source:** wombat.h (WOMBAT_ARRAY_TYPE_* #define block, WombatArray struct comment)
**Usage:** Tags the data type of a WombatArray column (stored in row 0 of the flat buffer); currently #defines — should become an enum
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| WARRAY_TYPE_INT | 0 | integer column |
| WARRAY_TYPE_STR | 1 | CString column |
| WARRAY_TYPE_USTR | 2 | CUString column |

*Only three values observed; corresponds to a subset of WombatType (INT/STRING/USTRING). Rename macros from WOMBAT_ARRAY_TYPE_* for clarity.*

---
