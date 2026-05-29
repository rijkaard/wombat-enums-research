## ContainerGumpId
**Source:** container.c:664–943 (`CItem_GetContainerGump`, `CContainer_GetContainerBounds`)
**Usage:** GUMP ID sent to clients to select which container art/bounds to display for an open container
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| CGUMP_UNKNOWN_07 | 0x07 | appears in bounds table only; unmapped body type |
| CGUMP_DEFAULT | 0x09 | fallback when no body type matches; also has own bounds entry |
| CGUMP_BACKPACK | 0x3C | backpack (body 0x09B0/0x09B2/0x0E75/0x0E79) |
| CGUMP_LEATHERBAG | 0x3D | leather bag (body 0x0E76) |
| CGUMP_GENERIC | 0x3E | barrel / small bag / keg / crate generic (many bodies) |
| CGUMP_KEG | 0x3F | keg (body 0x0E7A) |
| CGUMP_UNKNOWN_40 | 0x40 | appears in bounds table only; no body type maps here |
| CGUMP_BANKBOX | 0x41 | bank box / metal chest (body 0x0990/0x09AC/0x09B1) |
| CGUMP_MEDCRATE_EAST | 0x42 | medium crate facing east (body 0x0E40/0x0E41) |
| CGUMP_WOODBOX_SOUTH | 0x43 | wooden box facing south (body 0x09AA/0x0E7D) |
| CGUMP_LARGECHEST | 0x44 | wooden box / large chest (body 0x09A9/0x0E3C–0x0E3F/0x0E7E) |
| CGUMP_SHIPHOLD | 0x47 | ship hold (body 0x2AF8) |
| CGUMP_ARMOIRE | 0x48 | chest of drawers / armoire (body 0x0A30–0x0A3B) |
| CGUMP_MEDCRATE_SOUTH | 0x49 | medium crate facing south (body 0x0E42/0x0E43) |
| CGUMP_METALCHEST_SMALL | 0x4A | small metal chest (body 0x09AB/0x0E7C) |
| CGUMP_METALBOX | 0x4B | metal box (body 0x09A8/0x0E80) |
| CGUMP_SECURETRADE | 0x4C | secure trade window (body 0x3E65/0x3E93/0x3EAE/0x3EB9) |
| CGUMP_BOOKCASE | 0x4D | bookcase (body 0x0A97–0x0A9E) |
| CGUMP_FANCYDRESSER_A | 0x4E | fancy dresser variant A (body 0x0A4C/0x0A4D/0x0A50/0x0A51) |
| CGUMP_FANCYDRESSER_B | 0x4F | fancy dresser variant B (body 0x0A4E/0x0A4F/0x0A52/0x0A53) |
| CGUMP_WOODCHEST | 0x51 | wooden chest / shelf / small crate (body 0x0A2C–0x0A4B; shares bounds with 0x48) |
| CGUMP_COFFIN | 0x52 | coffin (body 0x1E5E) |
| CGUMP_SPELLBOOK | 0x91A | game board / spellbook (body 0x0FA6) |
| CGUMP_SCROLLCASE | 0x92E | scroll case (body 0x0E1C/0x0FAD) |

---

## SurfaceMoveType
**Source:** item.c:1617–1685 (`CItem_GetSurfaceFlags_VT`, `moveType` parameter)
**Usage:** Caller-supplied context passed to the surface-flag query; controls which tile-flag combinations count as blocking, wet, or passable for a given class of mover
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| SMT_WALK | 0 | standard player walk; tests solid (0x240) and wet (0x200) flags normally |
| SMT_RUN | 1 | grouped with 6 and 8; same solid/wet logic, but 0x40 (background) exempts wet/impassable |
| SMT_FLY | 2 | height < 0x14 threshold overrides impassable; used for low-clearance movers |
| SMT_CREATURE_A | 3 | flags & 0x80 → wet result; else solid result; grouped with 4 |
| SMT_CREATURE_B | 4 | same as SMT_CREATURE_A |
| SMT_EXTENDED | 5 | solid + wet + impassable all checked; also propagates flags & 0x80 as 0x600 |
| SMT_DOOR_AWARE | 6 | like SMT_RUN but clears blocking for doors (bodies 0x692/0x6F5–0x6F6/0x846/0x873) and moveable open containers |
| SMT_WATER | 7 | always returns 0x200 (wet/impassable); used for boat hulls or aquatic movers |
| SMT_MOUNT | 8 | grouped with SMT_RUN and SMT_DOOR_AWARE |

---

## ItemArticle
**Source:** item.c:2352–2369 (`CItem_GetNameString_VT`)
**Usage:** Two-bit sub-field (bits 14–15) of the VT_GET_FLAGS word; selects the grammatical article prepended to an item's display name
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| ARTICLE_NONE | 0x0000 | no article; name printed bare |
| ARTICLE_A | 0x4000 | prepend "a " |
| ARTICLE_AN | 0x8000 | prepend "an " |
| ARTICLE_THE | 0xC000 | prepend "the " |

---
