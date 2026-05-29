## AnimSeqCmdType
**Source:** anim.c:103–175 (switch on `cmd->type`)
**Usage:** Discriminates the kind of queued animation/sound command dispatched by `AnimSequence_Process`
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| ANIMCMD_LOC_EFFECT | 0 | Fixed location EFFECT (type 2), no source serial |
| ANIMCMD_MOB_EFFECT | 1 | Mobile-attached EFFECT (type 3), source serial |
| ANIMCMD_LIGHTNING | 2 | Lightning EFFECT (type 1), source serial only |
| ANIMCMD_MISSILE_LOC2LOC | 3 | Moving EFFECT (type 0), loc→loc |
| ANIMCMD_MISSILE_LOC2MOB | 4 | Moving EFFECT (type 0), loc→mob serial |
| ANIMCMD_MISSILE_MOB2LOC | 5 | Moving EFFECT (type 0), mob serial→loc |
| ANIMCMD_MISSILE_MOB2MOB | 6 | Moving EFFECT (type 0), serial→serial |
| ANIMCMD_ANIMATE_MOBILE | 7 | ANIM packet for a mobile |
| ANIMCMD_SFX | 8 | `PlaySoundAtLocation` |
| ANIMCMD_SFX_TO | 9 | `SendSoundToEntity` |

---

## EffectType
**Source:** anim.c (all `PacketManager_MakePacket_EFFECT` calls, first argument)
**Usage:** Packet 0x70 sub-type: which kind of graphical effect the client should render
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| EFFECT_MISSILE | 0 | Moving projectile from src to dst |
| EFFECT_LIGHTNING | 1 | Lightning strike on entity |
| EFFECT_LOC_FIXED | 2 | Fixed effect at a location (no serial) |
| EFFECT_MOB_FIXED | 3 | Fixed effect attached to a mobile (source serial) |

---

## SwingAnimType
**Source:** combat.c:738–772 (switch on `Combat_GetSwingAnimType(weapon)` return)
**Usage:** Selects which attack animation index (`animId`) to play for a weapon swing, separately for mounted and on-foot attackers
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SWINGANIM_SLASH | 0 | One-handed slash; animId 0x0D mounted / 0x09 foot |
| SWINGANIM_BACKHAND | 1 | One-handed backhand/thrust; animId 0x0C mounted / 0x0B foot |
| SWINGANIM_OVERHEAD | 2 | Two-handed overhead; animId 0x0E mounted / 0x0A foot |

---

## SwingState
**Source:** combat.c:1506–1530 (`mob->swingState` + `CMobile_AdvanceSwingState` return)
**Usage:** Tracks a mobile's weapon-swing phase through wind-up to fire; `CMobile_AdvanceSwingState` returns 3 when the swing fires and resets to idle
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SWING_IDLE | 0 | Below wind-up threshold; stored in `mob->swingState` |
| SWING_WINDUP | 1 | Wind-up in progress; stored in `mob->swingState` |
| SWING_READY | 2 | Past wind-up delay; stored in `mob->swingState` |
| SWING_FIRED | 3 | Return-only: swing completed, state reset to IDLE |

---

## StatIndex
**Source:** skill.c:257–292 (`CSkillDef_GetStatWeight`, `CSkillDef_GetStatReq` switches)
**Usage:** Indexes into per-skill strength/dexterity/intelligence weight and requirement fields
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| STAT_STR | 0 | Strength — maps to `strWeight` / `strReq` |
| STAT_DEX | 1 | Dexterity — maps to `dexWeight` / `dexReq` |
| STAT_INT | 2 | Intelligence — maps to `intWeight` / `intReq` |

---

## SkillID
**Source:** rundir/skills.txt (positional order), cross-ref `CSkillManager::skills[MAX_SKILLS]` in skill.h
**Usage:** Integer index into `g_SkillManager.skills[]`; passed as `int8_t skillId` throughout skill.h API
**Confidence:** high

