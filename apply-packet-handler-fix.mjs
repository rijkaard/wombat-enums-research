#!/usr/bin/env node
// apply-packet-handler-fix.mjs
// Programmatic replacements in packet_handler.c that the agent couldn't handle cleanly:
//   - TriggerEdit switch cases 0-9 (agent missed because not-first-case context)
//   - Both door-facing switches (agent produced DUPEs)

import fs from 'fs';
import path from 'path';

const OUO  = '/workspace/agent/ultima-online/ouo';
const FILE = path.join(OUO, 'packet_handler.c');
const DRY  = process.argv.includes('--dry-run');

let src = fs.readFileSync(FILE, 'utf8');
let totalApplied = 0;

function replaceInBlock(blockStart, blockEnd, caseMap, label) {
  let block = src.slice(blockStart, blockEnd);
  let replaced = 0;
  for (const [val, name] of Object.entries(caseMap)) {
    const old = `\tcase ${val}:\n`;
    const neo = `\tcase ${name}:\n`;
    if (block.includes(old)) {
      block = block.replaceAll(old, neo);
      replaced++;
    }
  }
  if (replaced > 0) {
    src = src.slice(0, blockStart) + block + src.slice(blockEnd);
    totalApplied += replaced;
    console.log(`  ${label}: replaced ${replaced} case(s)`);
  } else {
    console.log(`  ${label}: no replacements`);
  }
}

// ── TriggerEdit switch: switch (switchVal) at ~line 7292 ──────────────────
// Anchored to unique context "if (switchVal > 0x0A)\n\t\t\tgoto epilogue;"
{
  const anchor = '\t\tif (switchVal > 0x0A)\n\t\t\tgoto epilogue;\n\n\t\tswitch (switchVal) {';
  const start = src.indexOf(anchor);
  if (start === -1) {
    console.log('  ERROR: TriggerEdit anchor not found');
  } else {
    let depth = 0, i = start + anchor.length - 1; // start at the '{'
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    const blockEnd = i + 1;
    // TriggerEdit cases use 2-tab indent; some have " {" suffix, some don't
    const teMap = {
      '0': 'TEDIT_QUERY_ENTITY', '1': 'TEDIT_ATTACH_SCRIPT', '2': 'TEDIT_OP_CALL',
      '4': 'TEDIT_SET_OBJVAR',   '5': 'TEDIT_SET_STRING_PROP', '7': 'TEDIT_OP_546F',
      '8': 'TEDIT_TAG_SEARCH',   '9': 'TEDIT_SCRIPT_CALLBACK', '10': 'TEDIT_DELETE_ENTITIES',
    };
    let block = src.slice(start, blockEnd);
    let replaced = 0;
    for (const [val, name] of Object.entries(teMap)) {
      for (const suffix of [':\n', ': {\n']) {
        // Prefix with \n so 4-tab nested cases (e.g. varSubType) are not matched
        const old = `\n\t\tcase ${val}${suffix}`;
        const neo = `\n\t\tcase ${name}${suffix}`;
        if (block.includes(old)) { block = block.replaceAll(old, neo); replaced++; }
      }
    }
    if (replaced > 0) {
      src = src.slice(0, start) + block + src.slice(blockEnd);
      totalApplied += replaced;
      console.log(`  TriggerEdit switch: replaced ${replaced} case(s)`);
    } else {
      console.log('  TriggerEdit switch: no replacements');
    }
  }
}

// ── Door facing: first switch (CWorld_GetItemLayer) ──────────────────────
{
  const anchor = 'doorType = CWorld_GetItemLayer(door->resourceEntity.entity.bodyType) & 0xFF;\n\n\tswitch (doorType) {';
  const start = src.indexOf(anchor);
  if (start === -1) {
    console.log('  ERROR: DoorFacing switch 1 anchor not found');
  } else {
    let depth = 0, i = start + anchor.length - 1;
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    replaceInBlock(start, i + 1, {
      '0': 'DOOR_FACING_0', '1': 'DOOR_FACING_1', '2': 'DOOR_FACING_2',
      '3': 'DOOR_FACING_3', '4': 'DOOR_FACING_4', '5': 'DOOR_FACING_5',
      '6': 'DOOR_FACING_6', '7': 'DOOR_FACING_7',
    }, 'DoorFacing switch 1');
  }
}

