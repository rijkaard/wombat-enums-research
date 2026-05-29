## StatIndex
**Source:** mobile.c:361–491, mobile.c:3917–3934
**Usage:** Selects which of the three primary stats to operate on
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| STAT_STR | 0 | baseStr / strBonus; controls max HP pool |
| STAT_DEX | 1 | baseDex / dexBonus; controls max Stamina pool |
| STAT_INT | 2 | baseInt / intBonus; controls max Mana pool |

---

## StatUpdateType
**Source:** mobile.c:3847–3869
**Usage:** Selects which stat-bar packet(s) to send in `CMobile_BroadcastStatUpdate`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| STATUPDATE_HP | 0 | sends HP\_HEALTH packet only |
| STATUPDATE_MANA | 1 | sends MANA\_HEALTH packet only |
| STATUPDATE_STAMINA | 2 | sends FAT\_HEALTH packet only |
| STATUPDATE_ALL | 3 | sends combined HEALTH packet (all three bars) |

---

## MovementType
**Source:** mobile.c:1265–1278; struct comment `movementType` "1/3/5"
**Usage:** Per-creature locomotion class stored in `CMobile.movementType`; governs surface-flag queries and Z-range checks
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| MOVETYPE_WALK | 1 | land-walking creature; template flag bits == 0 or 3 |
| MOVETYPE_SWIM | 3 | water-capable / amphibious; template flag bits == 1 |
| MOVETYPE_FLY | 5 | flying creature; template flag bits == 2 |

---

## SwingState
**Source:** mobile.h struct comment `swingState` "0/1/2" at offset 0x318
**Usage:** Weapon-swing phase stored in `CMobile.swingState`; drives combat heartbeat timing
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| SWING_READY | 0 | weapon ready to swing |
| SWING_ACTIVE | 1 | swing in progress |
| SWING_RECOVER | 2 | post-swing recovery delay |

---

## NotorietyLevel
**Source:** mobile.h — `NotoValueToLevel`, `CMobile_GetNotoLevel`, `g_ReputationTitles[6][5]`; focus-area context
**Usage:** Discrete reputation tier returned by `NotoValueToLevel`; used by `CMobile_ComputeNotoriety` and packet coloring
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| NOTO_INNOCENT | 1 | blue; never attacked anyone criminal |
| NOTO_FRIEND | 2 | green; guild ally |
| NOTO_ANIMAL | 3 | grey/neutral animal or creature |
| NOTO_CRIMINAL | 4 | grey; recent criminal act |
| NOTO_ENEMY | 5 | orange; guild enemy |
| NOTO_MURDERER | 6 | red; `CMobile_IsMurderer` returns true |

---

## Direction
**Source:** mobile.h — `CMobile.direction` uint8_t field; `CMobile_HandleFollowerMovement`, `CMobile_CheckWalkDir`, `DoMove`, `DoTurn`, `CPlayer_CanMoveDirection` all take `int direction`
**Usage:** 8-way compass heading stored in `CMobile.direction` and used in all movement and walk-check functions
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| DIR_NORTH | 0 | decreasing Y |
| DIR_NORTHEAST | 1 | |
| DIR_EAST | 2 | increasing X |
| DIR_SOUTHEAST | 3 | |
| DIR_SOUTH | 4 | increasing Y |
| DIR_SOUTHWEST | 5 | |
| DIR_WEST | 6 | decreasing X |
| DIR_NORTHWEST | 7 | |

---

## MobileSex
**Source:** player.c:2390 `if (this->mobile.sex == 1)` (Swordswoman/Armswoman branches); `CMobile.sex` uint8_t field
**Usage:** Biological sex stored in `CMobile.sex`; selects gendered title strings
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| SEX_MALE | 0 | "Swordsman", "Armsman" titles |
| SEX_FEMALE | 1 | "Swordswoman", "Armswoman" titles |

---

## CounselorType
**Source:** player.c:4386–4400
**Usage:** Staff sub-rank stored in tag "counType"; selects displayed counselor title
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| COUN_SEER | 1 | title "Seer" |
| COUN_COUNSELOR | 2 | title "Counselor" |
| COUN_SENIOR | 3 | title "Senior Counselor" |

---

## BusyType
**Source:** player.c:3815–3826
**Usage:** Reason code passed to `CPlayer_BusyMessage` to select the "you must wait" message
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| BUSY_SKILL | 0 | "You must wait a few moments to use another skill." |
| BUSY_ACTION | 1 | "You must wait to perform another action." |

