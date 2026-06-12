# 🔱 PARALLEL STREAMS — COMPLEX BUILD TRACKER
> For hard projects where multiple agents build simultaneously.
> Prevents merge collisions and duplicated work.

## ACTIVE STREAMS
| Stream | Agent | Scope (files/folders OWNED) | Depends on | Status | Integration gate |
|--------|-------|----------------------------|------------|--------|------------------|
| S1 | KIMI | src/screens/** | S2 API contracts | building | Gate-1 |
| S2 | DEEPSEEK | src/api/** | — | building | Gate-1 |

## STREAM RULES
1. One stream = one owner. NO agent edits files in another stream's scope.
2. Cross-stream needs → define the INTERFACE CONTRACT first (types/API shape),
   log it as an ADR, then both build against the contract.
3. Integration gates: streams merge ONLY at named gates, with Claude review.
4. A stream blocked > 1 session → escalate to CLARIFICATION_QUEUE.

## INTERFACE CONTRACTS (the glue)
| Contract | Between | Defined in | Frozen? |
|----------|---------|-----------|---------|
| e.g. MatchData type | S1↔S2 | src/types/match.ts | YES (ADR-004) |
