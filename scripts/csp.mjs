/**
 * Post-build: hash-based Content-Security-Policy for the static export.
 *
 * A static site can't use per-request nonces, so instead of allowing
 * 'unsafe-inline' scripts we hash every inline <script> Next.js emitted in
 * each HTML file and inject a strict <meta http-equiv="Content-Security-Policy">
 * at the top of <head>. This works on any static host.
 *
 * Directives a <meta> CSP can't carry (frame-ancestors, etc.) are sent as
 * HTTP headers via public/_headers, vercel.json and serve.json.
 */
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

// Optional external form backend (must also be allowed to receive requests).
let formOrigin = "";
const endpoint = process.env.NEXT_PUBLIC_QUOTE_ENDPOINT;
if (endpoint) {
  try {
    const u = new URL(endpoint);
    if (u.protocol === "https:") formOrigin = u.origin;
  } catch {
    console.warn("[csp] NEXT_PUBLIC_QUOTE_ENDPOINT is not a valid URL — ignored");
  }
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (entry.name.endsWith(".html")) yield full;
  }
}

const INLINE_SCRIPT = /<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/gi;
const EXECUTABLE_TYPE = /\btype=["']?(?!text\/javascript|module|application\/javascript)[^"'\s>]+/i;

function policy(hashes) {
  const connect = ["'self'", formOrigin].filter(Boolean).join(" ");
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(" ")}`.trim(),
    // React style props (blur placeholders) need inline style attributes.
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "font-src 'self'",
    `connect-src ${connect}`,
    `form-action ${connect}`,
    "manifest-src 'self'",
    "media-src 'none'",
    "worker-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "upgrade-insecure-requests",
  ].join("; ");
}

let count = 0;
for await (const file of walk(outDir)) {
  let html = await readFile(file, "utf8");
  html = html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/i, "");

  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(INLINE_SCRIPT)) {
    if (EXECUTABLE_TYPE.test(attrs)) continue; // e.g. application/ld+json is data, not script
    hashes.add(`'sha256-${createHash("sha256").update(body, "utf8").digest("base64")}'`);
  }

  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}"/>`;
  // Keep <meta charset> first (must be within the first 1024 bytes); CSP right after, before any script.
  const charset = /<meta charSet="utf-8"\s*\/?>/i;
  html = charset.test(html) ? html.replace(charset, (m) => `${m}${meta}`) : html.replace(/<head([^>]*)>/i, `<head$1>${meta}`);
  await writeFile(file, html);
  count++;
}

console.log(`[csp] injected hash-based CSP into ${count} HTML files${formOrigin ? ` (form: ${formOrigin})` : ""}`);
