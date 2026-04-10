import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { z } from "zod";

const server = new McpServer({
  name: "local-tools-agent-server",
  version: "0.1.0"
});

server.tool(
  "echo_text",
  "Echoes text back to the caller.",
  {
    text: z.string().min(1)
  },
  async ({ text }: { text: string }) => {
    return {
      content: [
        {
          type: "text",
          text: `Echo: ${text}`
        }
      ]
    };
  }
);

server.tool(
  "sum_numbers",
  "Returns the sum of two numbers.",
  {
    a: z.number(),
    b: z.number()
  },
  async ({ a, b }: { a: number; b: number }) => {
    const sum = a + b;
    return {
      content: [
        {
          type: "text",
          text: `${a} + ${b} = ${sum}`
        }
      ]
    };
  }
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error("MCP server failed to start:", error);
});
