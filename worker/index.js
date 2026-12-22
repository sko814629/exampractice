const MAX_QUESTIONS_PER_PAGE = 50;
const MAX_ATTEMPT_QUESTIONS = 100;
const MAX_EXAM_SECONDS = 3 * 60 * 60;

function json(data, status, request, env, extraHeaders) {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer"
  });
  const origin = request.headers.get("Origin");
  if (origin && isAllowedOrigin(origin, request, env)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Vary", "Origin");
  }
  if (extraHeaders) Object.keys(extraHeaders).forEach((key) => headers.set(key, extraHeaders[key]));
  return new Response(JSON.stringify(data), { status: status || 200, headers });
}

function isAllowedOrigin(origin, request, env) {
  const configured = String(env.ALLOWED_ORIGINS || "")
    .split(",").map((value) => value.trim()).filter(Boolean);
  return configured.includes(origin) || origin === new URL(request.url).origin;
}

function badRequest(message) {
  const error = new Error(message);
  error.status = 400;
  return error;
}

function notFound(message) {
  const error = new Error(message || "Not found.");
  error.status = 404;
  return error;
}

function unauthorized() {
  const error = new Error("Unauthorized.");
  error.status = 401;
  return error;
}

function requireDb(env) {
  if (!env || !env.DB) {
    const error = new Error("Database connection is not configured on this deployment.");
    error.status = 503;
    throw error;
  }
  return env.DB;
}

async function readJson(request, maxBytes) {
  const contentLength = Number(request.headers.get("Content-Length") || 0);
  if (contentLength > (maxBytes || 65536)) throw badRequest("Request body is too large.");
  let value;
  try {
    value = await request.json();
  } catch (error) {
    throw badRequest("Request body must be valid JSON.");
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) throw badRequest("Request body must be a JSON object.");
  return value;
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  if (!text || text.length > maxLength) return null;
  return text;
}

function toPublicQuestionRows(rows) {
  const questions = [];
  const byId = new Map();
  rows.forEach((row) => {
    let question = byId.get(row.id);
    if (!question) {
      question = {
        id: row.id,
        examId: row.exam_id,
        subject: row.subject_name,
        topic: row.topic_name,
        difficulty: row.difficulty,
        language: row.language,
        questionEn: row.question_en,
        questionHi: row.question_hi,
        text: row.legacy_text,
        options: []
      };
      byId.set(row.id, question);
      questions.push(question);
    }
    if (row.option_index !== null && row.option_index !== undefined) {
      question.options.push({
        index: row.option_index,
        en: row.option_en,
        hi: row.option_hi,
        text: row.option_legacy
      });
    }
  });
  questions.forEach((question) => question.options.sort((a, b) => a.index - b.index));
  return questions;
}

async function questionRows(env, whereSql, bindings, limit, offset, orderSql) {
  const sql = `SELECT q.id, q.exam_id, s.name AS subject_name, t.name AS topic_name,
      q.question_en, q.question_hi, q.legacy_text, q.language, q.difficulty,
      o.option_index, o.text_en AS option_en, o.text_hi AS option_hi, o.legacy_text AS option_legacy
    FROM questions q
    JOIN subjects s ON s.id = q.subject_id
    LEFT JOIN topics t ON t.id = q.topic_id
    LEFT JOIN question_options o ON o.question_id = q.id
    WHERE ${whereSql}
    ORDER BY ${orderSql}
    LIMIT ? OFFSET ?`;
  const result = await env.DB.prepare(sql).bind(...bindings, limit, offset).all();
  return toPublicQuestionRows(result.results || []);
}

async function publicQuestions(request, env, url, examSlug) {
  const exam = await env.DB.prepare("SELECT id FROM exams WHERE slug = ? AND status = 'active'").bind(examSlug).first();
  if (!exam) throw notFound("Exam category is unavailable.");

  const params = url.searchParams;
  const page = Math.max(1, Math.min(10000, Number.parseInt(params.get("page") || "1", 10) || 1));
  const limit = Math.max(1, Math.min(MAX_QUESTIONS_PER_PAGE, Number.parseInt(params.get("limit") || "20", 10) || 20));
  const filters = ["q.exam_id = ?", "q.status = 'published'"];
  const values = [exam.id];
  ["subject", "topic", "difficulty"].forEach((key) => {
    const value = cleanText(params.get(key) || "", 80);
    if (!value) return;
    const columns = { subject: "s.slug", topic: "t.slug", difficulty: "q.difficulty" };
    filters.push(columns[key] + " = ?");
    values.push(value.toLowerCase());
  });
  const offset = (page - 1) * limit;
  const questions = await questionRows(env, filters.join(" AND "), values, limit, offset, "q.id ASC, o.option_index ASC");
  return json({ exam: examSlug, page, limit, questions }, 200, request, env);
}

async function selectedQuestions(env, ids) {
  if (!Array.isArray(ids) || ids.length === 0 || ids.length > MAX_ATTEMPT_QUESTIONS) return [];
  const placeholders = ids.map(() => "?").join(",");
  const result = await env.DB.prepare(`SELECT q.id, q.exam_id, s.name AS subject_name, t.name AS topic_name,
      q.question_en, q.question_hi, q.legacy_text, q.language, q.difficulty,
      o.option_index, o.text_en AS option_en, o.text_hi AS option_hi, o.legacy_text AS option_legacy
    FROM questions q
    JOIN subjects s ON s.id = q.subject_id
    LEFT JOIN topics t ON t.id = q.topic_id
    LEFT JOIN question_options o ON o.question_id = q.id
    WHERE q.status = 'published' AND q.id IN (${placeholders})
    ORDER BY q.id ASC, o.option_index ASC`).bind(...ids).all();
  const ordered = toPublicQuestionRows(result.results || []);
  const byId = new Map(ordered.map((question) => [question.id, question]));
  return ids.map((id) => byId.get(id)).filter(Boolean);
}

async function hashToken(token) {
  const bytes = new TextEncoder().encode(token);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, "0")).join("");
}

function randomToken() {
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  return Array.from(bytes, (value) => value.toString(16).padStart(2, "0")).join("");
}

async function authAttempt(request, env, attemptId) {
  const match = /^Bearer ([a-f0-9]{64})$/.exec(request.headers.get("Authorization") || "");
  if (!match) throw unauthorized();
  const tokenHash = await hashToken(match[1]);
  const attempt = await env.DB.prepare("SELECT * FROM attempts WHERE id = ? AND guest_token_hash = ?")
    .bind(attemptId, tokenHash).first();
  if (!attempt) throw unauthorized();
  return attempt;
}

function isExpired(attempt) {
  const started = Date.parse(attempt.started_at);
  return !Number.isFinite(started) || Date.now() >= started + Number(attempt.time_limit_seconds) * 1000;
}

async function getAttemptQuestions(env, attemptId) {
  const result = await env.DB.prepare("SELECT question_id FROM attempt_questions WHERE attempt_id = ? ORDER BY position")
    .bind(attemptId).all();
  return (result.results || []).map((row) => row.question_id);
}