// ── Door facing: second switch (CItem_GetLayerThiscall) ──────────────────
{
  const anchor = 'doorType = CItem_GetLayerThiscall(door) & 0xFF;\n\n\tswitch (doorType) {';
  const start = src.indexOf(anchor);
  if (start === -1) {
    console.log('  ERROR: DoorFacing switch 2 anchor not found');
  } else {
    let depth = 0, i = start + anchor.length - 1;
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    replaceInBlock(start, i + 1, {
      '0': 'DOOR_FACING_0', '1': 'DOOR_FACING_1', '2': 'DOOR_FACING_2',
      '3': 'DOOR_FACING_3', '4': 'DOOR_FACING_4', '5': 'DOOR_FACING_5',
      '6': 'DOOR_FACING_6', '7': 'DOOR_FACING_7',
    }, 'DoorFacing switch 2');
  }
}

// ── ObjVar function call arguments (the ones agent DUPEd) ─────────────────
// ObjVar_SetStr(entity, &_n, 1, ...) — there are 2 occurrences with different
// first args; only replace the type argument (position 3, value 1 = OBJVAR_STR)
// Skip these as they require per-site context; the explicit cases below cover them.

// ── varSubType/tagType inner switch cases ─────────────────────────────────
// These are nested inside TriggerEdit cases; after the TriggerEdit switch has been
// processed we can find them by their unique surrounding context.
// switch (varSubType) { case 0: / 1: / 4:
{
  const anchor1 = '\t\t\t\tswitch (varSubType) {\n';
  let pos = 0, count = 0;
  while (true) {
    const idx = src.indexOf(anchor1, pos);
    if (idx === -1) break;
    // start at the '{' (anchor ends with '{\n', so -2)
    let depth = 0, i = idx + anchor1.length - 2;
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    const blockEnd = i + 1;
    const before = src.slice(0, idx);
    let block = src.slice(idx, blockEnd);
    let replaced = 0;
    for (const [val, name] of [['0','OBJVAR_INT'],['1','OBJVAR_STR'],['3','OBJVAR_LOC'],['4','OBJVAR_OBJ']]) {
      for (const sfx of [': {\n', ':\n']) {
        const old = `\t\t\t\tcase ${val}${sfx}`;
        const neo = `\t\t\t\tcase ${name}${sfx}`;
        if (block.includes(old)) { block = block.replace(old, neo); replaced++; }
      }
    }
    if (replaced > 0) {
      src = before + block + src.slice(blockEnd);
      totalApplied += replaced;
      count++;
    }
    pos = idx + 1;
  }
  if (count) console.log(`  varSubType switches: ${count} block(s) patched`);
}

// switch (tagType) inner cases
{
  const anchor1 = '\t\t\t\t\t\tswitch (tagType) {\n';
  let pos = 0, count = 0;
  while (true) {
    const idx = src.indexOf(anchor1, pos);
    if (idx === -1) break;
    let depth = 0, i = idx + anchor1.length - 2;
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    const blockEnd = i + 1;
    const before = src.slice(0, idx);
    let block = src.slice(idx, blockEnd);
    let replaced = 0;
    for (const [val, name] of [['0','OBJVAR_INT'],['1','OBJVAR_STR'],['3','OBJVAR_LOC'],['4','OBJVAR_OBJ']]) {
      for (const sfx of [': {\n', ':\n']) {
        const old = `\t\t\t\t\t\tcase ${val}${sfx}`;
        const neo = `\t\t\t\t\t\tcase ${name}${sfx}`;
        if (block.includes(old)) { block = block.replace(old, neo); replaced++; }
      }
    }
    if (replaced > 0) {
      src = before + block + src.slice(blockEnd);
      totalApplied += replaced;
      count++;
    }
    pos = idx + 1;
  }
  if (count) console.log(`  tagType switches: ${count} block(s) patched`);
}

console.log(`\nTotal: ${totalApplied} replacement(s)`);
if (DRY) {
  console.log('[dry-run — nothing written]');
} else {
  fs.writeFileSync(FILE, src);
  console.log(`Written: ${FILE}`);
}
