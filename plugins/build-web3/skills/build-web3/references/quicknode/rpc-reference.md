# Core RPC

Direct access to a blockchain node over HTTP or WebSocket. This is the base layer: read state, estimate fees, and submit signed transactions.

## When it fits

| Need | Use |
|---|---|
| Current state, one contract, one account, or sending a transaction | RPC |
| One account's transfer history (some EVM mainnets) | Explorer API, `qn_getAssetTransfers` |
| Totals, rankings, or custom questions over many blocks | [SQL Explorer](sql-explorer.md) |
| React to new events on a server | [Webhooks](webhooks-reference.md) or [Streams](streams-reference.md) |
| Live UI updates, or pending transactions where the chain has them | RPC over WebSocket |
| Solana assets or low-latency Solana data | [Solana](solana-reference.md) |

RPC answers "what is true at this block". It does not answer "what happened to this wallet" without an index. An app that loops over blocks to build history needs a different product.

## Read first

- Methods for one chain: `https://www.quicknode.com/docs/<chain>/llms.txt` (for example `ethereum`, `base`, `solana`, `bitcoin`). Open the `.md` page of the method before you use it.
- Chains, networks, and archive or pruning policy: https://www.quicknode.com/docs/platform/supported-chains-node-types.md
- Explorer API and its chain coverage: https://www.quicknode.com/docs/indexed-data.md
- Credit cost per method: https://www.quicknode.com/api-credits

With MCP connected, use `list-chains` to find a network and `call-rpc` for a one-off read. No endpoint is needed. Products that you enable on an endpoint, such as DAS, Blockbook, Ordinals, and Priority Fee, return "Method not found" there. Use the user's own endpoint for them.

## Minimal example

The dashboard gives a Base URL and an Auth token. Send the token in a header, so it stays out of URLs and logs.

```bash
curl -X POST "$RPC_URL" \
  -H "Content-Type: application/json" \
  -H "x-token: $RPC_TOKEN" \
  -d '{"jsonrpc":"2.0","method":"eth_blockNumber","params":[],"id":1}'
```

Many libraries accept only a URL. Browsers often cannot send this header (CORS), and never on a WebSocket. A URL with the token in its path works there, but the full URL is a secret. For browser use, read [security-and-production.md](../security-and-production.md) first.

## WebSocket patterns

- Use subscriptions for live UI and light listeners. Reconnect with backoff, then read the missed range over HTTP. A dropped socket does not replay events.
- Pending transactions come only from RPC: `newPendingTransactions` over WebSocket, or `txpool_*` over HTTP. Many chains offer neither. Check the `eth_subscribe` page of the chain. Streams and Webhooks deliver mined blocks, and a mined block can still be reorged.

## Sending EVM transactions

- Resend the same signed transaction, or replace it with the **same nonce** and a higher fee. A new nonce can pay twice.
- A timeout does not mean failure. Check the transaction hash before you retry.
- With several workers, give out nonces from one place.
- Choose finality for the value at risk. An L2 receipt comes fast, but only the `safe` and `finalized` block tags show progress on L1.

## Easy to get wrong

- An RPC token and an API key are different. Endpoints use `x-token`. The REST APIs at `api.quicknode.com` use `x-api-key`.
- `eth_getLogs` has a block range limit that depends on the plan and the chain. Split long ranges. For large history, use indexed data.
- Methods that start with `qn_`, and debug or trace methods, are not on every chain or plan. Check the method page.
- Batch and `Promise.all` calls still count per request for limits and billing. WebSocket messages also cost credits, so filter by address and topic. See [cost-estimates.md](../cost-estimates.md).
- Old state needs an archive node. Check the pruning policy of the chain first.
