# 🏔️ COMPLEX BUILD PROTOCOL — HARD PROJECTS PLAYBOOK
> Activate when: 15+ screens/modules, multiple agents in parallel, novel tech,
> or hard deadline + big scope. (Add "complex" to type_tags.)

## PHASE 0 — DESIGN FREEZE (Claude, 1 session)
1. PROJECT_PROFILE.json complete + scouts run (REPO + MCP registries filled)
2. Architecture ADR-001: system diagram, data flow, agent/module map
3. INTERFACE CONTRACTS defined for every module boundary (types, API shapes)
4. Scope cut NOW, not later: rank features MUST / SHOULD / CUT
   (Cut at design time, not at deadline panic.)

## PHASE 1 — SKELETON (1-2 sessions)
- Walking skeleton: thinnest end-to-end slice that RUNS (one screen → API → DB → back)
- Proves the stack before bulk building. If skeleton fails, only 1 session lost.
- Checkpoint: `cp-skeleton`

## PHASE 2 — PARALLEL STREAMS (bulk)
- Split into streams (templates/PARALLEL_STREAMS.md), one agent each
- Daily: each agent updates SESSION_STATE + ACTIVITY_LOG
- Integration gates every 2-3 days, Claude reviews, checkpoint at each gate

## PHASE 3 — HARDENING (DeepSeek-heavy)
- Error handling pass, edge cases, offline states, loading states
- VALIDATOR full audit (drift, secrets, unscouted deps)
- Performance pass (bundle size, query counts)

## PHASE 4 — SHIP GATE (Claude + Owner)
Checklist: store compliance ✓ protected constraints ✓ honest status score ✓
real-data tested ✓ rollback checkpoint tagged ✓

## ANTI-PATTERNS (we have scars)
- ❌ Optimism scoring (report 6.5 as 6.5, not 9.3)
- ❌ Building features before the skeleton runs
- ❌ "Achievement by application" — finishing the plan ≠ finishing the build
- ❌ Bulk-building against undefined interfaces → merge hell
