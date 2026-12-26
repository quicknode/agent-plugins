# Bitcoin Data

Bitcoin nodes answer questions about blocks and transactions. They do not answer "what is the balance of this address". These two indexed APIs do. Each one is enabled on the endpoint first.

| Need | Use |
|---|---|
| Address or xpub balance, history, and UTXOs | Blockbook (`bb_` methods) |
| Inscriptions, rare sats, and Runes | Ordinals & Runes API (`ord_` methods) |
| Blocks, mempool, fees, and broadcast | Bitcoin [RPC](rpc-reference.md) |
| Alerts for a wallet | [Webhooks](webhooks-reference.md) |

Blockbook also covers some other chains. Check the overview page.

## Read first

- Index: https://www.quicknode.com/docs/bitcoin/llms.txt
- Blockbook: https://www.quicknode.com/docs/bitcoin/blockbook/overview.md
- Ordinals & Runes: https://www.quicknode.com/docs/bitcoin/ordinals/overview.md

## Easy to get wrong

- Amounts are strings in satoshis. Use `BigInt`, not floating point.
- Bitcoin has no account balance. A wallet spends whole UTXOs and gets change back.
- **Protect inscriptions and Runes.** They sit on normal UTXOs. A wallet that picks coins without a check can spend one as a fee. Check each UTXO with `ord_getOutput` before you spend it.
- An xpub shows the full history of a wallet. Treat it as private data.
- Separate confirmed and unconfirmed funds. Do not credit an unconfirmed payment.
- "Method not found" usually means that the API is not enabled on the endpoint.
