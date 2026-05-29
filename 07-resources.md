## EquipQualifier
**Source:** resbank.h (EQ_QUAL_* #defines)
**Usage:** Discriminates how a `<eq>` template entry's item is placed/carried at spawn time
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| EQ_QUAL_WEAR | 0 | Default; worn in body slot |
| EQ_QUAL_SELFCONTAINED | 1 | Carried loot, not worn |
| EQ_QUAL_SELLABLE | 2 | Vendor stock container (equipment[26]) |
| EQ_QUAL_BUYABLE | 3 | Vendor buy-list container (equipment[28]) |
| EQ_QUAL_CONTAINED | 5 | First container in equipment[0..25]; value 4 absent |
| EQ_QUAL_INVENT | 6 | Vendor offered container (equipment[27]) |

---

## NPCTemplateType
**Source:** resbank.h, NPCTemplate.type (+0x1059)
**Usage:** Classifies a template's spawn category, driving CreateEntity dispatch
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| TMPL_TYPE_UNKNOWN | 0 | Unclassified / fallback |
| TMPL_TYPE_ITEM | 1 | Spawns as a static item |
| TMPL_TYPE_NORMAL | 2 | Standard NPC mobile |
| TMPL_TYPE_GUARD | 3 | Guard NPC (maps to ETYPE_GUARD at runtime) |
| TMPL_TYPE_SHOPKEEPER | 4 | Vendor NPC (maps to ETYPE_SHOPKEEPER at runtime) |

---

## NPCAlignment
**Source:** resbank.h, NPCTemplate.alignment (+0x1044); ParseAlignment (0x004B9AE0)
**Usage:** Moral alignment of a spawned NPC; parsed from template `alignment` field text
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| ALIGNMENT_NEUTRAL | 0 | Default |
| ALIGNMENT_GOOD | 1 | |
| ALIGNMENT_EVIL | 2 | |
| ALIGNMENT_CHAOTIC | 3 | |

---

## ResBankSetType
**Source:** bankdefs.h, CResBankSet.type (+0x00); bankdefs.c:353–489 (outer switch)
**Usage:** Classifies a terrain/spawn set; determines which subtype names are valid for members
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SET_TYPE_WALL | 0 | Building wall pieces |
| SET_TYPE_HOUSE | 1 | House structure (no subtype parsing) |
| SET_TYPE_TREE | 2 | Tree/foliage (no subtype parsing) |
| SET_TYPE_TERRAIN | 3 | Ground terrain (no subtype parsing) |
| SET_TYPE_ROOF | 4 | Roof pieces |
| SET_TYPE_FLATROOF | 5 | Flat roof (no subtype parsing) |
| SET_TYPE_COASTLINE | 6 | Water/land transition pieces |
| SET_TYPE_TRANSITION | 7 | Terrain-to-terrain transition tiles |

---

## WallMemberSubtype
**Source:** bankdefs.c:353–371 (case 0 of parent-type switch)
**Usage:** Names the geometric role of a tile within a WALL set; `CResBankSetMember.subtype`
**Confidence:** medium (values 3–6 have no string mapping — may be unused or parsed elsewhere)

| Member | Value | Notes |
|--------|-------|-------|
| WALL_SUB_NS | 0 | North–South segment "NS(/)" |
| WALL_SUB_EW | 1 | East–West segment "EW(\\)" |
| WALL_SUB_N_CORNER | 2 | North corner |
| WALL_SUB_S_CORNER | 7 | South corner; gap at 3–6 |
| WALL_SUB_ROOF_BIT_1 | 0xA | First roof attachment bit |
| WALL_SUB_ROOF_BIT_2 | 0xB | Second roof attachment bit |
| WALL_SUB_UNKNOWN | 0xC | Default/unrecognised |

---

## RoofMemberSubtype
**Source:** bankdefs.c:373–420 (case 4 of parent-type switch)
**Usage:** Names the geometric role of a tile within a ROOF set; `CResBankSetMember.subtype`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| ROOF_SUB_PIECE_1 | 0 | |
| ROOF_SUB_PIECE_2 | 1 | |
| ROOF_SUB_PIECE_3 | 2 | |
| ROOF_SUB_PIECE_4 | 3 | |
| ROOF_SUB_PIECE_5 | 4 | |
| ROOF_SUB_PIECE_6 | 5 | |
| ROOF_SUB_PIECE_7 | 6 | |
| ROOF_SUB_PIECE_8 | 7 | |
| ROOF_SUB_SW_JOIN | 8 | |
| ROOF_SUB_NE_JOIN | 9 | |
| ROOF_SUB_NW_JOIN | 0xA | |
| ROOF_SUB_SE_JOIN | 0xB | |
| ROOF_SUB_X_JOIN | 0xC | |
| ROOF_SUB_N_T | 0xD | T-junction, north |
| ROOF_SUB_S_T | 0xE | T-junction, south |
| ROOF_SUB_W_T | 0xF | T-junction, west |
| ROOF_SUB_E_T | 0x10 | T-junction, east |
| ROOF_SUB_UNKNOWN | 0x11 | Default/unrecognised |

---

## CoastlineMemberSubtype
**Source:** bankdefs.c:422–459 (case 6 of parent-type switch)
**Usage:** Names the geometric role of a tile within a COASTLINE set; `CResBankSetMember.subtype`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| COAST_SUB_BANK_TL_BR | 0 | Diagonal bank, top-left to bottom-right |
| COAST_SUB_BANK_TR_BL | 1 | Diagonal bank, top-right to bottom-left |
| COAST_SUB_BANK_T_B | 2 | Straight bank, top to bottom |
| COAST_SUB_EDGE_TL_BANK_BR_1 | 3 | |
| COAST_SUB_EDGE_TL_BANK_BR_2 | 4 | |
| COAST_SUB_EDGE_TR_BANK_BL_1 | 5 | |
| COAST_SUB_EDGE_TR_BANK_BL_2 | 6 | |
| COAST_SUB_EDGE_BL_BANK_TR_1 | 7 | |
| COAST_SUB_EDGE_BL_BANK_TR_2 | 8 | |
| COAST_SUB_EDGE_BR_BANK_TL_1 | 9 | |
| COAST_SUB_EDGE_BR_BANK_TL_2 | 0xA | |
| COAST_SUB_EDGE_T_BANK_B | 0xB | |
| COAST_SUB_EDGE_L_BANK_R | 0xC | |
| COAST_SUB_EDGE_R_BANK_L | 0xD | |
| COAST_SUB_EDGE_B_BANK_T | 0xE | |
| COAST_SUB_RAVINE_WIDTH | 0xF | Ravine width parameter tile |
| COAST_SUB_RAVINE_FLOOR | 0x10 | Ravine floor tile |
| COAST_SUB_UNKNOWN | 0x11 | Default/unrecognised |

---

## TransitionMemberSubtype
**Source:** bankdefs.c:461–489 (case 7 of parent-type switch)
**Usage:** Names the geometric role of a tile within a TRANSITION set; `CResBankSetMember.subtype`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| TRANS_SUB_TILE_1 | 0 | Primary fill tile |
| TRANS_SUB_TILE_2 | 1 | Secondary fill tile |
| TRANS_SUB_2_CORNER_TOP | 2 | |
| TRANS_SUB_2_CORNER_RIGHT | 3 | |
| TRANS_SUB_2_CORNER_BOTTOM | 4 | |
| TRANS_SUB_2_CORNER_LEFT | 5 | |
| TRANS_SUB_1_CORNER_TOP | 6 | |
| TRANS_SUB_1_CORNER_RIGHT | 7 | |
| TRANS_SUB_1_CORNER_BOTTOM | 8 | |
| TRANS_SUB_1_CORNER_LEFT | 9 | |
| TRANS_SUB_2TR_1BL | 0xA | Diagonal: 2-tile TR, 1-tile BL |
| TRANS_SUB_1TL_2BR | 0xB | Diagonal: 1-tile TL, 2-tile BR |
| TRANS_SUB_1TR_2BL | 0xC | Diagonal: 1-tile TR, 2-tile BL |
| TRANS_SUB_2TL_1BR | 0xD | Diagonal: 2-tile TL, 1-tile BR |
| TRANS_SUB_UNKNOWN | 0xE | Default/unrecognised |

---

**Notes on group-focus areas with no candidates found:**
- *Harvest result codes* — no integer-constant result set visible in the provided sources.
- *Resource entity operation types / CResourceNode.type* — `int8_t type` field exists in `CResourceNode` and is passed to `CResourceEntity_FindNode` / `CResourceEntity_AddOrFindNode`, but no named constants or switch cases for its values appear in the provided code; needs `resource_entity.c` body or `harvest.c`/`craft.c` callers.
- *CEgg transfer semantics* — `CEgg_DropAtFeet` / `CEgg_SetLocation` take no discriminator argument; no transfer-mode enum visible.
- *Parent entity type for bankdefs* — `CResBankRegion` has no stored entity-type field; the ecology system operates on world coordinates directly, not an entity-owner discriminator.
