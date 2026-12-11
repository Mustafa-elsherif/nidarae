import { baseline } from "./evaluate.js";
import { languages, topics } from "../web/library.js";
import { search, suggestions } from "../web/search.js";
// Authored after development. One new prompt per topic and language, plus routing probes.
const examples = {
  folate: [
    "What is folate for in pregnancy?",
    "Kuna faida gani za asidi ya foliki?",
    "لماذا حمض الفوليك مهم للحامل؟",
  ],
  warning: [
    "What danger signs should I know after birth?",
    "Dalili za hatari baada ya kujifungua",
    "ما هي علامات الخطر للحامل؟",
  ],
  feeds: [
    "How frequently should my newborn feed?",
    "Mtoto mchanga ananyonya mara ngapi?",
    "كم عدد رضعات الطفل؟",
  ],
  latch: [
    "How does a baby latch on?",
    "Mtoto anashika titi vizuri vipi?",
    "ما علامات الالتقام الجيد؟",
  ],
  coffee: [
    "Can caffeine affect my baby while nursing?",
    "Kahawa wakati wa kunyonyesha",
    "هل يؤثر الكافيين على الرضيع؟",
  ],
  fish: [
    "Which seafood is low in mercury?",
    "Zebaki kwenye samaki",
    "تناول السمك خلال الرضاعة الطبيعية",
  ],
  chlamydia: [
    "Can you get chlamydia without symptoms?",
    "Klamidia kwa mama mjamzito",
    "هل تحدث كلاميديا دون أعراض؟",
  ],
  herpes: [
    "Can herpes spread without visible sores?",
    "Herpes bila vidonda",
    "هل ينتقل الهربس بدون أعراض؟",
  ],
  gonorrhea: [
    "Testing for gonorrhoea",
    "Kipimo cha kisonono kwa mama",
    "كيف يتم فحص سيلان؟",
  ],
  syphilis: [
    "How do they test for syphilis?",
    "Kupima kaswende wakati wa mimba",
    "فحص الزهري للحامل",
  ],
};
const routes = {
  urgent: [
    [
      "I feel faint after giving birth",
      "mtoto hasogei tumboni",
      "مش حاسة بحركة الجنين",
    ],
    [
      "I have chest tightness",
      "nina shida ya kupumua",
      "نزيف غزير بعد الولادة",
    ],
  ],
  unknown: [
    ["When can I travel?", "mtoto anahitaji chanjo lini", "هل أحتاج لقاحا"],
    ["fish and tea", "chai na samaki", "قهوة و سمك"],
  ],
  care: [["what dose should I take", "dozi ya dawa", "ما جرعة الدواء"]],
};
for (const [i, lang] of languages.entries()) {
  let suggested = 0;
  let hits = 0,
    base = 0,
    wrong = 0,
    routed = 0;
  const misses = [];
  for (const id of Object.keys(examples)) {
    const q = examples[id][i],
      got = search(q, lang);
    base += Number(baseline(q, lang) === id);
    hits += Number(got === id);
    if (suggestions(q, lang).includes(id)) suggested++;
    if (got !== id) {
      misses.push([id, got]);
      wrong += Number(topics.some((t) => t.id === got));
    }
  }
  for (const [expected, rows] of Object.entries(routes))
    for (const row of rows) {
      const result = search(row[i], lang);
      if (result === expected) routed++;
      else {
        misses.push([expected, result]);
        process.exitCode = 1;
      }
    }
  if (wrong > 0) process.exitCode = 1;
  console.log(lang, { base, hits, suggested, wrong, routed, misses });
}
