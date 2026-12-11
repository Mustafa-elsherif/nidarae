import { createHash } from "node:crypto";
import { assets } from "./ml/assets.js";
import { writeFileSync } from "node:fs";
await assets();
const index = JSON.parse(readFileSync("web/index-data.json", "utf8"));
assert.deepEqual(index.ids, [...topics.map((t) => t.id), "urgent", "care"]);
assert.equal(index.weights.length, index.ids.length);
for (const v of [
  index.center,
  ...index.weights,
  ...index.examples.urgent,
  ...index.examples.care,
]) {
  assert(v.length === 384 && v.every(Number.isFinite));
}
import { readdirSync, mkdirSync, copyFileSync, readFileSync } from "node:fs";
import { topics, sources, languages } from "./web/library.js";
import assert from "node:assert/strict";
assert.equal(new Set(topics.map((t) => t.id)).size, topics.length);
for (const topic of topics) {
  assert(sources[topic.source]?.url.startsWith("https://www.cdc.gov/"));
  for (const lang of languages)
    assert(topic[lang]?.answer.trim() && topic[lang].title.trim());
}
const assetsMap = {
  "tokenizers.min.mjs":
    "node_modules/@huggingface/tokenizers/dist/tokenizers.min.mjs",
  "tokenizer-license.txt": "node_modules/@huggingface/tokenizers/LICENSE",
  "runtime-license.txt": "model/LICENSE",
  "runtime-notices.txt": "model/ThirdPartyNotices.txt",
  "tokenizer.json": "model/tokenizer.json",
  "tokenizer_config.json": "model/tokenizer_config.json",
  "model-notice.txt": "docs/model-notice.txt",
};
for (const file of [
  "ort.wasm.min.mjs",
  "ort-wasm-simd-threaded.mjs",
  "ort-wasm-simd-threaded.wasm",
])
  assetsMap[file] = "node_modules/onnxruntime-web/dist/" + file;
const bytes = readFileSync("model/model_quantized.onnx");
const chunks = [];
const limit = 20 * 1024 * 1024;
for (let offset = 0; offset < bytes.length; offset += limit) {
  const data = bytes.subarray(offset, offset + limit);
  chunks.push([
    "e5-" + chunks.length + ".bin",
    createHash("sha256").update(data).digest("hex"),
    data,
  ]);
}
const filesToCopy = [
  ...Object.keys(assetsMap),
  "worker.js",
  "retrieval.js",
  "encoder.js",
  "index-data.json",
  "index.html",
  "style.css",
  "mark.svg",
  "app.js",
  "library.js",
  "search.js",
  "_headers",
  "LICENSE.txt",
];
export const files = [
  ...filesToCopy,
  ...chunks.map((c) => c[0]),
  "manifest.json",
];
mkdirSync("dist", { recursive: true });
assert(
  readdirSync("dist").every((name) => files.includes(name)),
  "Unexpected output files. Build in a fresh checkout.",
);
for (const [file, , data] of chunks) writeFileSync("dist/" + file, data);
writeFileSync(
  "dist/manifest.json",
  JSON.stringify({
    size: bytes.length,
    chunks: chunks.map(([name, hash]) => [name, hash]),
  }),
);
for (const file of filesToCopy)
  copyFileSync(
    file === "LICENSE.txt" ? "LICENSE" : (assetsMap[file] ?? "web/" + file),
    "dist/" + file,
  );
console.log(
  "Site bytes",
  files.reduce((n, f) => n + readFileSync("dist/" + f).length, 0),
);
