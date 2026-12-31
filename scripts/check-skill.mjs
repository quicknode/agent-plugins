// Checks the build-web3 skill: internal links, file size, orphan references,
// manifests, and (with --links) every external URL. No dependencies.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const plugin = join(root, "plugins/build-web3");
const referenceDir = join(plugin, "skills/build-web3/references");
const productDir = join(referenceDir, "quicknode");
const SELF = "https://github.com/quicknode/agent-plugins/";
const MAX_BYTES = 5 * 1024;
const errors = [];

const mdIn = (dir) =>
  readdirSync(dir, { recursive: true })
    .filter((f) => f.endsWith(".md"))
    .map((f) => join(dir, f));
const markdown = [
  join(root, "README.md"),
  join(root, "CLAUDE.md"),
  ...mdIn(join(root, "docs")),
  ...mdIn(plugin),
];

const stripCode = (text) => text.replace(/^```[\s\S]*?^```/gm, "");

// GitHub-style heading anchors, with -1, -2 for repeated headings
const anchors = (text) => {
  const seen = new Map();
  return new Set(
    [...stripCode(text).matchAll(/^#+ (.+)$/gm)].map(([, h]) => {
      const slug = h
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, "")
        .trim()
        .replace(/\s/g, "-");
      const n = seen.get(slug) ?? 0;
      seen.set(slug, n + 1);
      return n ? `${slug}-${n}` : slug;
    }),
  );
};

const linked = new Set();
const checkTarget = (name, dest, hash, target) => {
  if (!existsSync(dest)) return errors.push(`${name}: missing file ${target}`);
  linked.add(dest);
  if (hash && (!statSync(dest).isFile() || !anchors(readFileSync(dest, "utf8")).has(hash)))
    errors.push(`${name}: missing heading ${target}`);
};

const urls = new Map();
for (const file of markdown) {
  const text = readFileSync(file, "utf8");
  const name = relative(root, file);
  // Code blocks hold API endpoints and placeholders.
  const prose = stripCode(text);

  const targets = [
    ...prose.matchAll(/\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)/g),
    ...prose.matchAll(/^\[[^\]]+\]:\s*<?([^\s>]+)>?/gm),
  ].map(([, t]) => t);
  for (const target of targets) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(target)) continue;
    const [path, hash] = target.split("#");
    checkTarget(name, path ? resolve(dirname(file), path) : file, hash, target);
  }

  for (const [url] of prose.matchAll(/https:\/\/[^\s)|`<>"\]*]+/g)) {
    const clean = url.replace(/[.,;:]+$/, "");
    // Links to this repo are checked against the working tree, not main.
    const own = clean.startsWith(SELF) && clean.match(/\/(?:blob|tree)\/main\/([^#?]+)(?:#(.+))?$/);
    if (own) checkTarget(name, join(root, own[1]), own[2], clean);
    else if (!urls.has(clean)) urls.set(clean, name);
  }

  if (dirname(file) === productDir && Buffer.byteLength(text) > MAX_BYTES)
    errors.push(`${name}: over ${MAX_BYTES} bytes. Move facts to the docs.`);
}

for (const file of mdIn(referenceDir))
  if (!linked.has(file)) errors.push(`${relative(root, file)}: no file links to it`);

const manifest = (f) => JSON.parse(readFileSync(join(plugin, f), "utf8"));
const versions = [
  ".claude-plugin/plugin.json",
  ".codex-plugin/plugin.json",
  ".cursor-plugin/plugin.json",
  "server.json",
].map((f) => [f, manifest(f).version]);
if (new Set(versions.map(([, v]) => v)).size > 1 || !versions[0][1])
  errors.push(`versions differ or are missing: ${versions.map((v) => v.join(" ")).join(", ")}`);
// The MCP Registry rejects longer descriptions, and only at publish time.
if (manifest("server.json").description.length > 100)
  errors.push("server.json: description is over 100 characters");

if (process.argv.includes("--links")) {
  // MCP server URLs answer only MCP requests.
  const queue = [...urls].filter(([url]) => new URL(url).hostname !== "mcp.quicknode.com");
  const total = queue.length;
  let unverified = 0;
  const check = async ([url, name]) => {
    let result;
    let final = url;
    for (let attempt = 0; attempt < 3; attempt++) {
      if (attempt) await new Promise((done) => setTimeout(done, 1000 * attempt));
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
        await res.body?.cancel();
        result = res.status;
        final = res.url || url;
        if (res.status < 500 && res.status !== 429) break;
      } catch (error) {
        result = error.name;
      }
    }
    if (result === 404 || result === 410) errors.push(`${name}: ${result} ${url}`);
    else if (result !== 200) {
      unverified++;
      console.warn(`warning: ${result} ${url}`);
    } else if (new URL(final).pathname.replace(/\/$/, "") !== new URL(url).pathname.replace(/\/$/, ""))
      console.warn(`warning: ${url} redirects to ${final}`);
  };
  await Promise.all(
    Array.from({ length: 8 }, async () => {
      while (queue.length) await check(queue.shift());
    }),
  );
  console.log(`checked ${total - unverified} of ${total} URLs`);
  // A blocked or offline runner must not look like a pass.
  if (unverified > total / 10) errors.push(`${unverified} of ${total} URLs could not be checked`);
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`ok: ${markdown.length} files`);
