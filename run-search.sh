#!/usr/bin/env bash
# run-search.sh — runs enum-research agents for each prompt file
# Each agent writes its markdown output to ouo-enums/<name>.md
# Usage: ./run-search.sh [concurrency=4]

set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROMPTS_DIR="$SCRIPT_DIR/prompts"
RESULTS_DIR="$SCRIPT_DIR"
CONCURRENT="${1:-4}"

process_prompt() {
  local prompt="$1"
  local name
  name=$(basename "$prompt" .txt)
  local result="$RESULTS_DIR/${name}.md"

  # Skip if already done (no error marker)
  if [[ -f "$result" ]] && ! grep -q "^# ERROR" "$result" 2>/dev/null; then
    echo "  SKIP: $name (result exists)"
    return
  fi

  echo "  START: $name"
  local output
  output=$(claude --print --no-session-persistence --tools "" < "$prompt" 2>&1)
  local status=$?

  if [[ $status -eq 0 && -n "$output" ]]; then
    printf '%s\n' "$output" > "$result"
    echo "  OK:    $name"
  else
    {
      echo "# ERROR: exit $status"
      echo "$output"
    } > "$result"
    echo "  ERR:   $name (exit $status)"
  fi
}

export -f process_prompt
export RESULTS_DIR

prompts=("$PROMPTS_DIR"/*.txt)
echo "Running ${#prompts[@]} enum-research agents (concurrency=$CONCURRENT)..."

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
ls -lh "$RESULTS_DIR/"*.md 2>/dev/null || echo "(no .md files yet)"
