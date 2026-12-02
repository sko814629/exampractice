import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = await readFile(path.join(root, "js", "questions.js"), "utf8");
const context = { window: {} };
vm.runInNewContext(source, context, { filename: "questions.js" });
const sets = context.window.RRB_PRACTICE_SETS;

function sql(value) {
  if (value === null || value === undefined) return "NULL";
  return "'" + String(value).replaceAll("'", "''") + "'";
}

const subjectIds = {
  Maths: "ntpc-maths",
  Reasoning: "ntpc-reasoning",
  "General Awareness": "ntpc-awareness"
};
const lines = [
  "-- Generated from js/questions.js. Existing source/year verification is absent, so these are not labelled PYQs.",
  "PRAGMA foreign_keys = ON;",
  ""
];

for (const setKey of Object.keys(sets).sort((a, b) => Number(a) - Number(b))) {
  const set = sets[setKey];
  const mockTestId = "ntpc-practice-set-" + setKey;
  lines.push(`INSERT OR IGNORE INTO mock_tests (id, exam_id, slug, title, description, duration_seconds, positive_marks, negative_marks, question_count, selection_mode, status)
    VALUES (${sql(mockTestId)}, 'rrb-ntpc', ${sql("practice-set-" + setKey)}, ${sql(set.title)}, ${sql(set.description || "")}, ${Math.round(set.durationMinutes * 60)}, 1, ${1 / 3}, ${set.questions.length}, 'fixed', 'published');`);

  set.questions.forEach((question, index) => {
    const subjectId = subjectIds[question.subject];
    if (!subjectId) throw new Error(`No reviewed NTPC subject mapping for ${question.subject}.`);
    lines.push(`INSERT OR IGNORE INTO questions (id, exam_id, subject_id, legacy_text, language, difficulty, is_previous_year, is_source_verified, status)
      VALUES (${sql(question.id)}, 'rrb-ntpc', ${sql(subjectId)}, ${sql(question.question)}, 'legacy_mixed', 'unclassified', 0, 0, 'published');`);
    question.options.forEach((option, optionIndex) => {
      lines.push(`INSERT OR IGNORE INTO question_options (question_id, option_index, legacy_text)
        VALUES (${sql(question.id)}, ${optionIndex}, ${sql(option)});`);
    });
    lines.push(`INSERT OR IGNORE INTO question_answers (question_id, correct_option_index, legacy_explanation)
      VALUES (${sql(question.id)}, ${question.answer}, ${sql(question.explanation)});`);
    lines.push(`INSERT OR IGNORE INTO mock_test_items (mock_test_id, question_id, position)
      VALUES (${sql(mockTestId)}, ${sql(question.id)}, ${index});`);
  });
}

const destination = path.join(root, "migrations", "0002_seed_existing_ntpc_sets.sql");
await writeFile(destination, lines.join("\n") + "\n", "utf8");
console.log(`Wrote ${destination} from ${Object.values(sets).reduce((sum, set) => sum + set.questions.length, 0)} existing questions.`);
