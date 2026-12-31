# Maintaining this repo

The `build-web3` skill teaches concepts and choices. The Quicknode docs are the source of truth for facts.

## What belongs in the skill

A line stays only if it does one of these:

- helps the agent choose a product or a design
- explains how something works, in a way that does not change with a release
- warns about a mistake that gives no clear error
- links to the exact page, spec, or command that holds the facts

Do not add method tables, parameter tables, schemas, response shapes, prices, plan limits, chain lists, or version numbers. Link to them. One exception: say when a product does not work on a free account, because this changes the design. If the docs miss a fact, fix the docs.

## Product reference format

One file per product area in `plugins/build-web3/skills/build-web3/references/quicknode/`:

1. What it is, and how to think about it
2. When it fits, and what to use instead
3. Read first: exact docs links (`.md` or `llms.txt`), and the OpenAPI file when one exists
4. One minimal example, only if it was run or checked against the live spec
5. Easy to get wrong

Limit: 5 KB per file. If a file needs more, the extra text probably belongs in the docs.

## When a product changes

- New field, limit, price, chain, or method: update the docs only.
- New product, or a new answer to "which product do I use": update `references/quicknode-products.md` and the product reference.
- Renamed or removed docs page: the link check fails. A renamed page can redirect and pass, so fix redirect warnings too. Fix the link.

## Before a release

```bash
node scripts/check-skill.mjs --links
```

Set the same version in the four files that the script compares. Use a minor version for a new product or a restructure, and a patch version for other changes. A `v*` tag publishes the MCP Registry entry.
