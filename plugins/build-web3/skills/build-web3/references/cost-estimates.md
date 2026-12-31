# Cost Estimates

This file explains what to count. It holds no prices, because prices, credits, plans, and limits change. **Read them live each time, and give the date:**

- Plans, included credits, add-ons, and limits: https://www.quicknode.com/pricing.md
- Credits for each RPC method: https://www.quicknode.com/api-credits, or `qn chain credits <chain>`
- The user's plan: `qn auth whoami`, or ask the user

Do not use a price from memory, from a blog post, or from another site. If a page does not load, say that you could not check the price.

## What each product charges for

| Product | You pay for | Rules and rates |
|---|---|---|
| RPC | Each call. Each call in a batch counts | https://www.quicknode.com/api-credits |
| EVM WebSocket | **Each message that you receive.** A `logs` subscription sends one message for each log | `ws_subscription` in `qn chain credits <chain>` |
| Solana WebSocket | The size of the data that you receive | https://www.quicknode.com/docs/solana/websocket-billing.md |
| Streams | **Every block in the range,** also when the filter returns nothing | https://www.quicknode.com/docs/streams/billing.md |
| Webhooks | Each delivered payload. One payload holds all matches of one block | https://www.quicknode.com/docs/webhooks.md |
| Solana gRPC | The size of the data that you receive | https://www.quicknode.com/docs/solana/solana-grpc/overview.md |
| HyperCore gRPC and WebSocket | The size of the data that you receive | https://www.quicknode.com/docs/hyperliquid/pricing.md |
| SQL Explorer | Each query, by time and data scanned | https://www.quicknode.com/docs/sql-explorer.md |

## Calculate before you recommend a design

Measure the inputs. Do not guess them:

- **Block time:** read the timestamps of two blocks that are far apart. Chains change their block time, so a remembered value can be wrong.
- **Event count:** read `eth_getLogs` for a recent range. Count the **blocks** with a match for Webhooks, and the logs for an EVM WebSocket. A quiet week is not a safe sample, because market crashes bring most liquidations and swaps.
- **Data size:** for gRPC, run the real filter for a few minutes and measure the bytes.

Calculate the backfill and the live part separately:

- **Rare events on known contracts:** backfill with `eth_getLogs`, then use Webhooks for new events. One `eth_getLogs` call can cover a large block range, but a Stream pays for each block in it. On a long history, the Stream can cost thousands of times more. The largest range depends on the plan and the chain, so read the `eth_getLogs` page of that chain.
- **Events in most blocks, your own filter code, traces, or delivery to a database without a server:** Streams. The price is blocks × credits for each block, so it is high on a fast chain. A worker that polls `eth_getLogs` can read many blocks in one call and cost less, but the user must run it. Show both.
- **WebSocket:** good for a narrow filter. A wide filter, such as all transfers of a popular token, can cost much more than polling.
- **gRPC:** the filter sets the price. Subscribe only to the accounts or programs that you need, and turn on compression.
- **Polling:** calls in each poll × polls in a month. A good choice when there is no public URL for a Webhook. A longer interval is the simplest saving.

Show the calculation, not only the result.

## Compare with real use

After the first day, check `qn usage by-method --from 24h`, or MCP `get-rpc-usage`. **A breakdown by method or chain is not the account total,** because it leaves out other products. For the total, use `qn usage summary`, or `get-rpc-usage` without a breakdown. The total updates late.
