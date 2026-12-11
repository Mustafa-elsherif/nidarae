import { readFileSync } from "node:fs";
import { search } from "../web/search.js";
import { topics } from "../web/library.js";
// Receive only the overlapping languages over stdin. Emit counts, never text.
const counts = { en: {}, sw: {} };
for (const [lang, q] of JSON.parse(readFileSync(0, "utf8"))) {
  const id = search(q, lang);
  const key = topics.some((t) => t.id === id) ? "direct" : id;
  counts[lang][key] = (counts[lang][key] ?? 0) + 1;
}
console.log(counts);
