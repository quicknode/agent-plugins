# MCP, CLI, And SDK

Three ways to use the same Quicknode account. Each one describes itself, so read the tool, not a copy of its reference.

| Situation | Use | Source of truth |
|---|---|---|
| An assistant reads chain data or manages resources | **MCP** | The connected tool list and descriptions |
| Terminal work, scripts, and CI | **CLI** (`qn`) | `qn agent context`, then `qn <command> --help` |
| Application code (TypeScript, Python, Rust, Ruby) | **SDK** | Types in the installed package, and the docs |
| Versioned infrastructure | Terraform or OpenTofu | https://www.quicknode.com/docs/terraform.md |

## MCP

Server: `https://mcp.quicknode.com/mcp`. Setup and roles: https://www.quicknode.com/docs/build-with-ai/quicknode-mcp.md

It covers live RPC reads (`call-rpc`), endpoints, security, usage, billing, Streams, Webhooks, Key-Value Store, SQL Explorer, and migration from another provider.

- `call-rpc` is read-only and needs Tooling Access. An admin enables it one time for the account. It does not work for transactions. It allows selected methods only, and no add-on methods such as DAS or Blockbook. An error there does not mean that the chain lacks the method.
- `disable-tooling-access` stops RPC calls in MCP, the CLI, and the SDK for the whole account. Confirm with the user first.
- To move a project from another provider, call `get-migration-runbook` first and follow it.
- Choose the Viewer role for inspection. Use Admin only when the user wants changes.
- If a tool is missing, the client can have an old tool list. Reconnect before you say that a feature does not exist.

## CLI

`qn` is the fastest tool in a terminal. Check for it with `command -v qn`. Install and examples: https://www.quicknode.com/docs/cli.md

Run `qn agent context` first. It needs no login. It prints the guide for the installed version: auth, output formats, exit codes, confirmation rules, and all commands. `qn auth whoami` shows the account and plan.

| Task | Command |
|---|---|
| One onchain read | `qn rpc call <method> '<params>' --network <network>` |
| Price of each RPC method | `qn chain credits <chain>` |
| Credits used | `qn usage summary`, `qn usage by-method --from 24h` |
| Test a Stream filter | `qn stream test-filter` |
| SQL tables | `qn sql clusters`, `qn sql schema <cluster>` |
| Create a Webhook or Stream | `qn webhook create`, `qn stream create` |

- Output is JSON when it goes to a pipe. Pass `-o json` in scripts to be sure.
- Create and activate commands run at once and can cost money. Get approval first. Deletes need `--yes` when there is no terminal.
- "unauthorized" can also mean that the plan does not include the feature, for example `qn usage streams` and `qn usage webhooks`. Run it again with `--verbose` to see the reason.
- Many reads return secrets: `qn endpoint list`, `show`, and `urls`, the SDK `getEndpoints`, and the MCP tools for endpoints, Streams, and Webhooks. A create call returns the signing token. Select only the fields that you need. Do not put full output in chat or logs.
- `qn sql query` costs credits on each run.
- If `qn sql schema` or MCP `get-sql-schema` fails, read the schema page in the docs. See [sql-explorer.md](sql-explorer.md).

## SDK

Quickstart and examples: https://www.quicknode.com/docs/sdk/llms.txt

```typescript
import { QuicknodeSdk } from "@quicknode/sdk";

const qn = QuicknodeSdk.fromEnv(); // reads QN_SDK__API_KEY
const { data } = await qn.admin.getEndpoints({ limit: 20 });
```

- The SDK manages Quicknode products and can make simple RPC calls. Use `viem` or `@solana/kit` for contracts, wallets, and transactions.
- Use it on a server only. The API key must not reach a browser.
- Method and field names differ between languages. Read the types of the installed version.
