/**
 * Generates the dot positions for the 3D trade globe (src/components/globe).
 *
 * Samples an even grid over the sphere and keeps the points that fall on land,
 * using Natural Earth 1:110m land outlines from the world-atlas package.
 * The result is committed as src/generated/globe-points.json, so this only
 * needs to run again to change the density:  node scripts/globe-points.mjs
 *
 * Output: { step, points: [lat0*10, lng0*10, lat1*10, lng1*10, …] } (integers).
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { feature } from "topojson-client";

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const STEP = 1.6; // degrees between dots along a meridian

const topo = JSON.parse(await readFile(require.resolve("world-atlas/land-110m.json"), "utf8"));
const land = feature(topo, topo.objects.land);

/** All rings of all polygons, each with a bounding box for a fast reject. */
const rings = [];
for (const f of land.features) {
  const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const poly of polys) {
    for (const ring of poly) {
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const [x, y] of ring) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      rings.push({ ring, minX, minY, maxX, maxY });
    }
  }
}

/** Even-odd rule across every ring, so holes (lakes, seas) are handled. */
function onLand(lng, lat) {
  let inside = false;
  for (const { ring, minX, minY, maxX, maxY } of rings) {
    if (lng < minX || lng > maxX || lat < minY || lat > maxY) continue;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > lat !== yj > lat && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
    }
  }
  return inside;
}

const points = [];
for (let lat = -56; lat <= 78; lat += STEP) {
  // Fewer dots towards the poles so spacing stays even on the sphere.
  const lngStep = STEP / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
  for (let lng = -180; lng < 180; lng += lngStep) {
    if (onLand(lng, lat)) points.push(Math.round(lat * 10), Math.round(lng * 10));
  }
}

const out = path.join(root, "src/generated/globe-points.json");
await writeFile(out, JSON.stringify({ step: STEP, points }));
console.log(`[globe] ${points.length / 2} land points → ${path.relative(root, out)}`);
