# Solana

Solana products beyond plain RPC: live streams, asset data, and transaction landing.

## Choose the right tool

| Need | Use |
|---|---|
| Accounts, balances, sending transactions | RPC with `@solana/kit` |
| Live updates in a simple app | Solana WebSocket subscriptions |
| Low-latency account, transaction, or slot data on a server | Solana gRPC (Yellowstone) |
| Filtered data to a webhook or database, or backfill | [Streams](streams-reference.md) |
| NFTs, compressed NFTs, and token metadata or holders | Metaplex DAS API |
| A transaction that must land when the network is busy | Priority fees, or Jito bundles |
| Swaps | [Swap API](swap-api-reference.md) |

A comparison of the live data options is at https://www.quicknode.com/docs/solana/subscriptions.md

## Read first

- Index: https://www.quicknode.com/docs/solana/llms.txt
- Solana gRPC setup, port, auth, and plans: https://www.quicknode.com/docs/solana/solana-grpc/overview.md
- gRPC subscribe: https://www.quicknode.com/docs/solana/solana-grpc/subscribe.md (the code samples and the client package types show all filter fields)
- DAS API: https://www.quicknode.com/docs/solana/solana-das-api.md
- Priority fees: https://www.quicknode.com/docs/solana/qn_estimatePriorityFees.md
- Bundles: https://www.quicknode.com/docs/solana/sendBundle.md

## Commitment

- `processed`: fastest, but the block can be dropped. Use it only when the app can undo a result.
- `confirmed`: the normal choice.
- `finalized`: use it before you credit money or release goods.

## Solana gRPC

- Use port `443`. Older code and guides use port `10000`. Move them to `443`.
- Send the auth token as `x-token` metadata, and enable compression. Billing follows the size of the data sent.
- Keep the proto package current. Old generated code drops new fields without an error.
- Subscribe narrowly, by account or program. Filter out vote transactions and failed transactions when you do not need them.
- Send pings, reconnect with backoff, and use `from_slot` to recover the gap. Check if your client version has a built-in reconnect.

## DAS API

- Normal RPC cannot read compressed NFTs. DAS can, because it is an index.
- A transfer of a compressed NFT needs a fresh proof from `getAssetProof`. An old proof fails.
- DAS must be enabled on the endpoint. "Method not found" usually means that it is off.
- Lists have pages. A single call does not return a large wallet.

## Landing transactions

1. Simulate the transaction.
2. Set the compute limit from the simulation, and set a priority fee from a recent estimate.
3. Send it, then check the signature status until the blockhash expires.
4. Build and sign again only after it expires. Otherwise the user can pay twice.
