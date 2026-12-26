// Checks the build-web3 skill: internal links, file size, manifest versions,
// and (with --links) every external URL. No dependencies.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins/build-web3");
const productDir = join(plugin, "skills/build-web3/references/quicknode");
const MAX_BYTES = 5 * 1024;
const errors = [];

const markdown = [
  join(root, "README.md"),
  ...readdirSync(plugin, { recursive: true })
    .filter((f) => f.endsWith(".md"))
    .map((f) => join(plugin, f)),
];

// GitHub-style heading anchors
const anchors = (text) =>
  new Set(
    [...text.matchAll(/^#+ (.+)$/gm)].map(([, h]) =>
      h.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s/g, "-"),
    ),
  );

const urls = new Map();
for (const file of markdown) {
  const text = readFileSync(file, "utf8");
  const name = relative(root, file);

  for (const [, target] of text.matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
    const [path, hash] = target.split("#");
    const dest = path ? resolve(dirname(file), path) : file;
    if (!existsSync(dest)) errors.push(`${name}: missing file ${target}`);
    else if (hash && !anchors(readFileSync(dest, "utf8")).has(hash))
      errors.push(`${name}: missing heading ${target}`);
  }

  // Only prose URLs: code blocks hold API endpoints and placeholders.
  const prose = text.replace(/```[\s\S]*?```/g, "");
  for (const [url] of prose.matchAll(/https:\/\/[^\s)|`<>"]+/g)) {
    const clean = url.replace(/[.,;:]+$/, "");
    if (!urls.has(clean)) urls.set(clean, name);
  }

  if (file.startsWith(productDir) && Buffer.byteLength(text) > MAX_BYTES)
    errors.push(`${name}: over ${MAX_BYTES} bytes. Move facts to the docs.`);
}

const versions = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  "server.json",
].map((f) => [f, JSON.parse(readFileSync(join(plugin, f), "utf8")).version]);
if (new Set(versions.map(([, v]) => v)).size > 1)
  errors.push(`versions differ: ${versions.map((v) => v.join(" ")).join(", ")}`);

if (process.argv.includes("--links")) {
  // MCP server URLs answer only MCP requests.
  const queue = [...urls].filter(([url]) => !url.startsWith("https://mcp.quicknode.com"));
  const check = async ([url, name]) => {
    let result;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
        await res.body?.cancel();
        result = res.status;
        if (res.status < 500 && res.status !== 429) break;
      } catch (error) {
        result = error.name;
      }
      await new Promise((done) => setTimeout(done, 1000 * (attempt + 1)));
    }
    if (result === 404 || result === 410) errors.push(`${name}: ${result} ${url}`);
    else if (result !== 200) console.warn(`warning: ${result} ${url}`);
  };
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (queue.length) await check(queue.shift());
    }),
  );
  console.log(`checked ${urls.size} URLs`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${markdown.length} files`);
