# Webhooks

Quicknode sends an HTTP request to your server when an on-chain event matches a template. There is no filter code to write and no pipeline to run.

## When it fits

| Need | Use |
|---|---|
| Wallet or contract alerts to one HTTP endpoint | Webhooks |
| Custom filter code, backfill, storage, or a database destination | [Streams](streams-reference.md) |
| Live updates in a browser | [RPC WebSocket](rpc-reference.md#websocket-patterns), or your server pushes to the client |

The receiver is part of the design. It must be public, answer fast, check the signature, and accept the same event twice. Put slow work in a queue. No public server? Use a tunnel for development, or use RPC WebSocket.

## Read first

- Index: https://www.quicknode.com/docs/webhooks/llms.txt
- Create from a template: https://www.quicknode.com/docs/webhooks/rest-api/webhooks/webhooks-rest-create-from-template.md
- Exact fields for every template: https://api.quicknode.com/webhooks/rest/openapi.json
- Verify signatures: https://www.quicknode.com/guides/quicknode-products/streams/validating-incoming-streams-webhook-messages.md

With MCP connected, use `create-webhook` and `list-webhooks`. With the CLI, see `qn webhook create --help`.

## Minimal request

```bash
curl -X POST "https://api.quicknode.com/webhooks/rest/v1/webhooks/template/evmWalletFilter" \
  -H "x-api-key: $QUICKNODE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Wallet monitor",
    "network": "ethereum-mainnet",
    "destination_attributes": {
      "url": "https://example.com/hook",
      "security_token": "'"$WEBHOOK_SECRET"'",
      "compression": "none"
    },
    "templateArgs": { "wallets": ["0xYourWallet"] }
  }'
```

## Easy to get wrong

- Auth is the `x-api-key` header. `Authorization: Bearer` returns 401.
- The URL goes in `destination_attributes.url`, not at the top level.
- `templateArgs` keys change with the template. EVM and Bitcoin wallets use `wallets`. Solana wallets use `accounts`. Contract events use `contracts` and `eventHashes`. The ABI filter uses `abi` (a JSON string) with inline `contracts`, but `abiJson` with `contractsListName`.
- For a list that changes often, store it in [Key-Value Store](kv-reference.md) and pass the list name (for example `walletsListName`).
- Check the signature on the raw body text after decompression. The signed text is `nonce + timestamp + payload`. Do not parse the JSON and write it again, because the signature will not match. Some frameworks, such as Express, already decompress the body. Do not do it twice.
- **Filter again in the receiver.** An EVM payload holds the full receipts of the matching transactions, so it also has logs from other contracts and other events. Check the address and the topic of each log.
- A Webhook sends only new events. Fill the past, and any gap, with `eth_getLogs`.
- Cost follows delivered payloads, at most one for each block. If you give `eventHashes` without `contracts`, the filter is not limited to a contract. A common event, such as Transfer, can then fire on almost every block.

Before you create one, list the existing webhooks. Two webhooks with the same filter both cost credits. The create response contains the security token. Do not print it in the chat. Tell the user that it exists and that an update call with `security_token` sets a new value.

Creating a webhook changes the account. Confirm with the user first.
