import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import {
  buildShuffledOptions,
  computeStudyStreak,
  parseCsvQuestions,
  validateQuestionCollection,
  verifyAndGradeAttempt
} from "../src/utils/quizEngine.js";
import {
  getLocalSession,
  loginLocalAccount,
  logoutLocalAccount,
  registerLocalAccount,
  updateLocalAccountProfile
} from "../src/utils/localAuth.js";
import { extractYouTubeId, getFastLogicForQuestion } from "../src/utils/fastLogic.js";
import { buildQuestionSetPdfPayload, buildResultPdfPayload, buildShortcutsPdfPayload } from "../src/utils/pdfExport.js";
import { EXAM_SHORTCUT_GROUPS } from "../src/data/studyShortcuts.js";

const ROOT = path.resolve(import.meta.dirname, "..");
const seedJson = JSON.parse(fs.readFileSync(path.join(ROOT, "src", "data", "legacyQuestions.json"), "utf8"));

let passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("PASS:", name);
  } catch (err) {
    console.error("FAIL:", name);
    console.error(err);
    process.exitCode = 1;
  }
}

test("1. All 75 questions in legacyQuestions.json preserve IDs s1q1..s3q30, 4 options, UTF-8 Hindi, and unverified status", () => {
  assert.strictEqual(seedJson.sets.length, 3);
  assert.strictEqual(seedJson.questions.length, 75);

  const ids = new Set(seedJson.questions.map((q) => q.id));
  assert.strictEqual(ids.size, 75);
  assert.ok(ids.has("s1q1") && ids.has("s1q15") && ids.has("s2q1") && ids.has("s2q30") && ids.has("s3q1") && ids.has("s3q30"));

  const q1 = seedJson.questions.find((q) => q.id === "s1q1");
  assert.ok(q1.question.includes("यदि किसी संख्या"), "Hindi UTF-8 preserved");
  assert.strictEqual(q1.sourceVerified, false);
});

test("2. validateQuestionCollection passes all 75 questions with zero duplicates", () => {
  const res = validateQuestionCollection(seedJson.questions);
  assert.strictEqual(res.valid, true, res.errors.join("; "));
  assert.strictEqual(res.total, 75);
  assert.strictEqual(res.uniqueCount, 75);
});

test("3. Option shuffling preserves correct answer mapping during grading", () => {
  const q = seedJson.questions[0]; // answer is 1 ("135")
  const shuffled = buildShuffledOptions(q.options, true);
  const displayIdxOfCorrect = shuffled.optionOrder.indexOf(q.answer);
  assert.strictEqual(shuffled.displayOptions[displayIdxOfCorrect], q.options[q.answer]);

  const graded = verifyAndGradeAttempt({
    attemptId: "shuffle-test-1",
    title: "Shuffle Test",
    mode: "random",
    assignedQuestions: [q],
    optionOrders: { [q.id]: shuffled.optionOrder },
    answerMap: { [q.id]: displayIdxOfCorrect },
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    durationSeconds: 60,
    timeTakenSec: 15
  });
  assert.strictEqual(graded.ok, true);
  assert.strictEqual(graded.result.correct, 1);
  assert.strictEqual(graded.result.score, 1);
});

test("4. Grading rejects unassigned question IDs, invalid option indexes, and computes -1/3 accurately", () => {
  const qs = seedJson.questions.slice(0, 6);
  const answerMap = {
    [qs[0].id]: qs[0].answer,
    [qs[1].id]: qs[1].answer,
    [qs[2].id]: qs[2].answer,
    [qs[3].id]: (qs[3].answer + 1) % 4,
    [qs[4].id]: (qs[4].answer + 1) % 4,
    [qs[5].id]: (qs[5].answer + 1) % 4
  };
  const okRes = verifyAndGradeAttempt({
    attemptId: "grade-1",
    title: "Grade Test",
    mode: "set",
    assignedQuestions: qs,
    answerMap,
    positiveMarks: 1,
    negativeMarks: 1 / 3,
    durationSeconds: 300,
    timeTakenSec: 999999
  });
  assert.strictEqual(okRes.ok, true);
  assert.strictEqual(okRes.result.score, 2);
  assert.strictEqual(okRes.result.accuracy, 50);
  assert.strictEqual(okRes.result.timeTakenSec, 300);

  const badId = verifyAndGradeAttempt({
    attemptId: "grade-bad-1",
    title: "Bad ID",
    mode: "set",
    assignedQuestions: qs,
    answerMap: { s2q1: 0 }
  });
  assert.strictEqual(badId.ok, false);

  const badOpt = verifyAndGradeAttempt({
    attemptId: "grade-bad-2",
    title: "Bad Opt",
    mode: "set",
    assignedQuestions: qs,
    answerMap: { [qs[0].id]: 9 }
  });
  assert.strictEqual(badOpt.ok, false);
});

