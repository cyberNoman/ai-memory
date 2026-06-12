# ai-memory-mcp-server
MCP server for the AI-Memory system. See repo root README for setup.

Quick start:
```bash
npm install && npm run build
claude mcp add ai-memory -- node $(pwd)/dist/index.js
```
Set `AI_MEMORY_ROOT` env var if the server doesn't run from your project root.

Test interactively: `npm run inspect`
