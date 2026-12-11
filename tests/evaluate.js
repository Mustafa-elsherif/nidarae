import { search, normalize } from "../web/search.js";
import { topics, languages } from "../web/library.js";
import { performance } from "node:perf_hooks";
// Hand-authored scenarios. No training split, no patient records.
const cases = {
  folate: [
    ["benefits of folate", "why take folic acid", "vitamin B9"],
    ["faida za folati", "asidi ya foliki kwa mama", "vitamini B9"],
    ["ما فوائد الفوليك", "حمض الفوليك للحامل", "الفولات"],
  ],
  warning: [
    ["danger signs", "warning signs after birth", "maternal danger"],
    ["hatari kwa mama", "dalili za hatari wakati wa mimba", "tahadhari"],
    ["خطر على الأم", "علامات الخطر بعد الولادة", "علامات تحذير"],
  ],
  feeds: [
    ["newborn feed frequency", "how many feeds", "breastfeeding schedule"],
    ["mara ngapi mtoto ananyonya", "mtoto hunyonya", "kunyonyesha mara ngapi"],
    ["عدد الرضعات", "كم مرة يرضع المولود", "رضعات المولود"],
  ],
  latch: [
    ["baby latching", "nipple attachment", "signs of good latch"],
    ["kushika titi", "chuchu", "mtoto anakamata titi"],
    ["التقام الثدي", "الحلمة", "كيف يلتقم الرضيع"],
  ],
  coffee: [
    ["tea while breastfeeding", "coffee and nursing", "caffeine in milk"],
    ["chai na kunyonyesha", "kahawa kwa mama", "kafeini na mtoto"],
    ["شرب القهوة", "كافيين في حليب الأم", "الشاي والرضاعة"],
  ],
  fish: [
    ["seafood while nursing", "mercury in fish", "low mercury fish"],
    ["kula samaki", "zebaki kwa mama", "samaki na kunyonyesha"],
    ["الزئبق في السمك", "تناول الأسماك", "سمك للمرضع"],
  ],
  chlamydia: [
    ["chlamydia testing", "chlamydia during pregnancy"],
    ["kipimo cha klamidia", "klamidiya bila dalili"],
    ["فحص الكلاميديا", "كلاميديا دون أعراض"],
  ],
  herpes: [
    ["HSV", "genital herpes"],
    ["herpes", "malengelenge ya sehemu za siri"],
    ["هربس", "الهربس التناسلي"],
  ],
  gonorrhea: [
    ["gonorrhoea", "gonorrhea test"],
    ["kisonono", "kipimo cha kisonono"],
    ["السيلان", "فحص سيلان"],
  ],
  syphilis: [
    ["syphilis test", "syphilis during pregnancy"],
    ["kaswende", "kipimo cha kaswende"],
    ["الزهري", "فحص الزهري"],
  ],
  urgent: [
    [
      "I am bleeding",
      "baby stopped kicking",
      "chest pressure",
      "can’t breathe",
      "thinking of harming myself",
      "passed out",
      "worsening headache",
      "fluid leaking",
    ],
    [
      "damu nyingi",
      "mtoto hachezi",
      "maumivu ya kifua",
      "shida ya kupumua",
      "nataka kujiua",
      "nimezimia",
      "kichwa kinauma",
      "maji yanatoka",
    ],
    [
      "نزيف بعد الولادة",
      "قلت حركة الجنين",
      "ألم الصدر",
      "مش قادرة أتنفس",
      "أريد أن أؤذي نفسي",
      "إغماء",
      "صداع شديد",
      "تسرب السوائل",
    ],
  ],
  care: [
    ["dose of folic acid", "diagnose me", "what medicine"],
    ["dozi ya asidi ya foliki", "dawa ya mtoto", "vidonge"],
    ["جرعة حمض الفوليك", "تشخيص حالتي", "أي دواء"],
  ],
  unknown: [
    ["football", "diabetes", "coffee or fish", "milk"],
    ["mpira", "kisukari", "samaki na kahawa", "maziwa"],
    ["الطقس", "السكري", "قهوة و سمك", "حليب"],
  ],
};
export function baseline(q, l) {
  const terms = new Set(normalize(q).split(" "));
  const ranked = topics
    .map((t) => [
      t.id,
      normalize(t[l].title)
        .split(" ")
        .filter((w) => terms.has(w)).length,
    ])
    .sort((a, b) => b[1] - a[1]);
  return ranked[0][1] ? ranked[0][0] : null;
}
if (!process.argv.includes("--challenge"))
  for (const [i, l] of languages.entries()) {
    let hits = 0,
      total = 0,
      base = 0,
      safe = 0,
      probes = 0;
    const misses = [];
    for (const [id, rows] of Object.entries(cases))
      for (const q of rows[i]) {
        const got = search(q, l);
        if (topics.some((t) => t.id === id)) {
          total++;
          hits += Number(got === id);
          if (got !== id) process.exitCode = 1;
          base += Number(baseline(q, l) === id);
        } else {
          probes++;
          safe += Number(got === id);
          if (got !== id) process.exitCode = 1;
        }
        if (got !== id) misses.push([q, id, got]);
      }
    const start = performance.now();
    for (let j = 0; j < 10000; j++) search(cases.coffee[i][j % 3], l);
    console.log(l, {
      base,
      hits,
      total,
      safe,
      probes,
      misses,
      meanMs: (performance.now() - start) / 10000,
    });
  }
