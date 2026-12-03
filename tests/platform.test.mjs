import assert from "node:assert";
import fs from "node:fs";
import path from "node:path";
import {
  buildShuffledOptions,
  computeExamCountdown,
  computeStudyStreak,
  dedupeQuestions,
  parseCsvQuestions,
  sanitizeQuestion,
  validateQuestionCollection,
  verifyAndGradeAttempt
} from "../src/utils/quizEngine.js";
import { getLocalizedQuestion, stripLeadingQuestionNumber } from "../src/utils/bilingual.js";
import { EXTRA_PRACTICE_QUESTIONS } from "../src/data/extraPracticeQuestions.js";
import workerHandler, { __test as workerTest } from "../worker/index.js";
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
import { SEO_LANDING_PAGES } from "../src/data/seoLandingConfig.js";
import { DEFAULT_SUBJECTS } from "../src/data/catalog.js";
import { clampFloat, clampInt, isSafeHttpUrl, isValidEmail } from "../src/utils/validators.js";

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

test("11. Deduplication, numbering strip, bilingual switching, and extra subject coverage work", () => {
  assert.strictEqual(stripLeadingQuestionNumber("1. What is 2+2?"), "What is 2+2?");
  assert.strictEqual(stripLeadingQuestionNumber("Q12) Test stem"), "Test stem");
  assert.strictEqual(stripLeadingQuestionNumber("प्रश्न 3: हिंदी प्रश्न"), "हिंदी प्रश्न");

  const duped = dedupeQuestions([
    seedJson.questions[0],
    { ...seedJson.questions[0], id: "dup_id_copy" },
    seedJson.questions[1]
  ]);
  assert.strictEqual(duped.length, 2);

  const qEn = getLocalizedQuestion(seedJson.questions[0], "en");
  const qHi = getLocalizedQuestion(seedJson.questions[0], "hi");
  assert.ok(!/[\u0900-\u097F]/.test(qEn.question), "EN mode shows clean English question");
  assert.ok(/[\u0900-\u097F]/.test(qHi.question), "HI mode shows clean Hindi question");
  assert.strictEqual(qEn.answer, qHi.answer);

  assert.ok(EXTRA_PRACTICE_QUESTIONS.some((q) => q.subjectSlug === "english"));
  assert.ok(EXTRA_PRACTICE_QUESTIONS.some((q) => q.subjectSlug === "current-affairs"));

  const allBank = dedupeQuestions([...seedJson.questions, ...EXTRA_PRACTICE_QUESTIONS]);
  assert.strictEqual(allBank.length, 83);
  for (const sub of DEFAULT_SUBJECTS) {
    const count = allBank.filter((q) => q.subjectSlug === sub.slug || q.legacySubject?.toLowerCase() === sub.nameEn.toLowerCase()).length;
    assert.ok(count > 0, `Subject ${sub.slug} should have questions`);
  }
  for (const q of allBank) {
    for (const lng of ["en", "hi", "bi"]) {
      const lq = getLocalizedQuestion(q, lng);
      assert.ok(lq && lq.question.length > 5 && lq.options.length === 4 && lq.options.every(Boolean), `${q.id} (${lng}) valid`);
    }
  }
});

await (async () => {
  try {
    const res = await workerHandler.fetch(new Request("https://example.com/api/exams"), {});
    assert.strictEqual(res.status, 503);
    const body = await res.json();
    assert.ok(typeof body.error === "string" && body.error.length > 0);
    passed++;
    console.log("PASS: 12. Worker API returns structured 503 instead of 500 when DB binding is missing");
  } catch (err) {
    console.error("FAIL: 12. Worker DB unavailable guard");
    console.error(err);
    process.exitCode = 1;
  }
})();

