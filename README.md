# Quicknode Agent Plugins

Agent plugins from Quicknode for building Web3 apps with AI agents.

## Available plugins

| Plugin                              | Description                                                                                                                                                     |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`build-web3`](https://github.com/quicknode/agent-plugins/tree/main/plugins/build-web3) | Build Web3 apps with your AI agent: choose a chain, architecture, stack, data layer, and production posture. Powered by optional Quicknode infrastructure integration. |

## Install

| Client   | Guide                                                  |
| -------- | ------------------------------------------------------ |
| Cursor   | [docs/install/cursor.md](https://github.com/quicknode/agent-plugins/blob/main/docs/install/cursor.md)     |
| Windsurf | [docs/install/windsurf.md](https://github.com/quicknode/agent-plugins/blob/main/docs/install/windsurf.md) |
| VS Code  | [docs/install/vscode.md](https://github.com/quicknode/agent-plugins/blob/main/docs/install/vscode.md)     |
| Zed      | [docs/install/zed.md](https://github.com/quicknode/agent-plugins/blob/main/docs/install/zed.md)           |
| Codex    | [docs/install/codex.md](https://github.com/quicknode/agent-plugins/blob/main/docs/install/codex.md)       |

For Claude Code, add this marketplace and install the `build-web3` plugin:

```
/plugin marketplace add quicknode/agent-plugins
/plugin install build-web3@quicknode-agent-plugins
```

For Codex, see the [Codex install guide](https://github.com/quicknode/agent-plugins/blob/main/docs/install/codex.md). Codex discovers this
repository's plugin through `.agents/plugins/marketplace.json` and uses
`plugins/build-web3/.codex-plugin/plugin.json` to load the bundled skill and MCP server.

For ChatGPT, use the existing listing on its marketplace.

## Content rules

The skill explains concepts, product choices, and common mistakes. The [Quicknode docs](https://www.quicknode.com/docs/llms.txt) are the source of truth for facts, such as fields, schemas, prices, and limits. The skill links to them and does not copy them.

See [CLAUDE.md](CLAUDE.md) for the full rules and the release check.

## License

MIT. See [LICENSE.md](https://github.com/quicknode/agent-plugins/blob/main/LICENSE.md).
