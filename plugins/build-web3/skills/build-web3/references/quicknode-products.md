# Quicknode Products

Use this file to match an app need to a product. Then open the product reference. Prices and limits are not listed here, because they change. Read them at https://www.quicknode.com/pricing.md and in the linked docs.

## Pick by question

| The app asks | Product | Reference |
|---|---|---|
| What is the state of the chain now? Send this transaction. | Core RPC API | [rpc](quicknode/rpc-reference.md) |
| Tell my server when this wallet or contract does something. | Webhooks | [webhooks](quicknode/webhooks-reference.md) |
| Filter, transform, and store a flow of chain data. Backfill it. | Streams | [streams](quicknode/streams-reference.md) |
| What happened over time? Who are the top wallets? | SQL Explorer | [sql-explorer](quicknode/sql-explorer.md) |
| What did this EVM account send and receive? | Explorer API (`qn_getAssetTransfers`), part of Indexed Data | https://www.quicknode.com/docs/indexed-data/datasets/asset-transfers.md |
| What tokens or NFTs does this wallet hold now? | Solana: DAS API. EVM: RPC for known contracts, or the GoldRush add-on for a full list | [solana](quicknode/solana-reference.md), [addons](addons.md) |
| Remember a watchlist or a value between events. | Key-Value Store | [kv](quicknode/kv-reference.md) |
| Swap tokens at a good price. | Swap API | [swap](quicknode/swap-api-reference.md) |
| Solana live streams, faster landing, or token and NFT data. | Solana gRPC, priority fees, DAS API | [solana](quicknode/solana-reference.md) |
| Hyperliquid markets, trading, or HyperEVM. | HyperCore and HyperEVM | [hyperliquid](quicknode/hypercore-hyperliquid-reference.md) |
| Bitcoin balances, UTXOs, inscriptions, or Runes. | Blockbook, Ordinals & Runes API | [bitcoin](quicknode/bitcoin-reference.md) |
| Create and manage endpoints from code. | Admin API, or Terraform | [admin-api](quicknode/admin-api-reference.md) |
| Use Quicknode from an assistant, a terminal, or code. | MCP, CLI, SDK | [tools](quicknode/tools-reference.md) |
| Let an agent pay with a wallet, with no account. | x402, MPP, Agent Subscriptions | [agent-payments](quicknode/agent-payments-reference.md) |
| Find on-chain agents and their reputation. | ERC-8004 Explorer | [agent-payments](quicknode/agent-payments-reference.md) |
| Earn yield on USDC. | Earn, a DeFi product with smart contract risk | https://www.quicknode.com/docs/earn.md |
| Store public files, such as token or NFT metadata. | IPFS | [ipfs](quicknode/ipfs-reference.md) |
| Extra features on one endpoint. | Add-ons | [addons](addons.md) |

## Common combinations

- **Wallet tracker with alerts:** Explorer API or SQL Explorer for history, Webhooks for new events, Key-Value Store for the watchlist.
- **Analytics dashboard:** SQL Explorer for history, Streams to a database for data that must stay fresh.
- **Trading bot:** a live stream for signals, Swap API or an exchange API for orders, RPC to simulate and confirm.
- **Autonomous agent:** x402 or MPP for single calls. Agent Subscriptions when it needs Streams, Webhooks, or its own endpoints.
- **NFT launch:** IPFS for metadata, RPC for the mint. For ownership, use the DAS API on Solana, and read the contract over RPC on EVM. Indexed Data gives transfer history, not current owners.

## Rules of thumb

- Start with one product. Most apps need only RPC on the first day.
- If the code loops over blocks, the design needs an index or a push product.
- If the code polls for new events on a server, use Webhooks or Streams.
- Streams and Webhooks deliver mined blocks only. Pending transactions need [RPC over WebSocket](quicknode/rpc-reference.md#websocket-patterns).

## Check the plan first

Some products do not work on a free account. At the time of writing, these need a paid plan: SQL Explorer, Swap API, Explorer API, Admin API, Solana gRPC, and HyperCore gRPC, WebSocket, and JSON-RPC. Solana gRPC needs a higher plan than the others. Check the pricing page, and tell the user before you design around one of them.

Without an account, a wallet can pay for RPC and SQL Explorer. See [agent-payments](quicknode/agent-payments-reference.md).

## Cost

Each product counts a different thing, and the wrong one can cost thousands of times more. Read [cost-estimates.md](cost-estimates.md) before you recommend one for a backfill or a job that always runs.

## Env names

- `RPC_URL`: any RPC endpoint. Add `WS_RPC_URL` for WebSocket, and `RPC_TOKEN` when the token goes in a header.
- `QUICKNODE_API_KEY`: the REST APIs at `api.quicknode.com`. The SDK reads `QN_SDK__API_KEY`.

## Products that people operate

Dedicated Clusters, Validator as a Service, Solana and Monad validators, and custom chains need a sales or operator process. Mention them when they fit, but do not present them as something an agent can create. See https://www.quicknode.com/products
