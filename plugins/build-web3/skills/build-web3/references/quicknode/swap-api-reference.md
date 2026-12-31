# Swap API

Get a quote, build a swap, and let the user sign it. "Swap API" covers several providers. The right one depends on the chain.

| Chain | Provider |
|---|---|
| Solana | Jupiter routing (Metis) and Pump.fun: https://www.quicknode.com/docs/solana/swap-api.md |
| Solana, compare many aggregators | Titan: https://www.quicknode.com/guides/solana-development/3rd-party-integrations/titan-meta-aggregation-api-swap.md |
| Many EVM chains | 0x: https://www.quicknode.com/guides/quicknode-products/swap-api/efficient-token-swaps-with-smart-order-routing.md |
| Many EVM chains, and others such as Sui and NEAR | OpenOcean |
| Base | Aerodrome: https://www.quicknode.com/guides/base/what-is-aerodrome.md |
| Optimism | Velodrome |
| Hyperliquid | Exchange API: [Hyperliquid](hypercore-hyperliquid-reference.md) |

Current providers and chains: https://www.quicknode.com/swap-api. The user must enable a provider first. Each provider has its own request format. Quicknode pages for Aerodrome, Velodrome, and OpenOcean do not cover every step, such as building the transaction. Use the provider's own docs there, and say which fields you could not check.

## The flow

1. **Resolve tokens** by address, never by symbol. Fake tokens copy symbols. Read the decimals from the chain.
2. **Quote.** Show the output, price impact, fees, minimum received, and route.
3. **Approve** (EVM only). Prefer an exact amount.
4. **Build** the transaction from a fresh quote.
5. **Simulate** it.
6. **Sign** in the user's wallet, then submit and wait for confirmation.

## Easy to get wrong

- The unit of the amount differs by provider. Jupiter takes base units. The Hyperliquid Exchange API takes decimal sizes. Check the unit first, because a mistake changes the trade by many powers of ten.
- Quotes expire in seconds. Quote again before signing.
- High slippage invites sandwich attacks. Low slippage makes trades fail. Let the user see and change it.
- The spender for an EVM approval comes from the quote. Do not hardcode it, and do not assume that it is the `to` address of the transaction. A wrong approval can lose the funds.
- The old public Jupiter endpoint from Quicknode is closed. A private endpoint is needed.
- Priority fees matter on Solana when the network is busy. See [Solana](solana-reference.md).

Show the tokens, amount, and minimum received before a swap. For a bot, stay inside the limits that the user agreed to.
