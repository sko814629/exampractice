import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Eye, EyeOff, NotebookPen, Play, RotateCcw, XCircle } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedQuestion } from "../utils/bilingual";
import { LETTERS } from "../utils/quizEngine";

/**
 * Galtiyon ki Copy — a dedicated Mistake Notebook.
 * Every question the student answered wrong in any test lands here automatically,
 * with their own wrong pick shown next to the correct answer, so revision is fast.
 */
export function MistakesPage() {
  const { lang, questions, attempts, wrongQuestionIds } = useApp();
  const [revealedIds, setRevealedIds] = useState({});
  const [showAll, setShowAll] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState("All");

  const qMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  // Latest wrong attempt detail per question (what the student picked vs the right answer).
  const lastWrong = useMemo(() => {
    const map = new Map();
    const sorted = [...(attempts || [])].sort((a, b) =>
      String(a.submittedAt || "") < String(b.submittedAt || "") ? -1 : 1
    );
    for (const att of sorted) {
      for (const item of att.reviewItems || []) {
        if (item.status === "wrong") {
          map.set(item.questionId, {
            userText: item.displayOptions?.[item.userDisplayAnswer] ?? null,
            correctText: item.displayOptions?.[item.correctDisplayAnswer] ?? null,
            date: att.submittedAt || null,
            testTitle: att.title || ""
          });
        }
      }
    }
    return map;
  }, [attempts]);

  const items = useMemo(
    () =>
      (wrongQuestionIds || [])
        .map((id) => ({ id, question: qMap.get(id), wrong: lastWrong.get(id) }))
        .filter((x) => x.question),
    [wrongQuestionIds, qMap, lastWrong]
  );

  const subjects = useMemo(
    () => ["All", ...Array.from(new Set(items.map((x) => x.question.legacySubject || "General")))],
    [items]
  );

  const displayed = useMemo(
    () =>
      subjectFilter === "All"
        ? items
        : items.filter((x) => (x.question.legacySubject || "General") === subjectFilter),
    [items, subjectFilter]
  );

  const isRevealed = (id) => showAll || !!revealedIds[id];

  return (
    <div className="space-y-6">
      <SeoHead
        title="Galtiyon ki Copy — Mistake Notebook"
        description="Your personal mistake notebook: every MCQ you answered wrong, with your answer, the correct answer and a simple explanation. Revise mistakes before the RRB NTPC exam."
        canonicalPath="/mistakes"
        noIndex
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Galtiyon ki Copy — Mistake Notebook</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Jo question galat hua, woh yahan apne aap aa jata hai. Exam se pehle bas inhi ko revise karo —
            galtiyan hi sabse achhi teacher hoti hain.
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <Link to="/test?mode=wrong&count=15&minutes=15" className="btn-primary !py-2 !text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Retry {items.length} Wrong Qs
            </Link>
            <Link to="/practice/session?mode=wrong" className="btn-accent !py-2 !text-xs">
              <Play className="h-3.5 w-3.5" /> Revision Mode
            </Link>
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="btn-secondary !py-2 !text-xs"
            >
              {showAll ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {showAll ? "Hide Answers" : "Show All Answers"}
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState
          icon={NotebookPen}
          title="Abhi koi galti nahi hai"
          description="Pehle ek mock test ya practice set do. Jo bhi question galat hoga, woh yahan apne aap save ho jayega — phir unhi ko revise karke number badhao."
          action={
            <Link to="/mock-tests" className="btn-primary !py-2 !text-xs">
              <Play className="h-3.5 w-3.5" /> Start a Mock Test
            </Link>
          }
        />
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
              Total galtiyan: {items.length}
            </span>
            {subjects.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSubjectFilter(s)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  subjectFilter === s
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {s}
                {s !== "All" &&
                  ` (${items.filter((x) => (x.question.legacySubject || "General") === s).length})`}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {displayed.map(({ id, question, wrong }, idx) => {
              const loc = getLocalizedQuestion(question, lang) || question;
              const opts = loc.options || question.options || [];
              const revealed = isRevealed(id);
              return (
                <article key={id} className="saas-card p-5">
                  <div className="mb-2 flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                      {question.legacySubject || "General"}
                    </span>
                    {question.topicSlug && (
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 dark:bg-slate-800">
                        {question.topicSlug.replace(/-/g, " ")}
                      </span>
                    )}
                    {wrong?.date && (
                      <span>Last wrong: {String(wrong.date).slice(0, 10)}</span>
                    )}
                    {wrong?.testTitle && <span>• {wrong.testTitle}</span>}
                  </div>

                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    {idx + 1}. {loc.question || question.question}
                  </h2>

                  <ul className="mt-3 space-y-2">
                    {opts.map((opt, oi) => {
                      const isCorrect = oi === question.answer;
                      const isUserPick = wrong?.userText != null && String(opt).trim() === String(wrong.userText).trim();
                      return (
                        <li
                          key={oi}
                          className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-sm ${
                            revealed && isCorrect
                              ? "border-green-300 bg-green-50 font-semibold text-green-800 dark:border-green-800 dark:bg-green-950/40 dark:text-green-300"
                              : revealed && isUserPick
                                ? "border-red-300 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950/40 dark:text-red-300"
                                : "border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <span className="font-bold">{LETTERS[oi]}.</span>
                          <span className="flex-1">{opt}</span>
                          {revealed && isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                          {revealed && isUserPick && !isCorrect && <XCircle className="h-4 w-4 shrink-0" />}
                        </li>
                      );
                    })}
                  </ul>

                  {revealed ? (
                    <div className="mt-3 rounded-xl bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                      {wrong?.userText && (
                        <p>
                          <strong>Aapka jawab:</strong> {wrong.userText} &nbsp;•&nbsp;{" "}
                          <strong>Sahi jawab:</strong> {wrong.correctText || opts[question.answer]}
                        </p>
                      )}
                      {(loc.explanation || question.explanation) && (
                        <p className="mt-1">{loc.explanation || question.explanation}</p>
                      )}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedIds((s) => ({ ...s, [id]: true }))}
                      className="btn-secondary mt-3 !py-1.5 !text-xs"
                    >
                      <Eye className="h-3.5 w-3.5" /> Jawab dekho
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
