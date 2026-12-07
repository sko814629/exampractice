/**
 * Metadata and educational content configuration for dedicated SEO landing pages:
 * /rrb-ntpc-mock-test, /maths-mcq-practice, /reasoning-mcq-practice, /gk-mcq-practice
 */

export const SEO_LANDING_PAGES = {
  "rrb-ntpc-mock-test": {
    path: "/rrb-ntpc-mock-test",
    badge: "Railway CBT-1 & CBT-2",
    h1: "Free RRB NTPC Mock Test & Bilingual Practice Sets",
    seoTitle: "Free RRB NTPC Mock Test & CBT-1 Practice",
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
    seoTitle: "RRB NTPC Previous Year Question Papers with Answers",
    seoDescription:
      "Solve real RRB NTPC previous year questions from 2016, 2021 and 2025 CBT-1 papers with answers and step-by-step explanations in Hindi and English. 100% free online practice.",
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
    ]
  },
  "rrb-ntpc-syllabus": {
    path: "/rrb-ntpc-syllabus",
    badge: "CEN 06/2026 & CEN 07/2026",
    h1: "RRB NTPC Syllabus 2026 \u2014 CBT-1 Subject-Wise Topics",
    seoTitle: "RRB NTPC Syllabus 2026 CBT-1 \u2014 Maths, Reasoning, GA Topics",
    seoDescription:
      "Complete RRB NTPC CBT-1 syllabus 2026: subject-wise topics for Mathematics (30), Reasoning (30) and General Awareness (40), exam pattern, marking scheme and free topic-wise practice.",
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
    ]
  },
  "profit-and-loss-mcq": {
    path: "/profit-and-loss-mcq",
    badge: "Maths \u2022 Most Repeated Topic",
    h1: "Profit and Loss MCQ Questions for RRB NTPC & SSC",
    seoTitle: "Profit and Loss MCQ Questions with Answers \u2014 RRB Practice",
    seoDescription:
      "Practice Profit and Loss MCQ questions with answers and shortcut tricks for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, free timed practice with full solutions.",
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
      "Practice Indian Polity MCQ questions with answers \u2014 Constitution articles, Fundamental Rights, President, Parliament and Judiciary \u2014 for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with full explanations.",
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
      "Practice Coding Decoding MCQ questions with answers and EJOTY shortcut tricks for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, free timed practice with full solutions.",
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
      "Practice Number Series MCQ questions with answers and pattern tricks \u2014 difference, square, cube and mixed series \u2014 for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with full solutions.",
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
      "Practice Number System MCQ questions with answers \u2014 divisibility rules, HCF-LCM, remainders and unit digit tricks \u2014 for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with full solutions.",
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
      "Practice Simple Interest and Compound Interest MCQ questions with answers and the SI = PRT/100 formula shortcut for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with full solutions.",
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
      "Practice Percentage MCQ questions with answers and fraction-table tricks for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, free timed practice with full solutions.",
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
      "Practice Time and Work MCQ questions with answers \u2014 LCM method, pipes and cisterns, efficiency questions \u2014 for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with full solutions.",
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
      "Practice Blood Relations MCQ questions with answers and family-tree method for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, free practice with full explanations.",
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
      "Practice Indian History MCQ questions with answers \u2014 ancient, medieval, freedom struggle and first-in-India facts \u2014 for RRB NTPC, Group D, ALP and SSC exams. Bilingual Hindi + English, 100% free with explanations.",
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
      "Free RRB Group D (Level-1) CBT mock test practice: 100 questions, 90 minutes \u2014 General Science 25, Maths 25, Reasoning 30, General Awareness 20. Bilingual Hindi + English with solutions and analytics.",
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
      "Free RRB ALP CBT-1 mock test practice: 75 questions, 60 minutes \u2014 Maths 20, Mental Ability 25, General Science 20, General Awareness 10. Bilingual Hindi + English with solutions and analytics.",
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
      "RRB NTPC Cut Off 2026: CBT-1 (UG & Graduate) expected cut off range, previous cycle trends, cut off decide karne wale factors aur normalization samjho — phir free Full Mock Test dekar apna score check karo. Hindi + English.",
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
  }

};
