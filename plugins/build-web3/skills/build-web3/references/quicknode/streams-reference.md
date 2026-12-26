# Streams

A managed pipeline that pushes blockchain data to your destination, in block order. You choose a network, a dataset, a filter, and a destination.

## How to think about it

- **Dataset** decides the shape of the input (blocks, logs, receipts, traces, and others).
- **Filter** is your code. It runs on each batch and returns what to deliver. Return `null` to deliver nothing.
- **Destination** receives the result: webhook, object storage, a database, or Kafka.
- **Range** decides history or live. A past start block makes the Stream a backfill. An open end continues to live data. A backfill is a Stream setting. There is no separate backfill API.

## When it fits

| Need | Use |
|---|---|
| Custom filter code, high volume, replay, or a database destination | Streams |
| "Tell my server when this wallet moves" | [Webhooks](webhooks-reference.md), which are simpler |
| Ad hoc questions about the past | [SQL Explorer](sql-explorer.md) |
| Pending transactions | [RPC WebSocket](rpc-reference.md#websocket-patterns) |

Cost follows the blocks processed, not the data delivered. A strict filter does not make a Stream cheaper. Estimate the cost before a long backfill. Webhooks are the opposite: cost follows the payloads delivered, so they usually cost less for rare events.

## Read first

- Index: https://www.quicknode.com/docs/streams/llms.txt
- Datasets and payload shape per chain: https://www.quicknode.com/docs/streams/data-sources.md
- Filters and examples: https://www.quicknode.com/docs/streams/filters.md and https://www.quicknode.com/docs/streams/filters/examples.md
- Backfills: https://www.quicknode.com/docs/streams/backfilling.md
- Reorgs: https://www.quicknode.com/docs/streams/reorg-handling.md
- Billing: https://www.quicknode.com/docs/streams/billing.md
- Exact request fields and enums: https://api.quicknode.com/streams/rest/openapi.json

## Always test the filter

Testing does not create a Stream. If the filter calls Key-Value Store write helpers, assume that the test really writes. Use MCP `test-stream-filter`, or the CLI:

```bash
qn stream test-filter --network ethereum-mainnet --dataset logs \
  --block 21000000 --filter-file ./filter.js --filter-language javascript
```

```javascript
// USDC transfers
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const TOKEN = '0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48';

function main(stream) {
  const hits = stream.data
    .flat(2) // logs dataset: block, then transaction, then log
    .filter(log => log.address.toLowerCase() === TOKEN && log.topics[0] === TRANSFER)
    .map(log => ({
      tx: log.transactionHash,
      from: '0x' + log.topics[1].slice(26),
      to: '0x' + log.topics[2].slice(26),
      value: BigInt(log.data).toString(),
    }));
  return hits.length ? hits : null;
}
```

## Easy to get wrong

- `stream.data` is always an array of blocks. `stream.data[0]` reads only the first block of a batch and silently drops the others. The test sends one block, so it does not show this bug.
- Nesting depends on the dataset. `block` and the `block_with_*` datasets are one level. `transactions`, `receipts`, and `programs_with_logs` are two. `logs` is three (block, transaction, log).
- A JavaScript filter that throws does not fail the test. The CLI even exits with `0`. The error is inside `result`, as `{"error": "..."}`. In the CLI, `result` is a JSON string, so parse it first.
- Do not return a raw `BigInt`. The whole result becomes `null`, with no error, as if nothing matched. Call `.toString()`.
- ERC-20 and ERC-721 transfers use the same event topic. ERC-721 has 4 topics and empty `data`, so `BigInt(log.data)` throws. Check `log.topics.length` when you do not filter by token.
- Do not use `console.log` in a filter that you test with the CLI or SDK. The client fails to decode the response.
- To find DEX swaps, match the Swap event topic, not the router address. The topic differs between Uniswap V2, V3, and V4. In V4, the log address is one shared contract, not the pool.
- Dataset names differ by tool: `block_with_receipts` in REST, `block-with-receipts` in the CLI, `BlockWithReceipts` in MCP.
- Set reorg handling explicitly (`fix_block_reorgs`). When it is off, you keep orphaned data without an error. When it is on, corrected blocks arrive again, so the consumer must overwrite by block number.
- A Stream pauses after a few failed deliveries. With several destinations, one failure pauses all of them. Raise the retry settings, set a notification email, and write consumers so that a repeated delivery is safe.

Creating or activating a Stream uses credits. Confirm the network, range, and destination with the user first.
