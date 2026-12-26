# Core RPC

Direct access to a blockchain node over HTTP or WebSocket. This is the base layer: read state, estimate fees, and submit signed transactions.

## When it fits

| Need | Use |
|---|---|
| Current state, one contract, one account, or sending a transaction | RPC |
| A wallet's transfer history, or totals over many blocks | [SQL Explorer](sql-explorer.md) or Indexed Data |
| React to new events on a server | [Webhooks](webhooks-reference.md) or [Streams](streams-reference.md) |
| Live UI updates, or pending transactions | RPC over WebSocket |
| Solana assets or low-latency Solana data | [Solana](solana-reference.md) |

RPC answers "what is true at this block". It does not answer "what happened to this wallet" without an index. An app that loops over blocks to build history needs a different product.

## Read first

- Methods for one chain: `https://www.quicknode.com/docs/<chain>/llms.txt` (for example `ethereum`, `base`, `solana`, `bitcoin`). Open the `.md` page of the method before you use it.
- Chains, networks, and archive or pruning policy: https://www.quicknode.com/docs/platform/supported-chains-node-types.md
- Indexed account transfers over RPC: https://www.quicknode.com/docs/indexed-data.md
- Credit cost per method: https://www.quicknode.com/api-credits

With MCP connected, use `list-chains` to find a network and `call-rpc` for a one-off read. No endpoint is needed.

## Minimal example

The dashboard gives a Base URL and an Auth token. Send the token in a header, so it stays out of URLs and logs.

```bash
curl -X POST "$QUICKNODE_RPC_URL" \
  -H "Content-Type: application/json" \
  -H "x-token: $QUICKNODE_RPC_TOKEN" \
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

Many libraries accept only a URL. A URL with the token in its path also works, but treat the full URL as a secret.

## WebSocket patterns

- Use subscriptions for live UI and light listeners. Reconnect with backoff, then read the missed range over HTTP. A dropped socket does not replay events.
- Pending transactions are available only here (`newPendingTransactions`, or `txpool_*` where the chain supports it). Streams and Webhooks deliver confirmed data.

## Easy to get wrong

- An RPC token and an API key are different. Endpoints use `x-token`. The REST APIs at `api.quicknode.com` use `x-api-key`.
- `eth_getLogs` has a block range limit that depends on the plan. Split long ranges. For large history, use indexed data.
- Methods that start with `qn_`, and debug or trace methods, are not on every chain or plan. Check the method page.
- Batch and `Promise.all` calls still count per request for limits and billing.
- Old state needs an archive node. Check the pruning policy of the chain first.
