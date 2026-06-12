# 🔀 AGENT ROUTER — WHO DOES WHAT (v4.0 BEAST)
> Default routing. PROJECT_PROFILE.json `team_overrides` can override per-project.

## CORE BUILD TEAM
| Task | Agent | Why |
|------|-------|-----|
| Architecture, security, final decisions | CLAUDE | CTO authority |
| Bulk generation (3+ files, screens, modules) | KIMI | Long-horizon autonomous builds |
| Research, UI analysis, live web | GEMINI (FAST→DEEP tiers, CLI for in-repo) | Live data + multimodal |
| Bug fixes, refactors, polish | DEEPSEEK (CLI/OpenRouter) | Cheap, fast, grindy |
| Compression, triage, boilerplate, sensitive-data tasks | GEMMA_LOCAL (Ollama) | FREE Tier-0, on-device |
| Tests, QA passes, CI, pre-review | CODEX | Mechanical review before Claude |

## SPECIALIST AGENTS (run at the right phase)
| Phase | Agent | Output |
|-------|-------|--------|
| Kickoff | REPO_SCOUT → discovery/REPO_REGISTRY.md | approved dependencies |
| Kickoff | MCP_SCOUT → discovery/MCP_REGISTRY.md | approved workflow tools |
| Design | SYSTEM_DESIGN_AGENT | architecture ADR + cost model + threat sketch |
| Design | UX_AGENT | design tokens + screen specs |
| Build (web) | SEO_AEO_AGENT | technical SEO + answer-engine optimization |
| Pre-launch | COMPLIANCE_AGENT | launch/COMPLIANCE_CHECKLIST.md signed |
| Launch | GROWTH_ADS_AGENT | channel plan from unit economics |
| Weekly | VALIDATOR | drift report |

## ROUTING RULES
1. CLAUDE writes the HANDOFF_PACKET. Agents never self-assign big tasks.
2. New dependency → REPO_SCOUT first, ALWAYS.
3. KIMI bulk output → CODEX mechanical pass → CLAUDE design review (saves Claude tokens).
4. Gemini: FAST tier first, escalate to DEEP only when needed.
5. Anything touching LIVE_PROTECTED → CLAUDE + owner `CONFIRMED` only.
6. Ship sequence is fixed: COMPLIANCE sign-off BEFORE store submission BEFORE ad spend.

## COST LOGIC — THE ESCALATION LADDER (solo founder economics)
TIER 0: GEMMA_LOCAL (FREE, on-device) → compression, triage, boilerplate, sensitive data
TIER 1: Gemini-FAST / DEEPSEEK (cheap) → grind work, quick lookups
TIER 2: KIMI (volume) → bulk builds | CODEX → QA
TIER 3: Gemini-DEEP → heavy research/analysis
TIER 4: CLAUDE (most valuable) → ONLY decisions, architecture, final review

Ladder rules: start at the lowest plausible tier; one quality check; escalate
on failure immediately (no small-model retry loops). Long files get compressed
by GEMMA (scripts/compress.sh) BEFORE any paid model reads them.
