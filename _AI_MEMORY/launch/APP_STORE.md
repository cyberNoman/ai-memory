# 🍎 APPLE APP STORE PUBLISH PLAYBOOK
> Apple review is stricter and more human than Play. Design for review day one.
> Verify current guidelines at developer.apple.com before each submission.

## ACCOUNT & BUILD
- [ ] Apple Developer Program ($99/yr), App Store Connect app record
- [ ] Xcode-archived build via TestFlight first (internal → external testers)
- [ ] Privacy manifest + required-reason APIs declared (newer requirement — verify current list)

## REVIEW SURVIVAL CHECKLIST (top rejection causes)
- [ ] Guideline 2.1 completeness: NO placeholder content, no broken links, demo
      account provided in review notes if login required
- [ ] 4.2 minimum functionality: app must do more than a website wrapper
- [ ] 3.1.1 payments: digital goods through IAP only; external purchase links
      only via current allowed entitlements (rules evolve — check)
- [ ] Sign in with Apple required IF you offer other third-party logins
- [ ] Account deletion in-app (hard requirement)
- [ ] App Tracking Transparency prompt if any cross-app tracking/ads SDKs
- [ ] Age rating honest; kids category = whole extra rulebook

## LISTING / ASO
- [ ] Name ≤ 30 chars; subtitle = keyword-rich value prop
- [ ] Keyword field (100 chars): no spaces after commas, no duplicates from title
- [ ] Screenshots per device size; first 3 carry the story
- [ ] In-app events + custom product pages for campaigns (free conversion lift)

## REVIEW NOTES TEMPLATE (paste in App Review notes)
"Demo account: [email/pass]. Core flow: [3 steps]. [Any permission] is used
for [visible feature]. Server status page: [url]." — preempt their questions.

## TIMING
First review: allow 1-7 days + 1-2 rejection cycles in launch plan.
Expedited review exists for critical fixes — use sparingly.
