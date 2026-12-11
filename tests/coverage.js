import { readFileSync } from "node:fs";
import { decide } from "../web/retrieval.js";
import { encoder } from "../ml/node.js";
import { search } from "../web/search.js";
import { topics } from "../web/library.js";
// Receive only the overlapping languages over stdin. Emit counts, never text.
const encode =
  process.env.NIDARAE_AUDIT === "semantic" ? await encoder() : null;
const index = JSON.parse(readFileSync("web/index-data.json"));
const counts = { en: {}, sw: {} };
for (const [lang, q] of JSON.parse(readFileSync(0, "utf8"))) {
  let id = search(q, lang);
  if (encode && !["urgent", "invalid", "care"].includes(id))
    id = decide(index, await encode("query: " + q), q, lang).route;
  const key = topics.some((t) => t.id === id) ? "direct" : id;
  counts[lang][key] = (counts[lang][key] ?? 0) + 1;
}
console.log(counts);
