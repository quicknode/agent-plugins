# Solana

Solana products beyond plain RPC: live streams, asset data, and transaction landing.

## Choose the right tool

| Need | Use |
|---|---|
| Accounts, balances, sending transactions | RPC with `@solana/kit` |
| Live updates in a simple app | Solana WebSocket subscriptions |
| Low-latency account, transaction, or slot data on a server | Solana gRPC (Yellowstone) |
| Filtered data to a webhook or database, or backfill | [Streams](streams-reference.md) |
| A transaction that must land when the network is busy | Priority fees |
| Several transactions that must all land, in order | Jito bundles |
| Swaps | [Swap API](swap-api-reference.md) |
| Token metadata, holders, NFTs, and compressed NFTs | Metaplex DAS API |

A comparison of the live data options is at https://www.quicknode.com/docs/solana/subscriptions.md

## Read first

- Index: https://www.quicknode.com/docs/solana/llms.txt
- Solana gRPC setup, port, auth, and plans: https://www.quicknode.com/docs/solana/solana-grpc/overview.md
- gRPC subscribe: https://www.quicknode.com/docs/solana/solana-grpc/subscribe.md (the code samples and the client package types show all filter fields)
- Many accounts on one stream: https://www.quicknode.com/docs/solana/solana-grpc/compressed-filters.md
- DAS API: https://www.quicknode.com/docs/solana/solana-das-api.md
- Priority fees: https://www.quicknode.com/docs/solana/qn_estimatePriorityFees.md
- Transactions, compute limits, and versions: https://www.quicknode.com/docs/solana/transactions.md
- Bundles: https://www.quicknode.com/docs/solana/sendBundle.md

## Commitment

- `finalized`: the default in RPC. It cannot be rolled back.
- `confirmed`: the same guarantee as `finalized` since the Alpenglow upgrade. It still works, but it is planned for removal. Do not use it in new code.
- `processed`: fastest, but the block can be dropped. Use it only when the app can undo a result.

Older guides say that `finalized` is slow and that `confirmed` is the normal choice. That is no longer true.

## Solana gRPC

- **Set the commitment in each request.** Without it, gRPC sends `processed` data, which can be dropped.
- Use port `443`. Older Solana code and guides use port `10000`. Do not apply this to HyperCore gRPC, which still uses `10000`.
- Send the auth token as `x-token` metadata, and enable compression. Billing follows the size of the data sent.
- Keep the proto package current. Old generated code drops new fields without an error.
- Subscribe narrowly, by account or program. Filter out failed transactions when you do not need them. Leave the `vote` filter unset. Votes are no longer transactions, and `vote: true` hides the normal ones.
- Answer pings, or a quiet stream can close. The normal subscribe call does not reconnect. Use the client's reconnecting call, or write your own with backoff.
- To recover a gap, set `from_slot` in the first request. Replay covers only some minutes and resends data, so handle duplicates. For a longer gap, use Streams or RPC.

## Landing transactions

1. Simulate the transaction.
2. Set the compute limit from the simulation plus a margin, and a priority fee from a recent estimate. **Version 1 transactions ignore ComputeBudget instructions without an error.** Set the limit and fee in the message config instead.
3. Get the blockhash just before signing. Send, then resend the same signed bytes and check the signature status until the blockhash expires.
4. Build and sign again only after it expires and the signature is still not found. Otherwise the user can pay twice.

The Priority Fee API and Jito bundles must each be enabled on the endpoint. A bundle needs a tip on top of the fees. `sendBundle` returns an ID even when the bundle never lands, so check `getBundleStatuses`.

## DAS API

- Normal RPC cannot read compressed NFTs. DAS can, because it is an index.
- A transfer of a compressed NFT needs a fresh proof from `getAssetProof`. An old proof can fail.
- DAS must be enabled on the endpoint. "Method not found" means that it is off, or that the call went through MCP `call-rpc` or `qn rpc call`, which do not serve it.
- Lists have pages. A single call does not return a large wallet.
