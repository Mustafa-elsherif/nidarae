export const sources = [
  [
    "Urgent Maternal Warning Signs and Symptoms",
    "hearher/maternal-warning-signs/index.html",
    "2024-05-15",
  ],
  ["About Folic Acid", "folic-acid/about/index.html", "2026-09-18"],
  [
    "Newborn Breastfeeding Basics",
    "infant-toddler-nutrition/breastfeeding/newborn-basics.html",
    "2024-10-18",
  ],
  [
    "Maternal Diet and Breastfeeding",
    "breastfeeding-special-circumstances/hcp/diet-micronutrients/maternal-diet.html",
    "2026-08-25",
  ],
  ["About Chlamydia", "chlamydia/about/index.html", "2025-01-31"],
  ["About Genital Herpes", "herpes/about/index.html", "2024-02-20"],
  ["About Gonorrhea", "gonorrhea/about/index.html", "2025-01-31"],
  ["About Syphilis", "syphilis/about/index.html", "2025-01-30"],
].map(([title, path, date]) => ({
  title,
  url: "https://www.cdc.gov/" + path,
  date,
  language: "en",
  publisher: "CDC",
}));

// Each translation shares a source and a stable topic key. Terms supplement the title.
export const languages = ["en", "sw", "ar"];
export const topics = [
  [
    "folate",
    1,
    [
      "Why is folic acid important?",
      "Early in pregnancy, folic acid helps the tissue that becomes the brain and spine develop. It can reduce the risk of neural tube defects.",
      "folate vitamin b9",
    ],
    [
      "Kwa nini asidi ya foliki ni muhimu?",
      "Mwanzoni mwa ujauzito, asidi ya foliki husaidia ukuaji wa tishu zinazounda ubongo na uti wa mgongo. Inaweza kupunguza hatari ya kasoro za mirija ya neva.",
      "folic acid vitamini b9 folati",
    ],
    [
      "ما أهمية حمض الفوليك؟",
      "في بداية الحمل، يساعد حمض الفوليك على نمو الأنسجة التي تكوّن الدماغ والعمود الفقري. وقد يقلل خطر عيوب الأنبوب العصبي.",
      "فوليك الفولات ب٩",
    ],
  ],
  [
    "warning",
    0,
    [
      "What are maternal warning signs?",
      "During pregnancy and for a year after birth, seek immediate medical care for trouble breathing, a worsening headache or heavy bleeding. During pregnancy, seek care immediately if the baby moves less or stops moving. These are only some warning signs.",
      "danger urgent emergency symptoms postpartum",
    ],
    [
      "Ni zipi dalili za hatari kwa mama?",
      "Wakati wa ujauzito na hadi mwaka mmoja baada ya kujifungua, pata huduma ya matibabu mara moja kwa shida ya kupumua, maumivu ya kichwa yanayozidi au kutokwa damu nyingi. Wakati wa ujauzito, pata huduma mara moja ikiwa mtoto anasogea kidogo kuliko kawaida au hasogei. Hii ni mifano tu.",
      "tahadhari dharura",
    ],
    [
      "ما علامات الخطر على الأم؟",
      "أثناء الحمل وحتى سنة بعد الولادة، اطلبي رعاية طبية فورية عند صعوبة التنفس أو تفاقم الصداع أو النزيف الغزير. وأثناء الحمل، اطلبي الرعاية فورًا إذا قلّت حركة الجنين أو توقفت. هذه بعض العلامات فقط.",
      "تحذير الطوارئ خطر الخطر",
    ],
  ],
  [
    "feeds",
    2,
    [
      "How often do newborns breastfeed?",
      "In the first weeks, many newborns breastfeed 8 to 12 times in 24 hours. Look and listen for swallowing. If you are concerned about milk supply, contact a health professional or lactation specialist as soon as possible.",
      "frequency times feeds feed nursing schedule frequently",
    ],
    [
      "Mtoto mchanga hunyonya mara ngapi?",
      "Katika wiki za kwanza, watoto wengi hunyonya mara 8 hadi 12 kwa saa 24. Angalia na usikilize mtoto akimeza. Ukiwa na wasiwasi kuhusu kiasi cha maziwa, wasiliana na mhudumu wa afya au mtaalamu wa unyonyeshaji haraka iwezekanavyo.",
      "ananyonya kunyonyesha hunywa",
    ],
    [
      "كم مرة يرضع حديث الولادة؟",
      "في الأسابيع الأولى يرضع كثير من الأطفال من ٨ إلى ١٢ مرة في اليوم. راقبي البلع واستمعي لصوته. إذا كنت قلقة بشأن كمية الحليب، فتواصلي مع مختص صحي أو استشاري رضاعة في أقرب وقت.",
      "عدد رضعات الرضعات مرات يرضع مولود المولود",
    ],
  ],
  [
    "latch",
    2,
    [
      "What does a good latch look like?",
      "Look for a wide open mouth over the darker skin around the nipple, lips turned outward and chin touching the breast. You should see or hear swallowing. Seek prompt feeding support if the latch seems poor.",
      "latching attachment nipple",
    ],
    [
      "Mtoto hushika titi vizuri vipi?",
      "Mdomo uwe wazi sana juu ya ngozi nyeusi inayozunguka chuchu, midomo ikielekea nje na kidevu kikigusa titi. Angalia au sikiliza mtoto akimeza. Tafuta msaada mapema ikiwa mtoto hashiki titi vizuri.",
      "chuchu kushika anakamata",
    ],
    [
      "كيف يلتقم الطفل الثدي جيدًا؟",
      "من علامات الالتقام الجيد أن يكون الفم مفتوحًا باتساع على الهالة حول الحلمة، والشفتان متجهتين للخارج والذقن ملامسًا للثدي. راقبي البلع أو استمعي له. اطلبي المساعدة سريعًا عند صعوبة الالتقام.",
      "التقام الالتقام الحلمة حلمة",
    ],
  ],
  [
    "coffee",
    3,
    [
      "Does caffeine enter breast milk?",
      "A small amount of caffeine reaches breast milk. Very high intake has been linked to restlessness and poor sleep in some babies. Younger and premature babies process caffeine more slowly.",
      "coffee tea espresso",
    ],
    [
      "Je, kafeini huingia kwenye maziwa ya mama?",
      "Kiasi kidogo cha kafeini huingia kwenye maziwa ya mama. Matumizi makubwa sana yamehusishwa na kukosa utulivu na usingizi kwa baadhi ya watoto. Watoto wadogo na waliozaliwa kabla ya wakati huondoa kafeini mwilini polepole zaidi.",
      "kahawa chai kafeni",
    ],
    [
      "هل يصل الكافيين إلى حليب الأم؟",
      "يصل مقدار قليل من الكافيين إلى حليب الأم. ارتبط الاستهلاك المرتفع جدًا بالتململ واضطراب النوم لدى بعض الرضع. يتخلص الخدّج وصغار الرضع من الكافيين ببطء أكبر.",
      "قهوة القهوة كافيين الشاي",
    ],
  ],
  [
    "fish",
    3,
    [
      "Which fish are lower risk while breastfeeding?",
      "Choose a variety of fish lower in mercury. Check local advisories for fish caught by family or friends. The source links to a US guide by species.",
      "seafood mercury",
    ],
    [
      "Ni samaki gani wanafaa wakati wa kunyonyesha?",
      "Chagua aina tofauti za samaki wenye kiwango kidogo cha zebaki. Angalia tahadhari za eneo lako kuhusu samaki waliovuliwa na familia au marafiki. Chanzo kina kiungo cha mwongozo wa Marekani kuhusu aina za samaki.",
      "zebaki",
    ],
    [
      "كيف أختار السمك أثناء الرضاعة؟",
      "نوّعي بين أنواع الأسماك قليلة الزئبق. راجعي التحذيرات المحلية بشأن صيد العائلة أو الأصدقاء. يتضمن المصدر رابطًا لدليل أمريكي يوضح أنواع الأسماك.",
      "سمك اسماك زئبق الأسماك الزئبق",
    ],
  ],
  [
    "chlamydia",
    4,
    [
      "Can chlamydia go unnoticed?",
      "Chlamydia can affect reproductive health even when there are no symptoms. A clinician can arrange a lab test using urine or a swab. Ask about testing during pregnancy.",
      "",
    ],
    [
      "Je, klamidia inaweza kutokuwa na dalili?",
      "Klamidia inaweza kuathiri afya ya uzazi hata bila dalili. Mhudumu wa afya anaweza kupanga kipimo cha maabara kwa kutumia mkojo au sampuli iliyochukuliwa kwa usufi. Uliza kuhusu kupimwa wakati wa ujauzito.",
      "chlamydia klamidiya",
    ],
    [
      "هل تحدث الكلاميديا دون أعراض؟",
      "قد تؤثر الكلاميديا في الصحة الإنجابية حتى دون أعراض. يمكن لمختص صحي ترتيب فحص مخبري بعينة بول أو مسحة. اسألي عن الفحص أثناء الحمل.",
      "كلاميديا المتدثرة",
    ],
  ],
  [
    "herpes",
    5,
    [
      "Can genital herpes spread without sores?",
      "A partner can pass on genital herpes even when there are no visible sores. During pregnancy, tell your care team about any past genital herpes or possible exposure.",
      "hsv",
    ],
    [
      "Je, malengelenge ya sehemu za siri huambukiza bila vidonda?",
      "Mwenzi anaweza kuambukiza virusi vya herpes hata bila vidonda vinavyoonekana. Wakati wa ujauzito, mwambie mhudumu wa afya ikiwa umewahi kuwa na malengelenge ya sehemu za siri au huenda umeambukizwa.",
      "herpes hsv",
    ],
    [
      "هل ينتقل الهربس التناسلي دون تقرحات؟",
      "يمكن أن ينتقل الهربس التناسلي من الشريك حتى في غياب تقرحات ظاهرة. أثناء الحمل، أخبري الفريق الطبي عن أي إصابة سابقة بالهربس التناسلي أو احتمال التعرض له.",
      "هربس الهيربس",
    ],
  ],
  [
    "gonorrhea",
    6,
    [
      "How is gonorrhea tested?",
      "A urine sample is commonly used. Depending on the type of contact, a clinician may also use swabs from the throat or rectum.",
      "gonorrhoea",
    ],
    [
      "Kisonono hupimwaje?",
      "Kwa kawaida hutumika sampuli ya mkojo. Kulingana na aina ya mgusano wa kingono, mhudumu wa afya pia anaweza kuchukua sampuli kwa usufi kooni au kwenye puru.",
      "gonorrhea",
    ],
    [
      "كيف يتم فحص السيلان؟",
      "يُستخدم عادةً تحليل عينة بول. بحسب نوع الاتصال الجنسي، قد يأخذ المختص أيضًا مسحات من الحلق أو المستقيم.",
      "سيلان",
    ],
  ],
  [
    "syphilis",
    7,
    [
      "When is syphilis screening in pregnancy?",
      "US CDC guidance calls for a syphilis test at the first prenatal visit. A blood test is common. Some people need repeat testing later in pregnancy. Ask your care team about local guidance.",
      "",
    ],
    [
      "Kaswende hupimwa lini wakati wa ujauzito?",
      "CDC ya Marekani inapendekeza kupima kaswende kwenye ziara ya kwanza ya kliniki ya wajawazito. Mara nyingi hutumika kipimo cha damu. Wengine huhitaji kupimwa tena baadaye. Uliza mhudumu wa afya kuhusu mwongozo wa eneo lako.",
      "syphilis",
    ],
    [
      "متى يُفحص الزهري أثناء الحمل؟",
      "توصي المراكز الأمريكية لمكافحة الأمراض والوقاية منها بفحص الزهري في أول زيارة لمتابعة الحمل. عادةً ما يُستخدم فحص الدم. وقد يلزم تكراره لاحقًا. اسألي الفريق الطبي عن الإرشادات المحلية.",
      "زهري السفلس",
    ],
  ],
].map(([id, source, ...rows]) => ({
  id,
  source,
  ...Object.fromEntries(
    rows.map(([title, answer, terms], i) => [
      languages[i],
      { title, answer, terms },
    ]),
  ),
}));