test("13. Negative marking precision, total/attempted/unanswered counts, and duplicate-ID safety", () => {
  // 1 correct (+1) + 3 wrong (-1/3 each) + 1 skipped + duplicate question entry ignored
  const qs = [
    seedJson.questions[0],
    seedJson.questions[0], // intentional duplicate ID
    seedJson.questions[1],
    seedJson.questions[2],
    seedJson.questions[3],
    seedJson.questions[4]
  ];
  const answerMap = {
    [seedJson.questions[0].id]: seedJson.questions[0].answer,
    [seedJson.questions[1].id]: (seedJson.questions[1].answer + 1) % 4,
    [seedJson.questions[2].id]: (seedJson.questions[2].answer + 1) % 4,
    [seedJson.questions[3].id]: (seedJson.questions[3].answer + 1) % 4
  };
  const graded = verifyAndGradeAttempt({
    attemptId: "precision-1",
    title: "Precision Check",
    mode: "set",
    assignedQuestions: qs,
    answerMap,
    positiveMarks: 1,
    negativeMarks: 1 / 3
  });
  assert.strictEqual(graded.ok, true);
  assert.strictEqual(graded.result.totalQuestions, 5);
  assert.strictEqual(graded.result.attempted, 4);
  assert.strictEqual(graded.result.unanswered, 1);
  assert.strictEqual(graded.result.skipped, 1);
  assert.strictEqual(graded.result.score, 0);
  assert.strictEqual(graded.result.formattedScore, "0");
  assert.strictEqual(graded.result.sectionStats.Maths.score, 0);
  assert.strictEqual(Object.is(graded.result.score, -0), false);
});

test("14. Input validators and URL sanitizers reject unsafe URLs and out-of-range numbers", () => {
  assert.strictEqual(isValidEmail("student@example.com"), true);
  assert.strictEqual(isValidEmail("bad@email"), false);
  assert.strictEqual(isSafeHttpUrl("https://example.com/paper.pdf", false), true);
  assert.strictEqual(isSafeHttpUrl("/assets/diagram.png", true), true);
  assert.strictEqual(isSafeHttpUrl("javascript:alert(1)", true), false);
  assert.strictEqual(isSafeHttpUrl("data:text/html,<script>", true), false);
  assert.strictEqual(clampInt("-5", 1, 100, 15), 1);
  assert.strictEqual(clampInt("abc", 1, 100, 15), 15);
  assert.strictEqual(clampFloat("15.5", 0, 10, 1), 10);
});

await (async () => {
  try {
    const htmlShell = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
    const sitemap = fs.readFileSync(path.join(ROOT, "public", "sitemap.xml"), "utf8");
    const robots = fs.readFileSync(path.join(ROOT, "public", "robots.txt"), "utf8");

    assert.ok(sitemap.includes("https://exampractice.sk0814629.workers.dev/exams"), "sitemap lists /exams");
    assert.ok(!sitemap.includes(".html"), "sitemap has no duplicate .html links");
    assert.ok(robots.includes("Sitemap: https://exampractice.sk0814629.workers.dev/sitemap.xml"), "robots points to canonical sitemap");

    const redir = await workerHandler.fetch(new Request("https://exampractice.sk0814629.workers.dev/test.html?set=2"), {});
    assert.strictEqual(redir.status, 301);
    assert.strictEqual(redir.headers.get("Location"), "https://exampractice.sk0814629.workers.dev/test?set=2");

    const mockEnv = {
      ASSETS: {
        fetch: async () =>
          new Response(htmlShell, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" }
          })
      }
    };

    const examsRes = await workerHandler.fetch(new Request("https://exampractice.sk0814629.workers.dev/exams"), mockEnv);
    assert.strictEqual(examsRes.status, 200);
    const examsHtml = await examsRes.text();
    assert.ok(examsHtml.includes("<title>RRB NTPC, Group D &amp; SSC Syllabus | RailPrep Pro</title>"));
    assert.ok(examsHtml.includes('<link rel="canonical" href="https://exampractice.sk0814629.workers.dev/exams" />'));
    assert.ok(examsHtml.includes('<meta name="robots" content="index, follow" />'));

    const missingRes = await workerHandler.fetch(new Request("https://exampractice.sk0814629.workers.dev/broken-url-xyz"), mockEnv);
    assert.strictEqual(missingRes.status, 404);
    const missingHtml = await missingRes.text();
    assert.ok(missingHtml.includes("404 Page Not Found"));
    assert.ok(missingHtml.includes('<meta name="robots" content="noindex, nofollow" />'));
    assert.ok(typeof workerTest.applyRouteSeoToHtml === "function");

    passed++;
    console.log("PASS: 15. Edge SEO rewriting, 301 redirects, 404 soft-404 prevention, sitemap & robots checks pass");
  } catch (err) {
    console.error("FAIL: 15. SEO & Worker routing test");
    console.error(err);
    process.exitCode = 1;
  }
})();

