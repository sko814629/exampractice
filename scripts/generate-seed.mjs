import fs from "node:fs";
import path from "node:path";
import { validateQuestionCollection } from "../src/utils/quizEngine.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "legacyQuestions.json"), "utf8"));

const check = validateQuestionCollection(data.questions);
if (!check.valid) {
  console.error("Validation failed:", check.errors);
  process.exit(1);
}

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

for (const s of data.sets) {
  sqlLines.push(
    `insert into public.question_sets (legacy_set_number, exam_id, set_type, title_en, subtitle, duration_minutes, positive_marks, negative_marks, source_verified, is_active) ` +
    `select ${s.legacySetNumber}, id, 'practice', ${sqlStr(s.title)}, ${sqlStr(s.subtitle)}, ${s.durationMinutes}, 1.00, 0.3333, false, true from public.exams where slug = 'rrb-ntpc-cbt-1' ` +
    `on conflict (legacy_set_number) do nothing;`
  );
}
sqlLines.push("");

for (const q of data.questions) {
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

console.log(`Generated seed for ${data.sets.length} sets and ${data.questions.length} questions.`);
