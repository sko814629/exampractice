/**
 * Shared "Aaj Ka Sawaal" daily question picker.
 *
 * Uses the exact date-rotation algorithm that DailyQuizPage has always used:
 * the day number (days since epoch) seeds a strided walk over the published
 * question bank, so every visitor sees the SAME set of questions on the same
 * day, and the set changes automatically at midnight. The homepage teaser and
 * the Daily Quiz both read from this helper so they can never drift apart.
 */
export function pickDailyQuestions(questions, count = 10) {
  if (!questions || !questions.length) return [];
  const dayNum = Math.floor(Date.now() / 86400000);
  const picked = [];
  const step = Math.max(1, Math.floor(questions.length / count));
  for (let i = 0; i < Math.min(count, questions.length); i++) {
    picked.push(questions[(dayNum + i * step) % questions.length]);
  }
  return Array.from(new Map(picked.map((q) => [q.id, q])).values());
}
