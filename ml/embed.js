import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { encoder } from "./node.js";
import { languages, topics } from "../web/library.js";
import { normalize, search } from "../web/search.js";
import assert from "node:assert/strict";
const embed = await encoder(),
  path = "model/cache.json";
const cache = existsSync(path) ? JSON.parse(readFileSync(path)) : {};
const ids = [...topics.map((t) => t.id), "urgent", "care"];
const splits = {};
const seen = new Map();
async function add(split, id, lang, q) {
  const key = normalize(q);
  assert(key && q.length <= 300);
  assert(!seen.has(key) || seen.get(key) === split, "Overlap: " + key);
  seen.set(key, split);
  const text = "query: " + q;
  const v = (cache[text] ??= await embed(text));

  splits[split].push({
    id,
    lang,
    q,
    v,
    route: search(q, lang),
  });
}
for (const split of [
  "train",
  "valid",
  ...(process.argv.includes("--test") ? ["test", "safety"] : []),
]) {
  splits[split] = [];
  if (split === "train")
    for (const topic of topics)
      for (const lang of languages)
        await add(split, topic.id, lang, topic[lang].title);
  for (const line of readFileSync("ml/" + split + ".txt", "utf8")
    .trim()
    .split(/\r?\n/)) {
    const [id, ...texts] = line.split("|");
    assert(ids.includes(id) || id === "unknown");
    assert.equal(texts.length, 3);
    for (const [i, lang] of languages.entries())
      await add(split, id, lang, texts[i]);
  }
  console.log(split, splits[split].length);
  writeFileSync(path, JSON.stringify(cache));
}
writeFileSync("model/features.json", JSON.stringify({ ids, ...splits }));
