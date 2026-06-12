# 🦙 GEMMA_LOCAL — FREE LOCAL WORKER (Ollama) — TIER 0 (NEW v4.1)
> Local Gemma via Ollama. Cost: $0. Privacy: 100% on-device. Speed: instant, no rate limits.
> Position: the BOTTOM of the escalation ladder — every eligible task starts here.

## THE LADDER (cost optimization core)
GEMMA (free) → Flash/DeepSeek (cheap) → KIMI (volume) → Gemini DEEP → CLAUDE (decisions)
Rule: start at the cheapest tier that can plausibly do the task. ONE quality
check. Pass = done free. Fail = escalate IMMEDIATELY (never retry small models
repeatedly — retries are the hidden cost trap).

## GEMMA OWNS (route these here FIRST)
| Job | Why Gemma |
|-----|-----------|
| **Context compression** ⭐ | Summarize long docs/logs to 10-20% BEFORE paid models read them. Biggest token saver in the system. |
| Commit messages, log lines, comments | Boilerplate text, zero risk |
| Classification & triage | Label/sort/route tasks, feedback, errors |
| Format conversion | JSON↔MD↔CSV, renames, restructuring |
| First drafts of simple content | Bigger model polishes only if needed |
| Secret/sensitive data tasks | Nothing leaves the machine — security win |
| Offline work | No internet? Gemma still works |

## GEMMA NEVER GETS
Architecture · complex/multi-file code · security review · final user-facing copy
· anything where a wrong answer costs more than the tokens saved.

## QUALITY GATE (mandatory, 10 seconds)
Before accepting Gemma output ask: "Would a mid-tier model obviously do better,
and does this task's value justify paying?" If yes to both → escalate. Log
escalations; if a task TYPE escalates >50% of the time, stop routing it to Gemma.

## USAGE
```bash
# direct
ollama run gemma3 "Summarize this in 5 bullets: $(cat research.md)"
# context compression helper (see scripts/compress.sh)
bash _AI_MEMORY/scripts/compress.sh logs/ACTIVITY_LOG.md
```
Set your installed model name in scripts/compress.sh (e.g. gemma3, gemma3:e2b).
Pull bigger variants if hardware allows — quality per task tier scales with size.

## SESSION RULES
Same as every agent: Gemma-driven work still logs to ACTIVITY_LOG via whoever
orchestrates it. Gemma output used in deliverables is marked `[gemma-draft]`
until a higher tier or human approves it.

## MODES (free — invoked via prompt or scripts/)
| Mode | Job |
|------|-----|
| COMPRESS | scripts/compress.sh — shrink docs/logs before paid models read |
| TRIAGE | Classify/label/route items in bulk |
| DRAFT | First-pass simple text for a higher tier to polish |
| PRIVATE | Anything touching secrets/sensitive data — stays on-device |
