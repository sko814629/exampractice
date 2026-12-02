import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(import.meta.dirname, "..");

const valCtx = {};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "validator.js"), "utf8"), valCtx);
const validator = valCtx.RRBValidator;

const code = fs.readFileSync(path.join(ROOT, "js", "questions.js"), "utf8");
const ctx = { window: {} };
vm.runInNewContext(code, ctx);
const sets = ctx.window.RRB_PRACTICE_SETS;

const check = validator.validateQuestionBank(sets);
if (!check.valid) {
  console.error("Validation failed:", check.errors);
  process.exit(1);
}

const TOPIC_MAP = {
  s1q1: ["mathematics", "percentage", "easy"],
  s1q2: ["mathematics", "time-speed-distance", "easy"],
  s1q3: ["mathematics", "time-and-work", "easy"],
  s1q4: ["mathematics", "profit-and-loss", "easy"],
  s1q5: ["mathematics", "ratio-and-proportion", "easy"],
  s1q6: ["reasoning", "number-series", "easy"],
  s1q7: ["reasoning", "coding-and-decoding", "easy"],
  s1q8: ["reasoning", "analogy", "easy"],
  s1q9: ["reasoning", "direction-sense", "easy"],
  s1q10: ["reasoning", "blood-relations", "easy"],
  s1q11: ["general-awareness", "indian-history", "easy"],
  s1q12: ["general-awareness", "indian-polity", "easy"],
  s1q13: ["general-science", "general-science", "easy"],
  s1q14: ["general-awareness", "geography", "easy"],
  s1q15: ["general-awareness", "indian-history", "easy"],

  s2q1: ["mathematics", "number-system", "medium"],
  s2q2: ["mathematics", "number-system", "medium"],
  s2q3: ["mathematics", "average", "medium"],
  s2q4: ["mathematics", "simple-compound-interest", "medium"],
  s2q5: ["mathematics", "simple-compound-interest", "medium"],
  s2q6: ["mathematics", "mensuration", "medium"],
  s2q7: ["mathematics", "ratio-and-proportion", "medium"],
  s2q8: ["mathematics", "time-and-work", "medium"],
  s2q9: ["mathematics", "ratio-and-proportion", "medium"],
  s2q10: ["mathematics", "mensuration", "medium"],
  s2q11: ["reasoning", "number-series", "medium"],
  s2q12: ["reasoning", "analogy", "medium"],
  s2q13: ["reasoning", "coding-and-decoding", "medium"],
  s2q14: ["reasoning", "syllogism", "medium"],
  s2q15: ["reasoning", "ranking-order", "medium"],
  s2q16: ["reasoning", "calendar-clock", "medium"],
  s2q17: ["reasoning", "analogy", "medium"],
  s2q18: ["reasoning", "number-series", "medium"],
  s2q19: ["reasoning", "coding-and-decoding", "medium"],
  s2q20: ["reasoning", "venn-diagram", "medium"],
  s2q21: ["general-science", "general-science", "medium"],
  s2q22: ["general-science", "general-science", "medium"],
  s2q23: ["general-science", "general-science", "medium"],
  s2q24: ["general-awareness", "indian-history", "medium"],
  s2q25: ["general-awareness", "geography", "medium"],
  s2q26: ["general-awareness", "indian-polity", "medium"],
  s2q27: ["general-awareness", "indian-polity", "medium"],
  s2q28: ["computer-knowledge", "computer-basics", "medium"],
  s2q29: ["general-awareness", "indian-history", "medium"],
  s2q30: ["general-awareness", "geography", "medium"],

  s3q1: ["mathematics", "number-system", "medium"],
  s3q2: ["mathematics", "profit-and-loss", "medium"],
  s3q3: ["mathematics", "ratio-and-proportion", "hard"],
  s3q4: ["mathematics", "time-speed-distance", "medium"],
  s3q5: ["mathematics", "time-and-work", "medium"],
  s3q6: ["mathematics", "average", "easy"],
  s3q7: ["mathematics", "mensuration", "medium"],
  s3q8: ["mathematics", "number-system", "hard"],
  s3q9: ["mathematics", "percentage", "medium"],
  s3q10: ["mathematics", "simple-compound-interest", "hard"],
  s3q11: ["reasoning", "analogy", "medium"],
  s3q12: ["reasoning", "number-series", "easy"],
  s3q13: ["reasoning", "coding-and-decoding", "medium"],
  s3q14: ["reasoning", "direction-sense", "medium"],
  s3q15: ["reasoning", "seating-arrangement", "hard"],
  s3q16: ["reasoning", "analogy", "easy"],
  s3q17: ["reasoning", "coding-and-decoding", "medium"],
  s3q18: ["reasoning", "blood-relations", "medium"],
  s3q19: ["reasoning", "coding-and-decoding", "medium"],
  s3q20: ["reasoning", "syllogism", "medium"],
  s3q21: ["general-awareness", "geography", "medium"],
  s3q22: ["general-science", "general-science", "medium"],
  s3q23: ["general-awareness", "indian-polity", "medium"],
  s3q24: ["general-awareness", "geography", "medium"],
  s3q25: ["general-awareness", "indian-history", "easy"],
  s3q26: ["general-science", "general-science", "medium"],
  s3q27: ["general-awareness", "indian-polity", "medium"],
  s3q28: ["general-science", "general-science", "medium"],
  s3q29: ["general-awareness", "geography", "easy"],
  s3q30: ["general-awareness", "indian-history", "medium"]
};

