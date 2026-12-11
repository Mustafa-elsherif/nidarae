import { readdirSync, mkdirSync, copyFileSync, readFileSync } from "node:fs";
import { topics, sources, languages } from "./web/library.js";
import assert from "node:assert/strict";
assert.equal(new Set(topics.map((t) => t.id)).size, topics.length);
for (const topic of topics) {
  assert(sources[topic.source]?.url.startsWith("https://www.cdc.gov/"));
  for (const lang of languages)
    assert(topic[lang]?.answer.trim() && topic[lang].title.trim());
}
export const files = [
  "index.html",
  "style.css",
  "mark.svg",
  "app.js",
  "library.js",
  "search.js",
  "_headers",
  "LICENSE.txt",
];
mkdirSync("dist", { recursive: true });
assert(
  readdirSync("dist").every((name) => files.includes(name)),
  "Unexpected output files. Build in a fresh checkout.",
);
for (const file of files)
  copyFileSync(
    file === "LICENSE.txt" ? "LICENSE" : "web/" + file,
    "dist/" + file,
  );
console.log(
  "Site bytes",
  files.reduce((n, f) => n + readFileSync("dist/" + f).length, 0),
);
