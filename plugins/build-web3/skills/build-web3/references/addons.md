# Add-ons

Add-ons give one endpoint extra methods or data. The user enables them in the dashboard, on the endpoint's **Add-ons** tab.

The catalog changes. Check it before you name an add-on: https://www.quicknode.com/add-ons

| Need | Look for |
|---|---|
| Solana fee estimates | Priority Fee API: https://www.quicknode.com/docs/solana/qn_estimatePriorityFees.md |
| Solana bundles | Jito bundles: https://www.quicknode.com/docs/solana/sendBundle.md |
| Risk or sanctions checks on an address | Risk Assessment API, OFAC address check |
| Convert a time to a block | Block Timestamp Lookup |
| Stablecoin balances on many chains | Multi-chain Stablecoin Balance API |
| Wallet and token summaries on many chains | GoldRush Multichain Data APIs |
| Swaps | [Swap API](quicknode/swap-api-reference.md) |

## Rules

- "Method not found" on a correct method name has two usual causes. The add-on is off on the endpoint, or the call went through MCP `call-rpc` or `qn rpc call`, which do not serve add-on methods. Use the user's own endpoint with the add-on enabled.
- Check if a main product already does the job. Asset history is in Explorer API and SQL Explorer.
- Some add-ons cost extra. Do not enable one without confirmation.
- A risk score is one input. It is not legal or compliance advice.
