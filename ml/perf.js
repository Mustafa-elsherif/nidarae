import { encoder } from "./node.js";
import { readFileSync } from "node:fs";
import { decide } from "../web/retrieval.js";
import { languages } from "../web/library.js";
const model = JSON.parse(readFileSync("web/index-data.json"));
const start = performance.now();
const encode = await encoder();
console.log("Cold encoder ms", performance.now() - start);
const rows = readFileSync("ml/test.txt", "utf8").trim().split(/\r?\n/);
for (const [i, l] of languages.entries()) {
  const samples = [];
  for (const row of rows) {
    const q = row.split("|")[i + 1];
    const then = performance.now();
    decide(model, await encode("query: " + q), q, l);
    samples.push(performance.now() - then);
  }
  samples.sort((a, b) => a - b);
  console.log(
    l,
    samples.length,
    "p50 / p95 ms",
    ...[0.5, 0.95].map((p) => samples[Math.ceil(samples.length * p) - 1]),
  );
}
console.log("Node peak RSS KiB", process.resourceUsage().maxRSS);