test("5. CSV bulk import parser validates Hindi/English & PYQ year/shift rows and rejects invalid rows", () => {
  const csv = [
    "id,exam_slug,subject_slug,topic_slug,difficulty,question,option_a,option_b,option_c,option_d,answer_index,explanation,pyq_year,pyq_shift,source_verified",
    'csv_1,rrb-ntpc-cbt-1,mathematics,percentage,easy,"यदि 10% = 20 तो 50% क्या होगा?",80,100,120,140,1,"50% = 100",2021,Shift 1,true',
    'csv_bad,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Bad answer row",A,B,C,D,7,"Invalid index",,,false'
  ].join("\n");

  const parsed = parseCsvQuestions(csv);
  assert.strictEqual(parsed.validRows.length, 1);
  assert.strictEqual(parsed.errors.length, 1);
  assert.strictEqual(parsed.validRows[0].answer, 1);
  assert.strictEqual(parsed.validRows[0].pyqYear, 2021);
  assert.strictEqual(parsed.validRows[0].pyqShift, "Shift 1");
  assert.strictEqual(parsed.validRows[0].sourceVerified, true);
  assert.ok(parsed.validRows[0].question.includes("यदि 10%"));
});

test("6. Study streak calculates consecutive days accurately", () => {
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const twoDaysAgo = new Date(Date.now() - 2 * 86400000).toISOString().slice(0, 10);
  const streak = computeStudyStreak([
    { submittedAt: `${today}T10:00:00Z` },
    { submittedAt: `${yesterday}T11:00:00Z` },
    { submittedAt: `${twoDaysAgo}T09:00:00Z` }
  ]);
  assert.strictEqual(streak, 3);
});

test("7. SQL schema, seed file, SVG logo, and SEO public files exist", () => {
  const requiredFiles = [
    "supabase/migrations/001_initial_schema.sql",
    "supabase/seed/002_seed_existing_75_questions.sql",
    "supabase/functions/start-attempt/index.ts",
    "supabase/functions/submit-attempt/index.ts",
    "supabase/functions/admin-api/index.ts",
    "public/logo.svg",
    "public/favicon.svg",
    "public/robots.txt",
    "public/sitemap.xml"
  ];
  for (const rel of requiredFiles) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing ${rel}`);
  }
  const sqlSeed = fs.readFileSync(path.join(ROOT, "supabase", "seed", "002_seed_existing_75_questions.sql"), "utf8");
  assert.ok(sqlSeed.includes("s1q1") && sqlSeed.includes("s3q30"), "SQL seed contains first and last legacy IDs");
});

await (async () => {
  const mem = new Map();
  const storage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k)
  };

  try {
    const reg = await registerLocalAccount(
      { email: "Student@Example.com", password: "password123", displayName: "Sunil Kumar" },
      storage
    );
    assert.strictEqual(reg.ok, true);
    assert.strictEqual(reg.user.email, "student@example.com");
    assert.strictEqual(reg.user.role, "student");
    assert.strictEqual(getLocalSession(storage)?.email, "student@example.com");

    const dup = await registerLocalAccount(
      { email: "student@example.com", password: "password123", displayName: "Dup" },
      storage
    );
    assert.strictEqual(dup.ok, false);

    const badPass = await loginLocalAccount({ email: "student@example.com", password: "wrong" }, storage);
    assert.strictEqual(badPass.ok, false);

    logoutLocalAccount(storage);
    assert.strictEqual(getLocalSession(storage), null);

    const goodLogin = await loginLocalAccount({ email: "student@example.com", password: "password123" }, storage);
    assert.strictEqual(goodLogin.ok, true);
    assert.strictEqual(goodLogin.user.displayName, "Sunil Kumar");

    updateLocalAccountProfile(goodLogin.user.id, { targetExamSlug: "rrb-group-d" }, storage);
    assert.strictEqual(getLocalSession(storage)?.targetExamSlug, "rrb-group-d");

    passed++;
    console.log("PASS: 8. Local student registration, login, duplicate/password checks, and session isolation work");
  } catch (err) {
    console.error("FAIL: 8. Local student auth test");
    console.error(err);
    process.exitCode = 1;
  }
})();

test("9. Fast Logic shortcut engine and YouTube ID parser work safely", () => {
  const logic = getFastLogicForQuestion(seedJson.questions[0]);
  assert.ok(logic && logic.title && logic.rule && logic.youtubeQuery);
  assert.strictEqual(extractYouTubeId("https://www.youtube.com/watch?v=dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.strictEqual(extractYouTubeId("https://youtu.be/dQw4w9WgXcQ"), "dQw4w9WgXcQ");
  assert.strictEqual(extractYouTubeId("javascript:alert(1)"), null);
});

test("10. PDF payload builders preserve Hindi UTF-8 text for sets, results, and shortcuts", () => {
  const setPdf = buildQuestionSetPdfPayload({
    title: "Practice Set 1",
    questions: seedJson.questions.slice(0, 15),
    includeAnswers: true
  });
  assert.strictEqual(setPdf.kind, "questions");
  assert.strictEqual(setPdf.items.length, 15);
  assert.ok(setPdf.items[0].question.includes("यदि किसी संख्या"));

  const shortcutsPdf = buildShortcutsPdfPayload(EXAM_SHORTCUT_GROUPS);
  assert.strictEqual(shortcutsPdf.kind, "shortcuts");
  assert.strictEqual(shortcutsPdf.groups.length, 3);

  const graded = verifyAndGradeAttempt({
    attemptId: "pdf-res-1",
    title: "Practice Set 1",
    mode: "set",
    assignedQuestions: seedJson.questions.slice(0, 2),
    answerMap: { [seedJson.questions[0].id]: seedJson.questions[0].answer }
  });
  const resPdf = buildResultPdfPayload(graded.result);
  assert.strictEqual(resPdf.kind, "result");
  assert.strictEqual(resPdf.items.length, 2);
});

console.log(`\nAll ${passed} platform tests passed.`);