| Member | Value | Notes |
|--------|-------|-------|
| SKILL_ALCHEMY | 0 | SkillScript: alchemy |
| SKILL_ANATOMY | 1 | SkillScript: anatomy |
| SKILL_ANIMAL_LORE | 2 | SkillScript: animlore |
| SKILL_ITEM_ID | 3 | SkillScript: appraise |
| SKILL_ARMS_LORE | 4 | SkillScript: armslore |
| SKILL_PARRYING | 5 | SkillScript: battle_defense |
| SKILL_BEGGING | 6 | SkillScript: begging |
| SKILL_BLACKSMITHY | 7 | SkillScript: blacksmithing |
| SKILL_BOWCRAFT | 8 | SkillScript: bowyer_and_fletcher |
| SKILL_PEACEMAKING | 9 | SkillScript: calm |
| SKILL_CAMPING | 10 | SkillScript: campingsk |
| SKILL_CARPENTRY | 11 | SkillScript: carpentry |
| SKILL_CARTOGRAPHY | 12 | SkillScript: mapmaking |
| SKILL_COOKING | 13 | SkillScript: cooking |
| SKILL_DETECT_HIDDEN | 14 | SkillScript: detcthid |
| SKILL_ENTICEMENT | 15 | SkillScript: entice |
| SKILL_EVAL_INT | 16 | SkillScript: evaluate |
| SKILL_HEALING | 17 | SkillScript: first_aid |
| SKILL_FISHING | 18 | SkillScript: fishing |
| SKILL_FORENSIC | 19 | SkillScript: forensic |
| SKILL_HERDING | 20 | SkillScript: herding |
| SKILL_HIDING | 21 | SkillScript: hidesk |
| SKILL_PROVOCATION | 22 | SkillScript: incite |
| SKILL_INSCRIPTION | 23 | SkillScript: inscribe |
| SKILL_LOCKPICKING | 24 | SkillScript: lockpicking |
| SKILL_MAGERY | 25 | SkillScript: magic |
| SKILL_MAGIC_RESIST | 26 | SkillScript: magic_defense |
| SKILL_TACTICS | 27 | SkillScript: melee_fighting |
| SKILL_SNOOPING | 28 | SkillScript: peek |
| SKILL_MUSICIANSHIP | 29 | SkillScript: play_instrument |
| SKILL_POISONING | 30 | SkillScript: poisonsk |
| SKILL_ARCHERY | 31 | SkillScript: ranged_weapon |
| SKILL_SPIRIT_SPEAK | 32 | SkillScript: seance |
| SKILL_STEALING | 33 | SkillScript: stealing |
| SKILL_TAILORING | 34 | SkillScript: tailoring |
| SKILL_ANIMAL_TAMING | 35 | SkillScript: tame |
| SKILL_TASTE_ID | 36 | SkillScript: taste |
| SKILL_TINKERING | 37 | SkillScript: tinkering |
| SKILL_TRACKING | 38 | SkillScript: tracking |
| SKILL_VETERINARY | 39 | SkillScript: veterinarian |
| SKILL_SWORDSMANSHIP | 40 | SkillScript: melee_fighting |
| SKILL_MACE_FIGHTING | 41 | SkillScript: melee_fighting |
| SKILL_FENCING | 42 | SkillScript: melee_fighting |
| SKILL_WRESTLING | 43 | SkillScript: melee_fighting |
| SKILL_LUMBERJACKING | 44 | SkillScript: bladed |
| SKILL_MINING | 45 | SkillScript: bladed |
| SKILL_MEDITATION | 46 | SkillScript: meditation |
| SKILL_STEALTH | 47 | SkillScript: stealth |
| SKILL_REMOVE_TRAP | 48 | SkillScript: removetrap |
| SKILL_MAX | 49 | `MAX_SKILLS=50`; slot 49 unused in skills.txt |

---

**Notes on non-candidates in this group:**

- The `animId` values (4, 5, 6, 12, 0x09–0x0E) in the body-type dispatch blocks are UO client body-animation frame indices from the MUL files, not a server-side enum — they are data constants, not a discriminated type.
- The body-type thresholds (0x0C, 5, 0x96, 0xC8, 0x190) are range checks against client body IDs, not an enum.
- `ARMOR_GROUP_COUNT 14` / `ARMOR_SLOTS_PER_GRP 4` are counts, excluded per spec.
