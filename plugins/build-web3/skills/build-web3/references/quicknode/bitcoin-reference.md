# Bitcoin Data

Bitcoin nodes answer questions about blocks and transactions. They do not answer "what is the balance of this address". These two indexed APIs do. Each one is enabled on the endpoint first.

| Need | Use |
|---|---|
| Address or xpub balance, history, and UTXOs | Blockbook (`bb_` methods) |
| Inscriptions, rare sats, and Runes | Ordinals & Runes API (`ord_` methods) |
| Blocks, mempool, fees, and broadcast | Bitcoin [RPC](rpc-reference.md) |
| Alerts for a wallet | [Webhooks](webhooks-reference.md) |

Blockbook also covers some other chains. Their docs are at `https://www.quicknode.com/docs/<chain>/blockbook/overview.md`, for example `litecoin`.

## Read first

- Index: https://www.quicknode.com/docs/bitcoin/llms.txt
- Blockbook: https://www.quicknode.com/docs/bitcoin/blockbook/overview.md
- Ordinals & Runes: https://www.quicknode.com/docs/bitcoin/ordinals/overview.md

## Easy to get wrong

- **Units differ by API.** Blockbook balances and UTXO values are strings in satoshis, so use `BigInt`. Bitcoin RPC amounts are decimals in BTC. Rune amounts are integers that you scale by the `divisibility` of the Rune.
- Bitcoin has no account balance. A wallet spends whole UTXOs and gets change back.
- **Protect inscriptions and Runes.** They sit on normal UTXOs. A wallet that picks coins without a check can spend one as a fee. Check each UTXO with `ord_getOutput` before you spend it. Trust an empty result only when `indexed` is `true`. Otherwise do not spend the UTXO.
- An xpub shows the full history of a wallet. Treat it as private data. Use an account-level key. A query stops after a run of unused addresses (`gap`), so later funds can be missing.
- `bb_getUTXOs` includes unconfirmed outputs by default. Do not credit an unconfirmed payment.
- "Method not found" means that the API is off on the endpoint, or that the call went through MCP `call-rpc` or `qn rpc call`, which do not serve it.
