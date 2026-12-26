# Agent Payments And Identity

An agent with a wallet can pay for Quicknode access. No dashboard account is needed.

## Choose the right rail

| Situation | Use |
|---|---|
| A few calls, simple setup | x402 pay-per-request, or MPP charge |
| Many calls | x402 credit drawdown, or an MPP session |
| SQL Explorer | x402 credit drawdown, or an MPP session. Pay-per-request does not work |
| WebSocket or gRPC-Web | x402 credit drawdown |
| Streams, Webhooks, own endpoints, or a long-lived key | Agent Subscriptions, which create a real account |
| Look up other agents and their reputation | ERC-8004 Explorer |

- **x402** uses HTTP 402. The server states a price, the client signs a stablecoin payment, and the request is sent again.
- **MPP** does the same with standard HTTP auth headers. A session is a payment channel: one deposit, then signed vouchers off-chain.
- The payment network and the queried network are independent. An agent can pay on Base and query Solana.

## Read first

- Comparison and quickstart: https://www.quicknode.com/docs/build-with-ai/agentic-payments.md
- x402 live spec: https://x402.quicknode.com/llms.txt
- MPP live spec: https://mpp.quicknode.com/llms.txt
- Agent Subscriptions: https://www.quicknode.com/docs/build-with-ai/agent-subscriptions.md
- ERC-8004 Explorer: https://erc-8004.quicknode.com/llms.txt

The live specs hold the current prices, networks, tokens, and limits. Read them at run time.

## Fastest start: the CLI, with testnet funds

```bash
qn wallet generate --vm evm --name payer
qn rpc x402 drip --payment-wallet payer --payment-network base-sepolia
# Wait until the USDC arrives
qn rpc call eth_blockNumber --network ethereum-mainnet \
  --x402 --payment-wallet payer --payment-network base-sepolia \
  --payment-asset USDC --max-amount 1000
```

Full CLI and SDK flows: https://www.quicknode.com/docs/cli/micropayments.md and https://www.quicknode.com/docs/sdk/micropayments.md

## Easy to get wrong

- **Never retry a paid call blindly.** If the response is lost, the payment may be settled. Check the wallet first. The CLI shows this case with exit code `3`.
- `--max-amount` is in base units of the token, not in dollars.
- Take the recipient, token, and amount from the 402 response. Do not hardcode them.
- SQL and text-to-SQL over an MPP session reserve a larger amount before they run. A small channel gets a 402 even for a cheap query.
- Close an MPP channel to get the unused deposit back. Save the channel state between runs.
- Testnet use has a monthly cap for each wallet.
- For Agent Subscriptions, a repeated email returns an error. Resume with the same email and password. Do not create a second account. Subscriptions use real funds. There is no testnet.

## Spending rules

- Use a separate wallet that holds only the budget.
- Set a cap for each call and for each day, in code.
- Log each payment.
- Get confirmation before the first mainnet payment. Confirm the plan and interval before any subscription.
- Never ask for a private key in chat. Never log the key or the returned `QN_` API key.
