#!/usr/bin/env node
// gen-prompts.mjs — generates enum-research prompts for each ouo source group
// Usage: node gen-prompts.mjs
// Output: prompts/01-packets.txt ... prompts/10-wombat.txt

import fs from 'fs';
import path from 'path';

const OUO    = '/workspace/agent/ultima-online/ouo';
const RUNDIR = '/workspace/agent/ultima-online/rundir';
const OUT    = '/workspace/agent/ultima-online/ouo-enums/prompts';
fs.mkdirSync(OUT, { recursive: true });

const SYSTEM = `\
You are analyzing decompiled C source code from the Ultima Online demo server (June 1998, binary "ouo"). This is reverse-engineered code — integer constants that were originally enums lost their names during decompilation.

Your task: identify ALL integer constants that clearly belong to a named enum — i.e. discrete values forming a logical named set. Prioritise switch-statement cases, then #define sequences, then magic integers in comparisons.

**ALREADY DEFINED — skip these entirely:**
- EntityTypeTag (ETYPE_ITEM=1, ETYPE_CONTAINER=2, ETYPE_WEAPON=3, ETYPE_MOBILE=4, ETYPE_NPC=5, ETYPE_PLAYER=6, ETYPE_SHOPKEEPER=7, ETYPE_GUARD=12, ETYPE_MULTI=8, ETYPE_EGG=9, ETYPE_SIGNPOST=10, ETYPE_BBOARD=11)
- EventType (in entity.h)
- AccountFlag bitmask (in account.h)
- ItemFlag bitmask (in item.h)
- FeatureFlag bitmask (in feature.h)
- MobileFlag bitmask (in mobile.h)
- PlayerFlag bitmask (in player.h)
- TileFlag, LandTileFlag, TerrainTileFlag bitmasks (in terrain.h)
- CipherType, GameCipher, Protocol (in version.h)
- PacketType_* — inbound opcodes (in packet_handler.h)
- TIMER_EVENT_* #defines (in timer.h) — these SHOULD become an enum, note that
- VT_* #defines in vtable.h — vtable byte offsets, keep as #define

**DO NOT include:**
- Bitmask / flag values (those are bit-OR'd together, not mutually exclusive)
- Sizes, counts, buffer lengths, array dimensions
- Version numbers, magic file signatures
- Crypto constants

**OUTPUT FORMAT — output ONLY markdown, nothing else:**

For each enum candidate:

## CandidateName
**Source:** file.c:line-range
**Usage:** one-line description of what this discriminates
**Confidence:** high | medium | low

| Member | Value | Notes |
|--------|-------|-------|
| MEMBER_A | 0 | brief context |
| MEMBER_B | 1 | brief context |

---

If a section has no new candidates: write *No new enum candidates.*

`;

function read(f) {
  try { return fs.readFileSync(f, 'utf8'); }
  catch { return `[NOT FOUND: ${f}]`; }
}

// Extract switch blocks with up to maxLines lines each
function switchBlocks(src, filename) {
  const lines = src.split('\n');
  const blocks = [];
  let depth = 0, start = -1;

  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (start < 0 && /\bswitch\s*\(/.test(l)) {
      start = Math.max(0, i - 3);
      depth = 0;
    }
    if (start >= 0) {
      depth += (l.match(/\{/g) || []).length;
      depth -= (l.match(/\}/g) || []).length;
      if (depth <= 0) {
        const end = Math.min(lines.length - 1, i + 1);
        blocks.push(`// ${filename} lines ${start + 1}-${end + 1}:\n` +
          lines.slice(start, end + 1).join('\n'));
        start = -1;
      }
    }
  }
  return blocks;
}

// Extract groups of >=2 consecutive #define NAME integer lines
function defineGroups(src, filename) {
  const lines = src.split('\n');
  const groups = [];
  let cur = [];

  for (let i = 0; i < lines.length; i++) {
    if (/^#define\s+\w+\s+(0x[0-9a-fA-F]+|\d+)/.test(lines[i])) {
      cur.push(`L${i+1}: ${lines[i].trim()}`);
    } else {
      if (cur.length >= 2) groups.push(cur.join('\n'));
      cur = [];
    }
  }
  if (cur.length >= 2) groups.push(cur.join('\n'));
  return groups;
}

