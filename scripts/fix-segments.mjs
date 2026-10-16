/**
 * Post-build: make client segment prefetches resolvable on plain static hosts.
 *
 * The export writes per-segment RSC payloads as nested folders
 * (out/products/__next.products/__PAGE__.txt) while the router requests the
 * flattened name (out/products/__next.products.__PAGE__.txt). Without this,
 * every prefetch 404s and navigation falls back to a slower full fetch.
 */
import { copyFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

async function* files(dir, rel = "") {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const r = rel ? `${rel}.${entry.name}` : entry.name;
    if (entry.isDirectory()) yield* files(path.join(dir, entry.name), r);
    else yield { full: path.join(dir, entry.name), rel: r };
  }
}

let count = 0;
async function visit(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for await (const f of files(full, entry.name)) {
        await copyFile(f.full, path.join(dir, f.rel));
        count++;
      }
    } else if (entry.name !== "_next") {
      await visit(full);
    }
  }
}

await visit(outDir);
console.log(`[segments] flattened ${count} prefetch segment files`);
