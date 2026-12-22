/**
 * Metadata and educational content configuration for dedicated SEO landing pages:
 * /rrb-ntpc-mock-test, /maths-mcq-practice, /reasoning-mcq-practice, /gk-mcq-practice
 */

export const SEO_LANDING_PAGES = {
  "rrb-ntpc-mock-test": {
    path: "/rrb-ntpc-mock-test",
    badge: "Railway CBT-1 & CBT-2",
    h1: "Free RRB NTPC Mock Test & Bilingual Practice Sets",
    seoTitle: "Free RRB NTPC Mock Test 2026 — CBT-1 Practice",
    seoDescription:
      "Attempt free RRB NTPC CBT-1 & CBT-2 online mock tests in Hindi and English with 90-minute timer, -1/3 negative marking, solutions, and analytics.",
    intro:
      "Prepare for RRB NTPC CBT-1 and CBT-2 with real Computer Based Test (CBT) interface, exact 100-question pattern breakdown, -1/3 negative marking, and instant bilingual Hindi + English explanations.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness", "mathematics", "reasoning"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Start RRB NTPC Practice Set 1", to: "/test?set=1" },
    secondaryCta: { label: "Launch Full CBT Mock", to: "/test?mode=mock&exam=rrb-ntpc-cbt-1&count=83&minutes=90&shuffle=1&neg=1" },
    patternStats: [
      { label: "Total Questions", value: "100 MCQs" },
      { label: "CBT-1 Duration", value: "90 Mins" },
      { label: "Marking Rule", value: "+1 / -0.33" },
      { label: "Sections", value: "GA 40 • Math 30 • Reas 30" }
    ],
    infoSections: [
      {
            "heading": "RRB NTPC Mock Test kyun zaroori hai? (Why mock tests matter)",
            "paragraphs": [
                  "RRB NTPC CBT-1 me 100 sawaal sirf 90 minute me karne hote hain, matlab har sawaal ke liye ek minute se bhi kam samay. Sirf padhai se ye speed nahi aati — mock test hi woh practice hai jo aapko asli exam hall jaisa mahaul deti hai: timer chalta rehta hai, negative marking ka dar rehta hai, aur aapko decide karna padta hai ki kaunsa sawaal chhodna hai aur kaunsa attempt karna hai. Jo students hafte me kam se kam ek full mock dete hain, unki speed aur accuracy dono dheere-dheere behtar hoti jaati hai.",
                  "Exam Practice par mock test bilkul free hai aur login ke bina bhi shuru ho jata hai. Har sawaal Hindi + English dono bhashaon me milta hai, bilkul asli RRB paper ki tarah, taaki bhasha ki wajah se koi sawaal galat na ho. Test khatm hote hi score, sahi-galat jawab aur har sawaal ka detailed solution mil jata hai — isiliye ek mock dena sirf test nahi, ek poori revision class jaisa kaam karta hai."
            ]
      },
      {
            "heading": "Exam pattern: 100 sawaal, 90 minute, -1/3 negative marking",
            "paragraphs": [
                  "CBT-1 pattern fix hai: General Awareness ke 40 sawaal, Mathematics ke 30 sawaal aur General Intelligence & Reasoning ke 30 sawaal. Har sahi jawab par +1 mark milta hai aur har galat jawab par 1/3 mark kat jata hai. Iska matlab hai ki andha guess karna nuksan de sakta hai — agar do options pakke taur par galat lag rahe hain to guess chal sakta hai, lekin chaaron options me confusion ho to sawaal chhodna hi samajhdari hai.",
                  "Samay ka sahi batwara bhi mock se hi seekha jata hai. Aam taur par General Awareness jaldi ho jata hai kyunki ya to jawab pata hota hai ya nahi; Reasoning beech me rakhein aur Maths ke liye sabse zyada samay bachayein. Apne mock results me dekhein ki kis section me samay zyada lag raha hai, phir agle mock me wahi sudhaarein. Yahi analysis asli exam me 5-10 marks ka farak la sakta hai."
            ],
            "bullets": [
                  "General Awareness: 40 sawaal — History, Polity, Geography, Science, Current Affairs",
                  "Mathematics: 30 sawaal — Percentage, Profit-Loss, Time & Work, SI-CI, Number System",
                  "Reasoning: 30 sawaal — Coding-Decoding, Series, Blood Relations, Syllogism",
                  "Marking: +1 sahi par, -1/3 galat par; kul samay 90 minute"
            ]
      },
      {
            "heading": "Mock test ka sahi istemal kaise karein? (7-day plan)",
            "paragraphs": [
                  "Pehle din ek full mock bina ruke dein aur score note karein — ye aapka starting level hai. Agle do din sirf un topics ki practice karein jahan galti hui, phir chauthe din dobara mock dein. Hafte ke aakhir me previous year questions solve karein taaki asli paper ka level samajh aaye, aur roz ka Daily Quiz kabhi miss na karein — 10 sawaal roz karne se ek mahine me 300 sawaal ki practice apne aap ho jati hai.",
                  "Ek galti jo bahut students karte hain: mock dekar score dekh liya aur band kar diya. Asli fayda solution padhne me hai. Har galat sawaal ka solution padhein, shortcut note karein, aur wahi topic topic-wise practice me dobara karein. Exam Practice par Mistake Notebook aapki galtiyan yaad rakhta hai, taaki wahi galti dobara na ho. Syllabus page par jaakar pehle poora syllabus dekhein, phir mock shuru karein — bina syllabus jaane mock dena andhere me teer chalane jaisa hai."
            ]
      }
],
    faqs: [
      {
            "q": "Kya RRB NTPC mock test bilkul free hai?",
            "a": "Haan, Exam Practice par full mock test, practice sets aur daily quiz sab bilkul free hain. Login ke bina guest mode me bhi test shuru kar sakte hain."
      },
      {
            "q": "Mock test me kitne sawaal aur kitna samay milta hai?",
            "a": "Full mock asli CBT-1 pattern par hai: 100 sawaal, 90 minute, General Awareness 40, Maths 30, Reasoning 30, aur -1/3 negative marking."
      },
      {
            "q": "Kya sawaal Hindi aur English dono me milte hain?",
            "a": "Haan, har sawaal bilingual Hindi + English mode me milta hai aur test ke baad har sawaal ka solution bhi dono bhashaon me diya jata hai."
      },
      {
            "q": "Hafte me kitne mock test dene chahiye?",
            "a": "Kam se kam ek full mock hafte me dein, beech ke dinon me topic-wise practice aur roz ka Daily Quiz karein. Exam ke aakhri mahine me hafte me 2-3 mock dein."
      }
]
  },
  "maths-mcq-practice": {
    path: "/maths-mcq-practice",
    badge: "Quantitative Aptitude",
    h1: "RRB Maths MCQ Practice & Fast Shortcut Tricks",
    seoTitle: "RRB Maths MCQ Practice & Fast Tricks",
    seoDescription:
      "Practice chapter-wise Railway and SSC Mathematics MCQs in Hindi and English with LCM work tricks, 5/18 speed rules, timed tests, and full solutions.",
    intro:
      "Master Percentage, Profit & Loss, Time & Work, Time Speed & Distance, SI/CI, Average, and Number System MCQs tailored for RRB NTPC, Group D, ALP, and SSC exams.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "NTPC CBT-1 Weightage", value: "30 Questions" },
      { label: "CBT-2 Weightage", value: "35 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Tricks + Step Solutions" }
    ]
  },
  "reasoning-mcq-practice": {
    path: "/reasoning-mcq-practice",
    badge: "General Intelligence",
    h1: "RRB Reasoning MCQ Practice & Pattern Shortcuts",
    seoTitle: "RRB Reasoning MCQ Practice & Shortcuts",
    seoDescription:
      "Solve bilingual RRB Reasoning MCQs on Coding-Decoding, Number Series, Syllogism, Blood Relations, and Direction Sense with EJOTY tricks and timed tests.",
    intro:
      "Build accuracy and speed in General Intelligence & Reasoning covering Coding-Decoding, Analogy, Blood Relations, Number Series, Syllogism, and Ranking Order.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["reasoning"],
    shortcutGroupId: "reasoning",
    primaryCta: { label: "Practice Reasoning MCQs", to: "/practice/session?subject=reasoning" },
    secondaryCta: { label: "Start Timed Reasoning Test", to: "/test?mode=random&subject=reasoning&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "NTPC CBT-1 Weightage", value: "30 Questions" },
      { label: "CBT-2 Weightage", value: "35 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Core Hacks", value: "EJOTY + Venn Rules" }
    ]
  },
  "gk-mcq-practice": {
    path: "/gk-mcq-practice",
    badge: "GK & General Science",
    h1: "RRB GK & General Science MCQ Practice",
    seoTitle: "RRB GK & Science MCQ Practice",
    seoDescription:
      "Practice General Awareness, Indian History, Geography, Polity, General Science & Current Affairs MCQs in Hindi and English with instant explanations.",
    intro:
      "Cover the highest-scoring 40-question General Awareness & General Science section for RRB NTPC, Group D, ALP, and SSC exams with verified bilingual explanations.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness", "general-science", "current-affairs"],
    shortcutGroupId: "general-awareness",
    primaryCta: { label: "Practice GK & Science MCQs", to: "/practice/session?subject=general-awareness" },
    secondaryCta: { label: "Start Timed GK Test", to: "/test?mode=random&subject=general-awareness&count=15&minutes=12&shuffle=1&neg=1" },
    patternStats: [
      { label: "NTPC CBT-1 Weightage", value: "40 Questions" },
      { label: "CBT-2 Weightage", value: "50 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Coverage", value: "History, Polity, Science" }
    ]
  },
  "rrb-ntpc-previous-year-questions": {
    path: "/rrb-ntpc-previous-year-questions",
    badge: "Previous Year Papers \u2022 2016\u20132025",
    h1: "RRB NTPC Previous Year Questions with Answers",
    seoTitle: "RRB NTPC Previous Year Questions with Answers 2026",
    seoDescription:
      "Solve real RRB NTPC previous year questions from 2016, 2021 and 2025 CBT-1 papers with answers and explanations in Hindi + English. 100% free.",
    intro:
      "Practice the exact questions asked in real RRB NTPC CBT-1 exams. Our Previous Year Question sets are built from the 2016, 2021 and 2025 papers, with verified answers, bilingual explanations, and the same +1 / -1/3 marking as the real exam.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness", "mathematics", "reasoning", "general-science"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Solve PYQ Practice Set 4", to: "/test?set=4" },
    secondaryCta: { label: "Solve PYQ Practice Set 5", to: "/test?set=5" },
    patternStats: [
      { label: "Papers Covered", value: "2016 \u2022 2021 \u2022 2025" },
      { label: "Real PYQs Added", value: "60 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Cost", value: "100% Free" }
    ],
    infoSections: [
      {
            "heading": "Previous Year Questions (PYQ) kyun sabse achhi practice hai?",
            "paragraphs": [
                  "RRB NTPC ke paper me sawaal har saal bilkul naye nahi hote. Topics wahi rehte hain, templates wahi rehte hain, bas numbers aur naam badal jate hain. Percentage ka fraction wala sawaal, Profit-Loss ka barabar gain-loss wala sawaal, Polity ke Article 21 aur 51A wale sawaal — ye sab asli papers me baar-baar aaye hain. Isiliye previous year questions solve karna exam ki sabse seedhi taiyaari hai: aap wahi padh rahe hain jo examiner pehle poochh chuka hai aur dobara poochh sakta hai.",
                  "Exam Practice par 2016, 2021 aur 2025 ke CBT-1 papers se liye gaye asli sawaal Practice Set 4 aur Set 5 me diye gaye hain. Har sawaal ke saath sahi jawab aur Hindi + English me samjhaya gaya solution hai, taaki aap sirf jawab na rattein, balki ye bhi samjhein ki sawaal kis trick se banta hai. Jab aap 60 asli sawaal solve kar lete hain, to aapko paper ka asal level, bhasha aur mushkil samajh aa jati hai — phir koi bhi mock test ajnabi nahi lagta."
            ]
      },
      {
            "heading": "PYQ se kya-kya pata chalta hai?",
            "paragraphs": [
                  "Pehli baat, topic ka weightage. PYQ dekhne se saaf hota hai ki Maths me Percentage, Time & Work aur Number System se har shift me sawaal aate hain, Reasoning me Coding-Decoding aur Number Series pakke hain, aur General Awareness me History aur Polity sabse zyada marks dete hain. Dusri baat, sawaal ki bhasha. RRB ke sawaal seedhe hote hain lekin options paas-paas hote hain, isliye chhoti calculation galti poora mark le jati hai.",
                  "Teesri aur sabse kaam ki baat: apna level. Agar PYQ set me aap 60 me se 45 se zyada sahi kar rahe hain, to aap sahi raaste par hain. Agar score kam hai, to ghabrayein nahi — solution padhkar wahi topic syllabus page se topic-wise practice karein, phir set dobara dein. Yahi cycle — PYQ, galti, topic practice, dobara PYQ — sabse tez sudhaar laati hai."
            ],
            "bullets": [
                  "Maths ke repeat topics: Percentage, Profit & Loss, Time & Work, SI-CI, HCF-LCM",
                  "Reasoning ke repeat topics: Coding-Decoding, Number Series, Blood Relations, Direction",
                  "GA ke repeat topics: Indian History, Polity Articles, Geography, General Science",
                  "Har sawaal par +1 aur galat par -1/3 — bilkul asli marking"
            ]
      },
      {
            "heading": "PYQ practice ka sahi tareeka",
            "paragraphs": [
                  "PYQ set ko hamesha timer laga kar dein, jaise asli exam ho. Bina timer ke solve karne se speed ka andaza nahi lagta. Set khatm hone ke baad har galat sawaal ka solution dhyaan se padhein aur note karein ki galti knowledge ki thi, calculation ki thi ya jaldbazi ki. Teeno ka ilaaj alag hai: knowledge ke liye topic padhein, calculation ke liye shortcut seekhein, aur jaldbazi ke liye mock test me samay ka batwara sudhaarein.",
                  "PYQ ke baad full mock test dena na bhoolein, kyunki asli exam 100 sawaal ka hota hai aur stamina bhi practice maangta hai. Roz ka Daily Quiz aapki roz ki practice banaye rakhta hai. Aur haan, hamesha latest official RRB notification se pattern aur syllabus confirm karein — PYQ purane pattern par bane hote hain, lekin topics lagbhag wahi rehte hain."
            ]
      }
],
    faqs: [
      {
            "q": "RRB NTPC previous year questions kahan milenge?",
            "a": "Exam Practice par Practice Set 4 aur Set 5 me 2016, 2021 aur 2025 ke asli CBT-1 sawaal jawab aur solution ke saath free milte hain."
      },
      {
            "q": "Kya PYQ solve karne se sach me fayda hota hai?",
            "a": "Haan, kyunki RRB me topics aur templates repeat hote hain. PYQ se weightage, paper ka level aur apni kamzori — teeno pata chalte hain."
      },
      {
            "q": "PYQ Hindi me milte hain kya?",
            "a": "Haan, har sawaal aur solution Hindi + English bilingual mode me milta hai."
      },
      {
            "q": "PYQ ke baad kya karna chahiye?",
            "a": "Galat sawaalon ke topics ki topic-wise practice karein, phir full mock test dein aur roz Daily Quiz karein."
      }
]
  },
  "rrb-ntpc-syllabus": {
    path: "/rrb-ntpc-syllabus",
    badge: "CEN 06/2026 & CEN 07/2026",
    h1: "RRB NTPC Syllabus 2026 \u2014 CBT-1 Subject-Wise Topics",
    seoTitle: "RRB NTPC Syllabus 2026 CBT-1 \u2014 Maths, Reasoning, GA Topics",
    seoDescription:
      "RRB NTPC CBT-1 syllabus 2026: Maths (30), Reasoning (30) and General Awareness (40) topics, exam pattern and free topic-wise practice.",
    intro:
      "RRB NTPC CBT-1 has 100 questions in 90 minutes: General Awareness 40, Mathematics 30 and Reasoning 30, with +1 for a correct answer and -1/3 for a wrong one. Practice every syllabus topic chapter-wise, free in Hindi and English.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness", "mathematics", "reasoning"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Topic-Wise MCQs", to: "/practice/topics" },
    secondaryCta: { label: "Start Full Mock Test", to: "/mock-tests" },
    patternStats: [
      { label: "Total Questions", value: "100 MCQs" },
      { label: "Duration", value: "90 Mins" },
      { label: "Marking Rule", value: "+1 / -0.33" },
      { label: "Sections", value: "GA 40 \u2022 Math 30 \u2022 Reas 30" }
    ],
    infoSections: [
      {
            "heading": "RRB NTPC Syllabus 2026 — CBT-1 me kya-kya aata hai?",
            "paragraphs": [
                  "RRB NTPC CBT-1 ek screening test hai jisme 100 sawaal 90 minute me karne hote hain. Teen section hote hain: General Awareness (40 sawaal), Mathematics (30 sawaal) aur General Intelligence & Reasoning (30 sawaal). Har sahi jawab par 1 mark aur galat par 1/3 mark kat-ta hai. Graduate aur Under Graduate dono posts ke liye CBT-1 ka pattern yahi rehta hai, isliye syllabus samajhna taiyaari ka pehla kadam hai — bina syllabus ke padhai matlab bina map ke safar.",
                  "Syllabus bada lagta hai lekin asal me har section ke kuch hi topics baar-baar aate hain. Agar aap pehle high-weightage topics khatm kar lein — Maths me Percentage aur Time & Work, Reasoning me Coding-Decoding aur Series, GA me History aur Polity — to aadha paper wahi se cover ho jata hai. Neeche section-wise poori topic list di gayi hai, aur har topic ki free practice Exam Practice par topic-wise milti hai."
            ]
      },
      {
            "heading": "Section-wise syllabus (topic list)",
            "paragraphs": [
                  "Mathematics (30 sawaal): Number System, HCF-LCM, Percentage, Profit & Loss, Simple & Compound Interest, Time & Work, Time Speed & Distance, Ratio-Proportion, Average, Algebra, Geometry, Mensuration, Trigonometry aur Data Interpretation. Inme se Percentage, Profit-Loss, SI-CI aur Time & Work har paper me pakke aate hain, isliye pehle yahi chaar mazboot karein.",
                  "Reasoning (30 sawaal): Coding-Decoding, Number Series, Analogy, Classification, Blood Relations, Direction Sense, Ranking Order, Syllogism, Statement-Conclusion, Venn Diagram aur Mathematical Operations. Reasoning sabse zyada scoring section hai kyunki isme ratta nahi, sirf practice chahiye — roz 15-20 sawaal karne se ek mahine me speed dugni ho jati hai.",
                  "General Awareness (40 sawaal): Indian History, Geography, Indian Polity, Economy, General Science (Physics, Chemistry, Biology), Current Affairs, Awards, Books, Sports aur Railway se jude tathya. GA me History aur Polity se sabse zyada sawaal aate hain; Current Affairs ke liye pichhle 6 mahine ki badi khabrein kaafi hain."
            ],
            "bullets": [
                  "Maths 30: Percentage, Profit-Loss, SI-CI, Time & Work sabse pehle",
                  "Reasoning 30: Coding-Decoding, Series, Blood Relations roz practice",
                  "GA 40: History + Polity + Science = sabse zyada marks",
                  "Pattern: 100 sawaal, 90 minute, +1 / -1/3 marking"
            ]
      },
      {
            "heading": "Syllabus khatm karne ka aasan plan",
            "paragraphs": [
                  "Roz 90 minute ka simple plan rakhein: 30 minute Maths, 30 minute Reasoning, 30 minute General Awareness. Har topic padhne ke turant baad usi topic ke 15 sawaal solve karein — sirf padhne se yaad nahi rehta, solve karne se rehta hai. Hafte me ek din full mock test ke liye rakhein aur ek din sirf galtiyon ki revision ke liye. Previous year questions hafte me ek set zaroor karein, isse pata chalta rahega ki syllabus ka kaunsa hissa paper me sach me aata hai.",
                  "Roz ka Daily Quiz aapki streak aur roz ki practice dono banaye rakhta hai — sirf 10 minute lagte hain. Aur ek zaroori baat: syllabus aur pattern hamesha latest official RRB notification (CEN) se confirm karein, kyunki RRB kabhi-kabhi chhote badlav karta hai. Exam Practice par syllabus ke har topic ki practice free hai, Hindi + English dono me, solution ke saath."
            ]
      }
],
    faqs: [
      {
            "q": "RRB NTPC CBT-1 me kitne sawaal hote hain?",
            "a": "100 sawaal, 90 minute me: General Awareness 40, Mathematics 30 aur Reasoning 30. Sahi par +1, galat par -1/3 mark."
      },
      {
            "q": "Syllabus me sabse zyada marks kis section se aate hain?",
            "a": "General Awareness se 40 marks aate hain, isliye History, Polity aur Science mazboot karna sabse faydemand hai."
      },
      {
            "q": "Maths ke kaunse topics pehle padhein?",
            "a": "Percentage, Profit & Loss, Simple-Compound Interest aur Time & Work — ye har paper me aate hain aur inhi par baaki topics tikke hain."
      },
      {
            "q": "Kya syllabus ki topic-wise practice free hai?",
            "a": "Haan, Exam Practice par har topic ki practice Hindi + English me bilkul free hai, solution ke saath."
      }
]
  },
  "profit-and-loss-mcq": {
    path: "/profit-and-loss-mcq",
    badge: "Maths \u2022 Most Repeated Topic",
    h1: "Profit and Loss MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Profit and Loss MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Profit and Loss MCQ questions with answers and shortcut tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with full solutions.",
    intro:
      "Profit and Loss repeats in almost every RRB NTPC paper \u2014 the same CP = SP templates, equal gain-loss percent and discount questions come back year after year. Master them here with real previous year questions and fast tricks.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    topicSlugs: ["profit-and-loss"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "CP = SP Templates" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "indian-polity-mcq": {
    path: "/indian-polity-mcq",
    badge: "GK \u2022 Most Repeated Topic",
    h1: "Indian Polity MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Indian Polity MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Indian Polity MCQ questions with answers — Constitution, Fundamental Rights, Parliament and Judiciary — for RRB NTPC and SSC. Hindi + English, free.",
    intro:
      "Indian Polity article questions repeat in almost every RRB NTPC paper \u2014 Articles 21, 51A, 161 and 371A have all been asked in real CBT-1 exams. Master them here with real previous year questions and simple bilingual explanations.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness"],
    topicSlugs: ["indian-polity"],
    shortcutGroupId: "general-awareness",
    primaryCta: { label: "Practice GK MCQs", to: "/practice/session?subject=general-awareness" },
    secondaryCta: { label: "Start Timed GK Test", to: "/test?mode=random&subject=general-awareness&count=15&minutes=12&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "3\u20135 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Article-Wise Facts" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "coding-decoding-mcq": {
    path: "/coding-decoding-mcq",
    badge: "Reasoning \u2022 Scoring Topic",
    h1: "Coding Decoding MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Coding Decoding MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Coding Decoding MCQ questions with answers and EJOTY tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with full solutions.",
    intro:
      "Coding-Decoding is one of the fastest-scoring Reasoning topics in RRB NTPC \u2014 letter shifting, opposite letters (EJOTY) and common-word elimination solve most questions in under 30 seconds. Practice real previous year questions here with step-by-step solutions.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["reasoning"],
    topicSlugs: ["coding-and-decoding"],
    shortcutGroupId: "reasoning",
    primaryCta: { label: "Practice Reasoning MCQs", to: "/practice/session?subject=reasoning" },
    secondaryCta: { label: "Start Timed Reasoning Test", to: "/test?mode=random&subject=reasoning&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "EJOTY + Common Word" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "number-series-mcq": {
    path: "/number-series-mcq",
    badge: "Reasoning \u2022 Pattern Topic",
    h1: "Number Series MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Number Series MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Number Series MCQ questions with answers and pattern tricks for RRB NTPC, Group D and SSC exams. Hindi + English, 100% free with solutions.",
    intro:
      "Number Series questions come in every RRB NTPC shift \u2014 the same difference, square-cube and alternate patterns repeat again and again. Learn to spot the pattern in seconds with real previous year questions and clear bilingual solutions.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["reasoning"],
    topicSlugs: ["number-series"],
    shortcutGroupId: "reasoning",
    primaryCta: { label: "Practice Reasoning MCQs", to: "/practice/session?subject=reasoning" },
    secondaryCta: { label: "Start Timed Reasoning Test", to: "/test?mode=random&subject=reasoning&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Difference + Square Patterns" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "number-system-mcq": {
    path: "/number-system-mcq",
    badge: "Maths \u2022 Foundation Topic",
    h1: "Number System MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Number System MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Number System MCQ questions with answers — divisibility rules, HCF-LCM and unit digit tricks — for RRB NTPC and SSC. Hindi + English, free.",
    intro:
      "Number System is the foundation of RRB NTPC Maths \u2014 divisibility, HCF-LCM with remainders and unit-digit questions appear in almost every paper. Build strong basics here with real previous year questions and fast shortcut methods.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    topicSlugs: ["number-system"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Divisibility + HCF-LCM" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "simple-interest-mcq": {
    path: "/simple-interest-mcq",
    badge: "Maths \u2022 Formula Topic",
    h1: "Simple Interest MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Simple Interest MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Simple Interest MCQ questions with answers and the SI = PRT/100 shortcut for RRB NTPC, Group D and SSC exams. Hindi + English, free.",
    intro:
      "Simple and Compound Interest questions are pure formula marks in RRB NTPC \u2014 one formula (SI = PRT/100) and its reverse templates repeat every year. Master them here with real previous year questions, including the rate-per-month trap questions students often get wrong.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    topicSlugs: ["simple-compound-interest"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "1\u20132 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "SI = PRT/100 Formula" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "percentage-mcq": {
    path: "/percentage-mcq",
    badge: "Maths \u2022 High Weightage",
    h1: "Percentage MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Percentage MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Percentage MCQ questions with answers and fraction-table tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with solutions.",
    intro:
      "Percentage is the base of half the Maths section \u2014 Profit & Loss, SI-CI, Population and Election questions all start here. The same fraction templates (1/8 = 12.5%, successive change, x% of y) repeat in almost every RRB paper. Master them with real previous year questions.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    topicSlugs: ["percentage"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Fraction Table" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "time-and-work-mcq": {
    path: "/time-and-work-mcq",
    badge: "Maths \u2022 Most Repeated Topic",
    h1: "Time and Work MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Time and Work MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Time and Work MCQ questions with answers — LCM method and pipes & cisterns — for RRB NTPC and SSC exams. Hindi + English, 100% free.",
    intro:
      "Time & Work and Pipes questions come in almost every RRB NTPC shift \u2014 two workers finishing together, one leaving midway, inlet-outlet pipes. The LCM total-work method solves all of them in under a minute. Practice the real previous year templates here.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["mathematics"],
    topicSlugs: ["time-and-work"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "2\u20133 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "LCM Total Work" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "blood-relations-mcq": {
    path: "/blood-relations-mcq",
    badge: "Reasoning \u2022 Scoring Topic",
    h1: "Blood Relations MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Blood Relations MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Blood Relations MCQ questions with answers and the family-tree method for RRB NTPC, Group D and SSC exams. Hindi + English, free.",
    intro:
      "Blood Relation questions are free marks if you draw the family tree instead of guessing \u2014 pointing-at-photo, coded relations and three-generation puzzles repeat in every RRB paper. Learn the symbol method and practice real questions here.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["reasoning"],
    topicSlugs: ["blood-relations"],
    shortcutGroupId: "reasoning",
    primaryCta: { label: "Practice Reasoning MCQs", to: "/practice/session?subject=reasoning" },
    secondaryCta: { label: "Start Timed Reasoning Test", to: "/test?mode=random&subject=reasoning&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [
      { label: "CBT-1 Weightage", value: "1\u20132 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Method", value: "Family Tree Symbols" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "indian-history-mcq": {
    path: "/indian-history-mcq",
    badge: "GK \u2022 Most Repeated Topic",
    h1: "Indian History MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Indian History MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Indian History MCQ questions with answers — ancient, medieval and freedom struggle — for RRB NTPC and SSC exams. Hindi + English, free.",
    intro:
      "History is the biggest scoring area of General Awareness \u2014 freedom struggle dates, first-in-India facts, battles and movements repeat across RRB NTPC, Group D and SSC papers. Practice the most repeated previous year questions here, in Hindi and English.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness"],
    topicSlugs: ["indian-history"],
    shortcutGroupId: "general-awareness",
    primaryCta: { label: "Practice GK MCQs", to: "/practice/session?subject=general-awareness" },
    secondaryCta: { label: "Start Daily Quiz", to: "/daily-quiz" },
    patternStats: [
      { label: "CBT Weightage", value: "4\u20136 Questions" },
      { label: "Languages", value: "Hindi + English" },
      { label: "Focus", value: "Freedom Struggle + Firsts" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "rrb-group-d-mock-test": {
    path: "/rrb-group-d-mock-test",
    badge: "RRB Group D \u2022 Level-1 CBT",
    h1: "RRB Group D Free Mock Test \u2014 CBT Practice (100 Questions)",
    seoTitle: "RRB Group D Mock Test Free \u2014 Level-1 CBT Practice | Exam Practice",
    seoDescription:
      "Free RRB Group D (Level-1) CBT mock test: 100 questions, 90 minutes, -1/3 negative marking, with solutions. Hindi + English.",
    intro:
      "RRB Group D (Level-1) CBT has 100 questions in 90 minutes: General Science 25, Mathematics 25, General Intelligence & Reasoning 30 and General Awareness & Current Affairs 20. Practice here in real CBT pattern with a timer, instant solutions and performance analytics \u2014 bilkul free, Hindi + English me. Hamesha latest official RRB notification se pattern confirm karein.",
    examSlug: "rrb-group-d",
    subjectSlugs: ["general-science", "mathematics", "reasoning", "general-awareness"],
    shortcutGroupId: "mathematics",
    primaryCta: { label: "Start Group D Mock Test", to: "/mock-tests?exam=rrb-group-d" },
    secondaryCta: { label: "Practice Topic-Wise MCQs", to: "/practice/topics" },
    patternStats: [
      { label: "Total Questions", value: "100 MCQs" },
      { label: "Duration", value: "90 Mins" },
      { label: "Sections", value: "Sci 25 \u2022 Math 25 \u2022 Reas 30 \u2022 GA 20" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "rrb-alp-mock-test": {
    path: "/rrb-alp-mock-test",
    badge: "RRB ALP \u2022 CBT-1",
    h1: "RRB ALP Free Mock Test \u2014 CBT-1 Practice (75 Questions)",
    seoTitle: "RRB ALP Mock Test Free \u2014 CBT-1 Practice | Exam Practice",
    seoDescription:
      "Free RRB ALP CBT-1 mock test practice: 75 questions in 60 minutes with solutions and analytics. Hindi + English, 100% free.",
    intro:
      "RRB ALP CBT-1 has 75 questions in 60 minutes: Mathematics 20, Mental Ability (Reasoning) 25, General Science 20 and General Awareness 10. Speed is everything here \u2014 practice in real CBT pattern with a timer, instant solutions and analytics, bilkul free in Hindi + English. Hamesha latest official RRB notification se pattern confirm karein.",
    examSlug: "rrb-alp",
    subjectSlugs: ["mathematics", "reasoning", "general-science", "general-awareness"],
    shortcutGroupId: "reasoning",
    primaryCta: { label: "Start ALP Mock Test", to: "/mock-tests?exam=rrb-alp" },
    secondaryCta: { label: "Practice Topic-Wise MCQs", to: "/practice/topics" },
    patternStats: [
      { label: "Total Questions", value: "75 MCQs" },
      { label: "Duration", value: "60 Mins" },
      { label: "Sections", value: "Math 20 \u2022 Reas 25 \u2022 Sci 20 \u2022 GA 10" },
      { label: "Cost", value: "100% Free" }
    ]
  },
  "rrb-ntpc-cut-off": {
    path: "/rrb-ntpc-cut-off",
    badge: "Cut Off • Merit • Normalization",
    h1: "RRB NTPC Cut Off — Expected CBT-1 Cut Off Marks & Previous Trends",
    seoTitle: "RRB NTPC Cut Off 2026 — Expected CBT-1 Cut Off Marks | Exam Practice",
    seoDescription:
      "RRB NTPC Cut Off 2026: expected CBT-1 cut off marks (UG & Graduate), previous trends and deciding factors — phir free Full Mock Test dekar score check karo.",
    intro:
      "RRB NTPC me selection sirf exam dene se nahi hota — aapko apne zone, post aur category ki cut off clear karni hoti hai. Is page par samjho ki CBT-1 cut off kya hoti hai, pichhle cycles me kitni gayi thi, 2026 ke liye kitni ja sakti hai (andaaz), aur official cut off kahan milegi. Phir free Full Mock Test dekar dekho ki aap cut off se upar ho ya neeche.",
    examSlug: "rrb-ntpc-cbt-1",
    subjectSlugs: ["general-awareness", "mathematics", "reasoning"],
    primaryCta: { label: "Free Full Mock Test — Apna Score Check Karo", to: "/mock-tests" },
    secondaryCta: { label: "Roz ka Daily Quiz Do", to: "/daily-quiz" },
    patternStats: [
      { label: "CBT-1 Total Marks", value: "100 Marks" },
      { label: "Expected UR Range*", value: "~60–80 / 100" },
      { label: "Marking Rule", value: "+1 / -0.33" },
      { label: "Merit List", value: "Zone-wise" }
    ],
    infoSections: [
      {
        heading: "Cut Off kya hoti hai? (What is RRB NTPC Cut Off)",
        paragraphs: [
          "Cut off woh sabse kam marks (minimum qualifying score) hote hain jinke upar wale candidates ko next stage ke liye shortlist kiya jata hai. RRB NTPC CBT-1 ek screening test hai — iske marks par CBT-2 ke liye merit banti hai.",
          "Cut off sabke liye ek jaisi nahi hoti. Ye har RRB zone, har post (jaise Goods Guard, Sr. Clerk, CA, ASM) aur har category (UR, OBC, EWS, SC, ST) ke liye alag-alag jaari hoti hai. Isiliye 'NTPC ki cut off kitni hai?' ka koi ek jawab nahi hota — sahi jawab hamesha zone + post + category ke saath aata hai."
        ]
      },
      {
        heading: "Cut Off decide karne wale factors",
        bullets: [
          "Vacancies ki sankhya — jis post/zone me seats kam aur candidates zyada, wahan cut off upar jaati hai.",
          "Applicants ki sankhya — NTPC me karodon form bharte hain, isliye competition har cycle me badhta gaya hai.",
          "Paper ka difficulty level — aasan paper wale saal cut off zyada, mushkil paper wale saal kam rehti hai.",
          "Shifts aur Normalization — exam kai shifts me hota hai, isliye final cut off raw marks par nahi, normalized marks par banti hai.",
          "Category reservation — UR, OBC, EWS, SC, ST ki cut off alag hoti hai; aam taur par UR sabse upar rehti hai.",
          "Zone ka competition — kuch RRB zones me hamesha zyada bheed hoti hai, wahan cut off bhi zyada jaati hai."
        ]
      },
      {
        heading: "Expected CBT-1 Cut Off 2026 (sirf andaaz — official nahi)",
        paragraphs: [
          "Neeche di gayi range Exam Practice ka andaaz (estimate) hai, jo pichhle CBT-1 cycles (2016, 2020–21 aur 2025) ke trends dekh kar banayi gayi hai. Ye RRB ka official data NAHI hai — official cut off sirf result ke saath RRB jaari karta hai.",
          "Pichhle cycles me zyadatar zones me UR (General) category ki CBT-1 cut off lagbhag 60–80 marks (100 me se) ke beech rahi hai. Zyada competition wale zones aur popular posts par ye isse upar bhi gayi hai, aur kam bheed wale zones me neeche bhi rahi hai. OBC aur EWS ki cut off aam taur par UR se thodi kam, aur SC/ST ki usse aur kam rehti hai — lekin exact antar har zone aur post par alag hota hai, isliye koi pakki zone-wise table yahan nahi di ja rahi.",
          "Under Graduate (12th pass) aur Graduate posts ki cut off bhi alag-alag hoti hai, kyunki dono ke applicants aur vacancies alag hain."
        ],
        bullets: [
          "UR / General: ~60–80 (kai zones me is range ke aas-paas)",
          "OBC / EWS: aam taur par UR se kuch marks kam",
          "SC: aam taur par UR se lagbhag 5–12 marks kam",
          "ST: aam taur par SC se bhi kuch marks kam",
          "Ye sirf pichhle trends par based andaaz hai — apne zone ki asal cut off result ke din hi pata chalegi."
        ]
      },
      {
        heading: "Normalization kya hai? Marks badal kyun jaate hain?",
        paragraphs: [
          "NTPC CBT-1 kai dinon aur kai shifts me hota hai, aur har shift ke paper ka level thoda alag ho sakta hai. Sabko barabar mauka dene ke liye RRB ek formula se sabke marks ko ek scale par le aata hai — isi ko normalization kehte hain.",
          "Iska matlab: mushkil shift walo ke marks thode badh sakte hain aur aasan shift walo ke thode kam ho sakte hain. Cut off aur merit hamesha inhi normalized marks par banti hai, isliye exam ke turant baad apne raw score se final andaza pakka nahi hota."
        ]
      },
      {
        heading: "Official cut off kahan aur kab milegi?",
        bullets: [
          "CBT-1 result ke saath har RRB apni official website par cut off ki PDF jaari karta hai — zone-wise, post-wise aur category-wise.",
          "Result ke baad apna scorecard dekhne ke liye RRB ki website par registration number aur date of birth se login karna hota hai.",
          "Answer key pehle aati hai — us par objection (aapatti) darj karne ka mauka bhi milta hai, isliye apne answers zaroor milao.",
          "Kisi bhi 'leaked cut off' ya paid prediction par bharosa mat karo — sirf RRB ki official website ka data hi sahi hota hai."
        ]
      },
      {
        heading: "Cut off clear karne ke liye kitna score target rakhein?",
        paragraphs: [
          "Safe rehne ke liye practice tests me 75+ marks ka target rakho — ye zyadatar zones ki expected range se upar hai. Lekin sirf marks nahi, accuracy bhi matter karti hai: -1/3 negative marking ki wajah se andhadhund guess karne wale students achhe raw attempts ke baad bhi cut off se neeche reh jaate hain.",
          "Roz ka Daily Quiz aur hafte me ek Full Mock Test (asli 90-minute pattern par) dene se aapko apna real level pata chalta rahega. Neeche diye gaye sample MCQs se abhi practice shuru karo."
        ]
      }
    ]
  },
  "maths-tricks-for-rrb": {
    path: "/maths-tricks-for-rrb", badge: "Maths Tricks • Fast Calculation",
    h1: "Maths Tricks for RRB NTPC — Fast Shortcut Methods",
    seoTitle: "Maths Tricks for RRB NTPC — Fast Shortcuts | Exam Practice",
    seoDescription: "Learn fast Maths tricks for RRB NTPC: percentage fractions, LCM time-work, 5/18 speed rule and SI formula, with free Hindi + English MCQ practice.",
    intro: "RRB NTPC Maths me 30 sawaal aur samay kam hota hai. Ye page sabse kaam ki shortcut tricks ek jagah deta hai — percentage fraction table, Time & Work LCM method, speed ka 5/18 rule aur interest formula — phir turant free practice se trick pakki karo.",
    examSlug: "rrb-ntpc-cbt-1", subjectSlugs: ["mathematics"], shortcutGroupId: "mathematics",
    primaryCta: { label: "Practice Maths MCQs", to: "/practice/session?subject=mathematics" },
    secondaryCta: { label: "Start Timed Maths Test", to: "/test?mode=random&subject=mathematics&count=15&minutes=15&shuffle=1&neg=1" },
    patternStats: [{label:"NTPC Maths",value:"30 Questions"},{label:"Languages",value:"Hindi + English"},{label:"Method",value:"Shortcut Tricks"},{label:"Cost",value:"100% Free"}],
    infoSections: [
      {heading:"Sabse kaam ki 4 Maths tricks", paragraphs:["Percentage me fraction table yaad rakho: 1/8 = 12.5%, 1/6 = 16.66%, 1/7 = 14.28%, 3/8 = 37.5%. Isse Profit-Loss aur Discount ke sawaal bina lambi calculation ke bante hain. Time & Work me dono ke samay ka LCM total work maano, phir har ek ki ek din ki efficiency nikaalo — jod-ghata karke jawab seconds me milta hai.","Speed ke sawaalon me km/hr ko m/s me badalne ke liye 5/18 se guna karo aur ulta karne ke liye 18/5 se. Train-platform wale sawaal me doori hamesha train ki lambai + platform ki lambai hoti hai. Simple Interest ka ek hi formula hai SI = PRT/100; rate mahine me diya ho to pehle saal me badlo, yahi sabse aam trap hai."],
       bullets:["Percentage: fraction table (1/8=12.5%, 3/8=37.5%)","Time & Work: LCM = total work method","Speed: km/hr × 5/18 = m/s","Interest: SI = PRT/100, rate hamesha saal me"]},
      {heading:"Trick seekhne ke baad practice kyun zaroori hai?", paragraphs:["Trick padhne se yaad nahi hoti, 15-20 sawaal usi trick se lagane se hoti hai. Pehle topic-wise practice karo, phir timed test me dekho ki samay bacha ya nahi. Galti ho to solution padho aur wahi topic dobara karo. Roz ka Daily Quiz aur hafte ka ek full mock speed ko exam level tak le jata hai."]}
    ],
    faqs: [{q:"RRB NTPC Maths me kitne sawaal aate hain?",a:"CBT-1 me Maths ke 30 sawaal hote hain, kul 100 sawaal 90 minute me."},{q:"Sabse pehle kaunsi trick seekhein?",a:"Percentage fraction table aur Time & Work LCM method — ye dono sabse zyada repeat hote hain."},{q:"Kya practice free hai?",a:"Haan, topic-wise practice, timed test aur daily quiz bilkul free hain, Hindi + English me."}]
  },
  "ssc-cgl-mock-test": {
    path: "/ssc-cgl-mock-test", badge: "SSC CGL • Tier-1 Practice",
    h1: "SSC CGL Free Mock Test — Tier-1 Practice",
    seoTitle: "SSC CGL Mock Test Free — Tier-1 Practice | Exam Practice",
    seoDescription: "Free SSC CGL Tier-1 mock test practice with Maths, Reasoning, English and GK MCQs, solutions and analytics in Hindi + English.",
    intro: "SSC CGL Tier-1 ki taiyaari ke liye Maths, Reasoning, English aur General Awareness ki practice ek jagah. Timer ke saath mock do, solution padho aur apni kamzori sudhaaro — bilkul free. Pattern hamesha latest official SSC notification se confirm karein.",
    examSlug: "ssc-cgl", subjectSlugs: ["mathematics","reasoning","general-awareness","english"], shortcutGroupId: "mathematics",
    primaryCta: { label: "Start SSC CGL Practice", to: "/mock-tests?exam=ssc-cgl" },
    secondaryCta: { label: "Roz ka Daily Quiz", to: "/daily-quiz" },
    patternStats: [{label:"Sections",value:"Maths • Reasoning • English • GK"},{label:"Languages",value:"Hindi + English"},{label:"Method",value:"Mock + Solutions"},{label:"Cost",value:"100% Free"}],
    infoSections: [
      {heading:"SSC CGL ki taiyaari kaise karein?", paragraphs:["SSC CGL me Maths aur Reasoning speed ka khel hai, English me grammar aur vocabulary roz ki practice maangti hai, aur GK me History, Polity aur Science ke repeat topics marks dete hain. Roz chaaron section ko thoda-thoda samay do, hafte me ek full mock timer laga kar do, aur galtiyon ka solution zaroor padho — bina analysis ke mock ka fayda aadha reh jata hai.","Exam Practice par wahi topics milte hain jo RRB aur SSC dono me repeat hote hain — Percentage, Profit-Loss, Coding-Decoding, Number Series, Polity aur History. Isliye ek taiyaari do exam me kaam aati hai."]}
    ],
    faqs: [{q:"Kya SSC CGL mock test free hai?",a:"Haan, practice aur mock bilkul free hain, login ke bina bhi shuru kar sakte hain."},{q:"Kaunse subject ki practice milegi?",a:"Maths, Reasoning, English aur General Awareness — Hindi + English solutions ke saath."}]
  },
  "rrb-technician-mock-test": {
    path: "/rrb-technician-mock-test", badge: "RRB Technician • CBT Practice",
    h1: "RRB Technician Free Mock Test — CBT Practice",
    seoTitle: "RRB Technician Mock Test Free — CBT Practice | Exam Practice",
    seoDescription: "Free RRB Technician CBT mock test practice: Maths, Reasoning, General Science and GK MCQs with solutions in Hindi + English.",
    intro: "RRB Technician CBT ki taiyaari ke liye Maths, Reasoning, General Science aur General Awareness ki practice timer ke saath. Solution padhkar galti sudhaaro aur roz Daily Quiz se streak banao — bilkul free. Pattern latest official RRB notification se confirm karein.",
    examSlug: "rrb-technician", subjectSlugs: ["mathematics","reasoning","general-science","general-awareness"], shortcutGroupId: "reasoning",
    primaryCta: { label: "Start Technician Practice", to: "/mock-tests?exam=rrb-technician" },
    secondaryCta: { label: "Topic-Wise Practice", to: "/practice/topics" },
    patternStats: [{label:"Sections",value:"Maths • Reasoning • Science • GK"},{label:"Languages",value:"Hindi + English"},{label:"Method",value:"Mock + Solutions"},{label:"Cost",value:"100% Free"}],
    infoSections: [
      {heading:"RRB Technician me kya padhein?", paragraphs:["Technician CBT me Maths ke Percentage, Time & Work aur Number System, Reasoning ke Coding-Decoding aur Series, aur General Science ke Physics-Chemistry-Biology ke basic sawaal sabse zyada kaam aate hain. Pehle topic-wise practice se basics pakke karo, phir timer wala mock do taaki speed aur accuracy dono banein.","Roz 10 sawaal ka Daily Quiz aur hafte me ek full mock — ye chhota sa routine exam tak hazaaron sawaal ki practice karwa deta hai, bina bojh lage."]}
    ],
    faqs: [{q:"Kya RRB Technician mock free hai?",a:"Haan, bilkul free hai, Hindi + English me solution ke saath."},{q:"Sabse zyada marks kis se aayenge?",a:"Maths aur Reasoning ki speed plus General Science ke basics — teeno roz thoda-thoda karo."}]
  }
,
  "rrb-ntpc-undergraduate-mock-test": {
    path: "/rrb-ntpc-undergraduate-mock-test", badge: "NTPC Undergraduate • 12th Pass • CEN 07/2026",
    h1: "RRB NTPC Undergraduate Free Mock Test — CBT-1 Practice",
    seoTitle: "RRB NTPC Undergraduate Mock Test Free — CBT-1 Practice | Exam Practice",
    seoDescription: "Free RRB NTPC Undergraduate (12th pass) CBT-1 mock test: 100 questions, 90 minutes, GA 40, Maths 30, Reasoning 30, -1/3 marking, Hindi + English solutions.",
    intro: "RRB NTPC Undergraduate (12th pass) CBT-1 pattern: 100 sawaal, 90 minute — General Awareness 40, Mathematics 30, Reasoning 30, +1 sahi par aur -1/3 galat par. Timer ke saath full mock do, PYQ solve karo aur roz Daily Quiz se streak banao — bilkul free, Hindi + English me.",
    examSlug: "rrb-ntpc-cbt-1", subjectSlugs: ["general-awareness","mathematics","reasoning"], shortcutGroupId: "mathematics",
    primaryCta: { label: "Start Undergraduate Mock Test", to: "/mock-tests" },
    secondaryCta: { label: "Roz ka Daily Quiz", to: "/daily-quiz" },
    patternStats: [{label:"Total Questions",value:"100 MCQs"},{label:"Duration",value:"90 Mins"},{label:"Sections",value:"GA 40 • Math 30 • Reas 30"},{label:"Cost",value:"100% Free"}],
    infoSections: [
      {heading:"Undergraduate CBT-1 pattern aur taiyaari", paragraphs:["Undergraduate posts ke liye CBT-1 pattern Graduate jaisa hi hai, syllabus Class 12 level ka rehta hai aur topics wahi repeat hote hain jo pichhle papers me aaye hain. GA ke 40 sawaal sabse zyada marks dete hain, isliye History, Polity, Geography aur Science ki roz revision rakho.","Hafte me ek full mock timer laga kar do, galat sawaalon ka solution padho, phir wahi topic topic-wise practice me dobara karo. Yahi cycle score sabse tez badhati hai."], bullets:["General Awareness: 40 sawaal","Mathematics: 30 sawaal","Reasoning: 30 sawaal","Marking: +1 / -1/3, kul 90 minute"]}
    ],
    faqs: [{q:"RRB NTPC Undergraduate CBT-1 pattern kya hai?",a:"100 sawaal, 90 minute: GA 40, Maths 30, Reasoning 30, +1 sahi par aur -1/3 galat par."},{q:"Kya Undergraduate mock test free hai?",a:"Haan, full mock, practice sets aur daily quiz bilkul free hain, login ke bina bhi."},{q:"Undergraduate aur Graduate pattern me kya farak hai?",a:"CBT-1 pattern dono ka ek jaisa hai; farak posts, eligibility aur cut off ka hota hai."}]
  },
  "rrb-ntpc-exam-pattern": {
    path: "/rrb-ntpc-exam-pattern", badge: "CBT-1 & CBT-2 • Pattern • Marking",
    h1: "RRB NTPC Exam Pattern 2026 — CBT-1 & CBT-2",
    seoTitle: "RRB NTPC Exam Pattern 2026 — CBT-1 & CBT-2 Marks, Time | Exam Practice",
    seoDescription: "RRB NTPC exam pattern 2026: CBT-1 me 100 questions, 90 minutes, GA 40, Maths 30, Reasoning 30, +1/-1/3 marking; CBT-2 pattern aur free mock test practice.",
    intro: "RRB NTPC do CBT stages me hota hai. CBT-1: 100 sawaal, 90 minute (GA 40, Maths 30, Reasoning 30). CBT-2: 120 sawaal, 90 minute (GA 50, Maths 35, Reasoning 35). Dono me +1 sahi par, -1/3 galat par. Pattern hamesha latest official RRB notification se confirm karein.",
    examSlug: "rrb-ntpc-cbt-1", subjectSlugs: ["general-awareness","mathematics","reasoning"], shortcutGroupId: "reasoning",
    primaryCta: { label: "Free Full Mock Test Do", to: "/mock-tests" },
    secondaryCta: { label: "Syllabus Topics Dekho", to: "/rrb-ntpc-syllabus" },
    patternStats: [{label:"CBT-1",value:"100 Q • 90 Min"},{label:"CBT-2",value:"120 Q • 90 Min"},{label:"Marking",value:"+1 / -0.33"},{label:"Cost",value:"100% Free"}],
    infoSections: [
      {heading:"CBT-1 aur CBT-2 pattern samjho", paragraphs:["CBT-1 screening test hai — iske normalized marks par CBT-2 ki merit banti hai. Isliye pehle stage me speed ke saath accuracy bhi zaroori hai: andha guess -1/3 marking me score gira deta hai.","CBT-2 me GA ka weightage aur badh jata hai (50 sawaal), isliye current affairs aur static GK ki roz ki revision dono stages me kaam aati hai."], bullets:["CBT-1: GA 40, Maths 30, Reasoning 30 — 100 sawaal, 90 minute","CBT-2: GA 50, Maths 35, Reasoning 35 — 120 sawaal, 90 minute","Dono stages me negative marking -1/3"]}
    ],
    faqs: [{q:"RRB NTPC CBT-1 me kitne sawaal aur kitna samay hai?",a:"100 sawaal, 90 minute: GA 40, Maths 30, Reasoning 30."},{q:"RRB NTPC CBT-2 pattern kya hai?",a:"120 sawaal, 90 minute: GA 50, Maths 35, Reasoning 35."},{q:"Negative marking kitni hai?",a:"Dono stages me har galat jawab par 1/3 mark kat-ta hai."}]
  }

};
