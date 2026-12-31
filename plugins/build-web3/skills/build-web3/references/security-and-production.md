# Security And Production

Use this reference before wiring a real endpoint into an app, and always before moving from testnet to mainnet. The concepts are provider-neutral; the last section maps them to Quicknode.

## Where does the endpoint URL live?

The single highest-impact decision. An RPC URL with an embedded key is a credential.

- **Server-side only (preferred):** keep the URL in a server env var. Browser code calls your own backend or framework API route, which proxies the few RPC calls the UI needs. The proxy must allow only those methods and limit each client, because an open proxy is the same as a public URL. Do not use a public env prefix (`NEXT_PUBLIC_`, `VITE_`) for the URL: the build puts it in browser code.
- **Client-visible:** wallet-driven dApps often call the chain directly from the browser, which means the endpoint URL ships in the JS bundle and anyone can extract and reuse it. This is workable only when the endpoint is hardened (below). Never reuse a client-visible endpoint for backend jobs.

Anything bundled, deployed, or committed is public. Treat a leaked endpoint URL like a leaked API key: rotate it.

## Hardening a client-visible endpoint

Most managed providers support some combination of these controls. Layer them; none is sufficient alone.

- **Referrer/origin allowlist**: only requests claiming to come from your domains are served. Cheap to enable and stops casual copy-paste abuse, but headers can be spoofed by non-browser clients; treat it as a deterrent, not authentication.
- **Domain masking**: serve the endpoint from your own domain. This is branding, not protection. The token is still in the request, and DNS shows the provider hostname.
- **JWT authentication**: requests must carry a token your backend signs. Strong protection when you have a backend that can issue short-lived tokens.
- **IP allowlist**: for server-side consumers with stable egress IPs. Not applicable to browser traffic.
- **Method restrictions**: disable methods the app never calls, especially expensive ones (large log scans, trace/debug methods, batch state reads).
- **Rate limits**: cap the expensive methods you do need. For public apps, limit per client IP. With an endpoint-wide cap, one abuser can use the whole limit and block your users.

Default recipe for a public dApp endpoint: referrer allowlist + method restrictions + a rate limit per client IP, and JWT when a backend exists. Some controls depend on the plan. If the plan does not include them, use a server proxy instead.

## Environment and key hygiene

- Use separate endpoints (and keys) for development, staging, and production. You can then revoke a leaked dev URL without an outage in production. It still spends the account's credits, so give it low rate limits.
- Keep secrets in `.env` files that are gitignored; ship `.env.example` with placeholders only.
- Rotate endpoint URLs/keys on any suspected leak and on team departures.
- Give automation the least privilege available: read-only or viewer-scoped credentials unless the task provisions resources.

## Production readiness

- Handle rate-limit responses (HTTP 429 / provider error codes) with retries and exponential backoff plus jitter; never tight-loop on failures.
- Set request timeouts and fail fast; a hung RPC call should not hang the app.
- Watch usage and set alerts before launch, so abuse or a runaway loop shows up as a graph, not an invoice.
- For transaction-submitting apps, simulate or dry-run first, and surface failures to the user instead of silently retrying writes.

## With Quicknode

Quicknode has all of the above per endpoint, plus blocked methods, block-range limits, blocked IPs, and client certificates (mTLS). Some depend on the plan. Set them in the dashboard (endpoint **Settings**), with `qn endpoint security` and `qn endpoint rate-limit`, or with the Admin API. The MCP server covers tokens, JWT, referrers, IPs, domain masks, and rate limits. It cannot set method restrictions or per-IP limits, so use the CLI for those.

A rule and its on/off option are separate. Add the rule first, turn on the option, then read both back. Enabled checks combine: a request must pass all of them.

When the user has the Quicknode MCP connected, offer to apply the hardening recipe for them (MCP, plus the CLI for method and per-IP limits), but only change security or rate-limit configuration after explicit confirmation, and summarize exactly what will change first. Prefer viewer-scoped access for inspection; admin scope only when the user asks for changes.

For setup steps and plan availability, read https://www.quicknode.com/guides/quicknode-products/endpoint-security/endpoint-security-best-practices.md. For API fields, use [admin-api-reference.md](quicknode/admin-api-reference.md).