async function createAttempt(request, env) {
  const body = await readJson(request);
  const examSlug = cleanText(body.examSlug, 80);
  const exam = examSlug && await env.DB.prepare("SELECT id FROM exams WHERE slug = ? AND status = 'active'").bind(examSlug).first();
  if (!exam) throw badRequest("Choose an active exam category.");

  let questionIds = [];
  let mockTestId = null;
  let durationSeconds = Number(body.durationSeconds || 900);
  let positiveMarks = Number(body.positiveMarks ?? 1);
  let negativeMarks = Number(body.negativeMarks ?? (1 / 3));

  if (body.mockTestId) {
    const mockTest = await env.DB.prepare("SELECT * FROM mock_tests WHERE id = ? AND exam_id = ? AND status = 'published'")
      .bind(String(body.mockTestId), exam.id).first();
    if (!mockTest) throw notFound("Mock test is unavailable.");
    const items = await env.DB.prepare("SELECT question_id FROM mock_test_items WHERE mock_test_id = ? ORDER BY position")
      .bind(mockTest.id).all();
    questionIds = (items.results || []).map((item) => item.question_id);
    mockTestId = mockTest.id;
    durationSeconds = mockTest.duration_seconds;
    positiveMarks = mockTest.positive_marks;
    negativeMarks = mockTest.negative_marks;
  } else {
    const count = Math.max(1, Math.min(MAX_ATTEMPT_QUESTIONS, Number.parseInt(body.questionCount || "15", 10) || 15));
    const filters = ["q.exam_id = ?", "q.status = 'published'"];
    const bindings = [exam.id];
    const slugs = ["subjectSlug", "topicSlug", "difficulty"];
    const columns = { subjectSlug: "s.slug", topicSlug: "t.slug", difficulty: "q.difficulty" };
    slugs.forEach((key) => {
      const value = cleanText(body[key] || "", 80);
      if (!value) return;
      filters.push(columns[key] + " = ?");
      bindings.push(value.toLowerCase());
    });
    const excluded = Array.isArray(body.excludeQuestionIds)
      ? body.excludeQuestionIds.filter((id) => typeof id === "string" && /^[a-zA-Z0-9_-]{1,80}$/.test(id)).slice(0, 200)
      : [];
    let excludeSql = "";
    if (excluded.length) {
      excludeSql = ` AND q.id NOT IN (${excluded.map(() => "?").join(",")})`;
    }
    const selectionSql = `SELECT q.id FROM questions q
      JOIN subjects s ON s.id = q.subject_id
      LEFT JOIN topics t ON t.id = q.topic_id
      WHERE ${filters.join(" AND ")}${excludeSql} ORDER BY RANDOM() LIMIT ?`;
    const selection = await env.DB.prepare(selectionSql).bind(...bindings, ...excluded, count).all();
    questionIds = (selection.results || []).map((row) => row.id);
    if (questionIds.length < count && excluded.length) {
      const fallback = await env.DB.prepare(`SELECT q.id FROM questions q
        JOIN subjects s ON s.id = q.subject_id
        LEFT JOIN topics t ON t.id = q.topic_id
        WHERE ${filters.join(" AND ")} ORDER BY RANDOM() LIMIT ?`).bind(...bindings, count).all();
      questionIds = (fallback.results || []).map((row) => row.id);
    }
  }

  if (questionIds.length === 0 || questionIds.length > MAX_ATTEMPT_QUESTIONS) {
    throw badRequest("No available questions match this practice setup.");
  }
  if (!Number.isInteger(durationSeconds) || durationSeconds < 60 || durationSeconds > MAX_EXAM_SECONDS ||
      !Number.isFinite(positiveMarks) || positiveMarks < 0 || positiveMarks > 10 ||
      !Number.isFinite(negativeMarks) || negativeMarks < 0 || negativeMarks > 10) {
    throw badRequest("The time or marking configuration is invalid.");
  }

  const questions = await selectedQuestions(env, questionIds);
  if (questions.length !== questionIds.length) throw new Error("Question bank changed while creating attempt.");

  const attemptId = crypto.randomUUID();
  const token = randomToken();
  const tokenHash = await hashToken(token);
  const statements = [env.DB.prepare("INSERT INTO attempts (id, guest_token_hash, mock_test_id, exam_id, time_limit_seconds, positive_marks, negative_marks) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .bind(attemptId, tokenHash, mockTestId, exam.id, durationSeconds, positiveMarks, negativeMarks)];
  questionIds.forEach((questionId, position) => {
    statements.push(env.DB.prepare("INSERT INTO attempt_questions (attempt_id, question_id, position) VALUES (?, ?, ?)")
      .bind(attemptId, questionId, position));
  });
  await env.DB.batch(statements);
  return json({
    attemptId,
    accessToken: token,
    durationSeconds,
    positiveMarks,
    negativeMarks,
    questions
  }, 201, request, env);
}

async function saveAttemptAnswers(request, env, attemptId) {
  const attempt = await authAttempt(request, env, attemptId);
  if (attempt.status !== "in_progress") throw badRequest("This attempt is already closed.");
  if (isExpired(attempt)) {
    await env.DB.prepare("UPDATE attempts SET status = 'expired' WHERE id = ? AND status = 'in_progress'").bind(attemptId).run();
    const error = new Error("The test time has ended.");
    error.status = 410;
    throw error;
  }
  const body = await readJson(request);
  if (!Array.isArray(body.answers) || body.answers.length > MAX_ATTEMPT_QUESTIONS) throw badRequest("Answers must be an array of up to 100 questions.");
  const assigned = new Set(await getAttemptQuestions(env, attemptId));
  const seen = new Set();
  const valid = body.answers.map((item) => {
    if (!item || typeof item.questionId !== "string" || !assigned.has(item.questionId) || seen.has(item.questionId)) {
      throw badRequest("An answer refers to a question outside this attempt.");
    }
    seen.add(item.questionId);
    const selected = item.selectedOptionIndex;
    if (selected !== null && selected !== undefined && (!Number.isInteger(selected) || selected < 0 || selected > 3)) {
      throw badRequest("Answer choices must be from 0 to 3, or null when skipped.");
    }
    return {
      questionId: item.questionId,
      selected: selected === undefined ? null : selected,
      marked: item.markedForReview === true ? 1 : 0
    };
  });
  const statements = valid.map((item) => env.DB.prepare(`INSERT INTO student_answers (attempt_id, question_id, selected_option_index, marked_for_review)
    VALUES (?, ?, ?, ?) ON CONFLICT(attempt_id, question_id) DO UPDATE SET
      selected_option_index = excluded.selected_option_index,
      marked_for_review = excluded.marked_for_review,
      answered_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')`)
    .bind(attemptId, item.questionId, item.selected, item.marked));
  if (statements.length) await env.DB.batch(statements);
  return json({ saved: valid.length }, 200, request, env);
}

async function submitAttempt(request, env, attemptId) {
  let attempt = await authAttempt(request, env, attemptId);
  if (attempt.status === "submitted") {
    const prior = await env.DB.prepare("SELECT * FROM test_results WHERE attempt_id = ?").bind(attemptId).first();
    if (!prior) throw new Error("Submitted attempt is missing its result.");
    return json({ result: prior, alreadySubmitted: true }, 200, request, env);
  }
  if (attempt.status !== "in_progress") throw badRequest("This attempt cannot be submitted.");

  const assignment = await env.DB.prepare(`SELECT aq.question_id, q.subject_id, s.name AS subject,
      q.question_en, q.question_hi, q.legacy_text, q.language,
      a.selected_option_index, a.marked_for_review,
      answer.correct_option_index, answer.explanation_en, answer.explanation_hi, answer.legacy_explanation,
      correct.text_en AS correct_en, correct.text_hi AS correct_hi, correct.legacy_text AS correct_legacy,
      selected.text_en AS selected_en, selected.text_hi AS selected_hi, selected.legacy_text AS selected_legacy
    FROM attempt_questions aq
    JOIN questions q ON q.id = aq.question_id
    JOIN subjects s ON s.id = q.subject_id
    JOIN question_answers answer ON answer.question_id = q.id
    LEFT JOIN question_options correct ON correct.question_id = q.id AND correct.option_index = answer.correct_option_index
    LEFT JOIN student_answers a ON a.attempt_id = aq.attempt_id AND a.question_id = aq.question_id
    LEFT JOIN question_options selected ON selected.question_id = q.id AND selected.option_index = a.selected_option_index
    WHERE aq.attempt_id = ? ORDER BY aq.position`).bind(attemptId).all();
  const rows = assignment.results || [];
  if (!rows.length) throw notFound("Attempt questions were not found.");

  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  const sectionStats = {};
  const review = rows.map((row, index) => {
    const selected = row.selected_option_index;
    const correct = selected !== null && selected !== undefined && selected === row.correct_option_index;
    const status = selected === null || selected === undefined ? "skipped" : correct ? "correct" : "wrong";
    if (status === "correct") correctCount++;
    else if (status === "wrong") wrongCount++;
    else skippedCount++;
    const subject = sectionStats[row.subject] || (sectionStats[row.subject] = { total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 });
    subject.total++;
    subject[status]++;
    subject.score += status === "correct" ? attempt.positive_marks : status === "wrong" ? -attempt.negative_marks : 0;
    return {
      index: index + 1,
      questionId: row.question_id,
      subject: row.subject,
      status,
      selectedOptionIndex: selected,
      correctOptionIndex: row.correct_option_index,
      markedForReview: Boolean(row.marked_for_review),
      questionEn: row.question_en,
      questionHi: row.question_hi,
      question: row.legacy_text,
      selectedOptionEn: row.selected_en,
      selectedOptionHi: row.selected_hi,
      selectedOption: row.selected_legacy,
      correctOptionEn: row.correct_en,
      correctOptionHi: row.correct_hi,
      correctOption: row.correct_legacy,
      explanationEn: row.explanation_en,
      explanationHi: row.explanation_hi,
      explanation: row.legacy_explanation
    };
  });
  const total = rows.length;
  const score = Math.round((correctCount * attempt.positive_marks - wrongCount * attempt.negative_marks) * 100) / 100;
  const accuracy = correctCount + wrongCount ? Math.round(correctCount * 10000 / (correctCount + wrongCount)) / 100 : 0;
  const started = Date.parse(attempt.started_at);
  const timeTaken = Math.max(0, Math.min(Number(attempt.time_limit_seconds), Math.floor((Date.now() - started) / 1000)));
  const submittedAt = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare(`UPDATE attempts SET status = 'submitted', submitted_at = ?, score = ?, correct_count = ?, wrong_count = ?, skipped_count = ?, accuracy = ?
      WHERE id = ? AND status = 'in_progress'`).bind(submittedAt, score, correctCount, wrongCount, skippedCount, accuracy, attemptId),
    env.DB.prepare(`INSERT OR IGNORE INTO test_results (attempt_id, score, correct_count, wrong_count, skipped_count, accuracy, time_taken_seconds, submitted_at)
      SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE EXISTS (SELECT 1 FROM attempts WHERE id = ? AND status = 'submitted')`)
      .bind(attemptId, score, correctCount, wrongCount, skippedCount, accuracy, timeTaken, submittedAt, attemptId)
  ]);
  attempt = await env.DB.prepare("SELECT status FROM attempts WHERE id = ?").bind(attemptId).first();
  const stored = await env.DB.prepare("SELECT * FROM test_results WHERE attempt_id = ?").bind(attemptId).first();
  if (!attempt || attempt.status !== "submitted" || !stored) throw new Error("Could not finalize the test result.");

  const result = { ...stored, total, timeTakenSeconds: stored.time_taken_seconds, sectionStats, review };
  return json({ result }, 200, request, env);
}

