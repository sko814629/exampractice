export const DEFAULT_EXAMS = [
  {
    slug: "rrb-ntpc-cbt-1",
    nameEn: "RRB NTPC CBT-1",
    nameHi: "आरआरबी एनटीपीसी सीबीटी-1",
    category: "Railway",
    durationMinutes: 90,
    totalQuestions: 100,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    description: "Screening CBT-1 test: 40 General Awareness, 30 Mathematics, 30 Reasoning."
  },
  {
    slug: "rrb-ntpc-cbt-2",
    nameEn: "RRB NTPC CBT-2",
    nameHi: "आरआरबी एनटीपीसी सीबीटी-2",
    category: "Railway",
    durationMinutes: 90,
    totalQuestions: 120,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    description: "Stage-2 CBT: 50 General Awareness, 35 Mathematics, 35 Reasoning."
  },
  {
    slug: "rrb-group-d",
    nameEn: "RRB Group D",
    nameHi: "आरआरबी ग्रुप डी",
    category: "Railway",
    durationMinutes: 90,
    totalQuestions: 100,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    description: "Level-1 Railway test covering General Science, Maths, Reasoning & GA."
  },
  {
    slug: "rrb-alp",
    nameEn: "RRB ALP",
    nameHi: "आरआरबी एएलपी",
    category: "Railway",
    durationMinutes: 60,
    totalQuestions: 75,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    description: "Assistant Loco Pilot CBT-1: Maths, Reasoning, General Science & Awareness."
  },
  {
    slug: "rrb-technician",
    nameEn: "RRB Technician",
    nameHi: "आरआरबी तकनीशियन",
    category: "Railway",
    durationMinutes: 90,
    totalQuestions: 100,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    description: "Technical & General CBT preparation with timed mock drills."
  },
  {
    slug: "ssc-cgl",
    nameEn: "SSC CGL",
    nameHi: "एसएससी सीजीएल",
    category: "SSC",
    durationMinutes: 60,
    totalQuestions: 100,
    positiveMarks: 2,
    negativeMarks: 0.5,
    description: "Tier-1 pattern: Quant, Reasoning, English & General Awareness."
  },
  {
    slug: "ssc-chsl",
    nameEn: "SSC CHSL",
    nameHi: "एसएससी सीएचएसएल",
    category: "SSC",
    durationMinutes: 60,
    totalQuestions: 100,
    positiveMarks: 2,
    negativeMarks: 0.5,
    description: "10+2 Combined Higher Secondary Level MCQ practice."
  },
  {
    slug: "banking-exams",
    nameEn: "Banking Exams",
    nameHi: "बैंकिंग परीक्षा (IBPS/SBI)",
    category: "Banking",
    durationMinutes: 60,
    totalQuestions: 100,
    positiveMarks: 1,
    negativeMarks: 0.25,
    description: "IBPS PO/Clerk & SBI Prelims speed-oriented practice."
  },
  {
    slug: "police-exams",
    nameEn: "Police Exams",
    nameHi: "पुलिस भर्ती परीक्षा",
    category: "State Police",
    durationMinutes: 120,
    totalQuestions: 150,
    positiveMarks: 2,
    negativeMarks: 0.5,
    description: "State Police Constable & SI GK, Maths & Reasoning prep."
  },
  {
    slug: "upsc-csat",
    nameEn: "UPSC",
    nameHi: "यूपीएससी प्रारंभिक",
    category: "UPSC",
    durationMinutes: 120,
    totalQuestions: 100,
    positiveMarks: 2,
    negativeMarks: 2 / 3,
    description: "Polity, History, Geography & Economy conceptual MCQs."
  }
];

export const DEFAULT_SUBJECTS = [
  { slug: "mathematics", nameEn: "Mathematics", nameHi: "गणित", color: "#1D4ED8" },
  { slug: "reasoning", nameEn: "Reasoning", nameHi: "तर्कशक्ति", color: "#7C3AED" },
  { slug: "general-awareness", nameEn: "General Awareness", nameHi: "सामान्य जागरूकता", color: "#0F766E" },
  { slug: "general-science", nameEn: "General Science", nameHi: "सामान्य विज्ञान", color: "#15803D" },
  { slug: "current-affairs", nameEn: "Current Affairs", nameHi: "करेंट अफेयर्स", color: "#D97706" },
  { slug: "english", nameEn: "English", nameHi: "अंग्रेजी", color: "#0284C7" },
  { slug: "computer-knowledge", nameEn: "Computer Knowledge", nameHi: "कंप्यूटर ज्ञान", color: "#4F46E5" }
];

