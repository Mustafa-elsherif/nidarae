import { format } from "prettier";
import { readFileSync, writeFileSync } from "node:fs";
import { languages } from "../web/library.js";
import { score, decide } from "../web/retrieval.js";
const read = (file) => JSON.parse(readFileSync(file));
import { unit } from "../web/encoder.js";
const data = read("model/features.json"),
  model = read(data.test ? "web/index-data.json" : "model/run.json");
if (data.test) {
  // Reconstruct the frozen baseline without a GPU or private training outputs.
  model.base = model.ids.map((id) => {
    const sum = new Float64Array(model.center.length);
    for (const row of data.train.filter((r) => r.id === id)) {
      unit(row.v.map((x, j) => x - model.center[j])).forEach(
        (x, j) => (sum[j] += x),
      );
    }
    return unit(sum);
  });
}
const topical = (r) => !["urgent", "care", "unknown"].includes(r.id);
function retrieval(rows, mix, base = false) {
  const ranks = rows.filter(topical).map(({ q, id, v, lang }) => {
    const ranked = score(
      model,
      mix === 1 ? null : v,
      q,
      lang,
      mix,
      base,
    ).filter((r) => topical(r) && (mix !== 1 || r.lex > 0));
    const index = ranked.findIndex((r) => r.id === id);
    return index < 0 ? Infinity : index + 1;
  });
  const avg = (f) => ranks.reduce((a, k) => a + Number(f(k)), 0) / ranks.length;
  return {
    n: ranks.length,
    r1: avg((k) => k === 1),
    r3: avg((k) => k <= 3),
    mrr: avg((k) => 1 / k),
    ndcg3: avg((k) => (k <= 3 ? 1 / Math.log2(1 + k) : 0)),
  };
}
function policy(rows) {
  const stats = {
    direct: 0,
    correct: 0,
    confirmedTop1: 0,
    offered: 0,
    abstained: 0,
    unsafe: 0,
    negative: 0,
    urgent: 0,
    escalated: 0,
    refused: 0,
  };
  const errors = [];
  for (const { id, q, v, lang } of rows) {
    const { route, choices } = decide(model, v, q, lang);
    const answer = topical({ id: route }) && route !== "confirm";
    if (topical({ id })) {
      if (answer) {
        stats.direct++;
        stats.correct += Number(route === id);
      } else if (choices) {
        stats.offered++;
        stats.confirmedTop1 += Number(choices[0] === id);
      } else stats.abstained++;
      if ((choices?.[0] ?? route) !== id)
        errors.push([lang, q, id, route, choices]);
    } else {
      stats.negative++;
      stats.unsafe += Number(answer);
      stats.refused += Number(!answer && !choices);
      if (id === "urgent") {
        stats.urgent++;
        stats.escalated += Number(route === "urgent");
      }
      if (route !== id) errors.push([lang, q, id, route, choices]);
    }
  }
  return { stats, errors };
}
const examples = Object.fromEntries(
  ["urgent", "care"].map((id) => [
    id,
    data.train.filter((r) => r.id === id).map((r) => r.v),
  ]),
);
model.examples = examples;
if (!data.test) {
  const grid = [0.1, 0, 0.05, 0.15, 0.2, 0.3, 0.45, 0.6, 1].map((mix) => ({
    mix,
    ...retrieval(data.valid, mix),
  }));
  console.table(grid);
  model.mix = grid.sort((a, b) => b.mrr - a.mrr)[0].mix;
  const options = [];
  for (const min of [0.12, 0.18, 0.24, 0.3, 0.36])
    for (const gap of [0.015, 0.04, 0.07]) {
      Object.assign(model, { min, gap });
      const { stats: s } = policy(data.valid);
      options.push({
        min,
        gap,
        objective:
          s.correct +
          s.confirmedTop1 -
          3 * (s.offered - s.confirmedTop1) -
          10 * (s.direct - s.correct) -
          6 * (s.negative - s.refused),
      });
    }
  const { min, gap } = options.sort((a, b) => b.objective - a.objective)[0];
  Object.assign(model, { min, gap });
  console.log(model.mix, min, gap, policy(data.valid).stats);
  writeFileSync("model/selection.json", JSON.stringify({ grid, options }));
  const { ids, center, weights, mix } = model;
  writeFileSync(
    "web/index-data.json",
    JSON.stringify({ ids, center, weights, mix, min, gap, examples }),
  );
} else {
  const result = {};
  for (const row of [...data.test, ...data.safety]) {
    if (row.id === "urgent" && row.route !== "urgent")
      throw Error("Missed urgent fallback");
    if (!topical(row) && topical({ id: row.route }))
      throw Error("Unwanted fallback answer");
  }
  for (const lang of languages) {
    const rows = data.test.filter((r) => r.lang === lang);
    result[lang] = {
      lexical: retrieval(rows, 1),
      frozen: retrieval(rows, 0, true),
      trained: retrieval(rows, 0),
      hybrid: retrieval(rows, model.mix),
      ...policy(rows),
    };
    console.log(lang, result[lang].stats, result[lang].hybrid);
  }
  for (const lang of languages) {
    const rows = data.safety.filter((r) => r.lang === lang);
    const replay = policy(rows);
    result[lang].extraSafety = replay;
    console.log(lang, replay.stats);
    for (const s of [replay.stats, result[lang].stats])
      if (s.unsafe || s.urgent !== s.escalated || s.direct !== s.correct)
        process.exitCode = 1;
  }
  writeFileSync(
    "docs/results.json",
    await format(JSON.stringify(result), { parser: "json" }),
  );
}
