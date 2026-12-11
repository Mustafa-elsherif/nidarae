import { topics, sources } from "./library.js";
import { search, suggestions } from "./search.js";
const ui = {
  planning: ["Planning a pregnancy", "Kujiandaa kwa ujauzito", "التخطيط للحمل"],
  feeding: ["Breastfeeding", "Kunyonyesha", "الرضاعة الطبيعية"],
  contraception: ["Contraception", "Uzazi wa mpango", "منع الحمل"],
  confirm: [
    "Which question did you mean?",
    "Ulimaanisha swali gani?",
    "أي سؤال تقصدين؟",
  ],
  choose: [
    "Select a guide entry to read its answer and source.",
    "Chagua swali ili kuona jibu na chanzo.",
    "اختاري سؤالًا لقراءة الإجابة ومصدرها.",
  ],
  enable: [
    "Enable semantic search",
    "Washa utafutaji kwa maana",
    "تفعيل البحث بالمعنى",
  ],
  download: [
    "Optional 151 MB download. Matches similar wording on this device.",
    "Pakua MB 151 ukipenda kutafuta kwa maana kwenye kifaa hiki.",
    "تنزيل اختياري بحجم ١٥١ ميغابايت لمطابقة المعنى على جهازك.",
  ],
  ready: [
    "Semantic search on",
    "Utafutaji kwa maana umewashwa",
    "البحث بالمعنى مفعل",
  ],
  loading: [
    "Loading language model…",
    "Inapakia modeli ya lugha…",
    "جارٍ تحميل النموذج…",
  ],
  working: [
    "Finding related questions…",
    "Inatafuta maswali yanayohusiana…",
    "جارٍ البحث عن أسئلة مشابهة…",
  ],
  off: ["Turn off", "Zima", "إيقاف"],
  failed: [
    "Could not load. Keyword search still works.",
    "Imeshindwa kupakia. Tumia maneno muhimu.",
    "تعذر التحميل. يمكنك البحث بالكلمات.",
  ],

  section: [
    "Maternal & reproductive health",
    "Afya ya mama na uzazi",
    "صحة الأم والصحة الإنجابية",
  ],
  heading: [
    "What would you like to know?",
    "Ungependa kujua nini?",
    "ماذا تريدين أن تعرفي؟",
  ],
  label: [
    "Search 26 questions or browse by topic",
    "Tafuta katika maswali 26 au chagua mada",
    "ابحثي ضمن ٢٦ سؤالًا أو اختاري موضوعًا",
  ],
  example: [
    "Try “coffee” or “folic acid”",
    "Jaribu “kahawa” au “asidi ya foliki”",
    "جربي «قهوة» أو «حمض الفوليك»",
  ],
  submit: ["Search", "Tafuta", "بحث"],
  local: [
    "Questions stay in this browser. Leave out personal details.",
    "Maswali hubaki kwenye kivinjari hiki. Usitaje taarifa binafsi.",
    "تبقى الأسئلة في هذا المتصفح. تجنبي كتابة معلومات شخصية.",
  ],
  attention: ["Urgent concern?", "Hali ya dharura?", "حالة طارئة؟"],
  notice: [
    "Seek medical help immediately. This guide cannot assess symptoms.",
    "Tafuta huduma ya matibabu mara moja. Mwongozo huu hauwezi kutathmini dalili.",
    "اطلبي رعاية طبية فورًا. لا يمكن للدليل تقييم الأعراض.",
  ],
  warning: [
    "Warning signs (CDC, English) ↗",
    "Dalili za hatari (CDC, Kiingereza) ↗",
    "علامات الخطر (CDC، بالإنجليزية) ↗",
  ],
  browse: [
    "Pregnancy & recovery",
    "Ujauzito na baada ya kujifungua",
    "الحمل وما بعد الولادة",
  ],
  infection: [
    "Sexually transmitted infections",
    "Maambukizi ya ngono",
    "العدوى المنقولة جنسيًا",
  ],
  reference: [
    "Source in English • opens in a new tab",
    "Chanzo cha Kiingereza • hufunguka kwenye kichupo kipya",
    "المصدر بالإنجليزية • يفتح في علامة تبويب جديدة",
  ],
  reset: ["Clear and search again", "Futa na utafute tena", "مسح وبحث جديد"],
  about: [
    "How answers work & privacy",
    "Majibu na faragha",
    "مصادر الإجابات والخصوصية",
  ],
  method: [
    "This educational guide matches words in the selected language to 26 fixed summaries of US CDC information. Translations have no clinical review or CDC endorsement. It can miss emergencies. The app does not store or send questions. Your host can see page requests. External links open CDC sites with their own privacy practices.",
    "Mwongozo huu wa elimu unalinganisha maneno ya lugha uliyochagua na muhtasari 26 wa taarifa za CDC ya Marekani. Tafsiri hazijakaguliwa na wataalamu wa afya wala kuidhinishwa na CDC. Dharura zinaweza kukosa kutambuliwa. Programu haihifadhi wala kutuma maswali. Mwenye seva anaweza kuona maombi ya kurasa. Viungo vya CDC vina sera zao za faragha.",
    "يطابق الدليل التثقيفي الكلمات باللغة المختارة مع ٢٦ ملخصًا لمعلومات المراكز الأمريكية لمكافحة الأمراض والوقاية منها. لم تخضع الترجمات لمراجعة سريرية أو اعتماد من المراكز. قد لا يكتشف الدليل حالات الطوارئ. لا يحفظ التطبيق الأسئلة أو يرسلها. يمكن للمضيف رؤية طلبات الصفحات. للمواقع الخارجية سياسات خصوصية خاصة بها.",
  ],
  status: [
    "Educational information only • No diagnosis or treatment",
    "Kwa elimu tu • Hakuna utambuzi wala tiba",
    "للتثقيف فقط • لا يقدم تشخيصًا أو علاجًا",
  ],
  urgent: [
    "Seek urgent medical care now",
    "Pata huduma ya matibabu sasa hivi",
    "اطلبي رعاية طبية عاجلة الآن",
  ],
  help: [
    "Contact local emergency services or go to emergency care now. Tell the team if you are pregnant or gave birth within the past year.",
    "Wasiliana na huduma za dharura za eneo lako au nenda hospitalini sasa. Waambie kama una mimba au ulijifungua ndani ya mwaka uliopita.",
    "اتصلي بخدمات الطوارئ المحلية أو توجهي إلى الطوارئ فورًا. أخبريهم إذا كنت حاملًا أو ولدت خلال السنة الماضية.",
  ],
  care: [
    "Ask a health professional",
    "Muulize mhudumu wa afya",
    "استشيري مختصًا صحيًا",
  ],
  unknown: [
    "No clear match",
    "Hakuna jibu linalolingana",
    "لم نجد إجابة مطابقة",
  ],
  invalid: [
    "Enter a question of up to 300 characters",
    "Andika swali lisilozidi herufi 300",
    "اكتبي سؤالًا لا يتجاوز ٣٠٠ حرف",
  ],
  retry: [
    "Try one topic from the list in English. For symptoms, diagnosis or doses, contact a health professional.",
    "Jaribu mada moja kwenye orodha kwa Kiswahili. Kwa dalili, utambuzi au dozi, wasiliana na mhudumu wa afya.",
    "جربي موضوعًا واحدًا من القائمة بالعربية. للأعراض أو التشخيص أو الجرعات، تواصلي مع مختص صحي.",
  ],
};
const el = (id) => document.getElementById(id);
const language = el("language"),
  query = el("query"),
  article = document.querySelector("article");
