# 🤖 GOOGLE PLAY PUBLISH PLAYBOOK
> Design-time awareness + submission checklist. Policy details change — verify
> current requirements at play.google.com/console before each submission.

## ACCOUNT & TESTING GATES (know YOUR account's rules)
- Personal accounts created after Nov 2023: closed testing requirement
  (12+ testers, 14 days) before production access — plan this into the timeline
- Target API level: Play requires recent Android API targets — check current minimum at submission time

## BUILD CHECKLIST
- [ ] AAB (not APK), signed, versionCode incremented
- [ ] Crash-free on cold start, offline start, low-end device
- [ ] In-app purchases via Play Billing only (no external payment steering unless in allowed programs)
- [ ] Account deletion in-app + web link (required if accounts exist)

## STORE LISTING (ASO = free acquisition)
- [ ] Title ≤ 30 chars with main keyword; short desc = hook + keyword
- [ ] Long description: first 3 lines sell (above the fold), keywords natural not stuffed
- [ ] Screenshots: first 2 carry the message (most users see only those); captions on-image
- [ ] Feature graphic + icon A/B mindset; video if possible

## DATA SAFETY FORM (rejection hotspot)
- Must match reality EXACTLY: every SDK's data collection declared
  (analytics, ads, crash tools all collect!) — audit SDKs before filling

## POLICY HOTSPOTS (most common rejections)
- Permissions you don't visibly need | background location | ads policy
  (interstitial timing/misclicks) | impersonation/trademark | "deceptive
  behavior" from overclaiming in listing | family policy if kids could be users

## ROLLOUT
Staged rollout 10% → 50% → 100%; watch vitals (ANR < 0.47%, crash < 1.09%
— current thresholds at submission); halt + fix beats pushing through.
