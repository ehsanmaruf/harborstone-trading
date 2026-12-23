/**
 * Build-time image pipeline for the static export.
 *
 * Reads full-resolution PNG/JPEG images from assets/source and writes responsive
 * AVIF + WebP variants into public/images with a content hash in the file
 * name (so they can be cached forever as immutable). A manifest with
 * dimensions, srcsets and a tiny blur placeholder is written to
 * src/generated/images.json for the <Picture> component.
 *
 * Skips work when the manifest is already up to date with the sources.
 */
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = path.join(root, "assets/source");
const outDir = path.join(root, "public/images");
const manifestPath = path.join(root, "src/generated/images.json");

const WIDTHS = [480, 768, 1080, 1440, 1920];
const PIPELINE_VERSION = "3";

const files = (await readdir(srcDir)).filter((f) => /\.(png|jpe?g)$/i.test(f)).sort();

const sources = await Promise.all(
  files.map(async (file) => {
    const buf = await readFile(path.join(srcDir, file));
    const hash = createHash("sha256").update(buf).update(PIPELINE_VERSION).digest("hex").slice(0, 10);
    return { file, buf, hash, name: path.basename(file, path.extname(file)) };
  }),
);

if (existsSync(manifestPath)) {
  const current = JSON.parse(await readFile(manifestPath, "utf8"));
  const upToDate = sources.every((s) => current[s.name]?.hash === s.hash) && Object.keys(current).length === sources.length;
  const outputsExist = sources.every((s) => current[s.name] && existsSync(path.join(root, "public", current[s.name].fallback)));
  if (upToDate && outputsExist) {
    console.log("[images] up to date");
    process.exit(0);
  }
}

await rm(outDir, { recursive: true, force: true });
await mkdir(outDir, { recursive: true });
await mkdir(path.dirname(manifestPath), { recursive: true });

const manifest = {};

for (const { buf, hash, name } of sources) {
  const meta = await sharp(buf).metadata();
  const widths = WIDTHS.filter((w) => w < meta.width).concat(Math.min(meta.width, WIDTHS.at(-1)));
  const unique = [...new Set(widths)].sort((a, b) => a - b);

  const avif = [];
  const webp = [];
  for (const w of unique) {
    const base = `${name}.${hash}-${w}`;
    const resized = sharp(buf).resize({ width: w, withoutEnlargement: true });
    await resized.clone().avif({ quality: 52, effort: 6 }).toFile(path.join(outDir, `${base}.avif`));
    await resized.clone().webp({ quality: 74, effort: 6 }).toFile(path.join(outDir, `${base}.webp`));
    avif.push(`/images/${base}.avif ${w}w`);
    webp.push(`/images/${base}.webp ${w}w`);
  }

  const fallbackW = unique.find((w) => w >= 1080) ?? unique.at(-1);
  const fallback = `/images/${name}.${hash}-${fallbackW}.webp`;

  const blur = await sharp(buf).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();

  manifest[name] = {
    hash,
    width: meta.width,
    height: meta.height,
    avif: avif.join(", "),
    webp: webp.join(", "),
    fallback,
    blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
  };
  console.log(`[images] ${name}: ${unique.join(", ")}`);
}

// Social share image (1200x630) from the hero.
const hero = sources.find((s) => s.name === "hero-container");
if (hero) {
  await sharp(hero.buf)
    .resize({ width: 1200, height: 630, fit: "cover", position: "centre" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(root, "src/app/opengraph-image.jpg"));
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log("[images] manifest written");
