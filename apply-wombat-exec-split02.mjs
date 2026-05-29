#!/usr/bin/env node
// apply-wombat-exec-split02.mjs
// Applies programmatic enum replacements for the split-02 switches in wombat_exec.c:
//   - switch(opcode) HCALL dispatch (cases 0-169)
//   - switch(subType) WTYPE_ values (cases 0-5 with identifying comments)
//   - switch(retType) WTYPE_ values (cases 0-4 with identifying comments)
//   - switch(sortType) SortListType values (cases 0,2,4)

import fs from 'fs';
import path from 'path';

const OUO  = '/workspace/agent/ultima-online/ouo';
const FILE = path.join(OUO, 'wombat_exec.c');
const DRY  = process.argv.includes('--dry-run');

// Build HCALL value→name map from enumerations.h
const enumsH = fs.readFileSync(path.join(OUO, 'enumerations.h'), 'utf8');
const hcallMap = new Map();
for (const m of enumsH.matchAll(/^\s+(HCALL_\w+)\s*=\s*(\d+),/gm)) {
  hcallMap.set(parseInt(m[2]), m[1]);
}
console.log(`Loaded ${hcallMap.size} HCALL_ entries`);

let src = fs.readFileSync(FILE, 'utf8');
let totalApplied = 0;

function replace(old, neo, tag) {
  const idx = src.indexOf(old);
  if (idx === -1) { console.log(`  MISS [${tag}]: ${JSON.stringify(old.slice(0,60))}`); return; }
  const second = src.indexOf(old, idx + 1);
  if (second !== -1) { console.log(`  DUPE [${tag}]: ${JSON.stringify(old.slice(0,60))}`); return; }
  src = src.slice(0, idx) + neo + src.slice(idx + old.length);
  totalApplied++;
}

// ── HCALL dispatch: switch (opcode) at line ~1416 ─────────────────────────
// Each case is unique by its integer value within this run of consecutive cases.
// We find the switch block by context and replace case-by-case using enough
// surrounding context (the previous line's end + the case line) for uniqueness.
console.log('\nApplying HCALL_ replacements...');
for (const [val, name] of hcallMap) {
  // The case lines look like: "\tcase N:\n" or "\tcase N:\n"
  // Use the next function call line for context since many case N: appear in the file.
  // Instead, find the HCALL switch block range and do in-range replacements.
}
// Better: replace the full switch block in one shot by processing it as a chunk
{
  // Find the switch block: "switch (opcode) {" to its matching "}"
  const startMarker = '\tswitch (opcode) {\n';
  const switchStart = src.indexOf(startMarker);
  if (switchStart === -1) {
    console.log('  ERROR: could not find switch (opcode) block');
  } else {
    let depth = 0, i = switchStart;
    while (i < src.length) {
      if (src[i] === '{') depth++;
      else if (src[i] === '}') { depth--; if (depth === 0) break; }
      i++;
    }
    const switchEnd = i + 1;
    let block = src.slice(switchStart, switchEnd);
    let replaced = 0;
    for (const [val, name] of hcallMap) {
      const caseStr = `\tcase ${val}:\n`;
      const enumStr = `\tcase ${name}:\n`;
      if (block.includes(caseStr)) {
        block = block.replaceAll(caseStr, enumStr);
        replaced++;
      }
    }
    if (replaced > 0) {
      src = src.slice(0, switchStart) + block + src.slice(switchEnd);
      totalApplied += replaced;
      console.log(`  HCALL switch: replaced ${replaced} cases`);
    }
  }
}

// ── switch(subType) at line ~1365: WTYPE_ values (4-tab indent) ──────────
console.log('\nApplying WTYPE_ replacements (subType switch)...');
replace(
  '\t\t\tcase 0: // int\n\t\t\tcase 4: // obj\n',
  '\t\t\tcase WTYPE_INT: // int\n\t\t\tcase WTYPE_OBJ: // obj\n',
  'subType 0+4'
);
replace(
  '\t\t\tcase 1: // string\n\t\t\tcase 2: // ustring\n\t\t\tcase 5: // list\n',
  '\t\t\tcase WTYPE_STRING: // string\n\t\t\tcase WTYPE_USTRING: // ustring\n\t\t\tcase WTYPE_LIST: // list\n',
  'subType 1+2+5'
);
replace(
  '\t\t\tcase 3: // location (6 bytes)\n',
  '\t\t\tcase WTYPE_LOC: // location (6 bytes)\n',
  'subType 3'
);

// ── switch(retType) at line ~2059: WTYPE_ values ─────────────────────────
console.log('\nApplying WTYPE_ replacements (retType switch)...');
replace(
  '\tcase 0: // int/obj\n',
  '\tcase WTYPE_INT: // int/obj\n',
  'retType 0'
);
replace(
  '\tcase 1: // string - push CString\n',
  '\tcase WTYPE_STRING: // string - push CString\n',
  'retType 1'
);
replace(
  '\tcase 2: // ustring - push CUString\n',
  '\tcase WTYPE_USTRING: // ustring - push CUString\n',
  'retType 2'
);
replace(
  '\tcase 3: // location - push 6-byte value\n',
  '\tcase WTYPE_LOC: // location - push 6-byte value\n',
  'retType 3'
);
replace(
  '\tcase 4: // same as case 0\n',
  '\tcase WTYPE_OBJ: // same as case 0\n',
  'retType 4'
);

// ── switch(sortType) at line ~3477: SortListType values ─────────────────
console.log('\nApplying SortListType replacements...');
replace(
  '\tcase 0:\n\t\tcmpfn = sortList_cmpInt;\n',
  '\tcase SORT_INT:\n\t\tcmpfn = sortList_cmpInt;\n',
  'sortType 0'
);
replace(
  '\tcase 2:\n\t\tcmpfn = sortList_cmpStr;\n',
  '\tcase SORT_STRING:\n\t\tcmpfn = sortList_cmpStr;\n',
  'sortType 2'
);
replace(
  '\tcase 4:\n\t\tcmpfn = sortList_cmpObj;\n',
  '\tcase SORT_OBJ:\n\t\tcmpfn = sortList_cmpObj;\n',
  'sortType 4'
);

console.log(`\nTotal replacements: ${totalApplied}`);
if (DRY) {
  console.log('[dry-run — nothing written]');
} else {
  fs.writeFileSync(FILE, src);
  console.log(`Written: ${FILE}`);
}
