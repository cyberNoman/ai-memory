# ⚡ INDEX — LOAD THIS FIRST (saves 80% tokens)
> Tiered loading: read THIS file, then load others ONLY when the table says so.

## TIER 1 — ALWAYS LOAD (every session, every agent)
| File | Size | What it gives you |
|------|------|-------------------|
| INDEX.md | tiny | this map |
| PROJECT_PROFILE.json | small | project type, stack, constraints, deadline |
| SESSION_STATE.md | small | where the last session stopped |

## TIER 2 — LOAD WHEN STARTING REAL WORK
| File | Load when |
|------|-----------|
| SHARED_CONTEXT.md | doing any build/design task |
| agents/[YOUR_NAME].md | first session OR role unclear |
| TEAM_POLICIES.md | first session OR touching anything risky |

## TIER 3 — LOAD ON DEMAND ONLY
| File | Load when |
|------|-----------|
| AGENT_ROUTER.md | deciding who does a task |
| discovery/REPO_REGISTRY.md | adding/choosing any dependency |
| discovery/MCP_REGISTRY.md | workflow tooling questions |
| logs/DECISIONS_LOG.md | questioning a past architecture choice |
| logs/KANBAN.md | sprint planning |
| templates/HANDOFF_PACKET.md | delegating a task |
| templates/PARALLEL_STREAMS.md | complex multi-stream builds |
| templates/CHECKPOINTS.md | before risky changes / rollback needed |
| project_types/*.md | project kickoff only |
| agents/UX_AGENT.md | designing any screen/flow |
| agents/SYSTEM_DESIGN_AGENT.md | architecture phase (cost/speed/security) |
| agents/SEO_AEO_AGENT.md | building public web pages |
| agents/GROWTH_ADS_AGENT.md | planning distribution / ad spend |
| agents/COMPLIANCE_AGENT.md + launch/COMPLIANCE_CHECKLIST.md | before EVERY release |
| claude_subagents/*.md | (auto-loaded by Claude Code from .claude/agents/) |
| launch/SAAS_LAUNCH.md | shipping a SaaS v1 |
| launch/PLAY_STORE.md / launch/APP_STORE.md | store submission prep |

## QUICK RULES (if you load nothing else, obey these)
1. LIVE_PROTECTED = untouchable without `CONFIRMED` from Noman.
2. New dependency → must exist in REPO_REGISTRY as ADOPT.
3. Ambiguity → CLARIFICATION_QUEUE, never silent guessing.
4. End every session by updating SESSION_STATE.md (5 lines max).
5. Long file + paid model? Compress with GEMMA first: scripts/compress.sh (Tier-0, free).
