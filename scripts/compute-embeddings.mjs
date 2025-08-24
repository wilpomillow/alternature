// scripts/compute-embeddings.mjs
import { pipeline } from "@xenova/transformers";
import fs from "fs/promises";
import path from "path";
import url from "url";

// Adjust path to your SKU data
const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const recommendations = await import("../src/lib/recommendations.ts").catch(() => null);
// If TS import is tricky, you can replicate the array structure in a JSON instead.
const { getGreenAlternatives } = recommendations || {};
const skus = getGreenAlternatives ? getGreenAlternatives() : [];

if (!skus.length) {
  throw new Error("No SKUs found. Ensure recommendations export is accessible at build time.");
}

const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");

// Helper: L2 normalize
function normalize(v) {
  const n = Math.hypot(...v);
  return v.map(x => x / (n || 1));
}

const vectors = [];
for (const sku of skus) {
  const text = `${sku.name}. ${sku.description}. ${sku.why}`;
  const out = await extractor(text, { pooling: "mean", normalize: false });
  const vec = Array.from(out.data);
  vectors.push({
    id: sku.id,
    // store normalized for fast cosine = dot product
    vector: normalize(vec),
  });
  console.log("Embedded:", sku.name);
}

// Write to public so the client can fetch it
const outPath = path.join(__dirname, "../public/sku-embeddings.json");
await fs.writeFile(outPath, JSON.stringify({ vectors }, null, 2));
console.log("Wrote:", outPath);