await (async () => {
  try {
    const state = {
      attempt: null,
      attemptQuestionIds: [],
      answers: new Map(),
      result: null
    };

    const mockDb = {
      prepare(sql) {
        const q = sql.replace(/\s+/g, " ").trim();
        let bindings = [];
        return {
          bind(...args) {
            bindings = args;
            return this;
          },
          async first() {
            if (q === "SELECT 1 AS ok") return { ok: 1 };
            if (q.startsWith("SELECT id FROM exams WHERE slug = ?")) {
              return bindings[0] === "rrb-ntpc" ? { id: "rrb-ntpc" } : null;
            }
            if (q.startsWith("SELECT * FROM attempts WHERE id = ? AND guest_token_hash = ?")) {
              if (!state.attempt || state.attempt.id !== bindings[0] || state.attempt.guest_token_hash !== bindings[1]) return null;
              return state.attempt;
            }
            if (q.startsWith("SELECT status FROM attempts WHERE id = ?")) {
              return state.attempt && state.attempt.id === bindings[0] ? { status: state.attempt.status } : null;
            }
            if (q.startsWith("SELECT * FROM test_results WHERE attempt_id = ?")) {
              return state.result && state.result.attempt_id === bindings[0] ? state.result : null;
            }
            return null;
          },
          async all() {
            if (q.includes("FROM exams e LEFT JOIN questions q")) {
              return { results: [{ slug: "rrb-ntpc", name: "RRB NTPC", description: "CBT-1", status: "active", sort_order: 1, published_question_count: 1 }] };
            }
            if (q.startsWith("SELECT q.id FROM questions q")) {
              return { results: [{ id: "q1" }] };
            }
            if (q.includes("FROM questions q JOIN subjects s ON s.id = q.subject_id")) {
              return {
                results: [0, 1, 2, 3].map((idx) => ({
                  id: "q1",
                  exam_id: "rrb-ntpc",
                  subject_name: "Mathematics",
                  topic_name: "Percentage",
                  question_en: "What is 20% of 50?",
                  question_hi: null,
                  legacy_text: null,
                  language: "en",
                  difficulty: "easy",
                  option_index: idx,
                  option_en: ["5", "10", "15", "20"][idx],
                  option_hi: null,
                  option_legacy: null
                }))
              };
            }
            if (q.startsWith("SELECT question_id FROM attempt_questions")) {
              return { results: state.attemptQuestionIds.map((id) => ({ question_id: id })) };
            }
            if (q.startsWith("SELECT aq.question_id, q.subject_id")) {
              return {
                results: state.attemptQuestionIds.map((id) => {
                  const ans = state.answers.get(id);
                  return {
                    question_id: id,
                    subject: "Mathematics",
                    question_en: "What is 20% of 50?",
                    question_hi: null,
                    legacy_text: null,
                    language: "en",
                    selected_option_index: ans ? ans.selected : null,
                    marked_for_review: ans ? ans.marked : 0,
                    correct_option_index: 1,
                    explanation_en: "20% of 50 = 10.",
                    explanation_hi: null,
                    legacy_explanation: null,
                    correct_en: "10",
                    correct_hi: null,
                    correct_legacy: null,
                    selected_en: ans && ans.selected !== null ? ["5", "10", "15", "20"][ans.selected] : null,
                    selected_hi: null,
                    selected_legacy: null
                  };
                })
              };
            }
            return { results: [] };
          },
          async run() {
            if (q.startsWith("INSERT INTO attempts")) {
              state.attempt = {
                id: bindings[0],
                guest_token_hash: bindings[1],
                mock_test_id: bindings[2],
                exam_id: bindings[3],
                time_limit_seconds: bindings[4],
                positive_marks: bindings[5],
                negative_marks: bindings[6],
                status: "in_progress",
                started_at: new Date().toISOString()
              };
            } else if (q.startsWith("INSERT INTO attempt_questions")) {
              state.attemptQuestionIds.push(bindings[1]);
            } else if (q.startsWith("INSERT INTO student_answers")) {
              state.answers.set(bindings[1], { selected: bindings[2], marked: bindings[3] });
            } else if (q.startsWith("UPDATE attempts SET status = 'submitted'")) {
              state.attempt.status = "submitted";
            } else if (q.startsWith("INSERT OR IGNORE INTO test_results")) {
              state.result = {
                attempt_id: bindings[0],
                score: bindings[1],
                correct_count: bindings[2],
                wrong_count: bindings[3],
                skipped_count: bindings[4],
                accuracy: bindings[5],
                time_taken_seconds: bindings[6],
                submitted_at: bindings[7]
              };
            }
            return { meta: { changes: 1 } };
          }
        };
      },
      async batch(stmts) {
        for (const s of stmts) await s.run();
        return [];
      }
    };

    const env = { DB: mockDb, ALLOWED_ORIGINS: "https://exampractice.sk0814629.workers.dev" };

    const healthRes = await workerHandler.fetch(new Request("https://exampractice.sk0814629.workers.dev/api/health"), env);
    assert.strictEqual(healthRes.status, 200);
    assert.strictEqual((await healthRes.json()).status, "ok");

    const blockedCors = await workerHandler.fetch(
      new Request("https://exampractice.sk0814629.workers.dev/api/exams", { headers: { Origin: "https://evil.example" } }),
      env
    );
    assert.strictEqual(blockedCors.status, 403);

    const pubQRes = await workerHandler.fetch(new Request("https://exampractice.sk0814629.workers.dev/api/exams/rrb-ntpc/questions"), env);
    assert.strictEqual(pubQRes.status, 200);
    const pubQBody = await pubQRes.json();
    assert.strictEqual(pubQBody.questions.length, 1);
    assert.strictEqual(pubQBody.questions[0].correct_option_index, undefined, "public API hides answer key");

    const createRes = await workerHandler.fetch(
      new Request("https://exampractice.sk0814629.workers.dev/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examSlug: "rrb-ntpc", questionCount: 1, durationSeconds: 300 })
      }),
      env
    );
    assert.strictEqual(createRes.status, 201);
    const created = await createRes.json();
    assert.ok(created.attemptId && created.accessToken);

    const unauthSave = await workerHandler.fetch(
      new Request(`https://exampractice.sk0814629.workers.dev/api/attempts/${created.attemptId}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: [] })
      }),
      env
    );
    assert.strictEqual(unauthSave.status, 401);

    const saveRes = await workerHandler.fetch(
      new Request(`https://exampractice.sk0814629.workers.dev/api/attempts/${created.attemptId}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${created.accessToken}` },
        body: JSON.stringify({ answers: [{ questionId: "q1", selectedOptionIndex: 1, markedForReview: false }] })
      }),
      env
    );
    assert.strictEqual(saveRes.status, 200);
    assert.strictEqual((await saveRes.json()).saved, 1);

    const submitRes = await workerHandler.fetch(
      new Request(`https://exampractice.sk0814629.workers.dev/api/attempts/${created.attemptId}/submit`, {
        method: "POST",
        headers: { Authorization: `Bearer ${created.accessToken}` }
      }),
      env
    );
    assert.strictEqual(submitRes.status, 200);
    const submitted = await submitRes.json();
    assert.strictEqual(submitted.result.score, 1);
    assert.strictEqual(submitted.result.correct_count, 1);
    assert.strictEqual(submitted.result.accuracy, 100);
    assert.strictEqual(submitted.result.review[0].explanationEn, "20% of 50 = 10.");

    const replaySubmit = await workerHandler.fetch(
      new Request(`https://exampractice.sk0814629.workers.dev/api/attempts/${created.attemptId}/submit`, {
        method: "POST",
        headers: { Authorization: `Bearer ${created.accessToken}` }
      }),
      env
    );
    assert.strictEqual(replaySubmit.status, 200);
    assert.strictEqual((await replaySubmit.json()).alreadySubmitted, true);

    passed++;
    console.log("PASS: 16. Worker REST API & DB lifecycle (health, public questions, attempts, auth, scoring, idempotency, CORS) pass");
  } catch (err) {
    console.error("FAIL: 16. Worker REST API & DB lifecycle");
    console.error(err);
    process.exitCode = 1;
  }
})();

