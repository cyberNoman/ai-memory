# 🛟 CHECKPOINTS & ROLLBACK PROTOCOL
> For hard/risky changes. Cheap insurance: a git tag + 3 lines of context.

## WHEN TO CHECKPOINT (mandatory)
- Before any change touching 5+ files
- Before dependency upgrades (Expo SDK, RN version, major libs)
- Before any schema/database migration
- Before each Integration Gate merge
- Before ANY work near LIVE_PROTECTED code

## HOW
```bash
git add -A && git commit -m "checkpoint: [what works right now]"
git tag cp-YYYYMMDD-[short-name]
```
Then log below.

## CHECKPOINT LOG
| Tag | Date | What works at this point | Created before |
|-----|------|--------------------------|----------------|

## ROLLBACK
```bash
git stash && git checkout cp-TAG   # inspect
git reset --hard cp-TAG            # full rollback (destructive — Claude approves first)
```
Rule: rollback decision = CLAUDE + Owner. Log the rollback as an ADR (what failed, why).
