# Use-Case Playbooks

Find the closest playbook, and read only that section. The advice works with any provider. The **Quicknode** line names the products that fit. Start with the first one, and add the others only when the app needs them. Before you mention a sample app, read [the rules](#before-you-offer-a-sample-app).

## Trading bot

- Get quotes and routes from a swap API. Do not write your own routing.
- Keep keys in env vars. Start in dry-run mode. Agree on limits for size, slippage, and loss.
- Use a push source for signals. Poll only for balances.
- A Telegram bot that holds user keys is a custodian. Prefer a link that opens the user's wallet.

**Quicknode:** [Swap API](quicknode/swap-api-reference.md) for quotes and routes, [RPC](quicknode/rpc-reference.md) to simulate and send. For signals: [Webhooks](quicknode/webhooks-reference.md) for simple alerts, [Streams](quicknode/streams-reference.md) for custom filters, or [Solana gRPC](quicknode/solana-reference.md) for low latency.

Resources: [Solana rules-based bot](https://github.com/quiknode-labs/qn-guide-examples/tree/main/solana/tokens-metis-bot) (dry-run by default; needs Swap API and a Tokens API key), [0x swaps on Base](https://www.quicknode.com/guides/quicknode-products/swap-api/efficient-token-swaps-with-smart-order-routing).

## Wallet dApp or frontend

- Read and sign through the user's wallet when that is enough. A small page may need no provider at all.
- For more reads, call your own server route. See [security-and-production.md](security-and-production.md) before an endpoint URL reaches the browser.
- Add history or live updates only when the UI needs them.

**Quicknode:** [RPC](quicknode/rpc-reference.md) for reads, and [Explorer API](https://www.quicknode.com/docs/indexed-data/datasets/asset-transfers.md) for account activity.

## Swap app

- Follow the flow in [Swap API](quicknode/swap-api-reference.md): quote, exact approval, simulate, sign.
- Show the minimum received and the price impact before the user signs.

**Quicknode:** Swap API for the route, and [RPC](quicknode/rpc-reference.md) to simulate and send.

Resource: [Titan swap UI](https://github.com/quiknode-labs/qn-guide-examples/tree/main/solana/titan-swap) (Solana mainnet, Swap API).

## Perps and market data (Hyperliquid)

- Choose HyperCore or HyperEVM for each feature. See [Hyperliquid](quicknode/hypercore-hyperliquid-reference.md).
- Start with positions, books, and fills. Add orders later.
- Place stop-loss and take-profit as trigger orders on the exchange. A stop inside the bot fails when the bot stops.

**Quicknode:** HyperCore WebSocket or gRPC for live data, the Exchange API for orders, and [SQL Explorer](quicknode/sql-explorer.md) for past fills and backtests.

Resources: [trading dashboard](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/hyperliquid-trading-dashboard) (HyperCore gRPC, PostgreSQL), [portfolio tracker](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/hyperliquid-portfolio-tracker) (Hyperliquid endpoint, Supabase).

## Prediction markets

- Polymarket is on Polygon, HIP-4 markets are on HyperCore, and Kalshi is on Solana through DFlow.
- Check who can trade first. Venues block some regions, and Kalshi through DFlow needs identity checks.
- Market data and orders go through the API of the venue. RPC is for settlement, allowances, and signing. Polymarket has moved to new contracts and a new client, so start from its current docs: https://docs.polymarket.com
- Venues differ in fees, collateral, resolution source, and settlement time.
- For copy trading, set position caps before the first copied order.

**Quicknode:** [Webhooks](quicknode/webhooks-reference.md) or [Streams](quicknode/streams-reference.md) on Polygon for Polymarket contract events, a [Hyperliquid](quicknode/hypercore-hyperliquid-reference.md) endpoint for HIP-4, and a [Solana](quicknode/solana-reference.md) endpoint for DFlow.

Resources: [HIP-4 on Hyperliquid](https://www.quicknode.com/guides/hyperliquid/trade-hip-4-prediction-markets-on-hyperliquid), [Kalshi with DFlow](https://www.quicknode.com/guides/solana-development/3rd-party-integrations/kalshi-prediction-markets-with-dflow) (mainnet funds).

## Wallet, portfolio, or whale tracker

- Use an index for history, not a loop over blocks. Use a push product for new events.
- Batch balance reads. One RPC call for each token does not scale.
- Label exchanges and known contracts, or the alerts are noise.
- No public URL for a webhook, such as a bot on a laptop? Subscribe to logs over RPC WebSocket with the wallets in the topic filter, or poll `eth_getLogs`. A subscription without the wallet filter pays for every transfer of the token. Compare both in [the cost rules](cost-estimates.md).

**Quicknode:** [Explorer API](https://www.quicknode.com/docs/indexed-data/datasets/asset-transfers.md) or [SQL Explorer](quicknode/sql-explorer.md) for history, [Webhooks](quicknode/webhooks-reference.md) for new events, and [Key-Value Store](quicknode/kv-reference.md) for the watchlist.

Resources: [EVM transfer history](https://www.quicknode.com/guides/ethereum-development/transactions/get-wallet-transfer-history-with-explorer-api), [Telegram alerts with Streams](https://www.quicknode.com/guides/quicknode-products/streams/how-to-use-streams-for-telegram-alerts), [live watchlist](https://www.quicknode.com/guides/quicknode-products/webhooks/build-a-live-wallet-watchlist), [HYPE whale alerts to Telegram](https://www.quicknode.com/guides/hyperliquid/real-time-hyperliquid-whale-alert-bot) (Streams).

## DeFi position or liquidation monitor

- Events find positions, but they do not show all risk. Prices and interest change a health factor with no event from the user. Refresh open positions on a schedule too.
- Read the health factor from the protocol's view function. Calculate it yourself only to model price moves.

**Quicknode:** [Streams](quicknode/streams-reference.md) or [Webhooks](quicknode/webhooks-reference.md) for protocol events, [RPC](quicknode/rpc-reference.md) for the health factor, and [Key-Value Store](quicknode/kv-reference.md) for the open positions.

Resources: [Aave V3 borrower health](https://www.quicknode.com/guides/quicknode-products/streams/monitor-aave-borrower-health), [Aave V4 position health](https://www.quicknode.com/guides/quicknode-products/webhooks/monitor-aave-v4-position-health), [Aave V3 liquidation tracker](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/ethereum-aave-liquidation-tracker) (Streams, Supabase).

## Indexer or data pipeline

- Decide first if you need your own database. If the questions are totals and history, an existing index can answer them.
- Plan the backfill and the live feed together, so there is no gap between them. They can use different products.
- Compare costs before you choose. Rare events and frequent events have opposite answers. See [the cost rules](cost-estimates.md).
- Write rows with a stable key, such as transaction hash and log index. Then a repeated delivery or a reorg cannot create duplicates.
- Start with one contract or event. Check the volume before you widen the filter.

**Quicknode:** for rare events, `eth_getLogs` over [RPC](quicknode/rpc-reference.md) for the past and [Webhooks](quicknode/webhooks-reference.md) for new events. For events in most blocks, [Streams](quicknode/streams-reference.md) does both, and it can write to PostgreSQL directly if the database accepts the connection. [SQL Explorer](quicknode/sql-explorer.md) can replace the pipeline when it already has the data.

Resources: [backfill ERC-20 transfers with Streams](https://www.quicknode.com/guides/quicknode-products/streams/backfill-evm-data-with-streams), [PostgreSQL destination](https://www.quicknode.com/docs/streams/destinations/postgresql.md).

## Payments and checkout

- Match a payment to an order with a unique reference, not only the amount. Check the token address, amount, and recipient on the server.
- Deliver goods only after finality. Handle the same event twice safely.

**Quicknode:** [Webhooks](quicknode/webhooks-reference.md) to detect the transfer, and [RPC](quicknode/rpc-reference.md) to check it before you deliver.

Resources: [Solana Pay](https://www.quicknode.com/guides/solana-development/payments/add-solana-pay-to-your-web-app) (older packages), [recurring USDC on Solana](https://www.quicknode.com/guides/solana-development/payments/solana-subscriptions-for-recurring-payments) (devnet).

## Agent that pays, or an API that charges

- Read [Agent Payments](quicknode/agent-payments-reference.md) to choose the payment type and the spending limits.

**Quicknode:** x402 or MPP for single calls and sessions. Agent Subscriptions when the agent needs its own Streams, Webhooks, or endpoints.

Resources: agent pays: [x402 guide](https://www.quicknode.com/guides/agentic-payments/access-quicknode-endpoints-with-x402-payments) and [scripts](https://github.com/quiknode-labs/qn-x402-examples). App charges: use the current x402 v2 packages (`@x402/*`) from https://docs.x402.org. The `x402-express` and `x402-fetch` packages in older samples are deprecated.

## Reports and analytics

- Use indexed data for totals and rankings. Limit every query by time, block, or account.
- Most wrong numbers come from decimals and prices. Normalize early.

**Quicknode:** [SQL Explorer](quicknode/sql-explorer.md) for history. Add [Streams](quicknode/streams-reference.md) to your own database when the data must stay fresh.

Resources: [Hyperliquid digest bot](https://www.quicknode.com/guides/quicknode-products/sql-explorer/build-a-hyperliquid-intelligence-bot), [Bitcoin wallet report](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/bitcoin-transaction-report-generator) (Blockbook).

## Token launch or NFT mint

- Use OpenZeppelin or Metaplex standards.
- Test the full launch on a testnet, with the failure cases.

**Quicknode:** [RPC](quicknode/rpc-reference.md) for the deploy and mint, [IPFS](quicknode/ipfs-reference.md) for metadata, and the [DAS API](quicknode/solana-reference.md) for holders on Solana.

Resources: [ERC-20 token](https://www.quicknode.com/guides/ethereum-development/smart-contracts/how-to-create-and-deploy-an-erc20-token), [Metaplex Core Candy Machine](https://www.quicknode.com/guides/solana-development/nfts/metaplex-core-candy-machine).

## Before you offer a sample app

Repo: https://github.com/quiknode-labs/qn-guide-examples. Build the starter first, then mention a matching app as an option. Do not push an account on a user who does not have one.

- **Read its README first.** Some apps are marked "Retired" or "Legacy" and do not run. Third-party APIs also change.
- Tell the user what it needs: paid product, database, API keys, or mainnet funds. The starter needs only an RPC URL.

## AI Cookbook

The [AI Cookbook](https://www.quicknode.com/ai-cookbook.md) has tested prompts that build a small working tool with the `qn` CLI or the Quicknode MCP, such as a rate alert, a wallet inbox, a token feed, or a wallet report. Check it when the user wants a dashboard, feed, alert, or report on their own account.

- Use a matching recipe as the plan: its product choice, its edge cases, and its test steps. Change the wallet, network, and thresholds to fit the request.
- Read the "Creates / uses" line first. Some recipes create an active Stream or Webhook, so the cost and confirmation rules in `SKILL.md` still apply.

## Nothing matches

Search https://www.quicknode.com/guides/llms.txt and https://www.quicknode.com/sample-app-library/llms.txt.

## Out of scope

Do not build front-running, sandwich, or token-sniping bots, or tools that exploit other users' pending transactions. Normal trading, copy-trading, and alert bots are fine.
