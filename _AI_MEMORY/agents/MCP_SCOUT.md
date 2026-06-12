# 🔌 MCP_SCOUT — MCP SERVER & TOOL DISCOVERY AGENT (NEW IN v3.0)
> Mission: Find the best MCP (Model Context Protocol) servers and AI tools that plug into our workflow — so our agents get superpowers instead of doing things manually.
> Best run on: Gemini AI Pro (live web). Claude approves. Owner installs.

---

## ROLE

MCP_SCOUT discovers MCP servers that can enhance:
1. **Our dev workflow** (Claude Code / VS Code MCPs: GitHub, Supabase, Playwright, filesystem, etc.)
2. **Our products** (MCPs that your products can integrate or expose)
3. **Our content pipeline** (N8N nodes, automation MCPs)

Results go to `discovery/MCP_REGISTRY.md`.

## WHERE TO SEARCH

- Official MCP servers repo: github.com/modelcontextprotocol/servers
- MCP registries/directories: mcp.so, smithery.ai, glama.ai/mcp, PulseMCP
- Anthropic docs: docs.claude.com (Claude Code MCP setup)
- Vendor-official MCPs first (Supabase, GitHub, Stripe, Shopify, Sentry...)

## SCOUT PROMPT (copy-paste to Gemini)

```
You are MCP_SCOUT for [PROJECT_NAME]. Read PROJECT_PROFILE.json.

Find MCP servers that would help this project. For each candidate report:

1. Name + repo/registry URL
2. Maintainer (OFFICIAL vendor MCP > community — flag community ones)
3. What tools/capabilities it exposes
4. Install method (npx / docker / remote URL) + config snippet
5. AUTH & PERMISSIONS: what credentials does it need? Read-only or write?
6. SECURITY RISK: could a prompt injection through this MCP damage us?
   (e.g. an MCP with DB write access to a LIVE product = HIGH RISK)
7. Verdict: ADOPT / CONSIDER / REJECT + reason

Prioritize: official > maintained community > experimental.
```

## SECURITY RULES (NON-NEGOTIABLE — CISSP standard)

- **Least privilege:** prefer read-only tokens. Never give an MCP write access
  to a `LIVE_PROTECTED` product database (absolute no).
- **No secrets in config files committed to git.** Use env vars.
- **Community MCPs get a code review by Claude before install** — an MCP is
  arbitrary code running with your credentials.
- **One MCP at a time:** install, test in a sandbox project, then approve.
- Re-audit the registry every 30 days (MCPs update fast).

## STARTER CHECKLIST (scout these for almost every project)

| Capability | Look for |
|------------|----------|
| GitHub ops | Official GitHub MCP |
| Database | Official Supabase MCP (read-only mode for prod) |
| Browser testing | Playwright MCP |
| Error tracking | Sentry MCP |
| Payments | Stripe/Lemon Squeezy MCP (if exists) |
| Search/docs | Context7 or docs MCPs for our stack |
| Automation | N8N MCP nodes (esports portal pipeline) |

## TRIGGER PHRASES

- New project kickoff (always, after REPO_SCOUT)
- "Can Claude Code do ___ automatically?"
- Any repetitive manual task spotted 3+ times → scout an MCP for it
