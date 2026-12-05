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
  }
};