async function adminAuthorized(request, env) {
  if (!env.ADMIN_API_KEY) throw unauthorized();
  const match = /^Bearer (.+)$/.exec(request.headers.get("Authorization") || "");
  if (!match) throw unauthorized();
  const [expected, received] = await Promise.all([hashToken(env.ADMIN_API_KEY), hashToken(match[1])]);
  let diff = 0;
  for (let index = 0; index < expected.length; index++) diff |= expected.charCodeAt(index) ^ received.charCodeAt(index);
  if (diff !== 0) throw unauthorized();
}

async function createAdminQuestion(request, env) {
  await adminAuthorized(request, env);
  const body = await readJson(request, 32768);
  const id = cleanText(body.id, 80) || crypto.randomUUID();
  const examSlug = cleanText(body.examSlug, 80);
  const subjectSlug = cleanText(body.subjectSlug, 80);
  const questionEn = cleanText(body.questionEn, 8000);
  const questionHi = cleanText(body.questionHi, 8000);
  const legacyText = cleanText(body.legacyText, 8000);
  const explanationEn = cleanText(body.explanationEn, 12000);
  const explanationHi = cleanText(body.explanationHi, 12000);
  const legacyExplanation = cleanText(body.legacyExplanation, 12000);
  if (!examSlug || !subjectSlug || (!questionEn && !questionHi && !legacyText)) throw badRequest("Exam, subject, and question text are required.");
  if (!Array.isArray(body.options) || body.options.length !== 4) throw badRequest("Each question must have exactly four options.");
  if (!Number.isInteger(body.answer) || body.answer < 0 || body.answer > 3) throw badRequest("Correct answer must be from 0 to 3.");
  if (!explanationEn && !explanationHi && !legacyExplanation) throw badRequest("Add an explanation before creating a question.");
  const exam = await env.DB.prepare("SELECT id FROM exams WHERE slug = ?").bind(examSlug).first();
  const subject = exam && await env.DB.prepare("SELECT id FROM subjects WHERE exam_id = ? AND slug = ?").bind(exam.id, subjectSlug).first();
  if (!exam || !subject) throw badRequest("The selected exam or subject does not exist.");

  const topicSlug = cleanText(body.topicSlug, 80);
  const topic = topicSlug && await env.DB.prepare("SELECT id FROM topics WHERE subject_id = ? AND slug = ?").bind(subject.id, topicSlug).first();
  if (topicSlug && !topic) throw badRequest("The selected topic does not exist.");
  const previousYear = body.isPreviousYear === true;
  const sourceName = cleanText(body.sourceName, 240);
  const sourceUrl = cleanText(body.sourceUrl, 1000);
  const examYear = Number(body.examYear);
  const verified = body.sourceVerified === true;
  if (previousYear && (!verified || !sourceName || !/^https:\/\//i.test(sourceUrl || "") || !Number.isInteger(examYear) || examYear < 1900 || examYear > new Date().getFullYear())) {
    throw badRequest("Previous-year questions need a verified HTTPS source, source name, and valid year.");
  }
  const options = body.options.map((option) => {
    const value = typeof option === "string" ? { legacyText: option } : option || {};
    const en = cleanText(value.en, 2000);
    const hi = cleanText(value.hi, 2000);
    const legacy = cleanText(value.legacyText, 2000);
    if (!en && !hi && !legacy) throw badRequest("All four answer options need text.");
    return { en, hi, legacy };
  });
  const difficulty = ["easy", "medium", "hard"].includes(body.difficulty) ? body.difficulty : "unclassified";
  const language = ["en", "hi", "bilingual", "legacy_mixed"].includes(body.language) ? body.language : (questionEn && questionHi ? "bilingual" : questionHi ? "hi" : "en");
  const statements = [
    env.DB.prepare(`INSERT INTO questions (id, exam_id, subject_id, topic_id, question_en, question_hi, legacy_text, language,
      difficulty, source_name, source_url, exam_year, is_previous_year, is_source_verified, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft')`)
      .bind(id, exam.id, subject.id, topic ? topic.id : null, questionEn, questionHi, legacyText, language,
        difficulty, sourceName, sourceUrl, Number.isInteger(examYear) ? examYear : null, previousYear ? 1 : 0, verified ? 1 : 0)
  ];
  options.forEach((option, index) => statements.push(env.DB.prepare(`INSERT INTO question_options
    (question_id, option_index, text_en, text_hi, legacy_text) VALUES (?, ?, ?, ?, ?)`)
    .bind(id, index, option.en, option.hi, option.legacy)));
  statements.push(env.DB.prepare(`INSERT INTO question_answers
    (question_id, correct_option_index, explanation_en, explanation_hi, legacy_explanation) VALUES (?, ?, ?, ?, ?)`)
    .bind(id, body.answer, explanationEn, explanationHi, legacyExplanation));
  await env.DB.batch(statements);
  return json({ id, status: "draft", message: "Question saved as a draft. Publish it after review." }, 201, request, env);
}

async function adminQuestionStatus(request, env, questionId, status) {
  await adminAuthorized(request, env);
  if (!["published", "archived"].includes(status)) throw badRequest("Status must be published or archived.");
  if (status === "published") {
    const ready = await env.DB.prepare(`SELECT q.id FROM questions q
      JOIN question_answers a ON a.question_id = q.id
      WHERE q.id = ?`)
      .bind(questionId).first();
    if (!ready) throw notFound("Question needs an answer and options before publishing.");
    const optionCount = await env.DB.prepare("SELECT COUNT(*) AS total FROM question_options WHERE question_id = ?").bind(questionId).first();
    if (!optionCount || optionCount.total !== 4) throw badRequest("Question must have exactly four options before publishing.");
  }
  const result = await env.DB.prepare("UPDATE questions SET status = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE id = ?")
    .bind(status, questionId).run();
  if (!result.meta || result.meta.changes === 0) throw notFound("Question not found.");
  return json({ id: questionId, status }, 200, request, env);
}

const LEGACY_REDIRECTS = {
  "/index.html": "/",
  "/about-exam": "/exams",
  "/about-exam.html": "/exams",
  "/practice": "/practice/subjects",
  "/tests": "/mock-tests",
  "/mock-test": "/mock-tests",
  "/test.html": "/test",
  "/result": "/results",
  "/result.html": "/results",
  "/videos": "/shortcuts",
  "/signup": "/register",
  "/contact-us": "/contact",
  "/contact.html": "/contact"
};

const ROUTE_SEO_META = {
  "/": {
    status: 200,
    noIndex: false,
    title: "Free RRB NTPC Mock Test 2026 | Exam Practice",
    description: "Free bilingual (Hindi + English) RRB NTPC, Group D, ALP, and SSC CBT mock tests with -1/3 negative marking, analytics, and instant solutions.",
    canonicalPath: "/"
  },
  "/exams": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC, Group D & SSC Syllabus | Exam Practice",
    description: "Explore RRB NTPC CBT-1, CBT-2, Group D, ALP, Technician, SSC CGL, CHSL, Banking, Police and UPSC exam patterns, syllabus, and mock tests.",
    canonicalPath: "/exams"
  },
  "/practice/subjects": {
    status: 200,
    noIndex: false,
    title: "Subject-wise MCQ Practice | Exam Practice",
    description: "Practice Mathematics, Reasoning, General Awareness, General Science, Current Affairs, English and Computer Knowledge MCQs.",
    canonicalPath: "/practice/subjects"
  },
  "/practice/topics": {
    status: 200,
    noIndex: false,
    title: "Topic-wise MCQ Practice | Exam Practice",
    description: "Practice Percentage, Profit & Loss, Time & Work, Number Series, Coding-Decoding, Indian History, Geography, Polity and General Science topics.",
    canonicalPath: "/practice/topics"
  },
  "/practice/session": {
    status: 200,
    noIndex: false,
    title: "Interactive MCQ Practice Mode | Exam Practice",
    description: "Practice chapter-wise and subject-wise MCQs with instant answer verification, detailed explanations, bookmarking, and difficulty filters.",
    canonicalPath: "/practice/session"
  },
  "/daily-quiz": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Daily Quiz — Roz 10 MCQs Free (Hindi + English) | Exam Practice",
    description: "Roz ka free RRB NTPC Daily Quiz: 10 MCQs, 10 minute, Hindi + English, solution ke saath. Streak banao aur exam tak roz practice karo.",
    canonicalPath: "/daily-quiz"
  },
  "/study-planner": {
    status: 200,
    noIndex: false,
    title: "Study Planner — RRB NTPC Daily Study Plan | Exam Practice",
    description: "Free personalized RRB NTPC study planner: roz ka Maths, Reasoning aur GK plan, daily quiz aur weekly full mock — apne daily time ke hisaab se. Hindi + English.",
    canonicalPath: "/study-planner"
  },
  "/mock-tests": {
    status: 200,
    noIndex: false,
    title: "Free RRB CBT Mock Tests & Test Builder | Exam Practice",
    description: "Attempt timed RRB NTPC CBT-1, CBT-2, Group D, ALP, Technician full mock tests or build a custom random mock test with -1/3 negative marking.",
    canonicalPath: "/mock-tests"
  },
  "/pyq": {
    status: 200,
    noIndex: false,
    title: "15-Year Previous Year Papers (PYQ) | Exam Practice",
    description: "Browse and practice verified 15-year RRB NTPC, Group D, ALP, and SSC previous-year question papers with answers and detailed solutions.",
    canonicalPath: "/pyq"
  },
  "/shortcuts": {
    status: 200,
    noIndex: false,
    title: "Fast MCQ Shortcuts & Prep Videos | Exam Practice",
    description: "Learn 10-second MCQ shortcut tricks, high-speed formulas, and watch top subject-wise YouTube preparation lessons for Mathematics, Reasoning, and General Awareness.",
    canonicalPath: "/shortcuts"
  },
  "/rrb-ntpc-mock-test": {
    status: 200,
    noIndex: false,
    title: "Free RRB NTPC Mock Test 2026 — CBT-1 Practice | Exam Practice",
    description: "Attempt free RRB NTPC CBT-1 & CBT-2 online mock tests in Hindi and English with 90-minute timer, -1/3 negative marking, solutions, and analytics.",
    canonicalPath: "/rrb-ntpc-mock-test"
  },
  "/maths-mcq-practice": {
    status: 200,
    noIndex: false,
    title: "RRB Maths MCQ Practice & Fast Tricks | Exam Practice",
    description: "Practice chapter-wise Railway and SSC Mathematics MCQs in Hindi and English with LCM work tricks, 5/18 speed rules, timed tests, and full solutions.",
    canonicalPath: "/maths-mcq-practice"
  },
  "/reasoning-mcq-practice": {
    status: 200,
    noIndex: false,
    title: "RRB Reasoning MCQ Practice & Shortcuts | Exam Practice",
    description: "Solve bilingual RRB Reasoning MCQs on Coding-Decoding, Number Series, Syllogism, Blood Relations, and Direction Sense with EJOTY tricks and timed tests.",
    canonicalPath: "/reasoning-mcq-practice"
  },
  "/gk-mcq-practice": {
    status: 200,
    noIndex: false,
    title: "RRB GK & Science MCQ Practice | Exam Practice",
    description: "Practice General Awareness, Indian History, Geography, Polity, General Science & Current Affairs MCQs in Hindi and English with instant explanations.",
    canonicalPath: "/gk-mcq-practice"
  },
  "/rrb-ntpc-previous-year-questions": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Previous Year Questions with Answers 2026 | Exam Practice",
    description: "Solve real RRB NTPC previous year questions from 2016, 2021 and 2025 CBT-1 papers with answers and explanations in Hindi + English. 100% free.",
    canonicalPath: "/rrb-ntpc-previous-year-questions"
  },
  "/rrb-ntpc-syllabus": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Syllabus 2026 CBT-1 \u2014 Maths, Reasoning, GA Topics | Exam Practice",
    description: "RRB NTPC CBT-1 syllabus 2026: Maths (30), Reasoning (30) and General Awareness (40) topics, exam pattern and free topic-wise practice.",
    canonicalPath: "/rrb-ntpc-syllabus"
  },
  "/profit-and-loss-mcq": {
    status: 200,
    noIndex: false,
    title: "Profit and Loss MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Profit and Loss MCQ questions with answers and shortcut tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with full solutions.",
    canonicalPath: "/profit-and-loss-mcq"
  },
  "/indian-polity-mcq": {
    status: 200,
    noIndex: false,
    title: "Indian Polity MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Indian Polity MCQ questions with answers — Constitution, Fundamental Rights, Parliament and Judiciary — for RRB NTPC and SSC. Hindi + English, free.",
    canonicalPath: "/indian-polity-mcq"
  },
  "/coding-decoding-mcq": {
    status: 200,
    noIndex: false,
    title: "Coding Decoding MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Coding Decoding MCQ questions with answers and EJOTY tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with full solutions.",
    canonicalPath: "/coding-decoding-mcq"
  },
  "/number-series-mcq": {
    status: 200,
    noIndex: false,
    title: "Number Series MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Number Series MCQ questions with answers and pattern tricks for RRB NTPC, Group D and SSC exams. Hindi + English, 100% free with solutions.",
    canonicalPath: "/number-series-mcq"
  },
  "/number-system-mcq": {
    status: 200,
    noIndex: false,
    title: "Number System MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Number System MCQ questions with answers — divisibility rules, HCF-LCM and unit digit tricks — for RRB NTPC and SSC. Hindi + English, free.",
    canonicalPath: "/number-system-mcq"
  },
  "/simple-interest-mcq": {
    status: 200,
    noIndex: false,
    title: "Simple Interest MCQ Questions with Answers \u2014 RRB Practice | Exam Practice",
    description: "Practice Simple Interest MCQ questions with answers and the SI = PRT/100 shortcut for RRB NTPC, Group D and SSC exams. Hindi + English, free.",
    canonicalPath: "/simple-interest-mcq"
  },
  "/about": {
    status: 200,
    noIndex: false,
    title: "About Exam Practice — Free Exam Prep | Exam Practice",
    description: "Learn about Exam Practice - an independent bilingual educational MCQ and CBT mock test platform for RRB and government exam aspirants.",
    canonicalPath: "/about"
  },
  "/privacy-policy": {
    status: 200,
    noIndex: false,
    title: "Privacy Policy | Exam Practice",
    description: "Privacy Policy of Exam Practice — what data we collect, how it is used, cookies, Google Analytics and your rights.",
    canonicalPath: "/privacy-policy"
  },
  "/terms": {
    status: 200,
    noIndex: false,
    title: "Terms of Use & Disclaimer | Exam Practice",
    description: "Terms of Use and Disclaimer of Exam Practice — an independent, free bilingual practice platform for RRB NTPC, Group D, ALP, Technician and SSC exam aspirants.",
    canonicalPath: "/terms"
  },
  "/percentage-mcq": {
    status: 200,
    noIndex: false,
    title: "Percentage MCQ Questions with Answers — RRB Practice | Exam Practice",
    description: "Practice Percentage MCQ questions with answers and fraction-table tricks for RRB NTPC, Group D and SSC exams. Hindi + English, free with solutions.",
    canonicalPath: "/percentage-mcq"
  },
  "/time-and-work-mcq": {
    status: 200,
    noIndex: false,
    title: "Time and Work MCQ Questions with Answers — RRB Practice | Exam Practice",
    description: "Practice Time and Work MCQ questions with answers — LCM method and pipes & cisterns — for RRB NTPC and SSC exams. Hindi + English, 100% free.",
    canonicalPath: "/time-and-work-mcq"
  },
  "/blood-relations-mcq": {
    status: 200,
    noIndex: false,
    title: "Blood Relations MCQ Questions with Answers — RRB Practice | Exam Practice",
    description: "Practice Blood Relations MCQ questions with answers and the family-tree method for RRB NTPC, Group D and SSC exams. Hindi + English, free.",
    canonicalPath: "/blood-relations-mcq"
  },
  "/indian-history-mcq": {
    status: 200,
    noIndex: false,
    title: "Indian History MCQ Questions with Answers — RRB Practice | Exam Practice",
    description: "Practice Indian History MCQ questions with answers — ancient, medieval and freedom struggle — for RRB NTPC and SSC exams. Hindi + English, free.",
    canonicalPath: "/indian-history-mcq"
  },
  "/rrb-group-d-mock-test": {
    status: 200,
    noIndex: false,
    title: "RRB Group D Mock Test Free — Level-1 CBT Practice | Exam Practice",
    description: "Free RRB Group D (Level-1) CBT mock test: 100 questions, 90 minutes, -1/3 negative marking, with solutions. Hindi + English.",
    canonicalPath: "/rrb-group-d-mock-test"
  },
  "/rrb-alp-mock-test": {
    status: 200,
    noIndex: false,
    title: "RRB ALP Mock Test Free — CBT-1 Practice | Exam Practice",
    description: "Free RRB ALP CBT-1 mock test practice: 75 questions in 60 minutes with solutions and analytics. Hindi + English, 100% free.",
    canonicalPath: "/rrb-alp-mock-test"
  },
  "/rrb-ntpc-cut-off": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Cut Off 2026 — Expected CBT-1 Cut Off Marks | Exam Practice",
    description: "RRB NTPC Cut Off 2026: expected CBT-1 cut off marks (UG & Graduate), previous trends and deciding factors — phir free Full Mock Test dekar score check karo.",
    canonicalPath: "/rrb-ntpc-cut-off"
  },
  "/rrb-ntpc-undergraduate-mock-test": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Undergraduate Mock Test Free — CBT-1 Practice | Exam Practice",
    description: "Free RRB NTPC Undergraduate (12th pass, CEN 07/2026) CBT-1 mock test: 100 questions, 90 minutes, GA 40, Maths 30, Reasoning 30, -1/3 marking, Hindi + English solutions.",
    canonicalPath: "/rrb-ntpc-undergraduate-mock-test"
  },
  "/rrb-ntpc-exam-pattern": {
    status: 200,
    noIndex: false,
    title: "RRB NTPC Exam Pattern 2026 — CBT-1 & CBT-2 Marks, Time | Exam Practice",
    description: "RRB NTPC exam pattern 2026: CBT-1 me 100 questions, 90 minutes, GA 40, Maths 30, Reasoning 30, +1/-1/3 marking; CBT-2 pattern aur free mock test practice.",
    canonicalPath: "/rrb-ntpc-exam-pattern"
  },
  "/maths-tricks-for-rrb": { status: 200, noIndex: false, title: "Maths Tricks for RRB NTPC — Fast Shortcuts | Exam Practice", description: "Learn fast Maths tricks for RRB NTPC: percentage fractions, LCM time-work, 5/18 speed rule and SI formula, with free Hindi + English MCQ practice.", canonicalPath: "/maths-tricks-for-rrb" },
  "/ssc-cgl-mock-test": { status: 200, noIndex: false, title: "SSC CGL Mock Test Free — Tier-1 Practice | Exam Practice", description: "Free SSC CGL Tier-1 mock test practice with Maths, Reasoning, English and GK MCQs, solutions and analytics in Hindi + English.", canonicalPath: "/ssc-cgl-mock-test" },
  "/rrb-technician-mock-test": { status: 200, noIndex: false, title: "RRB Technician Mock Test Free — CBT Practice | Exam Practice", description: "Free RRB Technician CBT mock test practice: Maths, Reasoning, General Science and GK MCQs with solutions in Hindi + English.", canonicalPath: "/rrb-technician-mock-test" },
  "/contact": {
    status: 200,
    noIndex: false,
    title: "Contact Us & Feedback | Exam Practice",
    description: "Send feedback, report an issue, or suggest new exam categories on Exam Practice.",
    canonicalPath: "/contact"
  },
  "/login": {
    status: 200,
    noIndex: true,
    title: "Student Login | Exam Practice",
    description: "Sign in to sync mock test attempts, bookmarks, and study streaks.",
    canonicalPath: "/login"
  },
  "/register": {
    status: 200,
    noIndex: true,
    title: "Create Student Account | Exam Practice",
    description: "Create a free student account to sync mock test attempts, bookmarks, and study streaks.",
    canonicalPath: "/register"
  },
  "/dashboard": {
    status: 200,
    noIndex: true,
    title: "Student Dashboard | Exam Practice",
    description: "Track your mock test accuracy, study streak, and recommended practice sessions.",
    canonicalPath: "/dashboard"
  },
  "/analytics": {
    status: 200,
    noIndex: true,
    title: "Performance Analytics | Exam Practice",
    description: "Analyze your competitive exam accuracy and topic mastery.",
    canonicalPath: "/analytics"
  },
  "/bookmarks": {
    status: 200,
    noIndex: true,
    title: "Bookmarks & Wrong Answer Notebook | Exam Practice",
    description: "Revise bookmarked questions and your wrong answer notebook.",
    canonicalPath: "/bookmarks"
  },
  "/leaderboard": {
    status: 200,
    title: "RRB NTPC Leaderboard — Top Students | Exam Practice",
    description: "See the top RRB NTPC students on Exam Practice by points, tests and correct answers. Take free mock tests and climb the rank list.",
    canonicalPath: "/leaderboard"
  },
  "/mistakes": {
    status: 200,
    noIndex: true,
    title: "Galtiyon ki Copy — Mistake Notebook | Exam Practice",
    description: "Revise every question you answered wrong, with your answer, the correct answer and simple explanations.",
    canonicalPath: "/mistakes"
  },
  "/results": {
    status: 200,
    noIndex: true,
    title: "My Results & Answer Key | Exam Practice",
    description: "View test scorecard with negative marking and answer explanations.",
    canonicalPath: "/results"
  },
  "/test": {
    status: 200,
    noIndex: true,
    title: "Interactive CBT Mock Test | Exam Practice",
    description: "Interactive CBT practice test with timer, question palette, review marking and negative marking.",
    canonicalPath: "/test"
  },
  "/profile": {
    status: 200,
    noIndex: true,
    title: "User Profile | Exam Practice",
    description: "Manage your target exam and language preferences.",
    canonicalPath: "/profile"
  },
  "/admin": {
    status: 200,
    noIndex: true,
    title: "Admin Panel | Exam Practice",
    description: "Manage questions, CSV import, exams, subjects, and PYQ papers.",
    canonicalPath: "/admin"
  }
};

