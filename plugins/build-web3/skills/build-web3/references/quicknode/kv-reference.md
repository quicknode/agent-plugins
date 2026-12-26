# Key-Value Store

Small, shared storage that Streams filters, Webhooks, and your own code can all read. It holds single values and lists of strings.

## How to think about it

Filters have no memory between blocks. Key-Value Store gives them memory, and lets you change behavior without a redeploy.

- **List:** a watchlist, allowlist, or blocklist. Your app updates it, and the filter checks it.
- **Value:** a threshold, a contract ABI, or the last item seen.

It is not an application database. Use a real database for user data, queries, or large records.

## Read first

- Index: https://www.quicknode.com/docs/key-value-store/llms.txt
- Use inside filters (`qnLib`): https://www.quicknode.com/docs/streams/filters/key-value-store.md
- Exact request fields: https://api.quicknode.com/kv/rest/openapi.json

With MCP connected, use the `kv` tools. With the CLI, see `qn kv --help`.

## Pattern: a live watchlist

```javascript
async function main(stream) {
  const txs = stream.data.flat(); // transactions dataset
  const senders = [...new Set(txs.map(tx => tx.from))];
  const flags = await qnLib.qnContainsListItems('watchlist', senders); // booleans, same order
  const watched = new Set(senders.filter((_, i) => flags[i]));
  const hits = txs.filter(tx => watched.has(tx.from));
  return hits.length ? hits : null;
}
```

Your app then adds an address with `PATCH /kv/rest/v1/lists/watchlist`, and the filter uses it on the next block.

## Easy to get wrong

- All `qnLib` calls are async. Declare `async function main` and use `await`. Without `await`, a result is an empty object, not an error.
- A list name that does not exist gives no error. Every check returns `false`, so the filter matches nothing. Test with one item that you know is in the list.
- A single value is called a "set" in the CLI (`qn kv set`) and MCP (`create-kv-set`). In filters, use the `Value` helpers.
- Check many items with one `qnContainsListItems` call. Do not call `qnContainsListItem` in a loop.
- Write helpers in a filter return `"OK"` even when nothing changed. Read the value back if it matters.
- Key style differs. Filter helpers use `add_items` and `remove_items`. REST uses `addItems` and `removeItems`. The wrong style is ignored without an error.
- REST responses put the payload under `data`.
- Matching is exact text. Store EVM addresses in lowercase and compare in lowercase. Never change the case of Solana addresses.
