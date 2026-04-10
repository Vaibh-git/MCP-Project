# MCP Agent Workspace

This project gives you a starting point to create an agent that uses MCP servers and test the server in MCP Inspector.

## Tech Stack

- TypeScript
- Node.js runtime
- MCP TypeScript SDK (`@modelcontextprotocol/server`)

## Files

- `src/server.ts`: MCP server with sample tools
- `src/agent.ts`: minimal local agent conversation scaffold
- `.vscode/mcp.json`: local MCP server definition for VS Code tooling

## Prerequisites

Install Node.js 20+ (includes `npm` and `npx`).

## Setup

```bash
npm install
npm run build
```

## Run The MCP Server

```bash
npm run dev:server
```

Or run compiled output:

```bash
npm run start
```

## Test In MCP Inspector

Use this command to start Inspector against your server command:

```bash
npm run inspector
```

You can then call tools:

- `echo_text`
- `sum_numbers`

## Agent Scaffold

Run the local agent scaffold:

```bash
npm run dev:agent
```

This currently demonstrates message flow and where MCP tool calls would be integrated.

## Notes

- If Inspector cannot connect, verify `dist/server.js` exists by running `npm run build` first.
- You can now debug this MCP server in VS Code by using the server command from `.vscode/mcp.json`.
