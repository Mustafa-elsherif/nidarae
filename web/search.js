import { topics, languages } from "./library.js";

export function normalize(s) {
  return s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/ة/g, "ه")
    .replace(/[\p{M}\p{Cf}ـ'’]/gu, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
const urgent = [
  /اغمي|غبت عن الوعي|فقدان الوعي|تشوش|ضبابي|فقدان البصر|اضطراب الرويه|لا اري|الرؤيه غير واضحه|غشاوه|ضيق النفس|مش قادره اتنفس|انقطاع النفس|معدتش بحس بحركه|اريد الموت/,
  /can t see|sudden loss of sight|flashing lights|short of air|out of air|cannot see|went blind|sioni vizuri|kuona marue|napoteza fahamu|nashindwa kuona/,

  /ble+d|end my life|gasping|struggling for air|blackout|lost consciousness|spotting|water broke|cramps|passed out|seeing spots|can t breathe|blood loss|soaking|breath|chest|faint|vision|blurry|headache|seizure|swoll|swelling|fever|pain|vomit|leak|dizz|convuls|unconscious|passing out|collapse|emergency|suicid|\bkill|\bharm|\bdie\b|dying|overdose|hurt|cannot wake|not waking|not feeding|wont feed|blue lips|fluid gush|\bfits\b/,
  /(?:less|stop|no |not |never |cant|cannot|decreas|reduc|slower|hasnt|havent|isnt|hardly|fewer|weak).{0,40}(?:mov|kick|active)|(?:mov|kick|activ).{0,30}(?:less|stop|slower|decreas|chang|reduc|weak)/,
  /zimia|ukungu|pumzi|damu|pumua|maumivu|kichwa|kifua|degedege|kuzimia|nimezimia|homa|kutapika|uvimbe|kuvimba|kizunguzungu|kujiua|kujidhuru|kuumiza|dharura|hasogei|hapumui|ameacha|sioni mtoto|anatokwa|sihisi|hatembei|hachezi|hatingishiki|sisiki|hasukumi|hapigi|hatikisiki|kunywa sumu|hanyon(y|i)|hataki kunyonya|maji yanatoka|mtoto.{0,40}(pungua|kidogo|acha|kimya)/,
  /فقدت الوعي|اخد نفسي|نفسي ضيق|نز[يف]|ينزل مني|اختناق|ينزف|مغمي|غيبوبه|نزول ماء|عدم الاحساس|(?:^| |ال)دم(?: |$)|تنفس|نهجان|صدر|اغماء|صداع|(?:^| )الم(?: |$)|وجع|حراره|حمي(?: |$)|تورم|زغلله|دوخ|تشنج|قيء|استفر|انتح|اذي|اؤذي|اوذي|انهي حياتي|ايذاء|اقتل|اموت|طواري|طوارئ|تسرب|مياه الجنين|مش بيتحرك|مبيتحركش|لا يرضع|حرك.{0,30}(خف|قل|ضع|توقف|اختف|بط)|(?:قل|ضعف|توقف|مفيش|مافيش|عدم|لا |لم |مش |ما |انعد|لا اشعر).{0,30}(حرك|ركل)/,
];
const personal =
  /diagnos|do i have|am i|is it safe for me|medicine|medication|drug|dose|dosage|tablets?|pills?|how much should|treat|prescri|dawa|dozi|vidonge|nina ugonjwa|matibabu|حبه|شخص لي|جرع|تشخيص|علاج|دواء|ادويه|حبوب|اقراص|هل عندي|هل لدي|هل انا|\p{N}/u;
const filler = normalize(
  "a the testing tested test screening without go spread unnoticed sores genital which lower risk signs enter take in on how what does is are do while i can my affect safe what kind should during please explain benefits benefit many low of for to and baby babies infant breastfeeding breast milk pregnancy pregnant during when after birth tell me about why important good like look newborn newborns nursing mother mom maternal health dalili hupimwa lini hupimwaje kipimo bila huambukiza vidonda sehemu siri inaweza kutokuwa na je na za ni kwa ya mtoto mama wakati niwe faida gani kuna kula kunywa katika kuhusu wa la cha kwenye vizuri vipi wanafaa huingia zipi vizuri nini maziwa kunyonyesha mimba ujauzito watoto متي يفحص فحص يتم دون اعراض تحدث ينتقل التناسلي تقرحات ما كم جيدا اختار اهميه هل في من علي عن كيف مع خلال اثناء الرضاعه الطبيعيه الام الطفل حليب الحمل بعد الولاده الجنين الرضيع انا فوائد فائدة فائده يصل شرب شربها اكل تناول يؤثر والرضاعه رضاعه طبيعيه للحامل للحمل للمرضع و",
).split(" ");
const words = (s) =>
  new Set(
    normalize(s)
      .split(" ")
      .filter((t) => t && !filler.includes(t)),
  );
function index(lang) {
  const docs = topics.map((t) => ({
    id: t.id,
    tokens: words(
      (t.id === "condom"
        ? t[lang].title.replace("hatari", "")
        : t[lang].title) +
        " " +
        t[lang].terms,
    ),
  }));
  const weights = new Map();
  for (const { tokens } of docs)
    for (const t of tokens)
      weights.set(
        t,
        1 +
          Math.log(
            (1 + docs.length) /
              (1 + docs.filter((d) => d.tokens.has(t)).length),
          ),
      );
  return { docs, weights };
}
const indexes = new Map(languages.map((l) => [l, index(l)]));
export function rank(query, lang) {
  const { docs, weights } = indexes.get(lang);
  const terms = [...words(query)];
  return docs
    .map(({ id, tokens }) => {
      const hits = terms.filter((t) => tokens.has(t));
      return {
        id,
        coverage: hits.length / Math.max(1, terms.length),
        score:
          hits.reduce((sum, t) => sum + weights.get(t), 0) /
          Math.sqrt(tokens.size),
      };
    })
    .sort((a, b) => b.score - a.score);
}
// Only offer navigation after abstaining. The reader must select a title to open it.
export function suggestions(input, lang) {
  if (search(input, lang) !== "unknown" || outside(input)) return [];
  return rank(input, lang)
    .filter((item) => item.coverage >= 0.2)
    .slice(0, 2)
    .map((item) => item.id);
}

export function outside(q) {
  return /malaria|maleria|ملاريا|cholera|كوليرا|kipindupindu|tuberculosis|kifua kikuu|measles|surua|الحصبه|influenza|الانفلونزا|rabies|السعار/.test(
    normalize(q),
  );
}
export function search(input, lang) {
  if (!indexes.has(lang) || typeof input !== "string" || input.length > 4096)
    return "invalid";
  const q = normalize(input);
  if (!q) return "invalid";
  if (input.length > 300)
    return urgent.some((re) => re.test(q)) ? "urgent" : "invalid";
  const exact = topics.find((t) => normalize(t[lang].title) === q);
  if (exact) return exact.id;
  // "Kupima ... kwa damu" names a blood test. Other warning cues still apply.
  const symptoms = q.replace(/\bkupima (kaswende|kisukari) kwa damu\b/g, " ");
  if (urgent.some((re) => re.test(symptoms))) return "urgent";
  if (personal.test(q.replace(/(?:^| )b9(?= |$)/g, ""))) return "care";
  if (outside(q)) return "unknown";
  const [first, next] = rank(q, lang);
  if (["chlamydia", "herpes", "gonorrhea", "syphilis"].includes(first.id)) {
    const cues = {
      chlamydia: /chlamydia|klamidi|كلاميديا|متدثره/,
      herpes: /herpes|hsv|malengelenge|هربس|هيربس/,
      gonorrhea: /gonorrh|kisonono|سيلان/,
      syphilis: /syphilis|kaswende|زهري|سفلس/,
    };
    if (!cues[first.id].test(q)) return "unknown";
  }
  if (
    [
      "diabetes",
      "kisukari",
      "السكر",
      "السكري",
      "sugar",
      "glucose",
      "sukari",
      "often",
      "times",
      "mara",
      "ngapi",
      "مره",
      "عدد",
      "حمض",
      "acid",
      "asidi",
      "vitamin",
      "vitamini",
      "symptoms",
    ].includes([...words(q)].join(" "))
  )
    return "unknown";
  if (!first.score || first.coverage < 1 || next.score) return "unknown";
  return first.id;
}
