#!/usr/bin/env bash
# ⚡ _AI_MEMORY v3.1 — One-command project bootstrap
# Usage: copy _AI_MEMORY/ into project root, then:  bash _AI_MEMORY/init.sh
set -e
cd "$(dirname "$0")/.."   # project root
M="_AI_MEMORY"

echo "🧠 _AI_MEMORY v3.1 — Project Bootstrap "
echo "----------------------------------------------------"
read -p "Project name: " PNAME
echo "Types: web_saas mobile_app ai_agent cybersecurity game content_portal client_work api_backend"
read -p "Type tags (space-separated, hybrids ok): " PTYPES
read -p "Stack one-liner (e.g. 'RN+Expo+Supabase+RevenueCat'): " PSTACK
read -p "Deadline (YYYY-MM-DD or none): " PDL
read -p "Protected paths (comma-separated or none): " PPROT

# Fill PROJECT_PROFILE.json basics (simple sed-based fill)
sed -i "s/PROJECT_NAME_HERE/$PNAME/" "$M/PROJECT_PROFILE.json" 2>/dev/null || true

# Generate IDE adapter files at correct locations
cp "$M/adapters/ADAPTER_CLAUDE.md"   ./CLAUDE.md
cp "$M/adapters/ADAPTER_AGENTS.md"   ./AGENTS.md
cp "$M/adapters/ADAPTER_GEMINI.md"   ./GEMINI.md
cp "$M/adapters/ADAPTER_KIMI.md"     ./KIMI.md
mkdir -p .cursor/rules .github
cp "$M/adapters/ADAPTER_CURSOR.mdc"  ./.cursor/rules/ai-memory.mdc
cp "$M/adapters/ADAPTER_COPILOT.md"  ./.github/copilot-instructions.md
cp "$M/adapters/ADAPTER_WINDSURF.md" ./.windsurfrules

# Install Claude Code sub-agents (real sub-agents with own context windows)
mkdir -p .claude/agents
cp "$M"/claude_subagents/*.md .claude/agents/ 2>/dev/null && echo "✅ Claude sub-agents installed (.claude/agents/)"

# Install git pre-commit hook (if git repo)
if [ -d .git ]; then
  cp "$M/hooks/pre-commit" .git/hooks/pre-commit && chmod +x .git/hooks/pre-commit
  echo "✅ Git pre-commit hook installed (secrets + protected paths guard)"
fi

# Stamp session state
DATE=$(date +%F)
sed -i "0,/\[YYYY-MM-DD HH:MM\]/s//[$DATE] — INIT — bootstrap/" "$M/SESSION_STATE.md" 2>/dev/null || true

echo ""
echo "✅ DONE. Manual steps remaining:"
echo "   1. Finish filling $M/PROJECT_PROFILE.json (stack: $PSTACK, deadline: $PDL, protected: $PPROT, types: $PTYPES)"
echo "   2. Run REPO_SCOUT prompt in Gemini  → fills discovery/REPO_REGISTRY.md"
echo "   3. Run MCP_SCOUT prompt in Gemini   → fills discovery/MCP_REGISTRY.md"
echo "   4. Open Claude Code → it reads CLAUDE.md → writes MASTER PLAN"
echo ""
echo "Every IDE (Claude Code, Cursor, Gemini CLI, Copilot, Windsurf, Kimi) now points to _AI_MEMORY/."
