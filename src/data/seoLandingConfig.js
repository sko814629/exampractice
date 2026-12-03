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
  }
};
