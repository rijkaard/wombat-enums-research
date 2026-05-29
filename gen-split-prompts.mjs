#!/usr/bin/env node
// gen-split-prompts.mjs — splits large patch prompts that exceed 64K output tokens
// Splits switch blocks into chunks of chunkSize and generates one prompt per chunk.

import fs from 'fs';
import path from 'path';

const OUO  = '/workspace/agent/ultima-online/ouo';
const OUT  = '/workspace/agent/ultima-online/ouo-enums/replace-prompts';
const ENUMS_H = fs.readFileSync(`${OUO}/enumerations.h`, 'utf8');

function read(f) {
  return fs.readFileSync(f, 'utf8');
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

const PATCH_HEADER = (file, enumHints, sections, partLabel) => `\
You are analyzing a decompiled C source file from the Ultima Online demo server (June 1998).

Your task: identify places where magic integer literals should be replaced with enum values from
enumerations.h, then output the replacements as JSON.

RULES:
1. Only replace integers that are switch case values OR function/macro arguments where context
   makes the enum clearly applicable.
2. Do NOT replace integers in arithmetic, array sizes, bitwise ops, or if meaning is ambiguous.
3. Each "old" string must be UNIQUE within the file. Include the MINIMUM context needed —
   typically just the function name comment and the case line (2 lines max).
   Keep "old" strings as SHORT as possible while remaining unique.
4. Keep indentation, whitespace, and all non-replaced tokens identical.
5. Produce COMPACT JSON — no extra whitespace, no trailing commas.

ENUM HINTS for this file:
${enumHints}

Output ONLY valid JSON in this exact format (no markdown, no preamble, no explanation):
{"file":"${path.basename(file)}","replacements":[{"old":"exact string","new":"same with enum"},{"old":"...","new":"..."}]}

If no replacements: {"file":"${path.basename(file)}","replacements":[]}

=== enumerations.h ===
${ENUMS_H}

=== SOURCE SECTIONS from ${path.basename(file)} — ${partLabel} ===
${sections}
`;

const targets = [
  {
    file: `${OUO}/packet_handler.c`,
    chunkSize: 3,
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
    file: `${OUO}/wombat_exec.c`,
    chunkSize: 7,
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

for (const t of targets) {
  const src = read(t.file);
  const base = path.basename(t.file, '.c');
  const blocks = switchBlocks(src, path.basename(t.file));
  console.log(`${base}: ${blocks.length} switch blocks → chunks of ${t.chunkSize}`);

  for (let i = 0; i < blocks.length; i += t.chunkSize) {
    const chunk = blocks.slice(i, i + t.chunkSize);
    const part = Math.floor(i / t.chunkSize) + 1;
    const total = Math.ceil(blocks.length / t.chunkSize);
    const label = `part ${part}/${total} (blocks ${i+1}-${Math.min(i+t.chunkSize, blocks.length)})`;
    const sections = chunk.join('\n\n---\n\n');
    const prompt = PATCH_HEADER(t.file, t.hints, sections, label);
    const outfile = path.join(OUT, `split-${base}-${String(part).padStart(2,'0')}.txt`);
    fs.writeFileSync(outfile, prompt);
    console.log(`  ${path.basename(outfile)}: ${chunk.length} blocks, ${(prompt.length/1024).toFixed(1)} KB`);
  }
}
console.log('Done.');