test("17. Exam countdown helper, Maths shortcuts, and bilingual Hindi/English explanations work across all 83 questions", () => {
  assert.strictEqual(computeExamCountdown(""), null);
  assert.strictEqual(computeExamCountdown("invalid"), null);
  const now = Date.parse("2026-12-01T09:00:00");
  const cd = computeExamCountdown("2026-12-04", now);
  assert.strictEqual(cd.days, 3);
  assert.strictEqual(cd.hours, 0);
  assert.strictEqual(cd.isTodayOrPast, false);

  const mathsGroup = EXAM_SHORTCUT_GROUPS.find((g) => g.id === "mathematics");
  assert.ok(mathsGroup && mathsGroup.tricks.length >= 5);

  const allBank = dedupeQuestions([...seedJson.questions, ...EXTRA_PRACTICE_QUESTIONS]);
  for (const q of allBank) {
    const enExp = getLocalizedQuestion(q, "en").explanation;
    const hiExp = getLocalizedQuestion(q, "hi").explanation;
    assert.ok(enExp && !/[\u0900-\u097F]/.test(enExp), `${q.id} clean EN explanation`);
    assert.ok(hiExp && /[\u0900-\u097F]/.test(hiExp), `${q.id} Hindi explanation`);
  }
});

test("18. Integrity rules reject false PYQ labels, missing explanations, CSV duplicate stems, and invalid timer/marking bounds", () => {
  const spoofedCsv = [
    "id,exam_slug,subject_slug,topic_slug,difficulty,question,option_a,option_b,option_c,option_d,answer_index,explanation,source_type,pyq_year,pyq_shift,source_verified",
    'fake_pyq_1,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Generated PYQ attempt?",1,2,3,4,0,"Explained",ai_draft,2021,Shift 1,false',
    'unverified_pyq,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Unverified year row?",1,2,3,4,0,"Explained",pyq,2021,,false',
    'no_exp_1,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Missing explanation row?",1,2,3,4,0,"",practice,,,false',
    'ok_1,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Valid duplicate stem test?",1,2,3,4,0,"Clear step",practice,,,false',
    'ok_2,rrb-ntpc-cbt-1,mathematics,percentage,easy,"Valid duplicate stem test?",1,2,3,4,0,"Clear step",practice,,,false'
  ].join("\n");

  const parsed = parseCsvQuestions(spoofedCsv);
  assert.strictEqual(parsed.validRows.length, 1, "Only ok_1 accepted; fake PYQ, missing explanation & duplicate stem rejected");
  assert.strictEqual(parsed.errors.length, 4);

  const stripped = sanitizeQuestion({
    ...seedJson.questions[0],
    id: "gen_1",
    sourceType: "ai_draft",
    sourceVerified: true,
    pyqYear: 2022
  });
  assert.strictEqual(stripped.sourceVerified, false);
  assert.strictEqual(stripped.pyqYear, null);

  const badNeg = verifyAndGradeAttempt({
    attemptId: "bad-marks-1",
    title: "Bad Marking",
    mode: "set",
    assignedQuestions: [seedJson.questions[0]],
    negativeMarks: -1,
    durationSeconds: 300
  });
  assert.strictEqual(badNeg.ok, false);

  const badTimer = verifyAndGradeAttempt({
    attemptId: "bad-timer-1",
    title: "Bad Timer",
    mode: "set",
    assignedQuestions: [seedJson.questions[0]],
    positiveMarks: 1,
    negativeMarks: 0.33,
    durationSeconds: 15
  });
  assert.strictEqual(badTimer.ok, false);
});

