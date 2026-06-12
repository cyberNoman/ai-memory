#!/usr/bin/env node
/**
 * ai-memory-mcp-server — exposes the AI-Memory system as MCP tools.
 * Any MCP-capable IDE (Claude Code, Cursor, Windsurf, Zed...) gets native
 * read/write access to project memory: context, session state, logs, ADRs,
 * clarifications, and the dependency registry gate.
 *
 * Root resolution: env AI_MEMORY_ROOT > process.cwd(). The _AI_MEMORY folder
 * must exist inside that root.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import * as fs from "node:fs";
import * as path from "node:path";

const ROOT = process.env.AI_MEMORY_ROOT || process.cwd();
const MEM = path.join(ROOT, "_AI_MEMORY");

function memPath(rel: string): string {
  const p = path.resolve(MEM, rel);
  if (!p.startsWith(path.resolve(MEM))) {
    throw new Error(`Path escapes _AI_MEMORY sandbox: ${rel}`);
  }
  return p;
}

function readIfExists(rel: string): string | null {
  try {
    return fs.readFileSync(memPath(rel), "utf-8");
  } catch {
    return null;
  }
}

function appendToFile(rel: string, text: string): void {
  fs.appendFileSync(memPath(rel), text, "utf-8");
}

function nowStamp(): string {
  return new Date().toISOString().slice(0, 16).replace("T", " ");
}

function ensureSystem(): void {
  if (!fs.existsSync(MEM)) {
    throw new Error(
      `_AI_MEMORY folder not found at ${MEM}. ` +
        `Set AI_MEMORY_ROOT env var to your project root, or copy the ` +
        `_AI_MEMORY template folder into the project and run init.sh.`
    );
  }
}

const server = new McpServer({ name: "ai-memory-mcp-server", version: "1.0.0" });

// ---------------------------------------------------------------- get_context
server.registerTool(
  "memory_get_context",
  {
    title: "Get Project Context (Tier-1 Bundle)",
    description:
      "ALWAYS call this first in a session. Returns the token-efficient Tier-1 " +
      "startup bundle: PROJECT_PROFILE.json (project type, stack, constraints, " +
      "protected paths), latest SESSION_STATE entries (where the last session " +
      "stopped), and the hard rules every agent must obey. Load other files " +
      "on-demand via memory_read_file as INDEX.md directs.",
    inputSchema: {},
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  async () => {
    ensureSystem();
    const profile = readIfExists("PROJECT_PROFILE.json") ?? "(missing)";
    const session = readIfExists("SESSION_STATE.md") ?? "(missing)";
    // Only the newest 3 session blocks to save tokens
    const blocks = session.split(/^---$/m);
    const recentSession = blocks.slice(0, 4).join("---").slice(0, 3000);
    const rules = [
      "1. LIVE_PROTECTED / protected_paths = untouchable without the literal word CONFIRMED from the owner.",
      "2. New dependencies must be ADOPT-listed in discovery/REPO_REGISTRY.md (use memory_check_dependency).",
      "3. Ambiguity -> memory_add_clarification. Never guess silently on architecture.",
      "4. End every session with memory_update_session_state + memory_log_activity.",
      "5. Honest status reporting: actual build state, not optimism.",
    ].join("\n");
    const output = { profile, recentSessionState: recentSession, hardRules: rules };
    return {
      content: [
        {
          type: "text",
          text: `# PROJECT_PROFILE.json\n${profile}\n\n# SESSION_STATE (recent)\n${recentSession}\n\n# HARD RULES\n${rules}`,
        },
      ],
      structuredContent: output,
    };
  }
);

// ---------------------------------------------------------------- list_files
server.registerTool(
  "memory_list_files",
  {
    title: "List Memory System Files",
    description:
      "Returns the full file map of _AI_MEMORY/ with sizes, so you know what " +
      "exists before reading. Use with memory_read_file for Tier-2/3 loading.",
    inputSchema: {},
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  async () => {
    ensureSystem();
    const files: { path: string; bytes: number }[] = [];
    const walk = (dir: string) => {
      for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) walk(full);
        else files.push({ path: path.relative(MEM, full), bytes: fs.statSync(full).size });
      }
    };
    walk(MEM);
    files.sort((a, b) => a.path.localeCompare(b.path));
    return {
      content: [{ type: "text", text: files.map((f) => `${f.path} (${f.bytes}b)`).join("\n") }],
      structuredContent: { files },
    };
  }
);

// ---------------------------------------------------------------- read_file
server.registerTool(
  "memory_read_file",
  {
    title: "Read a Memory File",
    description:
      "Read any file inside _AI_MEMORY/ by relative path (e.g. 'SHARED_CONTEXT.md', " +
      "'agents/KIMI.md', 'logs/DECISIONS_LOG.md', 'discovery/REPO_REGISTRY.md'). " +
      "Sandboxed to the _AI_MEMORY folder. Follow INDEX.md tiering: only read " +
      "what the current task needs.",
    inputSchema: {
      relative_path: z
        .string()
        .min(1)
        .describe("Path relative to _AI_MEMORY/, e.g. 'agents/REPO_SCOUT.md'"),
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  async ({ relative_path }) => {
    ensureSystem();
    const content = readIfExists(relative_path);
    if (content === null) {
      const available = fs.readdirSync(MEM).join(", ");
      throw new Error(
        `File '${relative_path}' not found in _AI_MEMORY. Top-level entries: ${available}. ` +
          `Use memory_list_files for the full map.`
      );
    }
    return { content: [{ type: "text", text: content }] };
  }
);

// ------------------------------------------------------ update_session_state
server.registerTool(
  "memory_update_session_state",
  {
    title: "Update Session State (End-of-Session Snapshot)",
    description:
      "MANDATORY at session end. Prepends a 5-line resume block to SESSION_STATE.md " +
      "so the next session (any agent, any IDE) resumes in seconds.",
    inputSchema: {
      agent: z.string().describe("Who you are, e.g. 'CLAUDE', 'KIMI', 'GEMINI', 'DEEPSEEK'"),
      ide: z.string().describe("Tool/IDE used, e.g. 'Claude Code', 'Cursor'"),
      did: z.string().describe("What was completed this session (1 line)"),
      half_done: z.string().describe("Exact file + what's missing, or 'nothing'"),
      next_step: z.string().describe("The first action for the next session"),
      watch_out: z.string().optional().describe("Any landmine discovered (optional)"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  async ({ agent, ide, did, half_done, next_step, watch_out }) => {
    ensureSystem();
    const block =
      `\n---\n## [${nowStamp()}] — ${agent} — ${ide}\n` +
      `- **Did:** ${did}\n- **Half-done:** ${half_done}\n- **Next step:** ${next_step}\n` +
      (watch_out ? `- **Watch out:** ${watch_out}\n` : "") +
      `---\n`;
    const existing = readIfExists("SESSION_STATE.md") ?? "# 🔄 SESSION STATE\n";
    // Insert new block right after the header section (before first ---)
    const idx = existing.indexOf("\n---");
    const updated =
      idx === -1 ? existing + block : existing.slice(0, idx) + block + existing.slice(idx + 1);
    fs.writeFileSync(memPath("SESSION_STATE.md"), updated, "utf-8");
    return { content: [{ type: "text", text: `Session state saved for ${agent}.` }] };
  }
);

// ---------------------------------------------------------------- log_activity
server.registerTool(
  "memory_log_activity",
  {
    title: "Log Completed Task",
    description:
      "Appends one line to logs/ACTIVITY_LOG.md. Policy: every completed task " +
      "gets logged or it didn't happen.",
    inputSchema: {
      agent: z.string().describe("Agent name"),
      task_id: z.string().describe("Task/packet ID, e.g. 'T-014' or 'adhoc'"),
      summary: z.string().describe("What was done (1 line)"),
      files: z.string().optional().describe("Files touched, comma-separated"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  async ({ agent, task_id, summary, files }) => {
    ensureSystem();
    const line = `\n${new Date().toISOString().slice(0, 10)} | ${agent} | ${task_id} | ${summary} | ${files ?? "-"}`;
    appendToFile("logs/ACTIVITY_LOG.md", line);
    return { content: [{ type: "text", text: "Activity logged." }] };
  }
);

// ---------------------------------------------------------------- add_decision
server.registerTool(
  "memory_add_decision",
  {
    title: "Record Architectural Decision (ADR)",
    description:
      "Appends an auto-numbered ADR to logs/DECISIONS_LOG.md. Use for every " +
      "architecture/stack/strategy decision so future sessions know WHY.",
    inputSchema: {
      title: z.string().describe("Short decision title"),
      context: z.string().describe("Why this came up"),
      decision: z.string().describe("What was chosen"),
      alternatives: z.string().describe("What was rejected and why"),
      consequences: z.string().describe("What this commits the project to"),
      decided_by: z.string().describe("e.g. 'CLAUDE + Owner'"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  async ({ title, context, decision, alternatives, consequences, decided_by }) => {
    ensureSystem();
    const log = readIfExists("logs/DECISIONS_LOG.md") ?? "";
    const nums = [...log.matchAll(/## ADR-(\d+)/g)].map((m) => parseInt(m[1], 10));
    const next = (nums.length ? Math.max(...nums) : 0) + 1;
    const id = `ADR-${String(next).padStart(3, "0")}`;
    const entry =
      `\n\n## ${id} — ${title}\n- **Date:** ${new Date().toISOString().slice(0, 10)} | **Decided by:** ${decided_by}\n` +
      `- **Context:** ${context}\n- **Decision:** ${decision}\n` +
      `- **Alternatives rejected:** ${alternatives}\n- **Consequences:** ${consequences}`;
    appendToFile("logs/DECISIONS_LOG.md", entry);
    return {
      content: [{ type: "text", text: `${id} recorded: ${title}` }],
      structuredContent: { adr_id: id },
    };
  }
);

// ------------------------------------------------------------ add_clarification
server.registerTool(
  "memory_add_clarification",
  {
    title: "Queue Clarification Question",
    description:
      "When requirements are ambiguous, queue the question here instead of " +
      "guessing silently. Marks whether it blocks your current work.",
    inputSchema: {
      agent: z.string().describe("Agent asking"),
      question: z.string().describe("The ambiguity, stated precisely"),
      blocking: z.boolean().describe("true if you cannot proceed without an answer"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false },
  },
  async ({ agent, question, blocking }) => {
    ensureSystem();
    const q = readIfExists("templates/CLARIFICATION_QUEUE.md") ?? "";
    const count = (q.match(/^\| \d+ \|/gm) || []).length;
    const row = `\n| ${count + 1} | ${new Date().toISOString().slice(0, 10)} | ${agent} | ${question.replace(/\|/g, "/")} | ${blocking ? "YES" : "NO"} | | OPEN |`;
    appendToFile("templates/CLARIFICATION_QUEUE.md", row);
    return {
      content: [
        {
          type: "text",
          text: `Question #${count + 1} queued${blocking ? " (BLOCKING — pause this task, work on something else or wait)" : ""}.`,
        },
      ],
    };
  }
);

// ------------------------------------------------------------ check_dependency
server.registerTool(
  "memory_check_dependency",
  {
    title: "Check Dependency Approval (Registry Gate)",
    description:
      "Before installing ANY package, check discovery/REPO_REGISTRY.md. Returns " +
      "ADOPTED / REJECTED / NOT_FOUND. If NOT_FOUND, do not install — request a " +
      "REPO_SCOUT run instead (agents/REPO_SCOUT.md has the mission prompt).",
    inputSchema: {
      package_name: z.string().describe("Package/repo name, e.g. 'tanstack-query' or 'recharts'"),
    },
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  },
  async ({ package_name }) => {
    ensureSystem();
    const reg = readIfExists("discovery/REPO_REGISTRY.md") ?? "";
    const needle = package_name.toLowerCase();
    const section = (name: string): string => {
      const m = reg.split(/^## /m).find((s) => s.toLowerCase().startsWith(name));
      return m ?? "";
    };
    let status = "NOT_FOUND";
    let detail = `'${package_name}' is not in the registry. Do NOT install. Run a REPO_SCOUT mission first and get CLAUDE approval.`;
    if (section("adopted").toLowerCase().includes(needle)) {
      status = "ADOPTED";
      detail = `'${package_name}' is approved. Proceed.`;
    } else if (section("rejected").toLowerCase().includes(needle)) {
      status = "REJECTED";
      detail = `'${package_name}' was explicitly rejected — see registry for the reason. Use the approved alternative.`;
    } else if (section("considered").toLowerCase().includes(needle)) {
      status = "CONSIDERED";
      detail = `'${package_name}' is an approved fallback, not first choice. Check registry notes.`;
    }
    return {
      content: [{ type: "text", text: `${status}: ${detail}` }],
      structuredContent: { package: package_name, status, detail },
    };
  }
);

// -------------------------------------------------------------------- start
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error(`ai-memory-mcp-server running (root: ${MEM})`);
}
main().catch((err) => {
  console.error("Fatal:", err);
  process.exit(1);
});
