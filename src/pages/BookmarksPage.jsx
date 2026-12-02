import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, CheckCircle2, FileDown, HelpCircle, Play, RotateCcw, Trash2, XCircle } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedQuestion } from "../utils/bilingual";
import { buildQuestionSetPdfPayload } from "../utils/pdfExport";
import { LETTERS } from "../utils/quizEngine";

export function BookmarksPage() {
  const {
    lang,
    questions,
    bookmarks,
    wrongQuestionIds,
    revisions,
    toggleBookmark,
    markRevised,
    exportAsPdf
  } = useApp();

  const [tab, setTab] = useState("bookmark");
  const [collectionFilter, setCollectionFilter] = useState("All");
  const [revealedIds, setRevealedIds] = useState({});

  const qMap = useMemo(() => new Map(questions.map((q) => [q.id, q])), [questions]);

  const collections = useMemo(() => {
    const set = new Set(["All", ...bookmarks.map((b) => b.collectionName || "General")]);
    return Array.from(set);
  }, [bookmarks]);

  const displayedItems = useMemo(() => {
    if (tab === "wrong") {
      return wrongQuestionIds.map((id) => ({ id, question: qMap.get(id), tag: "wrong" })).filter((x) => x.question);
    }
    return bookmarks
      .filter((b) => b.tag === tab && (collectionFilter === "All" || (b.collectionName || "General") === collectionFilter))
      .map((b) => ({ id: b.questionId, question: qMap.get(b.questionId), tag: b.tag, collectionName: b.collectionName }))
      .filter((x) => x.question);
  }, [tab, bookmarks, wrongQuestionIds, qMap, collectionFilter]);

  return (
    <div className="space-y-6">
      <SeoHead
        title="Bookmarks & Wrong Answer Notebook"
        description="Revise bookmarked questions, difficult MCQs, and your wrong answer notebook to turn weak areas into strengths."
        canonicalPath="/bookmarks"
        noIndex
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Smart Revision &amp; Bookmarks</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Review saved questions, difficult problems, personal collections, and your wrong-answer notebook.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto">
          {displayedItems.length > 0 && (
            <button
              type="button"
              onClick={() =>
                exportAsPdf(
                  buildQuestionSetPdfPayload({
                    title: tab === "wrong" ? "Wrong Answer Revision Notebook" : "Saved Questions Revision Sheet",
                    subtitle: `${displayedItems.length} Questions with Answer Key & Explanations`,
                    questions: displayedItems.map((d) => d.question),
                    includeAnswers: true,
                    lang
                  })
                )
              }
              className="btn-secondary !py-2 !text-xs"
            >
              <FileDown className="h-3.5 w-3.5" /> Download PDF
            </button>
          )}
          {wrongQuestionIds.length > 0 && (
            <Link to="/test?mode=wrong&count=15&minutes=15" className="btn-primary !py-2 !text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Retry {wrongQuestionIds.length} Wrong Qs
            </Link>
          )}
          {(tab === "wrong" ? wrongQuestionIds.length > 0 : displayedItems.length > 0) && (
            <Link
              to={
                tab === "wrong"
                  ? "/practice/session?mode=wrong"
                  : `/practice/session?mode=bookmarks&tag=${tab}`
              }
              className="btn-accent !py-2 !text-xs"
            >
              <Play className="h-3.5 w-3.5" /> Revision Mode
            </Link>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2 w-full sm:w-auto">
          {[
            { id: "bookmark", label: `Bookmarked (${bookmarks.filter((b) => b.tag === "bookmark").length})`, icon: Bookmark },
            { id: "difficult", label: `Difficult (${bookmarks.filter((b) => b.tag === "difficult").length})`, icon: HelpCircle },
            { id: "wrong", label: `Wrong Notebook (${wrongQuestionIds.length})`, icon: XCircle }
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
                  tab === t.id
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>

        {tab !== "wrong" && collections.length > 1 && (
          <select
            value={collectionFilter}
            onChange={(e) => setCollectionFilter(e.target.value)}
            className="input-field w-full sm:!w-auto !py-2"
            aria-label="Filter collection"
          >
            {collections.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        )}
      </div>

      {displayedItems.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title={tab === "wrong" ? "No Wrong Answers Recorded Yet" : "No Saved Questions Here Yet"}
          description={
            tab === "wrong"
              ? "Questions you answer incorrectly in mock tests or practice mode appear here automatically for quick revision."
              : "Click Bookmark or Difficult while practicing any MCQ to save it to your revision list."
          }
          action={<Link to="/practice/topics" className="btn-primary">Start Practicing</Link>}
        />
      ) : (
        <div className="space-y-4">
          {displayedItems.map(({ question: rawQ, tag, collectionName }) => {
            const q = getLocalizedQuestion(rawQ, lang);
            const rev = revisions[q.id];
            const revealed = Boolean(revealedIds[q.id]);
            return (
              <article key={`${tag}_${q.id}`} className="saas-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-blue-50 px-2.5 py-1 font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                      {q.legacySubject}
                    </span>
                    {collectionName && <span className="text-slate-500">Collection: {collectionName}</span>}
                    {rev && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold dark:text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Revised {rev.count}x
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealedIds((p) => ({ ...p, [q.id]: !p[q.id] }))}
                      className="btn-secondary !py-1 !px-2.5 !text-xs"
                    >
                      {revealed ? "Hide Answer" : "Reveal Answer"}
                    </button>
                    <button
                      type="button"
                      onClick={() => markRevised(q.id)}
                      className="btn-primary !py-1 !px-2.5 !text-xs"
                    >
                      Mark Revised
                    </button>
                    {tab !== "wrong" && (
                      <button
                        type="button"
                        onClick={() => toggleBookmark(q.id, tag)}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50"
                        title="Remove"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="font-semibold text-sm sm:text-base">{q.question}</p>

                {revealed && (
                  <div className="rounded-xl bg-emerald-50 p-3.5 text-xs space-y-1 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100">
                    <div>
                      <strong>Correct Answer:</strong> {LETTERS[q.answer]}) {q.options[q.answer]}
                    </div>
                    <div>
                      <strong>Explanation:</strong> {q.explanation}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
