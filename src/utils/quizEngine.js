/**
 * Reusable MCQ Validation, Grading, Option Shuffling, Analytics & CSV Helpers
 */

export const LETTERS = ["A", "B", "C", "D"];

export function roundMarks(value) {
  const rounded = Number(Number(value || 0).toFixed(2));
  return Object.is(rounded, -0) || rounded === 0 ? 0 : rounded;
}

export function formatMarksLabel(value) {
  const num = Number(value || 0);
  if (Math.abs(num - 1 / 3) < 0.005) return "0.33 (1/3)";
  if (Math.abs(num - 2 / 3) < 0.005) return "0.67 (2/3)";
  return String(roundMarks(num)).replace(/\.00$/, "");
}

export function normalizeQuestionStem(text) {
  return String(text || "")
    .replace(/^\s*(?:Q\.?\s*|प्रश्न\s*)?\d+\s*[\.\):\-]\s*/u, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

export function sanitizeQuestion(q) {
  if (!q || typeof q !== "object" || !q.id) return null;
  const opts = Array.isArray(q.options) && q.options.length === 4 ? q.options : null;
  if (!opts || opts.some((o) => typeof o !== "string" || !o.trim())) return null;
  const ans = Number(q.answer);
  if (!Number.isInteger(ans) || ans < 0 || ans > 3) return null;
  if (typeof q.question !== "string" || !q.question.trim()) return null;

  const safeSourceType = ["practice", "pyq", "ai_draft", "unverified"].includes(q.sourceType)
    ? q.sourceType
    : "practice";
  const isVerifiedPyq =
    safeSourceType === "pyq" &&
    q.sourceVerified === true &&
    Number.isInteger(Number(q.pyqYear)) &&
    Number(q.pyqYear) >= 1950;

  return {
    ...q,
    id: String(q.id).trim(),
    answer: ans,
    options: opts.map((o) => o.trim()),
    difficulty: ["easy", "medium", "hard"].includes(q.difficulty) ? q.difficulty : "medium",
    examSlug: q.examSlug || "rrb-ntpc-cbt-1",
    subjectSlug: q.subjectSlug || "general-awareness",
    legacySubject: q.legacySubject || "General Awareness",
    topicSlug: q.topicSlug || "general",
    explanation: typeof q.explanation === "string" ? q.explanation.trim() : "",
    sourceType: safeSourceType === "pyq" && !isVerifiedPyq ? "unverified" : safeSourceType,
    sourceVerified: isVerifiedPyq,
    pyqYear: isVerifiedPyq ? Number(q.pyqYear) : null,
    pyqShift: isVerifiedPyq ? String(q.pyqShift || "").trim() : "",
    isPublished: q.isPublished !== false
  };
}

/**
 * Deduplicates questions by ID and normalized stem, preserving first occurrence cleanly.
 */
export function dedupeQuestions(questions) {
  const seenIds = new Set();
  const seenStems = new Set();
  const out = [];
  for (const raw of questions || []) {
    const q = sanitizeQuestion(raw);
    if (!q) continue;
    const stem = normalizeQuestionStem(q.question);
    if (seenIds.has(q.id) || (stem && seenStems.has(stem))) continue;
    seenIds.add(q.id);
    if (stem) seenStems.add(stem);
    out.push(q);
  }
  return out;
}

export function validateQuestionRecord(q, existingIds = new Set(), existingStems = new Set()) {
  const errors = [];
  if (!q || typeof q !== "object") return ["Invalid question object."];

  if (!q.id || typeof q.id !== "string" || !q.id.trim()) {
    errors.push("Question ID is required.");
  } else if (existingIds.has(q.id.trim())) {
    errors.push(`Duplicate question ID: ${q.id}`);
  }

  if (!q.question || typeof q.question !== "string" || !q.question.trim()) {
    errors.push(`Question ${q.id || ""}: Question text is required.`);
  } else if (existingStems.has(normalizeQuestionStem(q.question))) {
    errors.push(`Question ${q.id || ""}: Duplicate question text detected.`);
  }

  if (!Array.isArray(q.options) || q.options.length !== 4) {
    errors.push(`Question ${q.id || ""}: Exactly 4 options are required.`);
  } else if (q.options.some((o) => typeof o !== "string" || !o.trim())) {
    errors.push(`Question ${q.id || ""}: All 4 options must be non-empty.`);
  }

  if (typeof q.answer !== "number" || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
    errors.push(`Question ${q.id || ""}: Correct answer index must be 0, 1, 2, or 3.`);
  }

  if (!q.explanation || typeof q.explanation !== "string" || !q.explanation.trim()) {
    errors.push(`Question ${q.id || ""}: Detailed explanation is required.`);
  }

  if (q.sourceType === "pyq" || q.sourceVerified === true || q.pyqYear) {
    const yr = Number(q.pyqYear);
    if (q.sourceType !== "pyq" && (q.sourceVerified === true || q.pyqYear)) {
      errors.push(`Question ${q.id || ""}: Non-PYQ/generated questions cannot carry verified PYQ or exam year tags.`);
    } else {
      if (!Number.isInteger(yr) || yr < 1950 || yr > new Date().getFullYear() + 1) {
        errors.push(`Question ${q.id || ""}: Valid PYQ year is required.`);
      }
      if (!q.sourceVerified) {
        errors.push(`Question ${q.id || ""}: PYQ entries must be source-verified.`);
      }
      if (!String(q.pyqShift || q.sourceNote || "").trim()) {
        errors.push(`Question ${q.id || ""}: PYQ entries require a shift or source reference.`);
      }
    }
  }

  return errors;
}

export function validateQuestionCollection(questions) {
  const seen = new Set();
  const seenStems = new Set();
  const errors = [];
  for (const q of questions) {
    const qErrs = validateQuestionRecord(q, seen, seenStems);
    if (q?.id) seen.add(String(q.id).trim());
    if (q?.question) seenStems.add(normalizeQuestionStem(q.question));
    errors.push(...qErrs);
  }
  return { valid: errors.length === 0, total: questions.length, uniqueCount: seen.size, errors };
}

/**
 * Shuffles option display order without losing the correct answer mapping.
 * Returns { shuffledOptions, optionOrder } where optionOrder[displayIdx] = originalIdx.
 */
export function buildShuffledOptions(options, shouldShuffle = true) {
  const order = [0, 1, 2, 3];
  if (shouldShuffle) {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  }
  return {
    optionOrder: order,
    displayOptions: order.map((origIdx) => options[origIdx])
  };
}

/**
 * Authoritative grading engine: ignores any pre-calculated client marks,
 * validates every submitted question ID and option index (0..3), and applies marking rules.
 */
export function verifyAndGradeAttempt({
  attemptId,
  title,
  mode,
  setNumber = null,
  examSlug = "rrb-ntpc-cbt-1",
  assignedQuestions,
  optionOrders = null,
  answerMap = {},
  timeSpentMap = {},
  positiveMarks = 1,
  negativeMarks = 1 / 3,
  durationSeconds = 900,
  timeTakenSec = 0,
  submittedAt = new Date().toISOString()
}) {
  if (!Array.isArray(assignedQuestions) || assignedQuestions.length === 0) {
    return { ok: false, error: "No questions assigned to this attempt." };
  }

  const dedupedAssigned = [];
  const seenAssigned = new Set();
  for (const q of assignedQuestions) {
    if (q && q.id && !seenAssigned.has(q.id)) {
      seenAssigned.add(q.id);
      dedupedAssigned.push(q);
    }
  }
  if (!dedupedAssigned.length) {
    return { ok: false, error: "No valid questions assigned to this attempt." };
  }

  const posMarks = Number(positiveMarks ?? 1);
  const negMarks = Number(negativeMarks ?? 0);
  const durSec = Number(durationSeconds ?? 900);
  if (!Number.isFinite(posMarks) || posMarks < 0 || posMarks > 10) {
    return { ok: false, error: "Invalid positive marking configuration." };
  }
  if (!Number.isFinite(negMarks) || negMarks < 0 || negMarks > 10) {
    return { ok: false, error: "Invalid negative marking configuration." };
  }
  if (!Number.isFinite(durSec) || durSec < 60 || durSec > 4 * 3600) {
    return { ok: false, error: "Invalid test duration configuration (must be 1 to 240 minutes)." };
  }
  const assignedMap = new Map(dedupedAssigned.map((q) => [q.id, q]));
  for (const qId of Object.keys(answerMap)) {
    if (!assignedMap.has(qId)) {
      return { ok: false, error: `Answer submitted for unassigned question (${qId}).` };
    }
    const sel = answerMap[qId];
    if (sel !== null && sel !== undefined && (!Number.isInteger(sel) || sel < 0 || sel > 3)) {
      return { ok: false, error: `Invalid option selection for question ${qId}.` };
    }
  }

  let correct = 0;
  let wrong = 0;
  let skipped = 0;
  const sectionStats = {};
  const topicStats = {};
  const reviewItems = [];

  dedupedAssigned.forEach((q, idx) => {
    const order = Array.isArray(optionOrders?.[q.id]) && optionOrders[q.id].length === 4 ? optionOrders[q.id] : [0, 1, 2, 3];
    const displaySelection = answerMap[q.id] ?? null;
    const originalSelection = displaySelection === null ? null : order[displaySelection];
    const subjectKey = q.legacySubject || q.subjectSlug || "General";
    const topicKey = q.topicSlug || "general";

    if (!sectionStats[subjectKey]) {
      sectionStats[subjectKey] = { total: 0, attempted: 0, correct: 0, wrong: 0, skipped: 0, score: 0 };
    }
    if (!topicStats[topicKey]) {
      topicStats[topicKey] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
    }

    sectionStats[subjectKey].total += 1;
    topicStats[topicKey].total += 1;

    let status = "skipped";
    if (originalSelection === null || originalSelection === undefined) {
      skipped += 1;
      sectionStats[subjectKey].skipped += 1;
      topicStats[topicKey].skipped += 1;
    } else if (originalSelection === q.answer) {
      correct += 1;
      sectionStats[subjectKey].attempted += 1;
      sectionStats[subjectKey].correct += 1;
      sectionStats[subjectKey].score += posMarks;
      topicStats[topicKey].correct += 1;
      status = "correct";
    } else {
      wrong += 1;
      sectionStats[subjectKey].attempted += 1;
      sectionStats[subjectKey].wrong += 1;
      sectionStats[subjectKey].score -= negMarks;
      topicStats[topicKey].wrong += 1;
      status = "wrong";
    }

    reviewItems.push({
      index: idx + 1,
      questionId: q.id,
      question: q,
      optionOrder: order,
      displayOptions: order.map((oIdx) => q.options[oIdx]),
      userDisplayAnswer: displaySelection,
      correctDisplayAnswer: order.indexOf(q.answer),
      status,
      timeSpentSec: Math.max(0, Number(timeSpentMap[q.id] || 0))
    });
  });

  Object.values(sectionStats).forEach((sec) => {
    sec.score = roundMarks(sec.score);
  });

  const rawScore = roundMarks(correct * posMarks - wrong * negMarks);
  const maxScore = roundMarks(dedupedAssigned.length * posMarks);
  const attempted = correct + wrong;
  const accuracy = attempted > 0 ? Number(((correct / attempted) * 100).toFixed(1)) : 0;
  const clampedTime = Math.max(0, Math.min(Math.round(durSec), Math.round(Number(timeTakenSec) || 0)));

  return {
    ok: true,
    result: {
      attemptId,
      title,
      mode,
      setNumber,
      examSlug,
      totalQuestions: dedupedAssigned.length,
      attempted,
      unanswered: skipped,
      correct,
      wrong,
      skipped,
      positiveMarks: posMarks,
      negativeMarks: negMarks,
      score: rawScore,
      formattedScore: String(rawScore).replace(/\.00$/, ""),
      maxScore,
      accuracy,
      timeTakenSec: clampedTime,
      submittedAt,
      sectionStats,
      topicStats,
      reviewItems
    }
  };
}

export function computeStudyStreakInfo(attempts) {
  const MAX_FREEZES = 2;
  const empty = { streak: 0, freezesUsed: 0, freezesLeft: MAX_FREEZES };
  if (!attempts.length) return empty;
  const uniqueDays = Array.from(
    new Set(
      attempts
        .map((a) => (a.submittedAt ? String(a.submittedAt).slice(0, 10) : null))
        .filter(Boolean)
    )
  ).sort((a, b) => (a > b ? -1 : 1));

  if (!uniqueDays.length) return empty;
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  if (uniqueDays[0] !== today && uniqueDays[0] !== yesterday) return empty;

  let streak = 1;
  let freezesUsed = 0;
  for (let i = 1; i < uniqueDays.length; i++) {
    const prev = new Date(uniqueDays[i - 1] + "T00:00:00Z").getTime();
    const curr = new Date(uniqueDays[i] + "T00:00:00Z").getTime();
    const gap = Math.round((prev - curr) / 86400000);
    if (gap === 1) {
      streak += 1;
    } else if (gap === 2 && freezesUsed < MAX_FREEZES) {
      // One missed day: a streak freeze saves the streak (max 2 per streak).
      freezesUsed += 1;
      streak += 1;
    } else {
      break;
    }
  }
  return { streak, freezesUsed, freezesLeft: MAX_FREEZES - freezesUsed };
}

export function computeStudyStreak(attempts) {
  return computeStudyStreakInfo(attempts).streak;
}

export function computeExamCountdown(targetDateStr, nowMs = Date.now()) {
  if (!targetDateStr || !/^\d{4}-\d{2}-\d{2}$/.test(String(targetDateStr))) {
    return null;
  }
  const targetMs = Date.parse(`${targetDateStr}T09:00:00`);
  if (!Number.isFinite(targetMs)) return null;
  const diffMs = targetMs - nowMs;
  if (diffMs <= 0) {
    const d = new Date(nowMs);
    const todayLocal = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return {
      isTodayOrPast: true,
      isToday: targetDateStr === todayLocal,
      days: 0,
      hours: 0,
      minutes: 0
    };
  }
  const totalMinutes = Math.floor(diffMs / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;
  return { isTodayOrPast: false, isToday: false, days, hours, minutes };
}

export function parseCsvQuestions(csvText) {
  const lines = csvText
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return { validRows: [], errors: ["CSV must contain a header row and at least one question row."] };
  }

  function splitCsvLine(line) {
    const cols = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes && ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        cols.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    cols.push(cur.trim());
    return cols;
  }

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const validRows = [];
  const errors = [];
  const seenIds = new Set();
  const seenStems = new Set();

  for (let r = 1; r < lines.length; r++) {
    const vals = splitCsvLine(lines[r]);
    const row = {};
    headers.forEach((h, idx) => {
      row[h] = vals[idx] ?? "";
    });

    const ansIdx = Number(row.answer_index ?? row.answer ?? -1);
    const rawSourceType = (row.source_type || "").trim().toLowerCase();
    const isVerifiedFlag = String(row.source_verified || "").trim().toLowerCase() === "true";
    const parsedYear = row.pyq_year ? Number(row.pyq_year) : null;
    const resolvedSourceType = ["practice", "pyq", "ai_draft", "unverified"].includes(rawSourceType)
      ? rawSourceType
      : parsedYear
      ? "pyq"
      : "practice";

    const candidate = {
      id: row.id || `csv_${Date.now()}_${r}`,
      examSlug: row.exam_slug || "rrb-ntpc-cbt-1",
      subjectSlug: row.subject_slug || "general-awareness",
      legacySubject: row.subject_name || row.subject_slug || "General Awareness",
      topicSlug: row.topic_slug || "indian-history",
      difficulty: ["easy", "medium", "hard"].includes((row.difficulty || "").toLowerCase())
        ? row.difficulty.toLowerCase()
        : "medium",
      question: row.question || "",
      options: [row.option_a || "", row.option_b || "", row.option_c || "", row.option_d || ""],
      answer: Number.isInteger(ansIdx) ? ansIdx : -1,
      explanation: row.explanation || "",
      imageUrl: row.image_url || "",
      sourceType: resolvedSourceType,
      sourceVerified: resolvedSourceType === "pyq" && isVerifiedFlag,
      pyqYear: parsedYear,
      pyqShift: row.pyq_shift || "",
      sourceNote: row.source_note || "",
      isPublished: row.is_published !== "false"
    };

    const rowErrors = validateQuestionRecord(candidate, seenIds, seenStems);
    if (rowErrors.length) {
      errors.push(`Row ${r + 1}: ${rowErrors.join(" ")}`);
    } else {
      seenIds.add(candidate.id);
      seenStems.add(normalizeQuestionStem(candidate.question));
      validRows.push(candidate);
    }
  }

  return { validRows, errors };
}