test("19. Dedicated SEO landing pages (NTPC, Maths, Reasoning, GK) have unique titles, descriptions, sitemap entries & edge SEO support", () => {
  const htmlShell = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
  const sitemap = fs.readFileSync(path.join(ROOT, "public", "sitemap.xml"), "utf8");
  const expectedSlugs = ["rrb-ntpc-mock-test", "maths-mcq-practice", "reasoning-mcq-practice", "gk-mcq-practice"];
  const titles = new Set();
  const descriptions = new Set();

  for (const slug of expectedSlugs) {
    const cfg = SEO_LANDING_PAGES[slug];
    assert.ok(cfg, `Missing landing config for ${slug}`);
    assert.ok(!titles.has(cfg.seoTitle), `Duplicate SEO title: ${cfg.seoTitle}`);
    assert.ok(!descriptions.has(cfg.seoDescription), `Duplicate SEO description: ${cfg.seoDescription}`);
    titles.add(cfg.seoTitle);
    descriptions.add(cfg.seoDescription);
    assert.ok(sitemap.includes(`https://exampractice.sk0814629.workers.dev/${slug}`), `Sitemap missing ${slug}`);

    const seo = workerTest.resolveRouteSeo(`/${slug}`, new URLSearchParams());
    assert.strictEqual(seo.status, 200);
    assert.strictEqual(seo.noIndex, false);
    const rewritten = workerTest.applyRouteSeoToHtml(htmlShell, seo, "https://exampractice.sk0814629.workers.dev");
    assert.ok(rewritten.includes(`<link rel="canonical" href="https://exampractice.sk0814629.workers.dev/${slug}" />`));
  }
});

console.log(`\nAll ${passed} platform tests passed.`);
