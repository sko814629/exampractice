import { BILINGUAL_OVERRIDES } from "../data/bilingualBank.js";

/**
 * Strips accidental embedded numbering prefixes like "1. ", "Q.1) ", or "प्रश्न 1:"
 * so displayed UI question numbers (Q1, Q2, ...) never duplicate numbers.
 */
export function stripLeadingQuestionNumber(text) {
  if (typeof text !== "string") return "";
  return text.replace(/^\s*(?:Q\.?\s*|प्रश्न\s*)?\d+\s*[\.\):\-]\s*/u, "").trim();
}

export function getLocalizedLabel(item, lang = "bi") {
  if (!item) return "";
  const en = item.nameEn || item.title || "";
  const hi = item.nameHi || "";
  if (lang === "hi") return hi || en;
  if (lang === "en") return en || hi;
  if (en && hi && en !== hi) return `${en} (${hi})`;
  return en || hi;
}

function combineBilingual(hi, en) {
  const cleanHi = stripLeadingQuestionNumber(hi || "");
  const cleanEn = stripLeadingQuestionNumber(en || "");
  if (cleanHi && cleanEn && cleanHi.toLowerCase() !== cleanEn.toLowerCase()) {
    return `${cleanHi} / ${cleanEn}`;
  }
  return cleanEn || cleanHi;
}

function pickByLang(lang, en, hi, fallback) {
  const cEn = stripLeadingQuestionNumber(en || "");
  const cHi = stripLeadingQuestionNumber(hi || "");
  const cFb = stripLeadingQuestionNumber(fallback || "");

  if (lang === "en") return cEn || cFb || cHi;
  if (lang === "hi") return cHi || cFb || cEn;
  // Bilingual ("bi")
  if (cHi && cEn) {
    if (cHi.toLowerCase() === cEn.toLowerCase()) return cEn;
    return `${cHi} (${cEn})`;
  }
  return cFb || cHi || cEn;
}

/**
 * Resolves a question record into clean localized fields for lang = "bi" | "hi" | "en".
 * Never mutates option indexes (0..3) so answer keys & grading stay invariant.
 */
export function getLocalizedQuestion(q, lang = "bi") {
  if (!q) return null;
  const ov = BILINGUAL_OVERRIDES[q.id] || {};
  const qEn = q.questionEn || ov.questionEn || "";
  const qHi = q.questionHi || ov.questionHi || "";

  const baseOptions = Array.isArray(q.options) ? q.options : ["Option A", "Option B", "Option C", "Option D"];
  const optsEn = q.optionsEn || ov.optionsEn || null;
  const optsHi = q.optionsHi || ov.optionsHi || null;

  const localizedOptions = [0, 1, 2, 3].map((idx) => {
    const raw = baseOptions[idx] ?? "";
    const en = optsEn?.[idx] ?? "";
    const hi = optsHi?.[idx] ?? "";
    if (lang === "en") return en || raw || hi;
    if (lang === "hi") return hi || raw || en;
    return combineBilingual(hi, en) || raw;
  });

  const expEn = q.explanationEn || ov.explanationEn || "";
  const expHi = q.explanationHi || ov.explanationHi || "";

  let questionText;
  if (lang === "en") {
    questionText = qEn || stripLeadingQuestionNumber(q.question) || qHi;
  } else if (lang === "hi") {
    questionText = qHi || stripLeadingQuestionNumber(q.question) || qEn;
  } else {
    // Bilingual: prefer clean question stem or clean HI + EN
    if (qHi && qEn && qHi.trim().toLowerCase() !== qEn.trim().toLowerCase()) {
      questionText = `${qHi} / ${qEn}`;
    } else {
      questionText = pickByLang("bi", qEn, qHi, q.question);
    }
  }

  let explanationText;
  if (lang === "en") {
    explanationText = expEn || q.explanation || expHi;
  } else if (lang === "hi") {
    explanationText = expHi || q.explanation || expEn;
  } else {
    explanationText = expHi && expEn && expHi.trim().toLowerCase() !== expEn.trim().toLowerCase() ? `${expHi} (${expEn})` : expHi || expEn || q.explanation;
  }

  return {
    ...q,
    question: questionText,
    options: localizedOptions,
    explanation: explanationText
  };
}
