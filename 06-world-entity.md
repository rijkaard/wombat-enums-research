## MoveType
**Source:** entity.c:127-160 (GetLandTileFlags switch)
**Usage:** Discriminates how land-tile passability is evaluated for different entity locomotion modes
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| MOVETYPE_WALK | 0 | Blocked if tile lacks walkable flag |
| MOVETYPE_RUN | 1 | Same passability as walk |
| MOVETYPE_MOVE2 | 2 | Same passability as walk |
| MOVETYPE_GHOST | 3 | Blocked if tile has wet/blocking flag (inverted check) |
| MOVETYPE_FLY | 4 | Same passability as ghost |
| MOVETYPE_SWIM | 5 | Blocked if not walkable OR tile is wet (strictest) |
| MOVETYPE_MOVE6 | 6 | Same passability as walk/run |
| MOVETYPE_BLOCKED | 7 | Always returns 0x600 (impassable); early exit |
| MOVETYPE_BOAT | 8 | Exempts specific water tile ID ranges (0x71-0x78, 0x09-0x15, 0x150-0x15C), then falls through to walk rules |

---

## SaveTypeChar
**Source:** dynamic.c:1749-1825 (load dispatch switch on typeChar; input normalized to lowercase via `+= 0x20`)
**Usage:** Single-character discriminator in dynamic0.mul save records that selects the constructor to call on load
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SAVE_ITEM | `'D'` | CItem — implied by entity.h @=D comment; absent from switch (may use default path) |
| SAVE_CONTAINER | `'C'` | CContainer_Constructor |
| SAVE_WEAPON | `'W'` | CWeapon_ConstructorFromItem |
| SAVE_MOBILE | `'M'` | CMobile_Constructor |
| SAVE_NPC | `'N'` | CResourceMobile_Init on a CNPC |
| SAVE_PLAYER | `'P'` | CPlayer_Constructor |
| SAVE_SHOPKEEPER | `'S'` | CShopkeeper_ConstructorNoArgs |
| SAVE_GUARD | `'G'` | CGuard_Constructor on a CNPC |
| SAVE_CORPSE | `'X'` | CCorpse_Constructor — **conflicts** with entity.h @=X=ETYPE_MULTI comment |
| SAVE_EGG | `'E'` | CEgg_Constructor |
| SAVE_SIGNPOST | `'Z'` | CSignpost_Constructor |
| SAVE_BBOARD | `'B'` | CBulletinBoard_Constructor — **conflicts** with entity.h @=B=ETYPE_BOAT comment |

> Note: The entity.h `@=X`/`@=B` comments diverge from what the dynamic.c switch actually constructs. Either the comments are wrong, or BulletinBoard and Corpse reuse the 'B'/'X' slots that Boat and Multi previously occupied.

---

## DecayMode
**Source:** world.c:145-178 (CWorld_InitDecay switch on mode)
**Usage:** Selects the decay-rate profile used by the world item-decay scanner
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| DECAY_NORMAL | 0 | 4 buckets/tick, max age 0xFA — slow background decay |
| DECAY_FAST | 1 | 0x6D buckets/tick, max age 0x48 — aggressive cleanup |
| DECAY_INSTANT | 3 | 0x4000 buckets/tick, max age 3 — likely debug/test mode |
| DECAY_DISABLED | (default) | interval=0, all rates zeroed — no decay |

> Value 2 has no case; the gap suggests either an unimplemented mode or a removed one.

---

*The `WTYPE_*` constants (WTYPE_INT, WTYPE_STRING, etc.) appearing in the dynamic.c Wombat-variable save switches are already named in the provided code and are presumably defined in a wombat/objvar header — not listed here.*
