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
  ["Planning for Pregnancy", "pregnancy/about/index.html", "2026-07-14"],
  [
    "About Alcohol Use During Pregnancy",
    "alcohol-pregnancy/about/index.html",
    "2026-08-14",
  ],
  [
    "Gestational Diabetes",
    "diabetes/about/gestational-diabetes.html",
    "2024-05-15",
  ],
  [
    "Contraception and Birth Control Methods",
    "contraception/about/index.html",
    "2024-08-06",
  ],
  ["About HPV", "hpv/about/index.html", "2024-07-03"],
  [
    "Vitamin B12 and Breastfeeding",
    "breastfeeding-special-circumstances/hcp/diet-micronutrients/vitamin-b12.html",
    "2026-03-27",
  ],
  [
    "Breast Milk Storage and Preparation",
    "breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html",
    "2026-08-14",
  ],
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
  [
    "plan",
    8,
    [
      "What should I discuss before pregnancy?",
      "Review current health conditions, prescriptions, over-the-counter products and supplements with your care team before trying to conceive.",
      "preconception planning",
    ],
    [
      "Nijadili nini kabla ya ujauzito?",
      "Kabla ya kutafuta ujauzito, jadili hali yako ya afya, dawa unazotumia na virutubisho na mhudumu wa afya.",
      "maandalizi",
    ],
    [
      "ماذا أناقش قبل الحمل؟",
      "قبل محاولة الحمل، راجعي مع مقدم الرعاية حالتك الصحية وما تستخدمينه من أدوية بوصفة أو دون وصفة ومكملات غذائية.",
      "التخطيط",
    ],
  ],
  [
    "family",
    8,
    [
      "Why ask about family health history?",
      "Conditions in the family can affect fertility or a future child. A clinician may suggest genetic counseling based on that history.",
      "genetics inherited",
    ],
    [
      "Kwa nini historia ya afya ya familia ni muhimu?",
      "Magonjwa katika familia yanaweza kuathiri uwezo wa kupata mimba au afya ya mtoto. Mhudumu anaweza kupendekeza ushauri wa vinasaba.",
      "urithi",
    ],
    [
      "لماذا يهم التاريخ الصحي للعائلة؟",
      "قد تؤثر حالات صحية في العائلة على الخصوبة أو صحة الطفل. وقد يقترح المختص استشارة وراثية بناءً على تاريخ العائلة.",
      "الوراثة",
    ],
  ],
  [
    "smoke",
    8,
    [
      "Why quit smoking before pregnancy?",
      "Smoking during pregnancy increases the risk of problems including premature birth. Ask your care team for help quitting when planning a pregnancy.",
      "tobacco cigarettes",
    ],
    [
      "Kwa nini niache kuvuta sigara kabla ya mimba?",
      "Uvutaji sigara wakati wa ujauzito huongeza hatari ya matatizo kama kujifungua kabla ya wakati. Omba msaada wa kuacha unapopanga ujauzito.",
      "tumbaku",
    ],
    [
      "لماذا يُنصح بالإقلاع عن التدخين قبل الحمل؟",
      "يزيد التدخين أثناء الحمل خطر حدوث مشكلات منها الولادة المبكرة. اطلبي مساعدة الفريق الصحي للإقلاع عند التخطيط للحمل.",
      "السجائر",
    ],
  ],
  [
    "alcohol",
    9,
    [
      "Is any alcohol safe during pregnancy?",
      "No amount of alcohol is known to be safe during pregnancy. Talk to your healthcare provider if you need help stopping.",
      "beer wine drinking",
    ],
    [
      "Je, kuna kiasi salama cha pombe wakati wa mimba?",
      "Hakuna kiasi cha pombe kinachojulikana kuwa salama wakati wa ujauzito. Omba usaidizi kwa mhudumu wa afya ikiwa unahitaji msaada wa kuacha.",
      "bia",
    ],
    [
      "هل توجد كمية آمنة من الكحول أثناء الحمل؟",
      "لا توجد كمية معروفة بأنها آمنة من الكحول أثناء الحمل. تحدثي إلى مقدم الرعاية إن احتجتِ إلى دعم للتوقف.",
      "الخمر",
    ],
  ],
  [
    "glucose",
    10,
    [
      "When is gestational diabetes screening?",
      "Gestational diabetes may have no symptoms. Testing commonly takes place between weeks 24 and 28. Ask your prenatal team about timing.",
      "glucose sugar",
    ],
    [
      "Kisukari cha ujauzito hupimwa lini?",
      "Kisukari cha ujauzito kinaweza kukosa dalili. Kwa kawaida kipimo hufanyika kati ya wiki ya 24 na ya 28. Uliza kliniki kuhusu muda wa kupimwa.",
      "sukari",
    ],
    [
      "متى يكون فحص سكري الحمل؟",
      "قد لا تظهر أعراض لسكري الحمل. يُجرى الفحص عادة بين الأسبوعين ٢٤ و٢٨. اسألي فريق متابعة الحمل عن الموعد.",
      "الجلوكوز السكر",
    ],
  ],
  [
    "followup",
    10,
    [
      "Why follow up on blood sugar after birth?",
      "Gestational diabetes increases the chance of later developing type 2 diabetes. Discuss future blood sugar checks and risk reduction with your clinician.",
      "postpartum glucose",
    ],
    [
      "Kwa nini kufuatilia sukari baada ya kujifungua?",
      "Kisukari cha ujauzito huongeza uwezekano wa kupata kisukari cha aina ya pili baadaye. Jadili na mhudumu wa afya vipimo vya baadaye na njia za kupunguza hatari.",
      "ufuatiliaji",
    ],
    [
      "لماذا نتابع السكر بعد الولادة؟",
      "يزيد سكري الحمل احتمال الإصابة لاحقًا بالسكري من النوع الثاني. ناقشي مع المختص مواعيد الفحوص وطرق تقليل المخاطر.",
      "متابعة",
    ],
  ],
  [
    "condom",
    11,
    [
      "Which contraception helps reduce STI risk?",
      "Most birth control methods offer no protection against sexually transmitted infections. Latex condoms can help reduce the risk of HIV and other infections.",
      "condoms latex protection",
    ],
    [
      "Njia gani ya uzazi wa mpango hupunguza hatari ya maambukizi ya ngono?",
      "Njia nyingi hazikingi dhidi ya maambukizi ya ngono. Kondomu za mpira wa lateksi zinaweza kupunguza hatari ya VVU na maambukizi mengine.",
      "kondomu",
    ],
    [
      "أي وسائل منع الحمل تقلل احتمال العدوى الجنسية؟",
      "معظم وسائل منع الحمل لا تقي من العدوى المنقولة جنسيًا. قد يقلل الواقي المصنوع من اللاتكس خطر فيروس نقص المناعة وغيره من العدوى.",
      "الواقي",
    ],
  ],
  [
    "iud",
    11,
    [
      "What is an IUD?",
      "A clinician places this small T-shaped contraceptive inside the uterus. Copper and hormone-releasing types are available.",
      "coil intrauterine",
    ],
    [
      "Kitanzi ni nini?",
      "Mhudumu huweka kifaa hiki kidogo chenye umbo la T ndani ya mfuko wa uzazi ili kuzuia mimba. Kuna aina ya shaba na inayotoa homoni.",
      "shaba",
    ],
    [
      "ما هو اللولب؟",
      "يضع المختص جهازًا صغيرًا على شكل حرف T داخل الرحم لمنع الحمل. من أنواعه اللولب النحاسي واللولب الذي يفرز هرمونًا.",
      "لولب",
    ],
  ],
  [
    "implant",
    11,
    [
      "Where does a contraceptive implant go?",
      "A contraceptive implant is a thin rod placed under the skin of the upper arm. It releases a hormone called progestin.",
      "rod arm",
    ],
    [
      "Kipandikizi cha uzazi wa mpango huwekwa wapi?",
      "Hiki ni kijiti chembamba kinachowekwa chini ya ngozi ya sehemu ya juu ya mkono. Hutoa homoni ya projestini.",
      "kijiti",
    ],
    [
      "أين توضع شريحة منع الحمل؟",
      "هي قضيب رفيع يوضع تحت جلد الجزء العلوي من الذراع ويفرز هرمون البروجستين.",
      "الغرسة",
    ],
  ],
  [
    "hpv",
    12,
    [
      "Why vaccinate against HPV?",
      "Some persistent human papillomavirus infections can cause cancer. Vaccination works best before exposure to the virus.",
      "papillomavirus vaccine",
    ],
    [
      "Kwa nini chanjo ya HPV ni muhimu?",
      "Baadhi ya maambukizi ya HPV yanayodumu yanaweza kusababisha saratani. Chanjo hufanya kazi vizuri zaidi kabla ya mtu kukutana na virusi hivi.",
      "saratani",
    ],
    [
      "ما أهمية لقاح فيروس الورم الحليمي البشري؟",
      "قد تؤدي بعض حالات العدوى المستمرة بهذا الفيروس إلى السرطان. يكون اللقاح أكثر فعالية قبل التعرض للفيروس.",
      "التطعيم hpv",
    ],
  ],
  [
    "energy",
    3,
    [
      "Does breastfeeding require extra calories?",
      "Breastfeeding usually increases energy needs. How much depends on factors like activity, age and whether feeding is exclusively at the breast.",
      "calories energy food",
    ],
    [
      "Je, kunyonyesha kunahitaji kalori zaidi?",
      "Kwa kawaida hitaji la nishati huongezeka. Kiasi hutegemea shughuli, umri na kama mtoto anapata maziwa ya mama pekee.",
      "chakula",
    ],
    [
      "هل تحتاج المرضعة إلى سعرات إضافية؟",
      "تزداد الحاجة إلى الطاقة عادةً أثناء الرضاعة. وتختلف باختلاف النشاط والعمر وما إذا كانت الرضاعة الطبيعية حصرية.",
      "طاقة",
    ],
  ],
  [
    "vegan",
    13,
    [
      "Why discuss a vegan diet when breastfeeding?",
      "If you avoid animal products while breastfeeding, ask your clinician whether you need a vitamin B12 supplement.",
      "plant vegetarian",
    ],
    [
      "Kwa nini kujadili lishe ya mimea wakati wa kunyonyesha?",
      "Ikiwa huli vyakula vya wanyama, uliza mhudumu wa afya kuhusu uhitaji wa kirutubisho cha vitamini B12 wakati wa kunyonyesha.",
      "mboga",
    ],
    [
      "ما علاقة النظام النباتي بالرضاعة؟",
      "إذا كنت تتجنبين المنتجات الحيوانية أثناء الرضاعة فاسألي المختص عن الحاجة إلى مكمل فيتامين ب١٢.",
      "نباتية",
    ],
  ],
  [
    "heat",
    14,
    [
      "Why avoid microwaving breast milk?",
      "A microwave can heat milk unevenly and burn a baby’s mouth. It can also damage nutrients. Do not use it to warm or defrost breast milk.",
      "microwave heating",
    ],
    [
      "Kwa nini nisipashie maziwa ya mama kwenye microwave?",
      "Joto linaweza kutofautiana ndani ya maziwa na kuunguza mdomo wa mtoto. Virutubisho pia vinaweza kuharibika. Usitumie microwave kupasha au kuyeyusha maziwa ya mama.",
      "kupasha",
    ],
    [
      "لماذا لا نسخن حليب الأم بالميكروويف؟",
      "قد يسخن الحليب بشكل غير متساوٍ فيحرق فم الطفل وقد تتضرر بعض العناصر الغذائية. لا تستخدمي الميكروويف لتسخين الحليب أو إذابته.",
      "تسخين",
    ],
  ],
  [
    "fridge",
    14,
    [
      "Where in the refrigerator should breast milk go?",
      "Keep expressed milk inside the refrigerator, away from the door. Opening and closing the door can cause temperature changes.",
      "fridge storage",
    ],
    [
      "Nihifadhi maziwa ya mama wapi ndani ya friji?",
      "Weka maziwa yaliyokamuliwa ndani zaidi ya friji, mbali na mlango. Kufungua na kufunga mlango kunaweza kubadili halijoto.",
      "kuhifadhi",
    ],
    [
      "أين يوضع حليب الأم في الثلاجة؟",
      "ضعي الحليب المسحوب في الداخل بعيدًا عن الباب لتقليل تعرضه لتغيرات الحرارة عند فتح الباب وإغلاقه.",
      "حفظ",
    ],
  ],
  [
    "thaw",
    14,
    [
      "How can frozen breast milk be thawed?",
      "Use the oldest milk first. Thaw it in the refrigerator overnight or hold the container under lukewarm running water. Do not refreeze thawed milk.",
      "defrost thaw",
    ],
    [
      "Niyeyusheje maziwa ya mama yaliyoganda?",
      "Anza na maziwa ya zamani zaidi. Yaache usiku kucha ndani ya friji au weka chombo chini ya maji ya uvuguvugu yanayotiririka. Usiyagandishe tena yakishayeyuka.",
      "kuyeyusha",
    ],
    [
      "كيف أذيب حليب الأم المجمد؟",
      "ابدئي بالأقدم. اتركيه في الثلاجة طوال الليل أو ضعي الوعاء تحت ماء فاتر جارٍ. لا تعيدي تجميده بعد الذوبان.",
      "إذابة",
    ],
  ],
  [
    "stress",
    8,
    [
      "Who can help with stress before pregnancy?",
      "If stress or sadness affects everyday life, talk to a health professional. They can help you find counseling and support.",
      "anxiety mental",
    ],
    [
      "Nani anaweza kusaidia kuhusu msongo kabla ya ujauzito?",
      "Ikiwa msongo au huzuni huathiri maisha ya kila siku, zungumza na mhudumu wa afya. Anaweza kukusaidia kupata ushauri na msaada.",
      "wasiwasi",
    ],
    [
      "من يساعدني في التعامل مع التوتر قبل الحمل؟",
      "إذا أثر الضغط النفسي أو الحزن على حياتك اليومية فتحدثي إلى مختص صحي. يمكنه مساعدتك في الحصول على المشورة والدعم.",
      "القلق",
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
