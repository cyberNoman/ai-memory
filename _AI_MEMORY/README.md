# 🧠 _AI_MEMORY v4.0 — BEAST EDITION (Universal · Any-IDE · Design-to-Launch)
> Author: HM Noman Riaz (github.com/cyberNoman)
> Works with ANY project type: Web, Mobile, SaaS, AI Agent, Security, Game, Content Portal, Client Work

---

## WHAT IS THIS?

A file-based multi-AI orchestration system. No APIs, no infrastructure — just
markdown files every AI reads BEFORE doing any work. Drop this folder into any
project root and every agent instantly knows the project, its role, and the rules.

## THE TEAM (v3.0 ROSTER)

| Agent | Model | Role | File |
|-------|-------|------|------|
| 🧠 CLAUDE | Claude Pro | CTO / Architect / Final Decisions | `CLAUDE.md` |
| 🏗️ KIMI | Kimi K2.6 Moderato | Bulk Builder (screens, modules, agents) | `agents/KIMI.md` |
| 🔍 GEMINI | Gemini AI Pro | Research / UI Analysis / Live Web Data | `agents/GEMINI.md` |
| 🛠️ DEEPSEEK | DeepSeek (CLI via OpenRouter) | Polish / Bug Fixes / Refactors | `agents/DEEPSEEK.md` |
| ⌨️ CODEX | OpenAI Codex | QA / Tests / Pre-review | `agents/CODEX.md` |
| 🦙 GEMMA_LOCAL | Gemma via Ollama (local) | FREE Tier-0: compression, triage, boilerplate, private data | `agents/GEMMA_LOCAL.md` |
| 📦 REPO_SCOUT | Any (Gemini preferred) | **NEW** — Finds top GitHub repos/libraries | `agents/REPO_SCOUT.md` |
| 🔌 MCP_SCOUT | Any (Gemini preferred) | **NEW** — Finds best MCP servers/tools | `agents/MCP_SCOUT.md` |
| ✅ VALIDATOR | Claude or DeepSeek | Coherence / file drift / consistency check | `agents/VALIDATOR.md` |
| 🎨 UX_AGENT | Gemini DEEP / Claude | Design tokens, screen specs, UX flows | `agents/UX_AGENT.md` |
| 🏛️ SYS_DESIGN | Claude | Cost-efficient, fast, secure architecture | `agents/SYSTEM_DESIGN_AGENT.md` |
| 📈 SEO_AEO | Gemini + builder | Search + Answer Engine optimization | `agents/SEO_AEO_AGENT.md` |
| 📣 GROWTH_ADS | Claude/Gemini | Ads strategy by project type | `agents/GROWTH_ADS_AGENT.md` |
| ⚖️ COMPLIANCE | Claude | Store/privacy/ad policy ship gate | `agents/COMPLIANCE_AGENT.md` |

**Claude sub-agents** in `claude_subagents/` (installed to `.claude/agents/` by init.sh):
prd-writer, system-architect, design-reviewer, security-auditor, qa-tester —
real Claude Code sub-agents with their own context windows. Worker agents
(Kimi/Gemini/DeepSeek/Codex/Gemma) have **MODES tables** instead — every
handoff names a mode, flipping the agent into its specialist persona.

**Launch playbooks** in `launch/`: SaaS idea→paying users, Google Play publish,
Apple App Store publish, master compliance checklist.
**Gemini tiers built in:** 3.1 Pro (DEEP) / 3.5 Flash High (FAST) / Gemini CLI (in-repo).

## FILE MAP

```
_AI_MEMORY/
├── INDEX.md                   ← ⚡ LOAD FIRST — tiered loading map (saves 80% tokens)
├── README.md                  ← You are here
├── init.sh                    ← 🆕 One-command bootstrap (generates IDE adapters + hook)
├── CLAUDE.md                  ← CTO master control
├── PROJECT_PROFILE.json       ← ⭐ Fill this FIRST for every new project
├── SESSION_STATE.md           ← 🆕 Resume protocol — last session snapshot
├── SHARED_CONTEXT.md          ← Current project state
├── AGENT_ROUTER.md            ← Who does what (routing rules)
├── TEAM_POLICIES.md           ← Rules ALL agents must follow
├── adapters/                  ← 🆕 IDE pointer files (Claude Code, Cursor, Gemini CLI,
│                                 Copilot, Windsurf, Kimi, AGENTS.md standard)
├── agents/                    ← Agent identities + REPO_SCOUT + MCP_SCOUT + VALIDATOR
├── project_types/             ← 8 playbooks + 🆕 COMPLEX_BUILD_PROTOCOL (hard projects)
├── templates/                 ← HANDOFF_PACKET, CLARIFICATION_QUEUE,
│                                 🆕 PARALLEL_STREAMS, 🆕 CHECKPOINTS (rollback)
├── discovery/                 ← REPO_REGISTRY + MCP_REGISTRY (scout outputs)
├── hooks/                     ← 🆕 git pre-commit guard (secrets + protected paths)
└── logs/                      ← ACTIVITY_LOG, DECISIONS_LOG, KANBAN
```

## SETUP FOR A NEW PROJECT (30 SECONDS)

1. Copy `_AI_MEMORY/` into project root
2. Run: `bash _AI_MEMORY/init.sh` → answers 5 questions, generates ALL IDE
   adapter files (CLAUDE.md, AGENTS.md, GEMINI.md, .cursor/rules, Copilot,
   Windsurf, Kimi) + installs the git pre-commit guard
3. Run REPO_SCOUT + MCP_SCOUT prompts in Gemini → fills `discovery/`
4. Open ANY IDE — it auto-reads its adapter → loads the system → work begins

## HARD/COMPLEX PROJECTS
Add `"complex"` to type_tags and follow `project_types/COMPLEX_BUILD_PROTOCOL.md`:
Design Freeze → Walking Skeleton → Parallel Streams → Hardening → Ship Gate.

## THE GOLDEN RULES

1. **Every agent reads `PROJECT_PROFILE.json` + `SHARED_CONTEXT.md` + its own agent file BEFORE any work.**
2. **No agent modifies a live product** (any product with paying users) without the word `CONFIRMED` from the owner.
3. **All handoffs use the HANDOFF_PACKET template.** No loose instructions.
4. **Unclear requirement? → CLARIFICATION_QUEUE.md.** Never guess silently.
5. **Every completed task → one line in `logs/ACTIVITY_LOG.md`.**
6. **Every architectural choice → ADR entry in `logs/DECISIONS_LOG.md`.**
7. **Scouts run BEFORE building starts** — never reinvent what a top repo or MCP already solves.
