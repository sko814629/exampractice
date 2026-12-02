import { LETTERS } from "./quizEngine.js";

/**
 * Formats structured printable PDF payloads for:
 * 1. Test Result + Answer Key PDF
 * 2. Practice Set / PYQ Question Paper PDF
 * 3. Revision / Bookmarks / Wrong Notebook PDF
 * 4. Fast Shortcuts & Formula Cheat-Sheet PDF
 */

export function buildResultPdfPayload(result) {
  if (!result) return null;
  return {
    filename: `${result.title.replace(/[^a-zA-Z0-9_-]+/g, "_")}_Result`,
    title: result.title,
    subtitle: "Verified Scorecard, Section Analysis & Answer Key",
    meta: [
      `Score: ${result.formattedScore} / ${result.maxScore}`,
      `Accuracy: ${result.accuracy}%`,
      `Correct: ${result.correct} | Wrong: ${result.wrong} | Skipped: ${result.skipped}`,
      `Date: ${new Date(result.submittedAt).toLocaleString()}`
    ],
    kind: "result",
    sectionStats: Object.entries(result.sectionStats || {}).map(([name, s]) => ({
      name,
      total: s.total,
      correct: s.correct,
      wrong: s.wrong,
      skipped: s.skipped,
      score: s.score.toFixed(2).replace(/\.00$/, "")
    })),
    items: result.reviewItems.map((item) => ({
      index: item.index,
      subject: item.question.legacySubject,
      question: item.question.question,
      options: item.displayOptions,
      userAnswer:
        item.userDisplayAnswer !== null && item.userDisplayAnswer !== undefined
          ? `${LETTERS[item.userDisplayAnswer]}) ${item.displayOptions[item.userDisplayAnswer]}`
          : "Not Answered",
      correctAnswer: `${LETTERS[item.correctDisplayAnswer]}) ${item.displayOptions[item.correctDisplayAnswer]}`,
      status: item.status,
      explanation: item.question.explanation
    }))
  };
}

export function buildQuestionSetPdfPayload({ title, subtitle, questions, includeAnswers = true }) {
  return {
    filename: `${title.replace(/[^a-zA-Z0-9_-]+/g, "_")}`,
    title,
    subtitle: subtitle || `${questions.length} Practice Questions (Hindi + English)`,
    meta: [
      `Total Questions: ${questions.length}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      includeAnswers ? "Includes Answer Key & Explanations" : "Questions Only"
    ],
    kind: "questions",
    includeAnswers,
    items: questions.map((q, idx) => ({
      index: idx + 1,
      subject: q.legacySubject || q.subjectSlug,
      question: q.question,
      options: q.options,
      correctAnswer: `${LETTERS[q.answer]}) ${q.options[q.answer]}`,
      explanation: q.explanation
    }))
  };
}

export function buildShortcutsPdfPayload(groups) {
  return {
    filename: "RRB_Exam_Fast_Shortcuts_Formulas",
    title: "RRB & Govt Exam Fast Logic Shortcuts & Formula Sheet",
    subtitle: "10-Second Tricks for Mathematics, Reasoning & General Awareness",
    meta: [
      `Sections: ${groups.length}`,
      `Generated: ${new Date().toLocaleDateString()}`
    ],
    kind: "shortcuts",
    groups
  };
}
