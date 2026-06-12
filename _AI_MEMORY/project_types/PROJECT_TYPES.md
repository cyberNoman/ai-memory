# 🗂️ PROJECT TYPE PLAYBOOKS (v3.0 — UNIVERSAL)
> Pick type_tags in PROJECT_PROFILE.json. Hybrids combine playbooks.

## 1. web_saas
Stack default: React/Next + Supabase + Lemon Squeezy. First scouts: shadcn ecosystem, Supabase MCP, billing/webhook repos.

## 2. mobile_app
Stack default: React Native + Expo + NativeWind + RevenueCat + Supabase.
Check Expo SDK compatibility on EVERY repo scout. Choose store priority per market. Dark mode per project rules.

## 3. ai_agent
Stack default: FastAPI/Genkit/LangChain + Gemini/Claude APIs + Cloud Run/Firebase.
Scouts: agent frameworks, eval tools, MCPs the agent itself can use.
Rule: define agent count + roles in an ADR before building .

## 4. cybersecurity
Threat model in ADR-001, least privilege, no secrets in code, dependency CVE scan mandatory in every REPO_SCOUT run.

## 5. game
Lightweight loop first, art later. License-check engines AND assets.

## 6. content_portal
Automation content agents + SEO structure + multi-vertical layout .
Scouts: N8N nodes/MCPs, CMS repos, SEO tooling. i18n/RTL support check where relevant.

## 7. client_work
Client constraints OVERRIDE your defaults. Add client compliance to hard_rules (e.g. regulated industries: age verification, local laws). Deliverables = contract scope only; extras get flagged, not gifted.

## 8. api_backend
FastAPI or Supabase Edge Functions. OpenAPI spec FIRST, then build. Rate limiting + auth from day one.