// Build section for a large .c file: switch blocks + define groups
function largeSec(filepath) {
  const src = read(filepath);
  if (src.startsWith('[NOT FOUND')) return `=== ${path.basename(filepath)} ===\n${src}\n\n`;
  const name = path.basename(filepath);
  let out = '';

  const sw = switchBlocks(src, name);
  if (sw.length) out += `=== ${name} (switch statements) ===\n${sw.join('\n\n---\n')}\n\n`;

  const dg = defineGroups(src, name);
  if (dg.length) out += `=== ${name} (#define groups) ===\n${dg.join('\n---\n')}\n\n`;

  return out || `=== ${name} ===\n[no switches or define groups found]\n\n`;
}

// Full file inclusion
function fullSec(filepath) {
  return `=== ${path.basename(filepath)} ===\n${read(filepath)}\n\n`;
}

// Header file (always full, they're small)
const hdr = fullSec;

const groups = [
  {
    id: '01', name: 'packets',
    focus: 'Outbound packet opcodes, speech modes (regular/emote/whisper/yell/system/gm), target cursor types (object/tile/cancel), map commands, bboard sub-commands, GUMP IDs for containers/paperdoll.',
    build: () =>
      hdr(`${OUO}/packet_handler.h`) +
      largeSec(`${OUO}/packet_handler.c`) +
      hdr(`${OUO}/packet_manager.h`) +
      hdr(`${OUO}/packet_utils.h`) +
      hdr(`${OUO}/socket.h`) +
      hdr(`${OUO}/usersock.h`) +
      largeSec(`${OUO}/usersock.c`),
  },
  {
    id: '02', name: 'mobile-player',
    focus: 'Direction (0-7: N/NE/E/SE/S/SW/W/NW), notoriety levels (1-6: innocent/friend/animal/criminal/enemy/murderer), stat indices (0=Str/1=Dex/2=Int), movement types, body type groups, swing states, death causes, war-mode changes.',
    build: () =>
      hdr(`${OUO}/mobile.h`) +
      largeSec(`${OUO}/mobile.c`) +
      hdr(`${OUO}/player.h`) +
      largeSec(`${OUO}/player.c`) +
      hdr(`${OUO}/account.h`) +
      largeSec(`${OUO}/account.c`),
  },
  {
    id: '03', name: 'npc',
    focus: 'NPC AI states, action types (wander/idle/combat/flee), speech act types, aiByte3 modes, schedule states, patrol vs wander modes.',
    build: () =>
      hdr(`${OUO}/npc.h`) +
      largeSec(`${OUO}/npc.c`) +
      hdr(`${OUO}/shopkeeper.h`) +
      largeSec(`${OUO}/shopkeeper.c`),
  },
  {
    id: '04', name: 'items',
    focus: 'Container body types / GUMP IDs, item move types (pick up/equip/drop), equipment layer/slot IDs, corpse flags, weapon damage categories.',
    build: () =>
      hdr(`${OUO}/item.h`) +
      largeSec(`${OUO}/item.c`) +
      hdr(`${OUO}/container.h`) +
      largeSec(`${OUO}/container.c`) +
      hdr(`${OUO}/corpse.h`) +
      largeSec(`${OUO}/corpse.c`) +
      hdr(`${OUO}/weapon.h`) +
      largeSec(`${OUO}/weapon.c`),
  },
  {
    id: '05', name: 'combat-anim-skill',
    focus: 'Animation command types (anim.c switch on cmd->type), combat result codes (hit/miss/block/die), swing types, skill IDs as integer indices (cross-ref skills.txt order), damage types.',
    build: () =>
      hdr(`${OUO}/anim.h`) +
      fullSec(`${OUO}/anim.c`) +
      hdr(`${OUO}/combat.h`) +
      largeSec(`${OUO}/combat.c`) +
      hdr(`${OUO}/skill.h`) +
      largeSec(`${OUO}/skill.c`) +
      `=== rundir/skills.txt (skill names in order = their IDs 0..N) ===\n${read(`${RUNDIR}/skills.txt`)}\n\n`,
  },
  {
    id: '06', name: 'world-entity',
    focus: 'Movement result/return codes, save-format type characters (@=D/@=M etc. — some may be missing), entity move types, chunk save modes, region/block types.',
    build: () =>
      hdr(`${OUO}/entity.h`) +
      largeSec(`${OUO}/entity.c`) +
      hdr(`${OUO}/dynamic.h`) +
      largeSec(`${OUO}/dynamic.c`) +
      hdr(`${OUO}/blockmanager.h`) +
      largeSec(`${OUO}/blockmanager.c`) +
      hdr(`${OUO}/region.h`) +
      largeSec(`${OUO}/region.c`) +
      hdr(`${OUO}/location.h`) +
      largeSec(`${OUO}/world.c`),
  },
  {
    id: '07', name: 'resources',
    focus: 'Resource node types, harvest result codes, resource entity operation types, parent entity type for bankdefs (which entity type owns a resource bank), CEgg transfer semantics.',
    build: () =>
      hdr(`${OUO}/resbank.h`) +
      largeSec(`${OUO}/resbank.c`) +
      hdr(`${OUO}/res.h`) +
      largeSec(`${OUO}/res.c`) +
      hdr(`${OUO}/resource_entity.h`) +
      largeSec(`${OUO}/resource_entity.c`) +
      hdr(`${OUO}/egg.h`) +
      largeSec(`${OUO}/egg.c`) +
      hdr(`${OUO}/bankdefs.h`) +
      largeSec(`${OUO}/bankdefs.c`) +
      `=== rundir/bankdefs.txt ===\n${read(`${RUNDIR}/bankdefs.txt`)}\n\n`,
  },
  {
    id: '08', name: 'systems',
    focus: 'Timer events (TIMER_EVENT_* already as #defines — propose as enum), gamecentmon event types, gmedit command codes, trade states, help-queue node types, magic spell IDs if numbered.',
    build: () =>
      hdr(`${OUO}/timer.h`) +
      hdr(`${OUO}/gmedit.h`) +
      largeSec(`${OUO}/gmedit.c`) +
      hdr(`${OUO}/scommand.h`) +
      largeSec(`${OUO}/scommand.c`) +
      hdr(`${OUO}/magicfactory.h`) +
      largeSec(`${OUO}/magicfactory.c`) +
      hdr(`${OUO}/magiclist.h`) +
      largeSec(`${OUO}/magiclist.c`) +
      hdr(`${OUO}/gamecentmon.h`) +
      largeSec(`${OUO}/gamecentmon.c`) +
      largeSec(`${OUO}/help_queue.c`) +
      hdr(`${OUO}/trade.h`) +
      largeSec(`${OUO}/trade.c`),
  },
  {
    id: '09', name: 'wombat-types',
    focus: 'Wombat token type constants, list node type tags, objvar node type tags, nodepool node types, wombat trigger type IDs (these will be integers 0..N mapping to trigger names).',
    build: () =>
      fullSec(`${OUO}/wombat.h`) +
      hdr(`${OUO}/list.h`) +
      largeSec(`${OUO}/list.c`) +
      hdr(`${OUO}/objvar.h`) +
      largeSec(`${OUO}/objvar.c`) +
      hdr(`${OUO}/nodepool.h`) +
      largeSec(`${OUO}/nodepool.c`) +
      hdr(`${OUO}/wombat_escript.h`) +
      largeSec(`${OUO}/wombat_escript.c`),
  },
  {
    id: '10', name: 'wombat-exec',
    focus: 'Integer constants in wombat_exec.c: trigger dispatch IDs, script-API integer arguments (e.g. layer IDs passed to Script_Equip, stat IDs passed to Script_GetStat, direction constants, notoriety constants used in Script_GetNotoriety), any switch-on-integer in the script execution engine.',
    build: () =>
      largeSec(`${OUO}/wombat_exec.c`) +
      largeSec(`${OUO}/wombat_stl.c`),
  },
];

for (const g of groups) {
  const body = g.build();
  const prompt = `${SYSTEM}**THIS GROUP FOCUS:** ${g.focus}\n\n${body}`;
  const outfile = path.join(OUT, `${g.id}-${g.name}.txt`);
  fs.writeFileSync(outfile, prompt);
  const kb = (prompt.length / 1024).toFixed(1);
  console.log(`${g.id}-${g.name}: ${kb} KB`);
}
console.log('Done. Prompts written to', OUT);