---

## SkillProficiencyRank
**Source:** player.c:2254–2288 (switch on `bestValue / 100`)
**Usage:** Computed paperdoll title rank based on top skill value divided by 100; values 0-2 produce no rank prefix
**Confidence:** medium

| Member | Value | Notes |
|--------|-------|-------|
| RANK_NONE | 0 | 0–299 skill; values 1 and 2 also fall here |
| RANK_NEOPHYTE | 3 | 300–399 |
| RANK_NOVICE | 4 | 400–499 |
| RANK_APPRENTICE | 5 | 500–599 |
| RANK_JOURNEYMAN | 6 | 600–699 |
| RANK_EXPERT | 7 | 700–799 |
| RANK_ADEPT | 8 | 800–899 |
| RANK_MASTER | 9 | 900–999 |
| RANK_GRANDMASTER | 10 | 1000 (default branch) |

---

## SkillId
**Source:** player.c:2286–2398 (46-case switch on `bestSkill`); `CMobile.skills[50]`, `CMobile_GetTotalSkill(this, int8_t skillId)`
**Usage:** Index into `CMobile.skills[50]` array; identifies each UO skill throughout the engine
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SKILL_ALCHEMY | 0 | title "Alchemist" |
| SKILL_ANATOMY | 1 | title "Healer" |
| SKILL_ANIMALLORE | 2 | title "Scholar" |
| SKILL_ITEMID | 3 | title "Merchant" |
| SKILL_ARMSLORE | 4 | title "Warrior" |
| SKILL_PARRYING | 5 | title "Warrior" |
| SKILL_BEGGING | 6 | title "Beggar" |
| SKILL_BLACKSMITHY | 7 | title "Smith" |
| SKILL_BOWCRAFT | 8 | title "Bowyer" |
| SKILL_PEACEMAKING | 9 | title "Bard" |
| SKILL_CAMPING | 10 | title "Ranger" |
| SKILL_CARPENTRY | 11 | title "Carpenter" |
| SKILL_CARTOGRAPHY | 12 | title "Scholar" |
| SKILL_COOKING | 13 | title "Chef" |
| SKILL_DETECTHIDDEN | 14 | title "Ranger" |
| SKILL_DISCORDANCE | 15 | title "Bard" |
| SKILL_EVALINT | 16 | title "Scholar" |
| SKILL_HEALING | 17 | title "Healer" |
| SKILL_FISHING | 18 | title "Fisherman" |
| SKILL_FORENSICEVAL | 19 | title "Scholar" |
| SKILL_HIDING | 20 | title "Ranger" |
| SKILL_LOCKPICKING | 21 | title "Rogue" |
| SKILL_MUSICIANSHIP | 22 | title "Bard" |
| SKILL_MAGERY | 23 | title "Mage" |
| SKILL_REMOVETRAP | 24 | title "Rogue" |
| SKILL_MEDITATION | 25 | title "Mage" |
| SKILL_MAGICRESIST | 26 | title "Mage" |
| SKILL_TACTICS | 27 | title "Warrior" |
| SKILL_STEALING | 28 | title "Rogue" |
| SKILL_PROVOCATION | 29 | title "Bard" |
| SKILL_POISONING | 30 | title "Assassin" |
| SKILL_ARCHERY | 31 | title "Archer" |
| SKILL_SPIRITSPEAK | 32 | title "Medium" |
| SKILL_SNOOPING | 33 | title "Rogue" |
| SKILL_TAILORING | 34 | title "Tailor" |
| SKILL_TRACKING | 35 | title "Ranger" |
| SKILL_TASTEID | 36 | title "Chef" |
| SKILL_TINKERING | 37 | title "Tinker" |
| SKILL_ANIMALTAMING | 38 | title "Ranger" |
| SKILL_VETERINARY | 39 | title "Healer" |
| SKILL_SWORDSMANSHIP | 40 | title "Swordsman/Swordswoman" (sex-dependent) |
| SKILL_MACEFIGHTING | 41 | title "Armsman/Armswoman" (sex-dependent) |
| SKILL_FENCING | 42 | title "Fencer" |
| SKILL_WRESTLING | 43 | title "Wrestler" |
| SKILL_LUMBERJACKING | 44 | title "Lumberjack" |
| SKILL_MINING | 45 | title "Miner" |
