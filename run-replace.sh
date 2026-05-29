#!/usr/bin/env bash
# run-replace.sh — runs enum-replacement agents for each prompt file
# full-*.txt  → agent outputs complete modified C file  → saved to replace-results/full-*.c
# patch-*.txt → agent outputs JSON replacements         → saved to replace-results/patch-*.json
# Usage: ./run-replace.sh [concurrency=4]

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROMPTS_DIR="$SCRIPT_DIR/replace-prompts"
RESULTS_DIR="$SCRIPT_DIR/replace-results"
CONCURRENT="${1:-4}"

mkdir -p "$RESULTS_DIR"

process_prompt() {
  local prompt="$1"
  local base
  base=$(basename "$prompt" .txt)    # e.g. full-anim or patch-combat
  local mode="${base%%-*}"           # full or patch
  local name="${base#*-}"            # anim or combat

  local ext
  if [[ "$mode" == "full" ]]; then ext="c"; else ext="json"; fi
  local result="$RESULTS_DIR/${base}.${ext}"

  # Skip if already done
  if [[ -f "$result" ]] && ! grep -q "^# ERROR" "$result" 2>/dev/null; then
    echo "  SKIP: $base (result exists)"
    return
  fi

  echo "  START: $base ($mode mode)"
  local output
  output=$(claude --print --no-session-persistence --tools "" < "$prompt" 2>&1)
  local status=$?

  if [[ $status -ne 0 || -z "$output" ]]; then
    {
      echo "# ERROR: exit $status"
      echo "$output"
    } > "$result"
    echo "  ERR:   $base (exit $status)"
    return
  fi

  if [[ "$mode" == "patch" ]]; then
    # Strip any markdown fences if agent wrapped output
    output=$(printf '%s' "$output" | sed '/^```/d')
  fi

  printf '%s\n' "$output" > "$result"
  echo "  OK:    $base"
}

export -f process_prompt
export RESULTS_DIR

prompts=("$PROMPTS_DIR"/*.txt)
echo "Running ${#prompts[@]} replacement agents (concurrency=$CONCURRENT)..."

pids=()
for prompt in "${prompts[@]}"; do
  process_prompt "$prompt" &
  pids+=($!)

  if [[ ${#pids[@]} -ge $CONCURRENT ]]; then
    wait "${pids[0]}" || true
    pids=("${pids[@]:1}")
  fi
done

for pid in "${pids[@]}"; do
  wait "$pid" || true
done

echo ""
echo "Done. Results in $RESULTS_DIR/"
ls -lh "$RESULTS_DIR/"* 2>/dev/null || echo "(no result files yet)"