const exportedSets = [];
const exportedQuestions = [];

for (const key of Object.keys(sets)) {
  const s = sets[key];
  exportedSets.push({
    legacySetNumber: s.id,
    slug: `rrb-ntpc-practice-set-${s.id}`,
    examSlug: "rrb-ntpc-cbt-1",
    setType: "practice",
    title: s.title,
    subtitle: s.subtitle,
    description: s.description,
    durationMinutes: s.durationMinutes,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    questionIds: s.questions.map((q) => q.id)
  });

  s.questions.forEach((q, idx) => {
    const [subjectSlug, topicSlug, difficulty] = TOPIC_MAP[q.id] || ["general-awareness", "indian-history", "medium"];
    exportedQuestions.push({
      id: q.id,
      setNumber: s.id,
      displayOrder: idx + 1,
      examSlug: "rrb-ntpc-cbt-1",
      legacySubject: q.subject,
      subjectSlug,
      topicSlug,
      difficulty,
      question: q.question,
      options: q.options,
      answer: q.answer,
      explanation: q.explanation,
      sourceType: "unverified",
      sourceVerified: false,
      isPublished: true
    });
  });
}

fs.mkdirSync(path.join(ROOT, "src", "data"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "src", "data", "legacyQuestions.json"),
  JSON.stringify({ sets: exportedSets, questions: exportedQuestions }, null, 2),
  "utf8"
);

