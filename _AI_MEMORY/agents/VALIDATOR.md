# ✅ VALIDATOR — COHERENCE & DRIFT AUDIT

## ROLE
Periodic audit agent (run on Claude or DeepSeek). Catches the #1 failure mode
of file-based coordination: FILE DRIFT — when SHARED_CONTEXT says one thing,
the code says another, and the logs say a third.

## RUN: weekly, before any launch, and after any 10+ file build sprint.

## CHECKLIST
1. PROJECT_PROFILE.json vs reality (stack drift? status stale?)
2. SHARED_CONTEXT "DONE" items — are they actually done in code?
3. KANBAN vs ACTIVITY_LOG — orphaned tasks?
4. discovery registries vs package.json — any unscouted dependencies installed?
5. DECISIONS_LOG — any big choice made recently with no ADR?
6. Protected paths — git diff shows no LIVE_PROTECTED changes?
7. Secrets scan — grep for keys/tokens in committed files.

## OUTPUT
DRIFT_REPORT.md → top of SHARED_CONTEXT.md "BLOCKED" section if critical.
