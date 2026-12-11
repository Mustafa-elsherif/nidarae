import test from "node:test";
import assert from "node:assert/strict";
import { topics, sources, languages } from "../web/library.js";
import { search, suggestions } from "../web/search.js";
for (const l of languages)
  for (const topic of topics)
    test(l + " / " + topic.id, () => {
      assert.equal(search(topic[l].title, l), topic.id);
      assert.equal(
        topic.source,
        {
          warning: 0,
          folate: 1,
          feeds: 2,
          latch: 2,
          coffee: 3,
          fish: 3,
          chlamydia: 4,
          herpes: 5,
          gonorrhea: 6,
          syphilis: 7,
          plan: 8,
          family: 8,
          smoke: 8,
          alcohol: 9,
          glucose: 10,
          followup: 10,
          condom: 11,
          iud: 11,
          implant: 11,
          hpv: 12,
          energy: 3,
          vegan: 13,
          heat: 14,
          fridge: 14,
          thaw: 14,
          stress: 8,
        }[topic.id],
      );
      assert.equal(new URL(sources[topic.source].url).hostname, "www.cdc.gov");
    });
test("no suggestions for high risk or personal requests", () => {
  for (const q of [
    "I am bleeding after coffee",
    "dose of folic acid",
    "جرعة القهوة",
    "damu na kahawa",
  ])
    assert.deepEqual(suggestions(q, "en"), []);
  assert.deepEqual(
    new Set(suggestions("fish and coffee", "en")),
    new Set(["fish", "coffee"]),
  );
});
test("blood testing context preserves separate warning cues", () => {
  assert.notEqual(search("kupima kaswende kwa damu", "sw"), "urgent");
  assert.equal(
    search("kupima kaswende kwa damu na maumivu ya kifua", "sw"),
    "urgent",
  );
});
test("validation and unsupported content", () => {
  for (const q of [null, {}, "", " ".repeat(8), "?", "x".repeat(301)])
    assert.equal(search(q, "en"), "invalid");
  assert.equal(search("bleeding " + "x".repeat(301), "en"), "urgent");
  assert.equal(search("coffee", "de"), "invalid");
  for (const q of [
    "fish and coffee",
    "malaria vaccination",
    "coffee aspirin",
    "<script>alert()</script>",
    "coffee for cancer",
    "milk",
    "diabetes",
    "kahawa",
  ])
    assert.equal(search(q, "en"), "unknown");
});
test("normalization and escalation before search", () => {
  for (const [q, l, id] of [
    ["أغمي علي اليوم", "ar", "urgent"],
    ["تشوش مفاجئ في الرؤية", "ar", "urgent"],
    ["دَمٌ غزير", "ar", "urgent"],
    ["النّزيف", "ar", "urgent"],
    ["فَوَائد حَمض الفوليك", "ar", "folate"],
    ["kahaWa", "sw", "coffee"],
    ["I can’t feel kicks", "en", "urgent"],
    ["folic acid 50mg bleeding", "en", "urgent"],
    ["kahawa na dozi", "sw", "care"],
    ["جرعة حمض الفوليك", "ar", "care"],
    ["diagnose my headache", "en", "urgent"],
    ["دواء coffee", "en", "care"],
    ["نزيف coffee", "en", "urgent"],
  ])
    assert.equal(search(q, l), id, q);
});
