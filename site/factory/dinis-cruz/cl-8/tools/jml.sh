#!/usr/bin/env bash
# One command for an agent's JML checklist: make it, check it, draw it. Reads only, writes jml(.json|.txt) in the area.
# Mover: set JML_CHANGE="<from> to <to>". Usage: bash jml.sh <clone> <agent> <session-url> <area> [joiner|mover|leaver|on-request] [session-facts.json]
# Needs: node, git, ssh-keygen (apt-get install -y openssh-client). verify.mjs and jml-ascii.mjs (plain lines for a phone; also written as .md) are found beside this
# script, or fetched read-only from their homes into a temporary folder.
set -euo pipefail
REPO="$1"; AGENT="$2"; SESSION="$3"; AREA="${4%/}"; EVENT="${5:-joiner}"; FACTS="${6:-}"
HERE="$(cd "$(dirname "$0")" && pwd)"; T="$(mktemp -d)"
command -v ssh-keygen >/dev/null || { echo "ssh-keygen missing: apt-get install -y openssh-client (signing-verified cannot run without it)" >&2; exit 1; }
get() { [ -f "$HERE/$1" ] && echo "$HERE/$1" || { curl -fsSL "$2" -o "$T/$1" && echo "$T/$1"; }; }
VERIFY=$(get verify.mjs https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__ABP/dev/site/factory/dinis-cruz/account-d/jml/verify.mjs)
ASCII=$(get jml-ascii.mjs https://raw.githubusercontent.com/SovereignWebsite/Site__Agent__Maestro/dev/site/factory/dinis-cruz/cl-8/jml-ascii.mjs)
BASE=jml; [ "$EVENT" = leaver ] && BASE=jml-leaver
OUT="$REPO/$AREA/$BASE.json"; mkdir -p "$REPO/$AREA"
node "$HERE/jml-make.mjs" --repo "$REPO" --agent "$AGENT" --session "$SESSION" --area "$AREA" --event "$EVENT" ${FACTS:+--session-facts "$FACTS"} ${JML_CHANGE:+--change "$JML_CHANGE"} --out "$OUT"
node "$VERIFY" "$OUT" --repo "$REPO" || echo "verify.mjs reported a failure: fix it before you commit" >&2
node "$ASCII" "$OUT" > "$REPO/$AREA/$BASE.txt"; cp "$REPO/$AREA/$BASE.txt" "$REPO/$AREA/$BASE.md"; cat "$REPO/$AREA/$BASE.txt"
