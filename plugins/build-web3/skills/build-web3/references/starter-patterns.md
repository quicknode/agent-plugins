# Starter Patterns

Default to minimal starters. A minimal starter has one working entry point, environment placeholders, and the core logic for the requested use case.

## Generic conventions

- Use `RPC_URL` for the primary HTTP RPC endpoint.
- Use `WS_RPC_URL` only when the starter needs WebSocket subscriptions, and `RPC_TOKEN` only when the token goes in a header.
- If the user has a Base URL and a separate token, send the token as an `x-token` header: viem `http(url, { fetchOptions: { headers } })`, Solana Kit `createSolanaRpc(url, { headers })`, web3.py `HTTPProvider(url, request_kwargs={"headers": headers})`.
- With no provider yet, a public testnet RPC is enough for a first run.
- Add `.env.example`; never include real secrets.
- Keep generated code focused on the requested workflow.
- Build a full template only when the user asks for UI polish, tests, deployment, authentication, database setup, or multiple pages/services.
- If the user has no RPC provider yet and does not want to sign up for one, offer Quicknode's x402 or MPP access: wallet-paid, keyless access with no dashboard account. See [agent-payments-reference.md](quicknode/agent-payments-reference.md). That's a different client setup (the `mppx`/x402 SDK instead of a plain HTTP `RPC_URL`), so confirm the user wants that path before building the starter around it.

## EVM TypeScript script

Use for simple reads, token checks, transfer preparation, and backend jobs.

```bash
npm init -y && npm pkg set type=module
npm install viem && npm install -D tsx
npx tsx --env-file=.env index.ts
```

```ts
import { createPublicClient, http } from "viem";
import { sepolia } from "viem/chains";

const url = process.env.RPC_URL;
if (!url) throw new Error("Set RPC_URL"); // without a URL, viem uses a shared public RPC

const client = createPublicClient({ chain: sepolia, transport: http(url) });

// viem does not check that the URL matches the chain, so print the chain ID
console.log(await client.getChainId(), await client.getBlockNumber());
```

## EVM Next.js app

Use for browser dApps, mint pages, dashboards, and wallet UX.

```bash
npx create-next-app@latest my-app --yes
cd my-app
npm install viem wagmi @tanstack/react-query
```

Server-side reads can use `viem` with `RPC_URL`. Wallet signing should happen client-side through wallet connectors. Some wagmi connectors need their own package, for example `@walletconnect/ethereum-provider`. The build can pass without it, so test the connection.

## Solana TypeScript script

Use for Solana reads, payments, token queries, and backend jobs.

```bash
npm init -y && npm pkg set type=module
npm install @solana/kit && npm install -D tsx
npx tsx --env-file=.env index.ts
```

```ts
import { createSolanaRpc } from "@solana/kit";

const rpc = createSolanaRpc(process.env.RPC_URL!);
console.log(await rpc.getSlot().send());
```

## Python script

Use when the user asks for Python analytics, bots, or simple automation.

```bash
pip install web3
```

```py
import os
from web3 import Web3

w3 = Web3(Web3.HTTPProvider(os.environ["RPC_URL"]))
print(w3.eth.block_number)
```

## Full template expansion

When the user asks for a full template, add only the pieces that fit the app:

- routes/pages and reusable UI components for dApps
- tests for contract or data logic
- deployment notes
- database schema for indexed data
- queue/worker setup for event pipelines
- observability and retry behavior for production bots
