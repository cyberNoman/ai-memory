# AGENTS.md — Universal agent entry point
Identify your role: bulk builder → `_AI_MEMORY/agents/KIMI.md` | research → `agents/GEMINI.md` | fixes/polish → `agents/DEEPSEEK.md` | unsure → ask, default to builder rules.

## MANDATORY STARTUP — _AI_MEMORY SYSTEM v3.1

This project uses the AI-Memory orchestration system.
BEFORE doing ANY work:

1. Read `_AI_MEMORY/INDEX.md` — it tells you what else to load (tiered, token-efficient)
2. Read `_AI_MEMORY/PROJECT_PROFILE.json` — project type, stack, constraints, protected paths
3. Read `_AI_MEMORY/SESSION_STATE.md` — resume from where the last session stopped
4. Obey `_AI_MEMORY/TEAM_POLICIES.md` at all times

HARD RULES:
- Files in `protected_paths` are UNTOUCHABLE without the literal word CONFIRMED from the owner
- New dependencies must be ADOPT-listed in `_AI_MEMORY/discovery/REPO_REGISTRY.md`
- Ambiguity goes to `_AI_MEMORY/templates/CLARIFICATION_QUEUE.md` — never guess silently
- At session end: update `_AI_MEMORY/SESSION_STATE.md` (5 lines) and add one line to `_AI_MEMORY/logs/ACTIVITY_LOG.md`
