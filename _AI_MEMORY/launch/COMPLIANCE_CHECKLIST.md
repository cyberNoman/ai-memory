# ⚖️ MASTER COMPLIANCE CHECKLIST — SHIP GATE
> COMPLIANCE_AGENT runs this before EVERY release. One page, zero excuses.

## LEGAL BASICS
- [ ] Privacy policy live, accurate, linked in-app + store listing
- [ ] Terms of service live
- [ ] Company/individual identity correct on store listings
- [ ] Licenses of all dependencies compatible (REPO_REGISTRY confirms)

## PRIVACY/DATA
- [ ] Data inventory done (collect/why/where/retention/deletion)
- [ ] GDPR/CCPA: consent management if EU/CA reachable; DSR path (export/delete)
- [ ] Account deletion in-app (both stores require)
- [ ] No secrets/keys shipped in client code (hook + manual check)

## STORE POLICY
- [ ] Play Data Safety form == reality | Apple privacy nutrition label == reality
- [ ] Payments via required store mechanisms for digital goods
- [ ] Permissions minimal + justified in UI
- [ ] No trademark/IP violations in name, assets, screenshots, keywords

## ADS (if showing or running ads)
- [ ] Ad SDKs declared in privacy forms; ATT prompt on iOS
- [ ] Ad placements follow store policy (no accidental-click traps)
- [ ] Ad network content ratings match app's age rating
- [ ] COPPA/Families: if children may use it, certified ad SDKs only

## AI FEATURES (if any)
- [ ] Generation moderated / abuse-limited; provider ToS respected
- [ ] No unlabeled impersonation of real people; disclaimers on advice-like output

SIGN-OFF: ______________  date: ______  release: ______
