# Hyperliquid

Hyperliquid has two parts. Choose the part first, because they use different APIs.

- **HyperCore** is the exchange: markets, order books, orders, fills, and positions.
- **HyperEVM** is a smart contract chain that uses normal Ethereum JSON-RPC.

## Choose the right surface

| Need | Use |
|---|---|
| Current prices, positions, or open orders | Info API (`POST /info`) |
| Place or cancel orders | Exchange API (`/hypercore/...`) |
| Live trades, orders, or books in a simple app | HyperCore WebSocket (`/hypercore/ws`) |
| Low latency, or detailed order books | HyperCore gRPC (port `10000`) |
| Data before a block executes, for professional trading | Hypersonic: https://www.quicknode.com/docs/hyperliquid/hypersonic.md |
| Fill a gap in recent blocks | HyperCore JSON-RPC (`/hypercore`) |
| History, rankings, and reports | [SQL Explorer](sql-explorer.md) |
| Managed delivery to a database or webhook | [Streams](streams-reference.md) |
| Contracts, latest state | HyperEVM `/evm` |
| Contracts, old state, traces, or subscriptions | HyperEVM `/nanoreth` |

A common live design is: read a snapshot from the Info API, keep it current with a stream, and read missed blocks with JSON-RPC after a reconnect.

## Read first

- Index: https://www.quicknode.com/docs/hyperliquid/llms.txt
- HyperCore services and access: https://www.quicknode.com/docs/hyperliquid/hypercore-overview.md
- HyperEVM routes: https://www.quicknode.com/docs/hyperliquid/hyperevm-overview.md
- Data streams: https://www.quicknode.com/docs/hyperliquid/datasets.md
- Filters: https://www.quicknode.com/docs/hyperliquid/filtering.md
- Exchange API: https://www.quicknode.com/docs/hyperliquid/exchange-api.md
- Plans and stream limits: https://www.quicknode.com/docs/hyperliquid/pricing.md

## Minimal example

```bash
curl -X POST "$RPC_URL/info" \
  -H "Content-Type: application/json" \
  -H "x-token: $RPC_TOKEN" \
  -d '{"type":"allMids"}'
```

## Easy to get wrong

- **`/evm` returns wrong history without an error.** If you ask for a balance or `eth_call` at an old block, it returns the latest state. Use `/nanoreth` for history.
- Quicknode's Exchange API is not a proxy of the native Hyperliquid `/exchange` API. Request formats differ. Do not mix examples.
- The Exchange API adds a builder fee to orders. Tell the user before the first trade. They must approve the fee first. To check, read `canTradePerps` and `canTradeSpot` from the approval route. `approved: true` is not enough.
- Trading has two steps. Build returns a hash, the user's wallet signs it, and Send submits it. Keys never leave the wallet. Use `preflight` to check an order first.
- Filter format differs. WebSocket uses `"coin": ["BTC"]`. gRPC uses `"coin": {"values": ["BTC"]}`.
- Balances depend on the account mode. A standard account has perpetual balances in `clearinghouseState` and spot balances in `spotClearinghouseState`. A unified or portfolio margin account has all balances in the spot state. Do not add the two there.
- The trades stream sends two fills for each trade, one for each side, with the same `tid`. Count each `tid` once, or the market volume doubles. Do not filter by side, because both sides of an outcome trade can be a buy.
- Market names differ: `BTC` is a perpetual, `@107` is a spot pair, and HIP-3 markets have a prefix, such as `xyz:HOOD`.
- Prices and sizes are strings. Keep them as strings or decimals.
- A calm market still produces many blocks each second. Filter on the server side.

Get explicit confirmation before each order, unless the user approved clear limits for size and loss.
