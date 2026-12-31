# Cost Estimates

All products use the same pool of API credits, but each one counts a different thing:

| Product | You pay for | Get the price from |
|---|---|---|
| RPC | Each call. A batch of 10 is 10 calls | `qn chain credits <chain>`, or https://www.quicknode.com/api-credits |
| RPC WebSocket | **Each message that you receive,** at the price of a call. A `logs` subscription sends one message for each log | `ws_subscription` in `qn chain credits <chain>` |
| Streams | **Every block in the range,** also when the filter returns nothing | https://www.quicknode.com/docs/streams/billing.md |
| Webhooks | Each delivered payload. One payload holds all matches of one block | https://www.quicknode.com/docs/webhooks.md |
| Solana gRPC, HyperCore gRPC and WebSocket | The size of the data that you receive | https://www.quicknode.com/docs/solana/solana-grpc/overview.md, https://www.quicknode.com/docs/hyperliquid/pricing.md |
| SQL Explorer | Each query, by time and data scanned | https://www.quicknode.com/docs/sql-explorer.md |

Plan prices and included credits: https://www.quicknode.com/pricing.md. `qn auth whoami` shows the user's plan.

Do the calculation before you recommend a design. Use a real event count: read `eth_getLogs` for a recent range, and count the **blocks** with a match, not the logs. One quiet week is not a safe sample, because market crashes bring most liquidations and swaps. Do the backfill and the live part separately:

- **Rare events on known contracts:** backfill with `eth_getLogs` in the largest allowed block range, then use Webhooks for new events. A Stream pays for all the empty blocks. Measured example: all Aave V3 liquidations on Ethereum for two years took 523 `eth_getLogs` calls. A Stream must process 5.2 million blocks for the same rows, about 10,000 times more credits.
- **Events in most blocks, your own filter code, traces, or delivery to a database without a server:** Streams. The price is blocks in a month × credits for each block, so it is high on a fast chain. A worker that polls `eth_getLogs` reads many blocks in one call and costs less, but the user must run it. Show both.
- **Block time:** measure it, do not remember it. Read the timestamps of two blocks that are 1,000 blocks apart. In December 2026, Base made a block every 0.2 seconds, not every 2 seconds. That is about 13 million blocks in a month.
- **WebSocket:** cheap for a narrow filter, and expensive for a wide one. Measured example: a subscription to all USDC transfers on Ethereum received 220 messages in 40 seconds, about 14 million in a month. Polling `eth_getLogs` once in each block is 216,000 calls for the same data.
- **gRPC:** the filter is the price. Subscribe to only the accounts or programs that you need, and turn on compression. Run the real filter for 10 minutes, measure the bytes, then multiply.
- **Polling:** calls in each poll × polls in a month. A poll every 12 seconds is 216,000 polls. It is a fair choice when there is no public URL for a Webhook, but say what it costs. A longer interval is the simplest saving.

Show the numbers and the date of the price. After the first day, compare the estimate with the real use: `qn usage by-method --from 24h`, or MCP `get-rpc-usage`. **A breakdown by method or chain is not the account total,** because it leaves out other products. For the total, use `qn usage summary`, or `get-rpc-usage` without a breakdown. The total updates late.
