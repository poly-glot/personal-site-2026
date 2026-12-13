#!/usr/bin/env bash
set -euo pipefail

PROJECT=${1:?usage: runner/run.sh <project id> <product git url> [phases]}
PROJECT_REPO=${2:?usage: runner/run.sh <project id> <product git url> [phases]}
ROOT=$(cd "$(dirname "$0")/.." && pwd)
DENO_VERSION=$(grep -o 'denoland/deno:[0-9.]*' "$ROOT/Dockerfile" | cut -d: -f2)

docker build -q -t case-study-runner --build-arg DENO_VERSION="$DENO_VERSION" "$ROOT/runner"

docker run --rm --name "case-study-$PROJECT" \
  --cpus "${CPUS:-4}" --memory "${MEMORY:-8g}" --shm-size 1g \
  --env-file "${ENV_FILE:-$ROOT/feedback/.env}" \
  -e PROJECT="$PROJECT" -e PROJECT_REPO="$PROJECT_REPO" ${3:+-e PHASES="$3"} \
  -v "case-study-$PROJECT:/work" \
  -v "${PROFILE:-$HOME/.claude}/CLAUDE.md:/home/pwuser/.claude/CLAUDE.md:ro" \
  -v "${PROFILE:-$HOME/.claude}/skills/junaid-copy:/home/pwuser/.claude/skills/junaid-copy:ro" \
  -v "${PROFILE:-$HOME/.claude}/skills/stop-slop:/home/pwuser/.claude/skills/stop-slop:ro" \
  case-study-runner
