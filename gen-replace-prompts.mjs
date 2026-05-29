#!/usr/bin/env node
// gen-replace-prompts.mjs — generates enum-replacement prompts for each ouo source file
// Strategy:
//   ≤2000 lines → "full-file" mode: agent outputs the entire modified file
//   >2000 lines → "patch" mode: agent outputs JSON [{old,new}] replacement pairs
// Usage: node gen-replace-prompts.mjs
// Output: replace-prompts/  (txt prompt per file, mode noted in filename prefix)

import fs from 'fs';
import path from 'path';

const OUO  = '/workspace/agent/ultima-online/ouo';
const OUT  = '/workspace/agent/ultima-online/ouo-enums/replace-prompts';
fs.mkdirSync(OUT, { recursive: true });

const ENUMS_H = fs.readFileSync(`${OUO}/enumerations.h`, 'utf8');

function read(f) {
  try { return fs.readFileSync(f, 'utf8'); }
  catch { return null; }
}

function switchBlocks(src, filename) {
  const lines = src.split('\n');
  const blocks = [];
  let depth = 0, start = -1;
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (start < 0 && /\bswitch\s*\(/.test(l)) { start = Math.max(0, i - 4); depth = 0; }
    if (start >= 0) {
      depth += (l.match(/\{/g) || []).length;
      depth -= (l.match(/\}/g) || []).length;
      if (depth <= 0) {
        const end = Math.min(lines.length - 1, i + 1);
        blocks.push(`/* ${filename} lines ${start+1}-${end+1} */\n` +
          lines.slice(start, end+1).join('\n'));
        start = -1;
      }
    }
  }
  return blocks;
}

const FULL_HEADER = (file, enumHints) => `\
You are editing a decompiled C source file from the Ultima Online demo server (June 1998).

Your task: replace ONLY magic integer literals with the corresponding enum values from enumerations.h
where you can identify the correspondence with HIGH confidence. Do NOT change anything else —
not logic, not comments, not indentation, not variable names, not function calls beyond replacing integer arguments.

RULES:
1. Only replace integers that are switch case values OR function/macro arguments where context
   makes the enum clearly applicable.
2. Do NOT replace integers in arithmetic, array sizes, bitwise ops, or if meaning is ambiguous.
3. Do NOT add #include or type casts.
4. Preserve EXACT indentation and formatting everywhere.
5. Do NOT add comments explaining replacements — just make the substitution.

ENUM HINTS for this file:
${enumHints}

Output the COMPLETE modified file verbatim (no markdown fences, no preamble, no explanation).
If you make zero replacements, output the file unchanged.

=== enumerations.h ===
${ENUMS_H}

=== ${path.basename(file)} ===
${read(file)}
`;

const PATCH_HEADER = (file, enumHints, sections) => `\
You are analyzing a decompiled C source file from the Ultima Online demo server (June 1998).

Your task: identify places where magic integer literals should be replaced with enum values from
enumerations.h, then output the replacements as JSON.

RULES:
1. Only replace integers that are switch case values OR function/macro arguments where context
   makes the enum clearly applicable.
2. Do NOT replace integers in arithmetic, array sizes, bitwise ops, or if meaning is ambiguous.
3. Each "old" string must be UNIQUE within the file so a simple text substitution will find
   the right location. Include enough surrounding context (1-2 lines) to make it unique.
4. Keep indentation, whitespace, and all non-replaced tokens identical.

ENUM HINTS for this file:
${enumHints}

Output ONLY valid JSON in this exact format (no markdown, no preamble):
{
  "file": "${path.basename(file)}",
  "replacements": [
    {"old": "exact string from file", "new": "same string with integer replaced by enum name"},
    ...
  ]
}

If no replacements are warranted, output: {"file": "${path.basename(file)}", "replacements": []}

=== enumerations.h ===
${ENUMS_H}

=== RELEVANT SOURCE SECTIONS from ${path.basename(file)} ===
${sections}
`;

// ── Target files with their enum hints ──────────────────────────────────────

