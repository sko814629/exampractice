import { getLocalizedQuestion } from "./bilingual.js";
import { LETTERS } from "./quizEngine.js";

/**
 * Formats structured printable PDF payloads for:
 * 1. Test Result + Answer Key PDF
 * 2. Practice Set / PYQ Question Paper PDF
 * 3. Revision / Bookmarks / Wrong Notebook PDF
 * 4. Fast Shortcuts & Formula Cheat-Sheet PDF
 */

export function buildResultPdfPayload(result, lang = "bi") {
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
    items: result.reviewItems.map((item) => {
      const lq = getLocalizedQuestion(item.question, lang);
      const order = item.optionOrder || [0, 1, 2, 3];
      const localizedDisplayOpts = order.map((origIdx) => lq.options[origIdx] ?? item.displayOptions[origIdx] ?? "");
      return {
        index: item.index,
        subject: item.question.legacySubject,
        question: lq.question,
        options: localizedDisplayOpts,
        userAnswer:
          item.userDisplayAnswer !== null && item.userDisplayAnswer !== undefined
            ? `${LETTERS[item.userDisplayAnswer]}) ${localizedDisplayOpts[item.userDisplayAnswer]}`
            : "Not Answered",
        correctAnswer: `${LETTERS[item.correctDisplayAnswer]}) ${localizedDisplayOpts[item.correctDisplayAnswer]}`,
        status: item.status,
        explanation: lq.explanation
      };
    })
  };
}

export function buildQuestionSetPdfPayload({ title, subtitle, questions, includeAnswers = true, lang = "bi" }) {
  return {
    filename: `${title.replace(/[^a-zA-Z0-9_-]+/g, "_")}`,
    title,
    subtitle: subtitle || `${questions.length} Practice Questions`,
    meta: [
      `Total Questions: ${questions.length}`,
      `Generated: ${new Date().toLocaleDateString()}`,
      includeAnswers ? "Includes Answer Key & Explanations" : "Questions Only"
    ],
    kind: "questions",
    includeAnswers,
    items: questions.map((q, idx) => {
      const lq = getLocalizedQuestion(q, lang);
      return {
        index: idx + 1,
        subject: q.legacySubject || q.subjectSlug,
        question: lq.question,
        options: lq.options,
        correctAnswer: `${LETTERS[q.answer]}) ${lq.options[q.answer]}`,
        explanation: lq.explanation
      };
    })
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
