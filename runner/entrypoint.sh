#!/usr/bin/env bash
set -euo pipefail

: "${PROJECT:?the id of the page in content/work, for example openguessr}"
: "${PROJECT_REPO:?the git URL of the product}"

SITE_REPO=${SITE_REPO:-https://github.com/poly-glot/personal-site-2026.git}
BRANCH=${BRANCH:-$PROJECT-story}
MODEL=${MODEL:-claude-opus-5-5}
PHASES=${PHASES:-ground story build review accept}
TOOLS="Bash,Read,Edit,Write,Glob,Grep,Agent,Task,Skill,TodoWrite,WebFetch"
export CLAUDE_CODE_OAUTH_TOKEN=${CLAUDE_CODE_OAUTH_TOKEN:-${CLAUDE_TOKEN:?a Claude token}}
export PROJECT BRANCH

mkdir -p /work/notes /work/out/logs
[ -d /work/site/.git ] || git clone "$SITE_REPO" /work/site
[ -d /work/product/.git ] || git clone "$PROJECT_REPO" /work/product

cd /work/site
git config user.name "Junaid Ahmed"
git config user.email "me@junaid.guru"
git switch -q "$BRANCH" 2>/dev/null || git switch -qc "$BRANCH"
deno install

usage() {
  printf '%s\t%s\t%s\t%s\n' "$1" "$2" \
    "$(cat /sys/fs/cgroup/memory.peak 2>/dev/null || echo unknown)" \
    "$(awk '/usage_usec/ {print $2}' /sys/fs/cgroup/cpu.stat 2>/dev/null || echo unknown)" \
    >> /work/out/resources.tsv
}

for phase in $PHASES; do
  [ -f "/work/notes/$phase.done" ] && continue

  started=$(date +%s)
  log="/work/out/logs/$phase.jsonl"

  setsid claude -p "Read /runner/playbook.md in full, then run the '$phase' phase for the project '$PROJECT'. The site is at /work/site on branch '$BRANCH', the product at /work/product, your notes at /work/notes and your outputs at /work/out." \
    --model "$MODEL" \
    --permission-mode acceptEdits \
    --allowedTools "$TOOLS" \
    --output-format stream-json --verbose \
    > "$log" &
  agent=$!

  until grep -q '"type":"result"' "$log" || ! kill -0 "$agent" 2>/dev/null; do
    sleep 10
  done
  kill -- -"$agent" 2>/dev/null || true
  wait "$agent" 2>/dev/null || true

  usage "$phase" "$(($(date +%s) - started))"
  [ -f "/work/notes/$phase.md" ] || { echo "phase $phase wrote no /work/notes/$phase.md" >&2; exit 1; }
  touch "/work/notes/$phase.done"
done

git bundle create "/work/out/$PROJECT.bundle" "origin/HEAD..$BRANCH"
