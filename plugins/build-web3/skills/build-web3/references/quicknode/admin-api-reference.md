# Admin API

REST API for the Quicknode account: endpoints, security, rate limits, usage, billing, and teams. Use it when code or CI must manage infrastructure.

## Choose the right tool

| Situation | Use |
|---|---|
| An assistant does a one-off task | MCP ([tools](tools-reference.md)) |
| A person or script in a terminal | CLI ([tools](tools-reference.md)) |
| Application code | SDK ([tools](tools-reference.md)), or this API |
| Infrastructure that needs review and version control | Terraform or OpenTofu: https://www.quicknode.com/docs/terraform.md |

## Read first

- Index of all operations: https://www.quicknode.com/docs/admin-api/llms.txt
- Overview, auth, and team scope: https://www.quicknode.com/docs/admin-api.md
- Exact request and response fields: https://www.quicknode.com/docs/openapi/admin-api.openapi.json
- Errors: https://www.quicknode.com/docs/admin-api/error-references.md
- Rate limits: https://www.quicknode.com/docs/platform/platform-api-rate-limits.md

## Minimal example

```bash
curl "https://api.quicknode.com/v0/endpoints?limit=20" \
  -H "x-api-key: $QUICKNODE_API_KEY"
```

## Easy to get wrong

- Read the operation page before you write a body. Field names are not consistent between operations. For example, a new endpoint takes `chain` and `network`, not a name.
- Responses put the result under `data`.
- `chain` and `network` use the slugs from `GET /v0/chains`, for example `eth` and `mainnet`. RPC tools, Streams, and SQL use other names, such as `ethereum-mainnet`.
- A key with a team can see only that team's resources and resources with no team. A "missing" endpoint can be a scope problem.
- The limit is shared with the Streams, Webhooks, Key-Value Store, and SQL Explorer APIs. A tight loop in one tool can block another.
- Endpoint responses contain URLs with tokens. Do not print or log them.

## Safe order for changes

1. Read the current state.
2. Show the user the exact change.
3. Get confirmation. Creating, archiving, and changing security or limits all affect production.
4. Apply one change, then read it back.

A wrong IP or referrer rule can block live traffic at once. Test security changes on a non-production endpoint first.
