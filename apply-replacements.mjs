#!/usr/bin/env node
// apply-replacements.mjs — applies replacement-agent results to ouo/ source files
// Full results (.c):   overwrite ouo/<name>.c directly (after sanity check)
// Patch results (.json): parse replacements, apply text substitutions to ouo/<name>.c
// Usage: node apply-replacements.mjs [--dry-run]
//   --dry-run: print what would change without writing anything

import fs from 'fs';
import path from 'path';

const OUO     = '/workspace/agent/ultima-online/ouo';
const RESULTS = '/workspace/agent/ultima-online/ouo-enums/replace-results';
const DRY     = process.argv.includes('--dry-run');

if (DRY) console.log('[dry-run mode — no files will be written]\n');

let totalFiles = 0, totalReplacements = 0, errors = 0;

function applyFull(resultFile, destFile) {
  const content = fs.readFileSync(resultFile, 'utf8');
  if (content.startsWith('# ERROR')) {
    console.log(`  SKIP (error result): ${path.basename(resultFile)}`);
    errors++;
    return;
  }
  // Sanity: must look like C source
  if (!content.includes('#include') && !content.includes('void ') && !content.includes('int ')) {
    console.log(`  SKIP (doesn't look like C): ${path.basename(resultFile)}`);
    errors++;
    return;
  }
  const orig = fs.readFileSync(destFile, 'utf8');
  if (content === orig) {
    console.log(`  UNCHANGED: ${path.basename(destFile)}`);
    return;
  }
  // Count changed lines
  const origLines = orig.split('\n');
  const newLines  = content.split('\n');
  let changed = 0;
  const len = Math.max(origLines.length, newLines.length);
  for (let i = 0; i < len; i++) {
    if (origLines[i] !== newLines[i]) changed++;
  }
  console.log(`  FULL ${path.basename(destFile)}: ${changed} line(s) changed`);
  totalFiles++;
  totalReplacements += changed;
  if (!DRY) fs.writeFileSync(destFile, content);
}

function applyPatch(resultFile, destFile) {
  const raw = fs.readFileSync(resultFile, 'utf8').trim();
  if (raw.startsWith('# ERROR')) {
    console.log(`  SKIP (error result): ${path.basename(resultFile)}`);
    errors++;
    return;
  }

  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (e) {
    // Try to extract JSON object from markdown-wrapped output
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) {
      console.log(`  SKIP (invalid JSON): ${path.basename(resultFile)}: ${e.message}`);
      errors++;
      return;
    }
    try { parsed = JSON.parse(m[0]); }
    catch (e2) {
      console.log(`  SKIP (invalid JSON after strip): ${path.basename(resultFile)}: ${e2.message}`);
      errors++;
      return;
    }
  }

  const replacements = parsed.replacements || [];
  if (replacements.length === 0) {
    console.log(`  PATCH ${path.basename(destFile)}: no replacements`);
    return;
  }

  let src = fs.readFileSync(destFile, 'utf8');
  let applied = 0, skipped = 0;

  for (const r of replacements) {
    if (!r.old || !r.new) { skipped++; continue; }
    const idx = src.indexOf(r.old);
    if (idx === -1) {
      console.log(`    MISS: ${JSON.stringify(r.old.slice(0, 60))}...`);
      skipped++;
      continue;
    }
    // Verify uniqueness
    const second = src.indexOf(r.old, idx + 1);
    if (second !== -1) {
      console.log(`    DUPE (skipping ambiguous): ${JSON.stringify(r.old.slice(0, 60))}...`);
      skipped++;
      continue;
    }
    src = src.slice(0, idx) + r.new + src.slice(idx + r.old.length);
    applied++;
  }

  console.log(`  PATCH ${path.basename(destFile)}: ${applied} applied, ${skipped} skipped`);
  totalFiles++;
  totalReplacements += applied;
  if (!DRY && applied > 0) fs.writeFileSync(destFile, src);
}

// Process all result files
const entries = fs.readdirSync(RESULTS).sort();
for (const entry of entries) {
  const resultFile = path.join(RESULTS, entry);

  if (entry.endsWith('.c') && entry.startsWith('full-')) {
    const name = entry.slice('full-'.length);        // anim.c
    const destFile = path.join(OUO, name);
    if (!fs.existsSync(destFile)) {
      console.log(`  SKIP (dest not found): ${destFile}`);
      continue;
    }
    applyFull(resultFile, destFile);

  } else if (entry.endsWith('.json') && entry.startsWith('patch-')) {
    const name = entry.slice('patch-'.length, -'.json'.length) + '.c';  // combat.c
    const destFile = path.join(OUO, name);
    if (!fs.existsSync(destFile)) {
      console.log(`  SKIP (dest not found): ${destFile}`);
      continue;
    }
    applyPatch(resultFile, destFile);

  } else if (entry.endsWith('.json') && entry.startsWith('split-')) {
    // split-packet_handler-01.json → packet_handler.c
    const withoutExt = entry.slice('split-'.length, -'.json'.length);    // packet_handler-01
    const baseName = withoutExt.replace(/-\d+$/, '') + '.c';              // packet_handler.c
    const destFile = path.join(OUO, baseName);
    if (!fs.existsSync(destFile)) {
      console.log(`  SKIP (dest not found): ${destFile}`);
      continue;
    }
    applyPatch(resultFile, destFile);
  }
}

console.log(`\nSummary: ${totalFiles} file(s) modified, ~${totalReplacements} replacement(s), ${errors} error(s)`);
if (DRY) console.log('[dry-run — nothing written]');
