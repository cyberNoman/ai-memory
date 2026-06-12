# 🔌 IDE ADAPTERS — ONE SYSTEM, EVERY IDE
> _AI_MEMORY/ is the single source of truth. These tiny files redirect each
> IDE/CLI into it. init.sh copies them to the right locations automatically.

| Adapter file | Copied to | Read by |
|--------------|-----------|---------|
| ADAPTER_CLAUDE.md | ./CLAUDE.md | Claude Code |
| ADAPTER_AGENTS.md | ./AGENTS.md | Cursor, Codex, Zed, Jules, OpenCode + (open standard) |
| ADAPTER_GEMINI.md | ./GEMINI.md | Gemini CLI / Antigravity |
| ADAPTER_CURSOR.mdc | ./.cursor/rules/ai-memory.mdc | Cursor (rules v2) |
| ADAPTER_COPILOT.md | ./.github/copilot-instructions.md | VS Code Copilot |
| ADAPTER_WINDSURF.md | ./.windsurfrules | Windsurf |
| ADAPTER_KIMI.md | ./KIMI.md | Kimi Code CLI |

Update ONE place (_AI_MEMORY/), all IDEs follow. Never edit adapters directly.
