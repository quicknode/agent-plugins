# SQL Explorer

ClickHouse SQL over blockchain data that Quicknode already indexed. Use it for questions about history: totals, rankings, reports, dashboards, and backtests.

## When it fits

| Need | Use |
|---|---|
| Aggregate or search over many blocks, wallets, or markets | SQL Explorer |
| The value right now | [RPC](rpc-reference.md) or the Hyperliquid Info API |
| Push each new event | [Streams](streams-reference.md) or [Webhooks](webhooks-reference.md) |

Data is grouped in clusters, such as HyperCore and EVM. Each cluster has its own tables. List the clusters first, because coverage grows.

## Workflow

1. **List clusters.** MCP `list-sql-clusters`, or `qn sql clusters`.
2. **Get the live schema.** MCP `get-sql-schema`, `qn sql schema`, or `GET /sql/rest/v1/schema/{clusterId}`. Never write column names from memory. Tables and columns change. If MCP or the CLI returns an error, use REST. The schema pages below can be older than the live schema.
3. **Read the sort key and partition key** of each table. They decide speed and cost.
4. **Start small.** Use a short time range and a `LIMIT`. Check the result, then widen the range.
5. **Run it.** MCP `sql-query`, `qn sql query`, or `POST /sql/rest/v1/query`.

Schema reads are cheap. Each query costs credits, based on time and data scanned. Tell the user before you run many queries or a wide scan.

## Read first

- Index: https://www.quicknode.com/docs/sql-explorer/llms.txt
- Tables and columns: https://www.quicknode.com/docs/sql-explorer/evm-schema.md and https://www.quicknode.com/docs/sql-explorer/hl-schema.md
- Ready queries: https://www.quicknode.com/docs/sql-explorer/hyperliquid-queries.md and https://www.quicknode.com/docs/sql-explorer/evm-queries.md
- REST API, limits, and paging: https://www.quicknode.com/docs/sql-explorer/using-rest-api.md

Check a ready query against the live schema before you use it.

## Easy to get wrong

- Many tables can hold duplicate rows for a short time. If the `engine` in the schema contains `ReplacingMergeTree`, write `FROM table FINAL`. Without it, sums and counts can be too high.
- Filter on the sort key and the partition key. Otherwise the query scans more data and costs more. Large EVM tables are partitioned by block number, so add a block range to a time filter.
- On EVM tables, filter by `network`. One table holds many chains. Values are not uniform: `ethereum-mainnet`, but `bsc` and `matic`. Copy them from the EVM queries page.
- EVM addresses and hashes are stored as bytes. Do not compare them with a plain `0x` string. Use the helper functions on the EVM queries page.
- Hyperliquid addresses are lowercase text. Compare with `lower('0x...')`.
- A query with no `LIMIT` stops at a default row limit, with no error. Aggregate in SQL, or page with a stable `ORDER BY`. Each page is a new billed query.
- Do not retry a query automatically. Each run is billed.
- Put the current day in a separate bucket. A partial day looks like a drop in a chart.
- Check token decimals before you sum amounts.