// Server-rendered unique content for main SEO pages. The SPA shell alone gave
// crawlers only an H1 + one line + the same link list on every route, so pages
// looked thin/duplicate. This injects the real pattern table, syllabus topics
// and FAQs (same content the React landing page shows) into the HTML itself.
const NTPC_CBT1_TABLE = {
  caption: "RRB NTPC CBT-1 Exam Pattern",
  head: ["Section", "Questions", "Marks"],
  rows: [
    ["General Awareness", "40", "40"],
    ["Mathematics", "30", "30"],
    ["General Intelligence & Reasoning", "30", "30"],
    ["Total (90 minutes, +1 sahi / -1/3 galat)", "100", "100"]
  ]
};
const NTPC_TOPICS = [
  "Maths: Number System, Percentage, Profit & Loss, Time & Work, Time-Speed-Distance, Simple & Compound Interest, Average, Ratio, HCF-LCM, Algebra, Geometry, Mensuration, Data Interpretation",
  "Reasoning: Coding-Decoding, Number Series, Blood Relations, Direction Sense, Syllogism, Analogy, Classification, Ranking, Venn Diagram, Statement & Conclusion",
  "General Awareness: Indian History, Geography, Polity (Constitution, Articles), Economy, General Science (Physics, Chemistry, Biology), Current Affairs, Sports, Awards, Books & Authors"
];
const ROUTE_SEO_CONTENT = {
  "/rrb-ntpc-mock-test": {
    intro: [
      "RRB NTPC CBT-1 me 100 sawaal sirf 90 minute me karne hote hain, matlab har sawaal ke liye ek minute se bhi kam samay. Mock test hi woh practice hai jo asli exam hall jaisa mahaul deti hai: timer chalta rehta hai, -1/3 negative marking ka pressure rehta hai, aur decide karna padta hai kaunsa sawaal chhodna hai aur kaunsa attempt karna hai.",
      "Exam Practice par full mock test bilkul free hai aur login ke bina bhi shuru ho jata hai. Har sawaal Hindi + English dono bhashaon me milta hai, bilkul asli RRB paper ki tarah. Test khatm hote hi score, sahi-galat jawab aur har sawaal ka detailed solution mil jata hai."
    ],
    table: NTPC_CBT1_TABLE,
    topicsHeading: "CBT-1 syllabus topics jo mock me aate hain",
    topics: NTPC_TOPICS,
    faqs: [
      { q: "Kya RRB NTPC mock test bilkul free hai?", a: "Haan, full mock test, practice sets aur daily quiz sab bilkul free hain. Login ke bina guest mode me bhi test shuru kar sakte hain." },
      { q: "Mock test me kitne sawaal aur kitna samay milta hai?", a: "Full mock asli CBT-1 pattern par hai: 100 sawaal, 90 minute, General Awareness 40, Maths 30, Reasoning 30, aur -1/3 negative marking." },
      { q: "Kya sawaal Hindi aur English dono me milte hain?", a: "Haan, har sawaal bilingual Hindi + English mode me milta hai aur solution bhi dono bhashaon me diya jata hai." },
      { q: "Hafte me kitne mock test dene chahiye?", a: "Kam se kam ek full mock hafte me dein, beech ke dinon me topic-wise practice aur roz ka Daily Quiz karein." }
    ]
  },
  "/rrb-ntpc-syllabus": {
    intro: [
      "RRB NTPC CBT-1 syllabus teen sections me banta hai: General Awareness (40 sawaal), Mathematics (30 sawaal) aur General Intelligence & Reasoning (30 sawaal). Kul 100 sawaal, 90 minute, har sahi jawab par +1 aur har galat jawab par -1/3 mark.",
      "Syllabus ko topic-wise todkar padhna sabse aasan tareeka hai. Pehle woh topics khatm karein jo har shift me repeat hote hain — Maths me Percentage aur Time & Work, Reasoning me Coding-Decoding aur Number Series, GA me History aur Polity. Har topic ki free practice isi site par Hindi + English me milti hai."
    ],
    table: NTPC_CBT1_TABLE,
    topicsHeading: "Section-wise syllabus (topic list)",
    topics: NTPC_TOPICS,
    faqs: [
      { q: "RRB NTPC CBT-1 me kitne sawaal hote hain?", a: "CBT-1 me kul 100 sawaal hote hain: General Awareness 40, Mathematics 30 aur Reasoning 30. Samay 90 minute milta hai." },
      { q: "Syllabus me sabse zyada marks kis section se aate hain?", a: "General Awareness se 40 marks aate hain, isliye History, Polity, Geography aur Science ki roz ki revision sabse zyada fayda deti hai." },
      { q: "Maths ke kaunse topics pehle padhein?", a: "Percentage, Profit & Loss, Time & Work, Number System aur Simple Interest pehle karein — ye har shift me repeat hote hain." },
      { q: "Kya syllabus ki topic-wise practice free hai?", a: "Haan, har topic ki practice Hindi + English me bilkul free hai, solution ke saath." }
    ]
  },
  "/rrb-ntpc-previous-year-questions": {
    intro: [
      "RRB NTPC ke paper me topics aur templates har saal repeat hote hain, bas numbers aur naam badal jate hain. Isiliye previous year questions (PYQ) solve karna exam ki sabse seedhi taiyaari hai — aap wahi padh rahe hain jo examiner pehle poochh chuka hai.",
      "Exam Practice par 2016, 2021 aur 2025 ke CBT-1 papers se liye gaye asli sawaal Practice Set 4 aur Set 5 me diye gaye hain, har sawaal ke saath sahi jawab aur Hindi + English solution ke saath. PYQ set ko hamesha timer laga kar dein, jaise asli exam ho."
    ],
    table: NTPC_CBT1_TABLE,
    topicsHeading: "PYQ me sabse zyada repeat hone wale topics",
    topics: [
      "Maths ke repeat topics: Percentage, Profit & Loss, Time & Work, SI-CI, HCF-LCM, Number System",
      "Reasoning ke repeat topics: Coding-Decoding, Number Series, Blood Relations, Direction Sense",
      "GA ke repeat topics: Indian History, Polity Articles, Geography, General Science, Current Affairs"
    ],
    faqs: [
      { q: "RRB NTPC previous year questions kahan milenge?", a: "Exam Practice par Practice Set 4 aur Set 5 me 2016, 2021 aur 2025 ke asli CBT-1 sawaal jawab aur solution ke saath free milte hain." },
      { q: "Kya PYQ solve karne se sach me fayda hota hai?", a: "Haan, kyunki RRB me topics aur templates repeat hote hain. PYQ se weightage, paper ka level aur apni kamzori — teeno pata chalte hain." },
      { q: "PYQ Hindi me milte hain kya?", a: "Haan, har sawaal aur solution Hindi + English bilingual mode me milta hai." },
      { q: "PYQ ke baad kya karna chahiye?", a: "Galat sawaalon ke topics ki topic-wise practice karein, phir full mock test dein aur roz Daily Quiz karein." }
    ]
  },
  "/rrb-ntpc-cut-off": {
    intro: [
      "Cut off woh sabse kam marks hote hain jinke upar wale candidates ko next stage ke liye shortlist kiya jata hai. RRB NTPC CBT-1 ek screening test hai — iske normalized marks par CBT-2 ke liye merit banti hai.",
      "Cut off sabke liye ek jaisi nahi hoti: ye har RRB zone, har post aur har category (UR, OBC, EWS, SC, ST) ke liye alag jaari hoti hai. Pichhle cycles me zyadatar zones me UR category ki CBT-1 cut off lagbhag 60-80 marks (100 me se) ke beech rahi hai — ye sirf pichhle trends par based andaaz hai, official data nahi. Official cut off sirf result ke saath RRB ki website par milti hai."
    ],
    table: NTPC_CBT1_TABLE,
    topicsHeading: "Cut off decide karne wale factors",
    topics: [
      "Vacancies aur applicants ki sankhya — seats kam, candidates zyada to cut off upar",
      "Paper ka difficulty level — aasan paper wale saal cut off zyada rehti hai",
      "Normalization — cut off raw marks par nahi, normalized marks par banti hai",
      "Category aur zone — UR aam taur par sabse upar, har zone ka competition alag"
    ],
    faqs: [
      { q: "RRB NTPC CBT-1 cut off kitni jaati hai?", a: "Pichhle cycles me zyadatar zones me UR cut off lagbhag 60-80 marks ke beech rahi hai. Ye andaaz hai, official cut off result ke saath RRB jaari karta hai." },
      { q: "Cut off zone-wise alag kyun hoti hai?", a: "Har zone ki vacancies, applicants aur competition alag hota hai, isliye cut off zone, post aur category ke hisaab se alag banti hai." },
      { q: "Normalization kya hai?", a: "Exam kai shifts me hota hai; sabko barabar mauka dene ke liye RRB marks ko ek scale par le aata hai. Cut off inhi normalized marks par banti hai." },
      { q: "Kitna score target rakhein?", a: "Practice tests me 75+ marks ka target safe hai, saath me accuracy par dhyaan dein kyunki galat jawab par -1/3 mark kat-ta hai." }
    ]
  },
  "/rrb-group-d-mock-test": {
    intro: [
      "RRB Group D (Level-1) CBT me 100 sawaal 90 minute me hote hain: General Science 25, Mathematics 25, General Intelligence & Reasoning 30 aur General Awareness & Current Affairs 20. Har sahi jawab par +1 aur galat par -1/3 mark.",
      "Group D me Reasoning aur Science milakar 55 sawaal hote hain, isliye in dono ki roz ki practice sabse zyada marks deti hai. Yahan timer ke saath asli pattern par mock dein, solution padhein aur galtiyon ko topic-wise practice se sudhaarein — bilkul free, Hindi + English me."
    ],
    table: {
      caption: "RRB Group D (Level-1) CBT Exam Pattern",
      head: ["Section", "Questions", "Marks"],
      rows: [
        ["General Science", "25", "25"],
        ["Mathematics", "25", "25"],
        ["General Intelligence & Reasoning", "30", "30"],
        ["General Awareness & Current Affairs", "20", "20"],
        ["Total (90 minutes, +1 sahi / -1/3 galat)", "100", "100"]
      ]
    },
    topicsHeading: "Group D syllabus topics",
    topics: [
      "General Science: Physics, Chemistry aur Life Science ke basic concepts (Class 10 level)",
      "Maths: Number System, Percentage, Profit & Loss, Time & Work, SI-CI, Average, Ratio, Mensuration",
      "Reasoning: Coding-Decoding, Number Series, Blood Relations, Direction, Analogy, Venn Diagram",
      "GA & Current Affairs: History, Geography, Polity, Sports, Awards, roz ki current affairs"
    ],
    faqs: [
      { q: "RRB Group D CBT me kitne sawaal hote hain?", a: "100 sawaal, 90 minute: General Science 25, Maths 25, Reasoning 30 aur GA & Current Affairs 20." },
      { q: "Kya Group D mock test free hai?", a: "Haan, mock test aur topic-wise practice bilkul free hain, Hindi + English me solution ke saath." },
      { q: "Negative marking kitni hai?", a: "Har galat jawab par 1/3 mark kat-ta hai, isliye andha guess na karein." }
    ]
  },
  "/rrb-alp-mock-test": {
    intro: [
      "RRB ALP CBT-1 me 75 sawaal sirf 60 minute me hote hain: Mathematics 20, Mental Ability (Reasoning) 25, General Science 20 aur General Awareness 10. Har sahi jawab par +1 aur galat par -1/3 mark.",
      "ALP me samay sabse kam milta hai, isliye speed hi sab kuch hai. Mental Ability ke 25 sawaal sabse zyada weightage rakhte hain. Timer ke saath mock dekar pehle speed banayein, phir solution padhkar accuracy sudhaarein — bilkul free, Hindi + English me."
    ],
    table: {
      caption: "RRB ALP CBT-1 Exam Pattern",
      head: ["Section", "Questions", "Marks"],
      rows: [
        ["Mathematics", "20", "20"],
        ["Mental Ability (Reasoning)", "25", "25"],
        ["General Science", "20", "20"],
        ["General Awareness", "10", "10"],
        ["Total (60 minutes, +1 sahi / -1/3 galat)", "75", "75"]
      ]
    },
    topicsHeading: "ALP CBT-1 syllabus topics",
    topics: [
      "Maths: Number System, Percentage, Time & Work, Speed-Distance, SI-CI, Average, Geometry basics",
      "Mental Ability: Coding-Decoding, Series, Blood Relations, Direction, Syllogism, Analogy",
      "General Science: Physics, Chemistry, Biology ke basic concepts",
      "General Awareness: Current Affairs, History, Geography, Polity ke aasan sawaal"
    ],
    faqs: [
      { q: "RRB ALP CBT-1 me kitne sawaal hote hain?", a: "75 sawaal, 60 minute: Maths 20, Mental Ability 25, General Science 20 aur GA 10." },
      { q: "Kya ALP mock test free hai?", a: "Haan, mock aur practice bilkul free hain, Hindi + English me solution ke saath." },
      { q: "ALP me sabse zyada marks kis section se aate hain?", a: "Mental Ability (Reasoning) ke 25 sawaal sabse zyada hain, isliye iski roz practice karein." }
    ]
  },
  "/rrb-ntpc-undergraduate-mock-test": {
    intro: [
      "RRB NTPC Undergraduate (12th pass) posts ke liye CBT-1 pattern Graduate posts jaisa hi hai: 100 sawaal, 90 minute — General Awareness 40, Mathematics 30 aur Reasoning 30, har sahi jawab par +1 aur galat par -1/3 mark.",
      "Undergraduate candidates ke liye sabse bada fayda ye hai ki syllabus Class 12 level ka rehta hai aur topics wahi repeat hote hain jo pichhle papers me aaye hain. Yahan timer ke saath full mock dein, PYQ solve karein aur roz Daily Quiz se streak banayein — bilkul free, Hindi + English me."
    ],
    table: NTPC_CBT1_TABLE,
    topicsHeading: "Undergraduate CBT-1 syllabus topics",
    topics: NTPC_TOPICS,
    faqs: [
      { q: "RRB NTPC Undergraduate CBT-1 pattern kya hai?", a: "100 sawaal, 90 minute: General Awareness 40, Maths 30, Reasoning 30, +1 sahi par aur -1/3 galat par." },
      { q: "Kya Undergraduate mock test free hai?", a: "Haan, full mock, practice sets aur daily quiz bilkul free hain, login ke bina bhi." },
      { q: "Undergraduate aur Graduate pattern me kya farak hai?", a: "CBT-1 pattern dono ka ek jaisa hai; farak posts, eligibility aur cut off ka hota hai." }
    ]
  },
  "/rrb-ntpc-exam-pattern": {
    intro: [
      "RRB NTPC exam do CBT stages me hota hai. CBT-1 screening test hai: 100 sawaal, 90 minute — General Awareness 40, Mathematics 30, Reasoning 30. Har sahi jawab par +1 mark aur har galat jawab par -1/3 mark kat-ta hai.",
      "CBT-2 me 120 sawaal 90 minute me hote hain: General Awareness 50, Mathematics 35 aur Reasoning 35. CBT-1 ke normalized marks par CBT-2 ki merit banti hai, isliye pehle stage me accuracy aur speed dono zaroori hain. Pattern hamesha latest official RRB notification se confirm karein."
    ],
    table: {
      caption: "RRB NTPC CBT-1 aur CBT-2 Exam Pattern",
      head: ["Stage / Section", "Questions", "Time"],
      rows: [
        ["CBT-1: General Awareness", "40", "90 minutes (kul)"],
        ["CBT-1: Mathematics", "30", ""],
        ["CBT-1: Reasoning", "30", ""],
        ["CBT-2: General Awareness", "50", "90 minutes (kul)"],
        ["CBT-2: Mathematics", "35", ""],
        ["CBT-2: Reasoning", "35", ""],
        ["Marking (dono stages): +1 sahi / -1/3 galat", "100 / 120", ""]
      ]
    },
    topicsHeading: "Pattern ke hisaab se taiyaari",
    topics: NTPC_TOPICS,
    faqs: [
      { q: "RRB NTPC CBT-1 me kitne sawaal aur kitna samay hai?", a: "100 sawaal, 90 minute: GA 40, Maths 30, Reasoning 30." },
      { q: "RRB NTPC CBT-2 pattern kya hai?", a: "120 sawaal, 90 minute: GA 50, Maths 35, Reasoning 35." },
      { q: "Negative marking kitni hai?", a: "Dono stages me har galat jawab par 1/3 mark kat-ta hai." },
      { q: "Pattern kahan se confirm karein?", a: "Hamesha latest official RRB notification se pattern aur syllabus confirm karein." }
    ]
  }
};