const targets = [
  {
    file: `${OUO}/anim.c`,
    hints: `
- switch (cmd->type) → AnimSeqCmdType: ANIMCMD_LOC_EFFECT=0, ANIMCMD_MOB_EFFECT=1, ANIMCMD_LIGHTNING=2, ANIMCMD_MISSILE_LOC2LOC=3, ANIMCMD_MISSILE_LOC2MOB=4, ANIMCMD_MISSILE_MOB2LOC=5, ANIMCMD_MISSILE_MOB2MOB=6, ANIMCMD_ANIMATE_MOBILE=7, ANIMCMD_SFX=8, ANIMCMD_SFX_TO=9
- First arg of PacketManager_MakePacket_EFFECT calls → EffectType: EFFECT_MISSILE=0, EFFECT_LIGHTNING=1, EFFECT_LOC_FIXED=2, EFFECT_MOB_FIXED=3`,
  },
  {
    file: `${OUO}/combat.c`,
    hints: `
- switch (swingType) / Combat_GetSwingAnimType return → SwingAnimType: SWINGANIM_SLASH=0, SWINGANIM_BACKHAND=1, SWINGANIM_OVERHEAD=2
- switch (mob->swingState) and swingState assignments → SwingState: SWING_IDLE=0, SWING_WINDUP=1, SWING_READY=2, SWING_FIRED=3 (return-only)
- switch (r) is a combat-result local var, not a named enum — leave those alone unless comments clarify`,
  },
  {
    file: `${OUO}/container.c`,
    hints: `
- switch (bodyType) and switch (gumpId) in CItem_GetContainerGump → ContainerGumpId (CGUMP_*): CGUMP_BACKPACK=0x3C, CGUMP_LEATHERBAG=0x3D, CGUMP_GENERIC=0x3E, CGUMP_KEG=0x3F, CGUMP_BANKBOX=0x41, CGUMP_MEDCRATE_EAST=0x42, CGUMP_WOODBOX_SOUTH=0x43, CGUMP_LARGECHEST=0x44, CGUMP_SHIPHOLD=0x47, CGUMP_ARMOIRE=0x48, CGUMP_MEDCRATE_SOUTH=0x49, CGUMP_METALCHEST_SMALL=0x4A, CGUMP_METALBOX=0x4B, CGUMP_SECURETRADE=0x4C, CGUMP_BOOKCASE=0x4D, CGUMP_FANCYDRESSER_A=0x4E, CGUMP_FANCYDRESSER_B=0x4F, CGUMP_WOODCHEST=0x51, CGUMP_COFFIN=0x52, CGUMP_SPELLBOOK=0x91A, CGUMP_SCROLLCASE=0x92E
- switch (moveType) → SurfaceMoveType: SMT_WALK=0, SMT_RUN=1, SMT_FLY=2, SMT_CREATURE_A=3, SMT_CREATURE_B=4, SMT_EXTENDED=5, SMT_DOOR_AWARE=6, SMT_WATER=7, SMT_MOUNT=8`,
  },
  {
    file: `${OUO}/entity.c`,
    hints: `
- switch (moveType) in entity move/passability functions → MoveType: MOVETYPE_WALK=0, MOVETYPE_RUN=1, MOVETYPE_MOVE2=2, MOVETYPE_GHOST=3, MOVETYPE_FLY=4, MOVETYPE_SWIM=5, MOVETYPE_MOVE6=6, MOVETYPE_BLOCKED=7, MOVETYPE_BOAT=8`,
  },
  {
    file: `${OUO}/skill.c`,
    hints: `
- switch on stat index (0/1/2 in CSkillDef_GetStatWeight, CSkillDef_GetStatReq) → StatIndex: STAT_STR=0, STAT_DEX=1, STAT_INT=2`,
  },
  {
    file: `${OUO}/bankdefs.c`,
    hints: `
- switch (parentType) outer → ResBankSetType: SET_TYPE_WALL=0, SET_TYPE_HOUSE=1, SET_TYPE_TREE=2, SET_TYPE_TERRAIN=3, SET_TYPE_ROOF=4, SET_TYPE_FLATROOF=5, SET_TYPE_COASTLINE=6, SET_TYPE_TRANSITION=7
- inner switch on subtype within case 0 (wall) → WallMemberSubtype: WALL_SUB_NS=0, WALL_SUB_EW=1, WALL_SUB_N_CORNER=2, WALL_SUB_S_CORNER=7, WALL_SUB_ROOF_BIT_1=0xA, WALL_SUB_ROOF_BIT_2=0xB, WALL_SUB_UNKNOWN=0xC
- inner switch on subtype within case 4 (roof) → RoofMemberSubtype: ROOF_SUB_PIECE_1=0 .. ROOF_SUB_UNKNOWN=0x11
- inner switch on subtype within case 6 (coastline) → CoastlineMemberSubtype: COAST_SUB_* values
- inner switch on subtype within case 7 (transition) → TransitionMemberSubtype: TRANS_SUB_* values`,
  },
  {
    file: `${OUO}/gamecentmon.c`,
    hints: `
- switch (eventType - 1) in server handler → GCMServerEventType (values ARE eventType, not eventType-1): GCM_SRV_STATUS_QUERY=1 .. GCM_SRV_TICK_NPCS=7 (cases are 0..6 because eventType-1)
- switch (eventType - 1) in monitor handler → GCMMonEventType: GCM_MON_BROADCAST_REGIONS=1 .. GCM_MON_SET_AI_TIMER=11 (cases 0..10)
- switch (caseIndex) in NPC action handler → GCMNPCActionType: GCM_NPC_BROADCAST_SUBTYPE=0 .. GCM_NPC_BROADCAST_9=9
NOTE: the switch is on eventType-1 so case 0 = GCM_SRV_STATUS_QUERY (eventType=1), not GCM_SRV_STATUS_QUERY. Replace with (GCM_SRV_STATUS_QUERY - 1) or leave as-is — only replace if it produces clearer code`,
  },
  {
    file: `${OUO}/world.c`,
    hints: `
- switch (mode) in CWorld_InitDecay → DecayMode: DECAY_NORMAL=0, DECAY_FAST=1, DECAY_INSTANT=3 (value 2 unused)`,
  },
  {
    file: `${OUO}/timer.c`,
    hints: `
- Any integer compared against or used as a timer event type (1-20 range) → TimerEventType: TIMER_EVENT_DELETE=1 .. TIMER_EVENT_CTRL_TIMEOUT=20. These values are also written as TIMER_EVENT_* #defines in timer.h — either form is fine after replacement`,
  },
  // Large files → patch mode (section extraction happens automatically below)
  {
    file: `${OUO}/dynamic.c`,
    hints: `
- switch (typeChar) or switch (c) in the save/load dispatch → SaveTypeChar: SAVE_CONTAINER='c', SAVE_WEAPON='w', SAVE_MOBILE='m', SAVE_NPC='n', SAVE_PLAYER='p', SAVE_SHOPKEEPER='s', SAVE_GUARD='g', SAVE_EGG='e', SAVE_SIGNPOST='z', SAVE_BBOARD='b'. Note: the switch normalizes to lowercase via += 0x20. SAVE_CORPSE='x' is ambiguous with entity.h ETYPE_MULTI comment — leave 'x' replacements out if unsure.
- EntityTypeTag literals (ETYPE_*) in load dispatch: already defined in entity.h — only use those names if context is clearly an entity type`,
  },
  {
    file: `${OUO}/mobile.c`,
    hints: `
- switch on stat index (0/1/2) → StatIndex: STAT_STR=0, STAT_DEX=1, STAT_INT=2
- switch on statType (0=HP, 1=MANA, 2=STAMINA, 3=ALL) → StatUpdateType: STATUPDATE_HP=0, STATUPDATE_MANA=1, STATUPDATE_STAMINA=2, STATUPDATE_ALL=3
- movementType field values (1/3/5) → MovementType: MOVTYPE_WALK=1, MOVTYPE_SWIM=3, MOVTYPE_FLY=5
- direction values (0-7) in any direction switch or comparison → Direction: DIR_NORTH=0, DIR_NORTHEAST=1, DIR_EAST=2, DIR_SOUTHEAST=3, DIR_SOUTH=4, DIR_SOUTHWEST=5, DIR_WEST=6, DIR_NORTHWEST=7
- swingState assignments/comparisons → SwingState: SWING_IDLE=0, SWING_WINDUP=1, SWING_READY=2
- notoriety level (1-6) → NotorietyLevel: NOTO_INNOCENT=1 .. NOTO_MURDERER=6`,
  },
  {
    file: `${OUO}/player.c`,
    hints: `
- switch on bestSkill (paperdoll title) — each case value → SkillId: SKILL_ALCHEMY=0 .. SKILL_REMOVE_TRAP=48
- switch on bestValue/100 (rank) → SkillProficiencyRank: RANK_NONE=0..2, RANK_NEOPHYTE=3 .. RANK_GRANDMASTER=10
- counType tag comparisons (1/2/3) → CounselorType: COUN_SEER=1, COUN_COUNSELOR=2, COUN_SENIOR=3
- BusyMessage type (0/1) → BusyType: BUSY_SKILL=0, BUSY_ACTION=1
- sex comparisons (0/1) → MobileSex: SEX_MALE=0, SEX_FEMALE=1`,
  },
  {
    file: `${OUO}/npc.c`,
    hints: `
- switch (actionType) in NPCScan → NPCScanActionType: NPC_SCAN_ATTACK=0, NPC_SCAN_PACK_MERGE=1, NPC_SCAN_FLEE=2
- switch (state) in CNPC_IdleScan → NPCIdleScanState: ISCAN_WANDER=0, ISCAN_PURSUE=1, ISCAN_RUNAWAY=2, ISCAN_COMBAT=3, ISCAN_FOLLOWING=4, ISCAN_TALKING=5, ISCAN_LOITER=6, ISCAN_SLEEP=7, ISCAN_IDLE=10
- switch (state) in CMobile_NPC_SetAIState → NPCAnimAction: NPC_ANIM_WANDER=1, NPC_ANIM_IDLE_SOUND=2, NPC_ANIM_WANDER_VARIETY=3, NPC_ANIM_COMBAT_SWING=4, NPC_ANIM_COMBAT_WANDER=5
- aiState constants elsewhere in the file — those are a separate state machine not fully enumerated; only replace the cases above if clear`,
  },
  {
    file: `${OUO}/packet_handler.c`,
    hints: `
- switch (speechType) in HandlePacket_SPEECH → SpeechMode: SPEECH_REGULAR=0, SPEECH_BROADCAST=1, SPEECH_EMOTE=2, SPEECH_SYSTEM=3, SPEECH_FOCUSED=4, SPEECH_SPELL=6, SPEECH_WHISPER=8, SPEECH_YELL=9
- switch on type/subcommand in HandlePacket_BBOARD → BBoard_SubCmd: BBOARD_REQ_POST_BODY=3, BBOARD_REQ_BOARD_SUMMARY=4, BBOARD_POST_MESSAGE=5, BBOARD_REMOVE_POST=6
- switch on subcommand in HandlePacket_GODCOMMAND → GodCmdSubType: GCMD_OUTDATED=0, GCMD_CREATE_DYNAMIC=4, GCMD_DELETE_TOP=5, GCMD_SET_HIDDEN=6, GCMD_CREATE_NPC=7, GCMD_CREATE_STATIC=11
- switch on subcommand in HandlePacket_TEXT_ENTRY (macro actions) → MacroSubCmd: MACRO_USE_SKILL=0x24, MACRO_CAST_SPELL_NAME=0x26, MACRO_OPEN_SPELLBOOK=0x27, MACRO_OPEN_DOOR_EQUIP=0x43, MACRO_CAST_SPELL_ID=0x56, MACRO_TOGGLE_DIR_FLAG=0x57, MACRO_OPEN_DOOR_SPATIAL=0x58, MACRO_LAST_SPELL=0x59, MACRO_SET_COMBAT_BYTES=0x5C, MACRO_BOW_SALUTE=0xC7
- switch on cmd in HandlePacket_TriggerEdit → TriggerEditCmd: TEDIT_QUERY_ENTITY=0, TEDIT_ATTACH_SCRIPT=1, TEDIT_OP_CALL=2, TEDIT_SET_OBJVAR=4, TEDIT_SET_STRING_PROP=5, TEDIT_OP_546F=7, TEDIT_TAG_SEARCH=8, TEDIT_SCRIPT_CALLBACK=9, TEDIT_DELETE_ENTITIES=10
- ObjVar type constants (0/1/3/4) → ObjVarType: OBJVAR_INT=0, OBJVAR_STR=1, OBJVAR_LOC=3, OBJVAR_OBJ=4
- Door facing values (0-7) → DoorFacing: DOOR_FACING_0=0 .. DOOR_FACING_7=7`,
  },
  {
    file: `${OUO}/item.c`,
    hints: `
- switch (moveType) → SurfaceMoveType: SMT_WALK=0, SMT_RUN=1, SMT_FLY=2, SMT_CREATURE_A=3, SMT_CREATURE_B=4, SMT_EXTENDED=5, SMT_DOOR_AWARE=6, SMT_WATER=7, SMT_MOUNT=8
- switch (flags) for article bits → ItemArticle: ARTICLE_NONE=0x0000, ARTICLE_A=0x4000, ARTICLE_AN=0x8000, ARTICLE_THE=0xC000`,
  },
  {
    file: `${OUO}/wombat_exec.c`,
    hints: `
- switch (node->type) or similar on wombat node types → WombatNodeType: WNODE_HANDLER_REF=0, WNODE_FUNC_CALL=1, WNODE_TRIG_VAR_RVAL=2, WNODE_LOCAL_VAR_LVAL=3, WNODE_LOCAL_VAR_RVAL=4, WNODE_TRIG_VAR_LVAL=5, WNODE_INT_LITERAL=6, WNODE_STRING_LITERAL=7, WNODE_USTRING_LITERAL=8, WNODE_GOTO_LABEL=9, WNODE_SEMI=10
- switch on typeId or type comparisons → WombatType: WTYPE_INT=0, WTYPE_STRING=1, WTYPE_USTRING=2, WTYPE_LOC=3, WTYPE_OBJ=4, WTYPE_LIST=5, WTYPE_VOID=6, WTYPE_UNKNOWN=7
- switch on callConv / large handler dispatch switch → HandlerCallConv: HCALL_VOID_0=0, HCALL_RET_0=1, HCALL_VOID_1V=2 ... (values 0-169)
- direction values (0-7) in direction string arrays → Direction: DIR_NORTH=0 .. DIR_NORTHWEST=7
- mob classification (0-3) → MobTypeClass: MOB_CLASS_UNKNOWN=0, MOB_CLASS_ANIMAL=1, MOB_CLASS_MONSTER=2, MOB_CLASS_PERSON=3
- max stat (0-2) in Script_GetMaxStat/Script_SetMaxStat → MaxStatId: STAT_MAX_HP=0, STAT_MAX_STAMINA=1, STAT_MAX_MANA=2
- distance rating (0-5) in distance string table → DistanceRating: DIST_HERE=0, DIST_SHORT=1, DIST_WAYS=2, DIST_FAIR=3, DIST_LONG=4, DIST_QUITE_LONG=5
- sort type (0/2/4) in Script_SortList → SortListType: SORT_INT=0, SORT_STRING=2, SORT_OBJ=4
- resource name (0-3) in Script_GetResTypeName → ResourceNameId: RESNAME_FOOD=0, RESNAME_1=1, RESNAME_2=2, RESNAME_3=3`,
  },
];

// Build prompts
const PATCH_LIMIT = 2000;

for (const t of targets) {
  const src = read(t.file);
  if (!src) { console.log(`SKIP (not found): ${t.file}`); continue; }

  const lines = src.split('\n').length;
  const base = path.basename(t.file, '.c');

  if (lines <= PATCH_LIMIT) {
    // Full-file mode
    const prompt = FULL_HEADER(t.file, t.hints);
    const outfile = path.join(OUT, `full-${base}.txt`);
    fs.writeFileSync(outfile, prompt);
    console.log(`full ${base}: ${lines} lines, prompt ${(prompt.length/1024).toFixed(1)} KB`);
  } else {
    // Patch mode: extract switch blocks as source sections
    const blocks = switchBlocks(src, path.basename(t.file));
    const sections = blocks.join('\n\n---\n\n');
    const prompt = PATCH_HEADER(t.file, t.hints, sections);
    const outfile = path.join(OUT, `patch-${base}.txt`);
    fs.writeFileSync(outfile, prompt);
    console.log(`patch ${base}: ${lines} lines, ${blocks.length} switch blocks, prompt ${(prompt.length/1024).toFixed(1)} KB`);
  }
}
console.log('Done. Prompts written to', OUT);
