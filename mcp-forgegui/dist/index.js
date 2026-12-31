// ForgeGUI MCP Server - minimal placeholder
const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');

const server = new Server({ name: "forgegui-mcp", version: "1.0.0" }, { capabilities: {} });

const transport = new StdioServerTransport();
server.connect(transport);
