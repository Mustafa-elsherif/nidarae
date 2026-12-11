import { topics, sources } from "./library.js";
import { search, suggestions } from "./search.js";
const ui = {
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
    "Search the 10 questions below by keyword",
    "Tafuta kwa neno katika maswali 10 hapa chini",
    "ابحثي بكلمة في الأسئلة العشرة أدناه",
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
    "Pregnancy & breastfeeding",
    "Ujauzito na kunyonyesha",
    "الحمل والرضاعة الطبيعية",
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
    "This educational guide matches words in the selected language to ten fixed summaries of US CDC information. Translations have no clinical review or CDC endorsement. It can miss emergencies. The app does not store or send questions. Your host can see page requests. External links open CDC sites with their own privacy practices.",
    "Mwongozo huu wa elimu unalinganisha maneno ya lugha uliyochagua na muhtasari kumi wa taarifa za CDC ya Marekani. Tafsiri hazijakaguliwa na wataalamu wa afya wala kuidhinishwa na CDC. Dharura zinaweza kukosa kutambuliwa. Programu haihifadhi wala kutuma maswali. Mwenye seva anaweza kuona maombi ya kurasa. Viungo vya CDC vina sera zao za faragha.",
    "يطابق الدليل التثقيفي الكلمات باللغة المختارة مع عشرة ملخصات لمعلومات المراكز الأمريكية لمكافحة الأمراض والوقاية منها. لم تخضع الترجمات لمراجعة سريرية أو اعتماد من المراكز. قد لا يكتشف الدليل حالات الطوارئ. لا يحفظ التطبيق الأسئلة أو يرسلها. يمكن للمضيف رؤية طلبات الصفحات. للمواقع الخارجية سياسات خصوصية خاصة بها.",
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
function clear() {
  query.value = "";
  article.hidden = true;
  for (const b of document.querySelectorAll(".index button"))
    b.removeAttribute("aria-current");
}
function show(key) {
  const topic = topics.find((x) => x.id === key);
  const row = topic?.[language.value];
  el("result").textContent = row?.title ?? t(key);
  el("answer").textContent =
    row?.answer ?? t(key === "urgent" ? "help" : "retry");
  el("suggestions").replaceChildren();
  if (key === "unknown") {
    for (const id of suggestions(query.value, language.value)) {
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
  for (const [id, items] of [
    ["list", topics.slice(0, 6)],
    ["sti", topics.slice(6)],
  ])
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
  article.hidden = true;
  for (const b of document.querySelectorAll(".index button"))
    b.removeAttribute("aria-current");
};
document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  show(search(query.value, language.value));
};
render();