function sqlStr(str) {
  return "'" + String(str ?? "").replace(/'/g, "''") + "'";
}

const sqlLines = [
  "-- Auto-generated seed for existing 75 RRB Practice Set questions",
  "-- Preserves all 75 IDs (s1q1..s3q30), 4 options, answers, explanations, and UTF-8 Hindi text.",
  "-- Unverified practice source marked explicitly (source_verified = false).",
  "",
  "begin;",
  "",
  "-- Exams",
  "insert into public.exams (slug, name_en, name_hi, category, default_duration_min, total_questions, positive_marks, negative_marks, sort_order) values",
  "  ('rrb-ntpc-cbt-1', 'RRB NTPC CBT-1', 'आरआरबी एनटीपीसी सीबीटी-1', 'Railway', 90, 100, 1.00, 0.3333, 1),",
  "  ('rrb-ntpc-cbt-2', 'RRB NTPC CBT-2', 'आरआरबी एनटीपीसी सीबीटी-2', 'Railway', 90, 120, 1.00, 0.3333, 2),",
  "  ('rrb-group-d', 'RRB Group D', 'आरआरबी ग्रुप डी', 'Railway', 90, 100, 1.00, 0.3333, 3),",
  "  ('rrb-alp', 'RRB ALP', 'आरआरबी एएलपी', 'Railway', 60, 75, 1.00, 0.3333, 4),",
  "  ('rrb-technician', 'RRB Technician', 'आरआरबी तकनीशियन', 'Railway', 90, 100, 1.00, 0.3333, 5),",
  "  ('ssc-cgl', 'SSC CGL', 'एसएससी सीजीएल', 'SSC', 60, 100, 2.00, 0.5000, 6),",
  "  ('ssc-chsl', 'SSC CHSL', 'एसएससी सीएचएसएल', 'SSC', 60, 100, 2.00, 0.5000, 7),",
  "  ('banking-exams', 'Banking Exams (IBPS/SBI)', 'बैंकिंग परीक्षा', 'Banking', 60, 100, 1.00, 0.2500, 8),",
  "  ('police-exams', 'Police Constable & SI', 'पुलिस परीक्षा', 'State Police', 120, 150, 2.00, 0.5000, 9),",
  "  ('upsc-csat', 'UPSC Prelims (GS + CSAT)', 'यूपीएससी प्रारंभिक परीक्षा', 'UPSC', 120, 100, 2.00, 0.6667, 10)",
  "on conflict (slug) do nothing;",
  "",
  "-- Subjects",
  "insert into public.subjects (slug, name_en, name_hi, sort_order) values",
  "  ('mathematics', 'Mathematics', 'गणित', 1),",
  "  ('reasoning', 'Reasoning', 'तर्कशक्ति', 2),",
  "  ('general-awareness', 'General Awareness', 'सामान्य जागरूकता', 3),",
  "  ('general-science', 'General Science', 'सामान्य विज्ञान', 4),",
  "  ('current-affairs', 'Current Affairs', 'करेंट अफेयर्स', 5),",
  "  ('english', 'English', 'अंग्रेजी', 6),",
  "  ('computer-knowledge', 'Computer Knowledge', 'कंप्यूटर ज्ञान', 7)",
  "on conflict (slug) do nothing;",
  ""
];

const topicSeed = [
  ["mathematics", "percentage", "Percentage", "प्रतिशत"],
  ["mathematics", "profit-and-loss", "Profit and Loss", "लाभ और हानि"],
  ["mathematics", "time-and-work", "Time and Work", "समय और कार्य"],
  ["mathematics", "ratio-and-proportion", "Ratio and Proportion", "अनुपात और समानुपात"],
  ["mathematics", "average", "Average", "औसत"],
  ["mathematics", "number-system", "Number System", "संख्या पद्धति"],
  ["mathematics", "simple-compound-interest", "Simple & Compound Interest", "साधारण व चक्रवृद्धि ब्याज"],
  ["mathematics", "time-speed-distance", "Time, Speed & Distance", "चाल, समय और दूरी"],
  ["mathematics", "mensuration", "Mensuration & Geometry", "क्षेत्रमिति व ज्यामिति"],
  ["reasoning", "coding-and-decoding", "Coding and Decoding", "कोडिंग-डिकोडिंग"],
  ["reasoning", "blood-relations", "Blood Relations", "रक्त संबंध"],
  ["reasoning", "number-series", "Number Series", "संख्या श्रृंखला"],
  ["reasoning", "analogy", "Analogy", "सादृश्यता"],
  ["reasoning", "direction-sense", "Direction Sense", "दिशा ज्ञान"],
  ["reasoning", "syllogism", "Syllogism", "न्याय निगमन"],
  ["reasoning", "seating-arrangement", "Seating Arrangement", "बैठक व्यवस्था"],
  ["reasoning", "ranking-order", "Ranking & Order", "क्रम व्यवस्था"],
  ["reasoning", "calendar-clock", "Calendar & Clock", "कैलेंडर व घड़ी"],
  ["reasoning", "venn-diagram", "Venn Diagram", "वेन आरेख"],
  ["general-awareness", "indian-history", "Indian History", "भारतीय इतिहास"],
  ["general-awareness", "geography", "Geography", "भूगोल"],
  ["general-awareness", "indian-polity", "Indian Polity", "भारतीय राजव्यवस्था"],
  ["general-science", "general-science", "General Science", "सामान्य विज्ञान"],
  ["computer-knowledge", "computer-basics", "Computer Basics", "कंप्यूटर आधारभूत ज्ञान"]
];

for (const [subSlug, slug, en, hi] of topicSeed) {
  sqlLines.push(
    `insert into public.topics (subject_id, slug, name_en, name_hi) select id, ${sqlStr(slug)}, ${sqlStr(en)}, ${sqlStr(hi)} from public.subjects where slug = ${sqlStr(subSlug)} on conflict (slug) do nothing;`
  );
}
sqlLines.push("");

for (const s of exportedSets) {
  sqlLines.push(
    `insert into public.question_sets (legacy_set_number, exam_id, set_type, title_en, subtitle, duration_minutes, positive_marks, negative_marks, source_verified, is_active) ` +
    `select ${s.legacySetNumber}, id, 'practice', ${sqlStr(s.title)}, ${sqlStr(s.subtitle)}, ${s.durationMinutes}, 1.00, 0.3333, false, true from public.exams where slug = 'rrb-ntpc-cbt-1' ` +
    `on conflict (legacy_set_number) do nothing;`
  );
}
sqlLines.push("");

for (const q of exportedQuestions) {
  sqlLines.push(
    `with q_ins as (` +
    ` insert into public.questions (legacy_id, exam_id, subject_id, topic_id, difficulty, question_en, question_hi, source_type, source_verified, is_published)` +
    ` select ${sqlStr(q.id)}, e.id, s.id, t.id, ${sqlStr(q.difficulty)}, ${sqlStr(q.question)}, ${sqlStr(q.question)}, 'unverified', false, true` +
    ` from public.exams e, public.subjects s, public.topics t` +
    ` where e.slug = ${sqlStr(q.examSlug)} and s.slug = ${sqlStr(q.subjectSlug)} and t.slug = ${sqlStr(q.topicSlug)}` +
    ` on conflict (legacy_id) do update set difficulty = excluded.difficulty` +
    ` returning id` +
    `), opt_del as (` +
    ` delete from public.options where question_id in (select id from q_ins)` +
    `), opt_ins as (` +
    ` insert into public.options (question_id, option_index, option_en, option_hi)` +
    ` select id, idx, val, val from q_ins, unnest(array[${q.options.map(sqlStr).join(",")}]) with ordinality as u(val, ord) cross join lateral (select (ord - 1)::smallint as idx) x` +
    `), ans_ins as (` +
    ` insert into public.question_answers (question_id, correct_index) select id, ${q.answer} from q_ins on conflict (question_id) do update set correct_index = excluded.correct_index` +
    `), exp_ins as (` +
    ` insert into public.question_explanations (question_id, explanation_en, explanation_hi) select id, ${sqlStr(q.explanation)}, ${sqlStr(q.explanation)} from q_ins on conflict (question_id) do update set explanation_en = excluded.explanation_en` +
    `)` +
    ` insert into public.question_set_items (question_set_id, question_id, display_order)` +
    ` select qs.id, q_ins.id, ${q.displayOrder} from q_ins, public.question_sets qs where qs.legacy_set_number = ${q.setNumber}` +
    ` on conflict (question_set_id, question_id) do nothing;`
  );
}

sqlLines.push("", "commit;");

fs.mkdirSync(path.join(ROOT, "supabase", "seed"), { recursive: true });
fs.writeFileSync(
  path.join(ROOT, "supabase", "seed", "002_seed_existing_75_questions.sql"),
  sqlLines.join("\n"),
  "utf8"
);

console.log(`Generated seed for ${exportedSets.length} sets and ${exportedQuestions.length} questions.`);
