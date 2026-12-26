# Use-Case Playbooks

Match the request to a playbook before you design from scratch. The advice works with any provider. The links are optional.

## Before you offer a sample app

Repo: https://github.com/quiknode-labs/qn-guide-examples. Offer an app next to a generated starter, and let the user choose. Do not push an account on a user who does not have one.

- **Read its README first.** Some apps are marked "Deprecated: reference only" and cannot run. Third-party APIs also change.
- Tell the user what it needs: paid product, database, API keys, or mainnet funds. The starter needs only an RPC URL.

## Trading bot

- Use a [Swap API](quicknode/swap-api-reference.md) for quotes and routes. Do not write your own routing.
- Keep keys in env vars. Start in dry-run mode. Confirm each trade, or agree on limits for size, slippage, and loss.
- Use a push source for signals. Poll only for balances.
- A Telegram bot that holds user keys is a custodian. Prefer a link that opens the user's wallet.

Resources: [Solana rules-based bot](https://github.com/quiknode-labs/qn-guide-examples/tree/main/solana/tokens-metis-bot) (dry-run by default; needs Swap API and a Tokens API key), [0x swaps on Base](https://www.quicknode.com/guides/quicknode-products/swap-api/efficient-token-swaps-with-smart-order-routing).

## Perps and market data (Hyperliquid)

- Choose HyperCore or HyperEVM for each feature. See [Hyperliquid](quicknode/hypercore-hyperliquid-reference.md).
- Start with positions, books, and fills. Add orders later.
- Place stop-loss and take-profit as trigger orders on the exchange. A stop inside the bot fails when the bot stops.

Resources: [trading dashboard](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/hyperliquid-trading-dashboard) (HyperCore gRPC, PostgreSQL), [portfolio tracker](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/hyperliquid-portfolio-tracker) (Hyperliquid endpoint, Supabase).

## Prediction markets

- Polymarket is on Polygon, HIP-4 markets are on HyperCore, and Kalshi is on Solana through DFlow.
- Check who can trade first. Venues block some regions, and Kalshi through DFlow needs identity checks.
- Venues differ in fees, collateral, resolution source, and settlement time.
- For copy trading, set position caps before the first copied order.

Resources: [HIP-4 on Hyperliquid](https://www.quicknode.com/guides/hyperliquid/trade-hip-4-prediction-markets-on-hyperliquid), [Kalshi with DFlow](https://www.quicknode.com/guides/solana-development/3rd-party-integrations/kalshi-prediction-markets-with-dflow) (mainnet funds).

## Wallet, portfolio, or whale tracker

- Use an index for history, not a loop over blocks. Use [Webhooks](quicknode/webhooks-reference.md) for new events, and [Key-Value Store](quicknode/kv-reference.md) for the watchlist.
- Batch balance reads. One RPC call for each token does not scale.
- Label exchanges and known contracts, or the alerts are noise.

Resources: [EVM transfer history](https://www.quicknode.com/guides/ethereum-development/transactions/get-wallet-transfer-history-with-explorer-api) (paid plan), [live watchlist](https://www.quicknode.com/guides/quicknode-products/webhooks/build-a-live-wallet-watchlist), [HYPE whale alerts to Telegram](https://www.quicknode.com/guides/hyperliquid/real-time-hyperliquid-whale-alert-bot) (Streams).

## DeFi position or liquidation monitor

- Events find positions, but they do not show all risk. Prices and interest change a health factor with no event from the user. Refresh open positions on a schedule too.
- Read the health factor from the protocol's view function. Calculate it yourself only to model price moves.

Resources: [Aave V3 borrower health](https://www.quicknode.com/guides/quicknode-products/streams/monitor-aave-borrower-health), [Aave V4 position health](https://www.quicknode.com/guides/quicknode-products/webhooks/monitor-aave-v4-position-health), [Aave V3 liquidation tracker](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/ethereum-aave-liquidation-tracker) (Streams, Supabase).

## NFT mint or token launch

- Use OpenZeppelin or Metaplex standards. Store metadata on [IPFS](quicknode/ipfs-reference.md).
- Test the full mint on a testnet, with the failure cases.

Resources: [EVM token factory](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/evm-token-factory) (deploy the contract first), [Metaplex Core Candy Machine](https://www.quicknode.com/guides/solana-development/nfts/metaplex-core-candy-machine).

## Reports and analytics

- Use [SQL Explorer](quicknode/sql-explorer.md) for totals and rankings. Limit every query by time, block, or account.
- Most wrong numbers come from decimals and prices. Normalize early.

Resources: [Hyperliquid digest bot](https://www.quicknode.com/guides/quicknode-products/sql-explorer/build-a-hyperliquid-intelligence-bot) (paid plan), [Bitcoin wallet report](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/bitcoin-transaction-report-generator) (paid Blockbook).

## Agent that pays, or an API that charges

- Read [Agent Payments](quicknode/agent-payments-reference.md) to choose the payment type and the spending limits.

Resources: agent pays: [x402 guide](https://www.quicknode.com/guides/agentic-payments/access-quicknode-endpoints-with-x402-payments) and [scripts](https://github.com/quiknode-labs/qn-x402-examples). App charges: [x402 paywall](https://github.com/quiknode-labs/qn-guide-examples/tree/main/sample-dapps/coinbase-x402) (no Quicknode account).

## Payments and checkout

- Match a payment to an order with a unique reference, not only the amount. Check the token address, amount, and recipient on the server.
- Deliver goods only after finality. Handle the same event twice safely.

Resources: [Solana Pay](https://www.quicknode.com/guides/solana-development/payments/add-solana-pay-to-your-web-app) (older packages), [recurring USDC on Solana](https://www.quicknode.com/guides/solana-development/payments/solana-subscriptions-for-recurring-payments) (devnet).

## Swap app

Follow the flow in [Swap API](quicknode/swap-api-reference.md): quote, exact approval, simulate, sign.

Resource: [Titan swap UI](https://github.com/quiknode-labs/qn-guide-examples/tree/main/solana/titan-swap) (Solana mainnet, Swap API).

## Nothing matches

Search https://www.quicknode.com/guides/llms.txt and https://www.quicknode.com/sample-app-library/llms.txt.

## Out of scope

Do not build front-running, sandwich, or token-sniping bots, or tools that exploit other users' pending transactions. Normal trading, copy-trading, and alert bots are fine.