export const DEFAULT_TOPICS = [
  { slug: "percentage", subjectSlug: "mathematics", nameEn: "Percentage", nameHi: "प्रतिशत" },
  { slug: "profit-and-loss", subjectSlug: "mathematics", nameEn: "Profit and Loss", nameHi: "लाभ और हानि" },
  { slug: "time-and-work", subjectSlug: "mathematics", nameEn: "Time and Work", nameHi: "समय और कार्य" },
  { slug: "ratio-and-proportion", subjectSlug: "mathematics", nameEn: "Ratio and Proportion", nameHi: "अनुपात और समानुपात" },
  { slug: "average", subjectSlug: "mathematics", nameEn: "Average", nameHi: "औसत" },
  { slug: "number-system", subjectSlug: "mathematics", nameEn: "Number System", nameHi: "संख्या पद्धति" },
  { slug: "simple-compound-interest", subjectSlug: "mathematics", nameEn: "Simple & Compound Interest", nameHi: "ब्याज" },
  { slug: "time-speed-distance", subjectSlug: "mathematics", nameEn: "Time, Speed & Distance", nameHi: "चाल, समय व दूरी" },
  { slug: "mensuration", subjectSlug: "mathematics", nameEn: "Mensuration & Geometry", nameHi: "क्षेत्रमिति" },
  { slug: "coding-and-decoding", subjectSlug: "reasoning", nameEn: "Coding and Decoding", nameHi: "कोडिंग-डिकोडिंग" },
  { slug: "blood-relations", subjectSlug: "reasoning", nameEn: "Blood Relations", nameHi: "रक्त संबंध" },
  { slug: "number-series", subjectSlug: "reasoning", nameEn: "Number Series", nameHi: "संख्या श्रृंखला" },
  { slug: "analogy", subjectSlug: "reasoning", nameEn: "Analogy", nameHi: "सादृश्यता" },
  { slug: "direction-sense", subjectSlug: "reasoning", nameEn: "Direction Sense", nameHi: "दिशा ज्ञान" },
  { slug: "syllogism", subjectSlug: "reasoning", nameEn: "Syllogism", nameHi: "न्याय निगमन" },
  { slug: "seating-arrangement", subjectSlug: "reasoning", nameEn: "Seating Arrangement", nameHi: "बैठक व्यवस्था" },
  { slug: "ranking-order", subjectSlug: "reasoning", nameEn: "Ranking & Order", nameHi: "क्रम व्यवस्था" },
  { slug: "calendar-clock", subjectSlug: "reasoning", nameEn: "Calendar & Clock", nameHi: "कैलेंडर व घड़ी" },
  { slug: "venn-diagram", subjectSlug: "reasoning", nameEn: "Venn Diagram", nameHi: "वेन आरेख" },
  { slug: "indian-history", subjectSlug: "general-awareness", nameEn: "Indian History", nameHi: "भारतीय इतिहास" },
  { slug: "geography", subjectSlug: "general-awareness", nameEn: "Geography", nameHi: "भूगोल" },
  { slug: "indian-polity", subjectSlug: "general-awareness", nameEn: "Indian Polity", nameHi: "भारतीय राजव्यवस्था" },
  { slug: "general-science", subjectSlug: "general-science", nameEn: "General Science", nameHi: "सामान्य विज्ञान" },
  { slug: "english-grammar", subjectSlug: "english", nameEn: "English Grammar & Vocab", nameHi: "अंग्रेजी व्याकरण और शब्दावली" },
  { slug: "computer-basics", subjectSlug: "computer-knowledge", nameEn: "Computer Basics", nameHi: "कंप्यूटर ज्ञान" }
];
