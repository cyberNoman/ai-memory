#!/usr/bin/env bash
# Context compressor — pipe any file through local Gemma before a paid model reads it.
# Usage: bash _AI_MEMORY/scripts/compress.sh <file> [target_lines]
# Output: <file>.compressed.md  (give THIS to Claude/Kimi/Gemini, not the original)
set -e
MODEL="${OLLAMA_MODEL:-gemma3}"        # set OLLAMA_MODEL env var to your installed tag
FILE="$1"; LINES="${2:-25}"
[ -f "$FILE" ] || { echo "File not found: $FILE"; exit 1; }
command -v ollama >/dev/null || { echo "Ollama not installed"; exit 1; }

PROMPT="You are a context compressor for an AI dev team. Compress the following file to at most $LINES lines of dense markdown. Preserve: decisions, current state, blockers, exact file paths, numbers, names. Drop: pleasantries, repetition, history older than the last 10 entries unless still relevant. Output ONLY the compressed markdown.

FILE CONTENT:
$(cat "$FILE")"

ollama run "$MODEL" "$PROMPT" > "${FILE}.compressed.md"
ORIG=$(wc -c < "$FILE"); NEW=$(wc -c < "${FILE}.compressed.md")
echo "✅ ${FILE}.compressed.md — ${ORIG}b → ${NEW}b ($(( 100 - NEW * 100 / ORIG ))% saved)"
echo "Feed the .compressed.md to paid models, never the original."