const t = (key) => ui[key][language.selectedIndex];
const groups = [
  ["planning", "before", "plan family folate stress smoke alcohol"],
  ["browse", "list", "warning glucose followup"],
  ["feeding", "milk", "feeds latch coffee fish energy vegan fridge thaw heat"],
  ["contraception", "methods", "condom iud implant"],
  ["infection", "sti", "chlamydia herpes gonorrhea syphilis hpv"],
];
let worker,
  token = 0,
  mode = "download",
  timer;
function controls() {
  el("engine").textContent = t(mode);
  el("enable").textContent = t(worker ? "off" : "enable");
}
function stop(state = "download") {
  token++;
  clearTimeout(timer);
  worker?.terminate();
  worker = null;
  mode = state;
  controls();
}
el("enable").onclick = () => {
  if (worker) return stop();
  mode = "loading";
  try {
    worker = new Worker("./worker.js", { type: "module" });
    controls();
    timer = setTimeout(() => stop("failed"), 300000);
    const active = worker;
    worker.onerror = () => {
      if (active === worker) stop("failed");
    };
    worker.onmessage = ({ data }) => {
      if (active !== worker) return;
      if (data.error) return stop("failed");
      if (data.ready) {
        clearTimeout(timer);
        mode = "ready";
        controls();
      }
      if (data.progress)
        el("engine").textContent = t("loading") + " " + data.progress + "%";
      if (data.token === token) {
        clearTimeout(timer);
        controls();
        show(data.result.route, data.result.choices ?? []);
      }
    };
  } catch {
    stop("failed");
  }
};
function cancelSearch() {
  token++;
  if (mode === "ready") {
    clearTimeout(timer);
    controls();
  }
}
function clear() {
  cancelSearch();
  query.value = "";
  article.hidden = true;
  for (const b of document.querySelectorAll(".index button"))
    b.removeAttribute("aria-current");
}
function show(key, choices) {
  cancelSearch();
  const topic = topics.find((x) => x.id === key);
  const row = topic?.[language.value];
  el("result").textContent = row?.title ?? t(key);
  el("answer").textContent =
    row?.answer ??
    t(key === "confirm" ? "choose" : key === "urgent" ? "help" : "retry");
  el("suggestions").replaceChildren();
  if (key === "unknown" || key === "confirm") {
    for (const id of choices ?? suggestions(query.value, language.value)) {
      const button = document.createElement("button");
      button.textContent = topics.find((x) => x.id === id)[
        language.value
      ].title;
      button.onclick = () => {
        query.value = "";
        show(id);
      };
      el("suggestions").append(button);
    }
  }
  el("evidence").hidden = !topic && key !== "urgent";
  const source = sources[topic?.source ?? 0];
  el("source").href = source.url;
  el("source").textContent =
    "CDC · " + source.title + " · " + source.date + " ↗";
  for (const b of document.querySelectorAll(".index button")) {
    if (b.value === key) b.setAttribute("aria-current", "true");
    else b.removeAttribute("aria-current");
  }
  article.hidden = false;
  article.focus({ preventScroll: true });
  article.scrollIntoView({ block: "nearest" });
}
function render() {
  clear();
  const lang = language.value;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = "Nidarae • " + t("section");
  for (const k in ui) if (el(k)) el(k).textContent = t(k);
  query.placeholder = t("example");
  el("warning").href = sources[0].url;
  controls();
  el("sections").replaceChildren(
    ...groups.map(([key]) => {
      const link = document.createElement("a");
      link.textContent = t(key);
      link.href = "#" + key;
      return link;
    }),
  );
  for (const old of document.querySelectorAll(".return")) old.remove();
  for (const [, id, ids] of groups) {
    const back = document.createElement("a");
    back.className = "return";
    back.href = "#query";
    back.textContent = "↑ " + t("submit");
    el(id).after(back);
    const items = ids.split(" ").map((key) => topics.find((t) => t.id === key));
    el(id).replaceChildren(
      ...items.map((topic) => {
        const button = document.createElement("button");
        button.value = topic.id;
        button.textContent = topic[lang].title;
        button.onclick = () => {
          query.value = "";
          show(topic.id);
        };
        return button;
      }),
    );
  }
  document.querySelector("main").hidden = false;
}
language.disabled = false;
language.onchange = render;
window.addEventListener("pageshow", (event) => {
  if (event.persisted) render();
});
el("reset").onclick = () => {
  clear();
  query.focus();
};
query.oninput = () => {
  cancelSearch();
  article.hidden = true;
  for (const b of document.querySelectorAll(".index button"))
    b.removeAttribute("aria-current");
};
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const q = query.value,
    lang = language.value;
  const route = search(q, lang);
  if (mode !== "ready" || ["care", "urgent", "invalid"].includes(route))
    return show(route);
  el("engine").textContent = t("working");
  clearTimeout(timer);
  timer = setTimeout(() => stop("failed"), 15000);
  worker.postMessage({ q, lang, token: ++token });
};
render();