function escapeHtmlText(value) {
  return String(value || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderSeoContentSection(content) {
  const parts = ['<section aria-label="Exam pattern, syllabus and FAQs">'];
  (content.intro || []).forEach((para) => parts.push(`<p>${escapeHtmlText(para)}</p>`));
  if (content.table) {
    parts.push(`<h2>${escapeHtmlText(content.table.caption)}</h2>`);
    parts.push("<table><thead><tr>" + content.table.head.map((h) => `<th>${escapeHtmlText(h)}</th>`).join("") + "</tr></thead><tbody>");
    content.table.rows.forEach((row) => {
      parts.push("<tr>" + row.map((cell) => `<td>${escapeHtmlText(cell)}</td>`).join("") + "</tr>");
    });
    parts.push("</tbody></table>");
  }
  if (content.topics && content.topics.length) {
    parts.push(`<h2>${escapeHtmlText(content.topicsHeading || "Syllabus topics")}</h2><ul>`);
    content.topics.forEach((topic) => parts.push(`<li>${escapeHtmlText(topic)}</li>`));
    parts.push("</ul>");
  }
  if (content.faqs && content.faqs.length) {
    parts.push("<h2>Aksar poochhe jaane wale sawaal (FAQs)</h2>");
    content.faqs.forEach((faq) => {
      parts.push(`<h3>${escapeHtmlText(faq.q)}</h3><p>${escapeHtmlText(faq.a)}</p>`);
    });
  }
  parts.push("</section>");
  return parts.join("\n");
}

function escapeHtmlAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function resolveRouteSeo(path, searchParams) {
  const normalized = path || "/";
  const entry = ROUTE_SEO_META[normalized];
  if (!entry) {
    return {
      status: 404,
      noIndex: true,
      title: "404 Page Not Found | Exam Practice",
      description: "The page you opened does not exist on Exam Practice. Return to mock tests or topic-wise MCQ practice.",
      canonicalPath: normalized
    };
  }
  const hasPersonalSessionFilter =
    normalized === "/practice/session" &&
    searchParams &&
    Boolean(searchParams.get("q") || ["bookmarks", "wrong"].includes(searchParams.get("mode") || ""));
  return {
    ...entry,
    noIndex: entry.noIndex || hasPersonalSessionFilter
  };
}

function applyRouteSeoToHtml(html, seo, origin) {
  const safeOrigin = String(origin || "https://exampractice.sk0814629.workers.dev").replace(/\/$/, "");
  const canonicalUrl = `${safeOrigin}${seo.canonicalPath.startsWith("/") ? seo.canonicalPath : `/${seo.canonicalPath}`}`;
  const robotsValue = seo.noIndex ? "noindex, nofollow" : "index, follow, max-image-preview:large, max-snippet:-1";
  const escTitle = escapeHtmlAttr(seo.title);
  const escDesc = escapeHtmlAttr(seo.description);
  const escCanonical = escapeHtmlAttr(canonicalUrl);

  let out = String(html || "");
  out = out.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escTitle}</title>`);
  out = out.replace(
    /<meta\s+name="description"[\s\S]*?>/i,
    `<meta name="description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+name="robots"[\s\S]*?>/i,
    `<meta name="robots" content="${robotsValue}" />`
  );
  out = out.replace(
    /<link\s+rel="canonical"[\s\S]*?>/i,
    `<link rel="canonical" href="${escCanonical}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"[\s\S]*?>/i,
    `<meta property="og:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"[\s\S]*?>/i,
    `<meta property="og:description" content="${escDesc}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"[\s\S]*?>/i,
    `<meta property="og:url" content="${escCanonical}" />`
  );
  if (!out.includes("og:image:alt")) {
    out = out.replace(
      /(<meta\s+property="og:image"[\s\S]*?>)/i,
      `$1\n    <meta property="og:image:alt" content="Exam Practice — Free RRB NTPC Mock Test 2026" />\n    <meta property="og:image:width" content="1200" />\n    <meta property="og:image:height" content="630" />`
    );
  }
  out = out.replace(
    /<meta\s+name="twitter:title"[\s\S]*?>/i,
    `<meta name="twitter:title" content="${escTitle}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"[\s\S]*?>/i,
    `<meta name="twitter:description" content="${escDesc}" />`
  );

  // Unique crawler-visible heading + intro per route: the SPA shell ships one
  // generic fallback block, so swap in this route's own H1 and description.
  const h1Text = seo.title.replace(/\s*\|\s*Exam Practice\s*$/, "");
  out = out.replace(/(<h1[^>]*>)[\s\S]*?(<\/h1>)/i, `$1${escapeHtmlAttr(h1Text)}$2`);
  out = out.replace(
    /(<p class="text-sm text-slate-600">)[\s\S]*?(<\/p>)/i,
    `$1${escDesc}$2`
  );

  // Unique server-rendered content (pattern table, topics, FAQs) per route.
  const seoContent = ROUTE_SEO_CONTENT[seo.canonicalPath];
  if (seoContent && !seo.noIndex && seo.status === 200) {
    out = out.replace(/<\/main>/i, `${renderSeoContentSection(seoContent)}\n      </main>`);
  }

  // Server-side structured data so crawlers see schema without rendering JS.
  if (!seo.noIndex && seo.status === 200) {
    const graph = [];
    if (seo.canonicalPath === "/") {
      graph.push({
        "@type": "WebSite",
        name: "Exam Practice",
        alternateName: "Exam Practice - RRB Practice Set",
        url: canonicalUrl,
        inLanguage: ["en-IN", "hi-IN"]
      });
      graph.push({
        "@type": "EducationalOrganization",
        name: "Exam Practice",
        url: canonicalUrl,
        logo: `${safeOrigin}/logo.svg`,
        description: seo.description
      });
    } else {
      graph.push({
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${safeOrigin}/` },
          { "@type": "ListItem", position: 2, name: h1Text, item: canonicalUrl }
        ]
      });
    }
    const faqContent = ROUTE_SEO_CONTENT[seo.canonicalPath];
    if (faqContent && faqContent.faqs && faqContent.faqs.length) {
      graph.push({
        "@type": "FAQPage",
        mainEntity: faqContent.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a }
        }))
      });
    }
    const jsonLd = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
    out = out.replace(/<\/head>/i, `<script type="application/ld+json">${jsonLd}</script>\n  </head>`);
  }
  return out;
}

async function handle(request, env) {
  const url = new URL(request.url);
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const method = request.method.toUpperCase();

  if (!path.startsWith("/api/")) {
    if ((method === "GET" || method === "HEAD") && LEGACY_REDIRECTS[path]) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: `${url.origin}${LEGACY_REDIRECTS[path]}${url.search || ""}`,
          "Cache-Control": "public, max-age=3600"
        }
      });
    }

    const isStaticAsset = /\.(?:css|js|mjs|map|svg|png|jpe?g|webp|gif|ico|woff2?|ttf|eot|xml|txt|json|pdf|wasm)$/i.test(path);
    if (!env.ASSETS) {
      if ((method === "GET" || method === "HEAD") && !isStaticAsset) {
        const seo = resolveRouteSeo(path, url.searchParams);
        return new Response("Not Found", { status: seo.status });
      }
      return new Response("Not Found", { status: 404 });
    }

    const assetRes = await env.ASSETS.fetch(request);
    if ((method === "GET" || method === "HEAD") && !isStaticAsset) {
      const contentType = assetRes.headers.get("Content-Type") || "";
      if (contentType.includes("text/html")) {
        const seo = resolveRouteSeo(path, url.searchParams);
        const headers = new Headers(assetRes.headers);
        headers.delete("content-length");
        headers.delete("content-encoding");
        headers.set("Content-Type", "text/html; charset=utf-8");
        headers.set("X-Robots-Tag", seo.noIndex ? "noindex, nofollow" : "index, follow");
        headers.set(
          "Cache-Control",
          seo.noIndex || seo.status >= 400 ? "no-store" : "public, max-age=300"
        );
        if (method === "HEAD") {
          return new Response(null, { status: seo.status, headers });
        }
        const rewritten = applyRouteSeoToHtml(await assetRes.text(), seo, url.origin);
        return new Response(rewritten, { status: seo.status, headers });
      }
    }
    if (path.startsWith("/assets/") && assetRes.status === 200) {
      const headers = new Headers(assetRes.headers);
      headers.set("Cache-Control", "public, max-age=31536000, immutable");
      return new Response(assetRes.body, { status: assetRes.status, headers });
    }
    return assetRes;
  }

  if (method === "OPTIONS") {
    const origin = request.headers.get("Origin");
    if (origin && !isAllowedOrigin(origin, request, env)) return json({ error: "Origin is not allowed." }, 403, request, env);
    return new Response(null, { status: 204, headers: {
      "Access-Control-Allow-Origin": origin || url.origin,
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Authorization, Content-Type",
      "Access-Control-Max-Age": "600",
      "Vary": "Origin"
    } });
  }
  const origin = request.headers.get("Origin");
  if (origin && !isAllowedOrigin(origin, request, env)) return json({ error: "Origin is not allowed." }, 403, request, env);

  if (path === "/api/health" && method === "GET") {
    if (!env.DB) return json({ status: "database_unavailable" }, 503, request, env);
    await env.DB.prepare("SELECT 1 AS ok").first();
    return json({ status: "ok" }, 200, request, env);
  }

  requireDb(env);

  if (path === "/api/exams" && method === "GET") {
    const result = await env.DB.prepare(`SELECT e.slug, e.name, e.description, e.status, e.sort_order,
      COUNT(q.id) AS published_question_count
      FROM exams e LEFT JOIN questions q ON q.exam_id = e.id AND q.status = 'published'
      GROUP BY e.id ORDER BY e.sort_order, e.name`).all();
    return json({ exams: result.results || [] }, 200, request, env);
  }

  const examQuestions = /^\/api\/exams\/([a-z0-9-]+)\/questions$/.exec(path);
  if (examQuestions && method === "GET") return publicQuestions(request, env, url, examQuestions[1]);

  if (path === "/api/attempts" && method === "POST") return createAttempt(request, env);
  const attempt = /^\/api\/attempts\/([a-f0-9-]+)\/(answers|submit)$/.exec(path);
  if (attempt && attempt[2] === "answers" && method === "POST") return saveAttemptAnswers(request, env, attempt[1]);
  if (attempt && attempt[2] === "submit" && method === "POST") return submitAttempt(request, env, attempt[1]);

  if (path === "/api/admin/questions" && method === "POST") return createAdminQuestion(request, env);
  const publish = /^\/api\/admin\/questions\/([a-zA-Z0-9_-]+)\/(publish|archive)$/.exec(path);
  if (publish && method === "POST") return adminQuestionStatus(request, env, publish[1], publish[2] === "publish" ? "published" : "archived");

  throw notFound("API route not found.");
}

export default {
  async fetch(request, env, ctx) {
    try {
      const url = new URL(request.url);
      const cacheable = request.method === "GET" &&
        (url.pathname === "/api/exams" || /^\/api\/exams\/[a-z0-9-]+\/questions$/.test(url.pathname));
      const origin = request.headers.get("Origin") || "same-origin";
      const cacheUrl = new URL(request.url);
      cacheUrl.searchParams.set("__cache_origin", origin);
      const cacheKey = new Request(cacheUrl.toString(), { method: "GET" });

      if (cacheable && typeof caches !== "undefined" && caches.default) {
        try {
          const cached = await caches.default.match(cacheKey);
          if (cached) return cached;
        } catch {
          // Ignore cache lookup failures
        }
      }

      const response = await handle(request, env);
      if (cacheable && response.status === 200 && typeof caches !== "undefined" && caches.default) {
        try {
          const headers = new Headers(response.headers);
          headers.set("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=600");
          const cacheResponse = new Response(response.body, { status: response.status, headers });
          const put = caches.default.put(cacheKey, cacheResponse.clone());
          if (ctx && typeof ctx.waitUntil === "function") ctx.waitUntil(put);
          else await put;
          return cacheResponse;
        } catch {
          return response;
        }
      }
      return response;
    } catch (error) {
      const status = Number.isInteger(error.status) ? error.status : 500;
      if (status >= 500) console.error("RRB API request failed", error && error.name ? error.name : "Error");
      return json({ error: status >= 500 ? "The request could not be completed." : error.message }, status, request, env);
    }
  }
};

export const __test = { toPublicQuestionRows, cleanText, isAllowedOrigin, resolveRouteSeo, applyRouteSeoToHtml, ROUTE_SEO_CONTENT };
