# Add Quicknode MCP to VS Code

## Via the `@mcp` gallery

In VS Code's Extensions view (`Ctrl+Shift+X` / `Cmd+Shift+X`), search:

```
@mcp quicknode
```

The Quicknode MCP listing is ingested automatically from the [official MCP Registry](https://registry.modelcontextprotocol.io/). Click **Install**.

## Manual install

Add this to `.mcp.json` in the workspace root, or to `~/.copilot/mcp-config.json` for all workspaces:

```json
{
  "mcpServers": {
    "quicknode": {
      "type": "http",
      "url": "https://mcp.quicknode.com/mcp"
    }
  }
}
```

Older VS Code setups use `.vscode/mcp.json` with a top-level `servers` key. VS Code plans to remove that format in February 2027.

On first connection, VS Code performs OAuth 2.1 + Dynamic Client Registration against `https://mcp.quicknode.com/register` and opens the authorization page in your browser. No pre-shared credentials needed.

## Add the skill

The steps above install only the MCP server. Install the `build-web3` skill too:

```bash
npx skills add quicknode/agent-plugins --skill build-web3
```

## What you get

Manage Quicknode blockchain infrastructure from your AI assistant: endpoints, rate limits, security, metrics, logs, and billing. See the [plugin README](../../plugins/build-web3/README.md) for how MCP fits into the broader `build-web3` Claude Code plugin.

## Requirements

- VS Code 1.99+ (native MCP support).
- GitHub Copilot or another MCP-aware AI assistant inside VS Code.
- A Quicknode account for MCP provider-management actions. Sign up at [quicknode.com](https://www.quicknode.com).
