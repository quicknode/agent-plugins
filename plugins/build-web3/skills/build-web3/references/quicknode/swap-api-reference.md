# Swap API

Get a quote, build a swap, and let the user sign it. "Swap API" covers several providers. The right one depends on the chain.

| Chain | Provider |
|---|---|
| Solana | Jupiter routing and Pump.fun: https://www.quicknode.com/docs/solana/swap-api.md |
| Solana, meta-aggregation | Titan: https://www.quicknode.com/add-ons/titan-swap |
| EVM chains | 0x: https://www.quicknode.com/add-ons/0x-swap-api |
| Base | Aerodrome: https://www.quicknode.com/add-ons/aerodrome-swap-api |
| Optimism | Velodrome: https://www.quicknode.com/add-ons/velodrome-swap-api |
| Hyperliquid | Exchange API: [Hyperliquid](hypercore-hyperliquid-reference.md) |

Read the provider page for paths and parameters. Each provider has its own request format. The user must enable the provider first. Current add-ons: https://www.quicknode.com/add-ons

## The flow

1. **Resolve tokens** by address, never by symbol. Fake tokens copy symbols. Read the decimals from the chain.
2. **Quote.** Show the output, price impact, fees, minimum received, and route.
3. **Approve** (EVM only). Prefer an exact amount.
4. **Build** the transaction from a fresh quote.
5. **Simulate** it.
6. **Sign** in the user's wallet, then submit and wait for confirmation.

## Easy to get wrong

- Amounts are in base units. A decimals mistake changes the trade by a factor of 1,000 or more.
- Quotes expire in seconds. Quote again before signing.
- High slippage invites sandwich attacks. Low slippage makes trades fail. Let the user see and change it.
- The spender for an EVM approval comes from the quote. Do not hardcode it.
- The old public Jupiter endpoint from Quicknode is closed. A private endpoint is needed.
- Priority fees matter on Solana when the network is busy. See [Solana](solana-reference.md).

Never submit a swap without explicit confirmation of the tokens, amount, and minimum received.
