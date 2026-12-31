# Add Quicknode MCP to Zed

## Native remote (recommended)

In Zed's settings (Command Palette → "zed: open settings"), add to `context_servers`:

```json
{
  "context_servers": {
    "quicknode": {
      "url": "https://mcp.quicknode.com/mcp"
    }
  }
}
```

Zed asks you to sign in on the first connection.

## Fallback: stdio bridge via `mcp-remote`

Use this if the sign-in does not start, for example in an old Zed version:

```json
{
  "context_servers": {
    "quicknode": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.quicknode.com/mcp"]
    }
  }
}
```

Note: Zed uses `context_servers` (not `mcpServers`).

## Add the skill

The steps above install only the MCP server. Install the `build-web3` skill too:

```bash
npx skills add quicknode/agent-plugins --skill build-web3
```

## What you get

Manage Quicknode blockchain infrastructure from your AI assistant: endpoints, rate limits, security, metrics, logs, and billing. See the [plugin README](../../plugins/build-web3/README.md) for how MCP fits into the broader `build-web3` Claude Code plugin.

## Requirements

- Zed with the AI assistant enabled.
- Node.js installed (for `npx` to fetch `mcp-remote`), only needed for the stdio bridge.
- A Quicknode account for MCP provider-management actions. Sign up at [quicknode.com](https://www.quicknode.com).
