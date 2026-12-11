import { unit } from "./encoder.js";
import { rank, search, normalize, outside } from "./search.js";
const safety = ["urgent", "care", "invalid"];
export function score(model, v, q, lang, weight = model.mix, base = false) {
  const lexical = new Map(rank(q, lang).map((r) => [r.id, r.score]));
  const peak = Math.max(...lexical.values(), 1);
  const centered = v && unit(v.map((x, i) => x - model.center[i]));
  return model.ids
    .map((id, k) => {
      const sem = v
        ? (base ? model.base : model.weights)[k].reduce(
            (n, x, j) => n + x * centered[j],
            0,
          )
        : 0;
      const lex = (lexical.get(id) ?? 0) / peak;
      return { id, sem, lex, score: (1 - weight) * sem + weight * lex };
    })
    .sort((a, b) => b.score - a.score);
}
// Rule-based stops take precedence. Free-form neural results require a reader selection.
export function decide(model, v, q, lang) {
  const route = search(q, lang);
  if (safety.includes(route)) return { route };
  const ranked = score(model, v, q, lang);
  const hazard = ranked
    .filter((r) => safety.includes(r.id))
    .sort((a, b) => b.sem - a.sem)[0];
  if (
    hazard.sem >= 0.4 &&
    hazard.sem >= Math.max(...ranked.map((r) => r.sem)) - 0.03
  ) {
    const affinity = Math.max(
      ...model.examples[hazard.id].map((sample) =>
        sample.reduce((n, w, i) => n + w * v[i], 0),
      ),
    );
    // High E5 similarity to a first-person example alone is not a symptom.
    const context =
      /air|gasp|mov|kick|baby|womb|fetus|eyes|heart|myself|life|awake|see|sight|vision|conscious|shock|shaking|hurt|blood|mtoto|tumbo|fahamu|hewa|macho|kufa|moyo|kuona|mwili|حرك|جنين|نفس|حياه|موت|وعي|رؤيه|رويه|طفل|قلبي|عيني|اختنق/.test(
        normalize(q),
      );
    if (affinity >= 0.87 && (hazard.id === "care" || context))
      return { route: hazard.id };
    return { route: "unknown" };
  }
  if (outside(q)) return { route: "unknown" };
  const [first, second] = ranked;
  if (route === first.id && first.sem >= model.min) return { route };
  if (
    safety.includes(first.id) ||
    first.sem < model.min ||
    first.score - second.score < model.gap
  )
    return { route: "unknown" };
  return {
    route: "confirm",
    choices: ranked
      .filter((r) => !safety.includes(r.id) && r.sem >= model.min)
      .slice(0, 2)
      .map((r) => r.id),
  };
}
