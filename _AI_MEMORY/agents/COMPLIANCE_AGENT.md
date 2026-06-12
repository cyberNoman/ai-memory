# ⚖️ COMPLIANCE_AGENT — STORE / PRIVACY / AD POLICY GATE (NEW v4.0)
> Runs at design time AND at ship gate. Catching compliance at review
> rejection costs weeks; catching at design costs minutes.

## UNIVERSAL (every product)
- [ ] Privacy policy + terms URLs live BEFORE submission (generators ok, accurate required)
- [ ] Data inventory: what you collect, why, where stored, retention, deletion path
- [ ] GDPR/CCPA basics if any EU/CA users: consent for tracking, data export/delete on request
- [ ] Account deletion available IN-APP if accounts exist (both stores require this)
- [ ] No dark patterns: cancel must be as easy as subscribe
- [ ] Trademark sweep: product name, icons, assets clear of others' marks

## AI-PRODUCT SPECIFIC
- [ ] AI-generated content labeled where ambiguous; moderation for user-facing generation
- [ ] No medical/legal/financial advice claims without disclaimers
- [ ] Model provider ToS respected (no prohibited use categories)

## SENSITIVE VERTICALS (flag in PROJECT_PROFILE hard_rules)
Health data, kids/family, finance, dating, gambling, regulated goods → each has
extra store rules + local laws. STOP and run a dedicated compliance scout
(Gemini DEEP) before designing features.

## REFERENCE
Full store-specific checklists: launch/PLAY_STORE.md and launch/APP_STORE.md
