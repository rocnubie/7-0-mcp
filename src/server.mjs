import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export function createServer() {
  const server = new McpServer(
    { name: "7-0-mcp", version: "0.1.0" },
    { instructions: "Read-only canonical knowledge for 7-0 (https://seteazero.com). Use resources for structured site context, tools for direct lookups, and prompts for ready-made conversation starters. Defer to the official website for live actions." }
  );

  // ----- Resources --------------------------------------------------------

  server.registerResource(
    "scenarios",
    "site://7-0/scenarios",
    {
      title: "Scenarios",
      description: "Available game modes, scenarios, and roster-building constraints.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# 7-0 — Scenarios\n\n7-0 is a free, no-signup browser game where players build a World Cup squad, survive seven knockout rounds, and try to lift the trophy with a deterministic match simulation engine.\n\n## Site basics\n- Site ID: 7-0\n- Website: https://seteazero.com\n- Default locale: es\n- Locales: en, es, pt-br, fr, de\n\n## Public feature scope\n- game\n\n## Official website\nhttps://seteazero.com",
        },
      ],
    })
  );

  server.registerResource(
    "faq",
    "site://7-0/faq",
    {
      title: "FAQ",
      description: "Short FAQ generated from public site metadata.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# FAQ\n\n## What is this site?\n7-0 is a free, no-signup browser game where players build a World Cup squad, survive seven knockout rounds, and try to lift the trophy with a deterministic match simulation engine.\n\n## Where can I get help?\nsupport@seteazero.com\n\n## Which site is this?\n7-0 (7-0)",
        },
      ],
    })
  );

  server.registerResource(
    "links",
    "site://7-0/links",
    {
      title: "Official Links",
      description: "Canonical URLs to share with users.",
      mimeType: "text/markdown",
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: "text/markdown",
          text: "# Official Links\n\n- Website: https://seteazero.com\n- Support: support@seteazero.com",
        },
      ],
    })
  );

  // ----- Tools ------------------------------------------------------------

  server.registerTool(
    "list_scenarios",
    {
      description: "Return the canonical list of game modes and scenarios the site exposes (free play, daily, leaderboards, etc.). (7-0)",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# 7-0 — Scenarios\n\n7-0 is a free, no-signup browser game where players build a World Cup squad, survive seven knockout rounds, and try to lift the trophy with a deterministic match simulation engine.\n\nCanonical website: https://seteazero.com" },
      ],
    })
  );

  server.registerTool(
    "get_official_links",
    {
      description: "Return the canonical list of official links for 7-0 (website, support, docs when available).",
      inputSchema: {},
    },
    async () => ({
      content: [
        { type: "text", text: "# Official Links\n\n- Website: https://seteazero.com\n- Support: support@seteazero.com" },
      ],
    })
  );

  // ----- Prompts ----------------------------------------------------------

  server.registerPrompt(
    "tell_me_about_7_0",
    {
      description: "Summarize what the site is, who it's for, and how it works. — 7-0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "Please summarize what 7-0 (https://seteazero.com) is, who it's for, and how it works. Reference the canonical resources at site://7-0/scenarios and site://7-0/links for accuracy. Be concrete, not generic." },
        },
      ],
    })
  );

  server.registerPrompt(
    "plan_a_run_7_0",
    {
      description: "Plan a single play-through: pick a mode, draft a roster strategy, and predict outcomes. — 7-0",
    },
    async () => ({
      messages: [
        {
          role: "user",
          content: { type: "text", text: "I'm about to play 7-0 (https://seteazero.com). Ask me which scenario I want to attempt, then walk me through a roster strategy using site://7-0/scenarios as ground truth. Be specific about constraints and trade-offs — no generic advice." },
        },
      ],
    })
  );

  return server;
}

export async function startServer() {
  const server = createServer();
  const transport = new StdioServerTransport();
  await server.connect(transport);
}
