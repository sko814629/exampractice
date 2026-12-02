import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Calendar, CheckCircle2, Eye, FileDown, FileText, Play, ShieldCheck, Timer, XCircle } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel, getLocalizedQuestion } from "../utils/bilingual";
import { buildQuestionSetPdfPayload } from "../utils/pdfExport";
import { LETTERS } from "../utils/quizEngine";
import { isSafeHttpUrl } from "../utils/validators";

const CURRENT_YEAR = new Date().getFullYear();
const LAST_15_YEARS = Array.from({ length: 15 }, (_, i) => CURRENT_YEAR - i);

export function PyqPapersPage() {
  const { lang, exams, subjects, pyqPapers, publishedQuestions, toggleBookmark, isBookmarked, exportAsPdf } = useApp();
  const [examFilter, setExamFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [archiveMode, setArchiveMode] = useState("verified");
  const [selectedMap, setSelectedMap] = useState({});
  const [revealedMap, setRevealedMap] = useState({});

  // Verified historical questions & papers
  const verifiedQuestions = useMemo(
    () => publishedQuestions.filter((q) => q.sourceType === "pyq" && q.sourceVerified === true && q.pyqYear),
    [publishedQuestions]
  );

  // Automatic pattern-practice fallback when no verified shift archive rows are loaded yet
  const effectiveMode = archiveMode === "verified" && verifiedQuestions.length === 0 && pyqPapers.length === 0 ? "pattern" : archiveMode;

  const yearCountMap = useMemo(() => {
    const map = new Map();
    verifiedQuestions.forEach((q) => {
      map.set(Number(q.pyqYear), (map.get(Number(q.pyqYear)) || 0) + 1);
    });
    pyqPapers.forEach((p) => {
      if (p.year && !map.has(Number(p.year))) map.set(Number(p.year), 0);
    });
    return map;
  }, [verifiedQuestions, pyqPapers]);

  const years = useMemo(() => {
    const yrs = new Set([...LAST_15_YEARS, ...Array.from(yearCountMap.keys())]);
    return Array.from(yrs).sort((a, b) => b - a);
  }, [yearCountMap]);

  const filteredPapers = effectiveMode === "verified"
    ? pyqPapers.filter((p) => {
        if (examFilter !== "all" && p.examSlug !== examFilter) return false;
        if (yearFilter !== "all" && String(p.year) !== yearFilter) return false;
        if (subjectFilter !== "all" && p.subjectSlug && p.subjectSlug !== subjectFilter) return false;
        return true;
      })
    : [];

  const filteredQuestions = useMemo(() => {
    const base = effectiveMode === "verified" ? verifiedQuestions : publishedQuestions;
    return base
      .filter((q) => {
        if (effectiveMode === "verified") {
          if (examFilter !== "all" && q.examSlug !== examFilter) return false;
          if (yearFilter !== "all" && String(q.pyqYear) !== yearFilter) return false;
        }
        if (subjectFilter !== "all" && q.subjectSlug !== subjectFilter) return false;
        return true;
      })
      .map((q) => getLocalizedQuestion(q, lang));
  }, [effectiveMode, verifiedQuestions, publishedQuestions, examFilter, yearFilter, subjectFilter, lang]);

  const practiceQuery = new URLSearchParams({
    ...(effectiveMode === "verified" ? { mode: "pyq" } : { mode: "practice" }),
    ...(examFilter !== "all" ? { exam: examFilter } : {}),
    ...(effectiveMode === "verified" && yearFilter !== "all" ? { year: yearFilter } : {}),
    ...(subjectFilter !== "all" ? { subject: subjectFilter } : {})
  }).toString();

  return (
    <div className="space-y-6">
      <SeoHead
        title="15-Year Previous Year Question Papers & Answers (PYQ)"
        description="Browse and practice verified 15-year RRB NTPC, Group D, ALP, and SSC previous-year question papers with answers and detailed solutions."
        canonicalPath="/pyq"
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">15-Year Previous Year Papers &amp; Answers</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Filter verified historical shift papers or practice exam-pattern archive MCQs by exam, year, and subject with instant solutions.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setArchiveMode("verified")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              effectiveMode === "verified"
                ? "bg-emerald-600 text-white"
                : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            <ShieldCheck className="inline h-3.5 w-3.5 mr-1" />
            Verified Shifts ({verifiedQuestions.length})
          </button>
          <button
            type="button"
            onClick={() => setArchiveMode("pattern")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
              effectiveMode === "pattern"
                ? "bg-blue-700 text-white"
                : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            Exam-Pattern Bank ({publishedQuestions.length})
          </button>
        </div>
      </div>

      {/* 15-Year Quick Timeline */}
      <section className="saas-card p-4 space-y-3" aria-label="15-Year PYQ Timeline">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-blue-700 dark:text-blue-400" />
            Last 15 Years Archive ({LAST_15_YEARS[LAST_15_YEARS.length - 1]} – {LAST_15_YEARS[0]})
          </span>
          <span>{verifiedQuestions.length} Verified PYQ MCQs</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setYearFilter("all")}
            className={`rounded-full px-3 py-1 text-xs font-bold transition ${
              yearFilter === "all"
                ? "bg-blue-700 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            All Years
          </button>
          {LAST_15_YEARS.map((yr) => {
            const cnt = yearCountMap.get(yr) || 0;
            return (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(String(yr))}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  yearFilter === String(yr)
                    ? "bg-blue-700 text-white"
                    : cnt > 0
                    ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "border border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-400"
                }`}
              >
                {yr} {cnt > 0 ? `(${cnt})` : ""}
              </button>
            );
          })}
        </div>
      </section>

      {/* Dropdown Filters */}
      <div className="saas-card p-4 grid gap-3 sm:grid-cols-3">
        <select value={examFilter} onChange={(e) => setExamFilter(e.target.value)} className="input-field" aria-label="Filter by exam">
          <option value="all">All Exams</option>
          {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{getLocalizedLabel(ex, lang)}</option>)}
        </select>
        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="input-field" aria-label="Filter by year">
          <option value="all">All Years</option>
          {years.map((y) => <option key={y} value={String(y)}>{y}</option>)}
        </select>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="input-field" aria-label="Filter by subject">
          <option value="all">All Subjects</option>
          {subjects.map((s) => <option key={s.slug} value={s.slug}>{getLocalizedLabel(s, lang)}</option>)}
        </select>
      </div>

      {effectiveMode === "pattern" && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50/80 px-4 py-3 text-xs text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
          <strong>Exam-Pattern Practice Bank:</strong> Official date-stamped PYQ sheets have not been uploaded in Admin yet, so all {filteredQuestions.length} verified pattern-matched MCQs &amp; answers are shown for instant practice (unverified items are honestly labeled as Practice).
        </div>
      )}

      {filteredPapers.length === 0 && filteredQuestions.length === 0 ? (
        <EmptyState
          icon={FileText}
          title={yearFilter === "all" ? "No Verified Previous-Year Papers Published Yet" : `No Verified Papers Published for ${yearFilter}`}
          description="To keep historical records 100% authentic, unverified practice questions are never labeled with exam years. Admins can publish verified PYQ papers or bulk-import year-tagged CSV questions in the Admin Panel."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/mock-tests" className="btn-primary">Practice CBT Mock Sets</Link>
              <Link to="/admin" className="btn-secondary">Add / Import PYQ in Admin</Link>
            </div>
          }
        />
      ) : (
        <div className="space-y-6">
          {filteredQuestions.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 saas-card p-4">
              <div className="text-sm font-bold">
                {filteredQuestions.length} {effectiveMode === "verified" ? "Verified PYQ" : "Pattern Practice"} Question(s) Ready
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    exportAsPdf(
                      buildQuestionSetPdfPayload({
                        title:
                          effectiveMode === "verified"
                            ? `Verified PYQ Paper${yearFilter !== "all" ? ` (${yearFilter})` : ""}`
                            : "RRB Exam-Pattern Practice Archive",
                        subtitle: `${filteredQuestions.length} Questions with Answer Key & Explanations`,
                        questions: filteredQuestions,
                        includeAnswers: true,
                        lang
                      })
                    )
                  }
                  className="btn-secondary !py-2 !text-xs"
                >
                  <FileDown className="h-3.5 w-3.5" /> Download PDF
                </button>
                <Link to={`/practice/session?${practiceQuery}`} className="btn-primary !py-2 !text-xs">
                  <Play className="h-3.5 w-3.5" /> Interactive Practice Mode
                </Link>
                <Link
                  to={`/test?${practiceQuery}&count=${Math.min(100, filteredQuestions.length)}&minutes=${Math.max(10, filteredQuestions.length)}`}
                  className="btn-accent !py-2 !text-xs"
                >
                  <Timer className="h-3.5 w-3.5" /> Timed Paper Mode
                </Link>
              </div>
            </div>
          )}

          {filteredPapers.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPapers.map((paper) => (
                <article key={paper.id} className="saas-card-hover p-5 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      <CheckCircle2 className="inline h-3.5 w-3.5 mr-1" />
                      Verified {paper.year}
                    </span>
                    <span className="text-slate-500">{paper.shift || "Official Paper"}</span>
                  </div>
                  <h2 className="text-base font-bold">{paper.title}</h2>
                  <p className="text-xs text-slate-500">Source: {paper.sourceNote || "Official RRB Shift Record"}</p>
                  <div className="flex flex-col sm:flex-row gap-2 pt-2">
                    {paper.pdfUrl && isSafeHttpUrl(paper.pdfUrl, false) && (
                      <a href={paper.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary flex-1 !py-2 !text-xs">
                        View Paper PDF
                      </a>
                    )}
                    <Link
                      to={`/practice/session?mode=pyq&exam=${paper.examSlug}&year=${paper.year}`}
                      className="btn-primary flex-1 !py-2 !text-xs"
                    >
                      Practice Questions
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filteredQuestions.length > 0 && (
            <div className="space-y-4">
              {filteredQuestions.map((q, idx) => {
                const chosen = selectedMap[q.id];
                const revealed = Boolean(revealedMap[q.id]);
                return (
                  <article key={q.id} className="saas-card p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-blue-700 dark:text-blue-400">
                          {q.sourceVerified && q.pyqYear
                            ? `PYQ #${idx + 1} • ${q.examSlug.toUpperCase()} (${q.pyqYear}${q.pyqShift ? `, ${q.pyqShift}` : ""})`
                            : `Q${idx + 1} • ${q.legacySubject || q.subjectSlug}`}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 font-semibold ${
                            q.sourceVerified
                              ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {q.sourceVerified ? "Verified PYQ" : "Pattern Practice"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleBookmark(q.id, "bookmark")}
                          className={`rounded-lg border px-2.5 py-1 font-semibold ${
                            isBookmarked(q.id, "bookmark") ? "border-purple-500 text-purple-600" : "border-slate-200 text-slate-500"
                          }`}
                        >
                          <Bookmark className="inline h-3 w-3 mr-1" />
                          {isBookmarked(q.id, "bookmark") ? "Saved" : "Save"}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedMap((p) => {
                              const next = !p[q.id];
                              if (!next) {
                                setSelectedMap((s) => {
                                  const copy = { ...s };
                                  delete copy[q.id];
                                  return copy;
                                });
                              }
                              return { ...p, [q.id]: next };
                            })
                          }
                          className="btn-secondary !py-1 !px-2.5 !text-xs"
                        >
                          <Eye className="h-3 w-3" /> {revealed ? "Hide Answer" : "Show Answer"}
                        </button>
                      </div>
                    </div>

                    <p className="font-semibold text-sm sm:text-base">{q.question}</p>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {q.options.map((opt, optIdx) => {
                        const isSel = chosen === optIdx;
                        const isRight = revealed && optIdx === q.answer;
                        const isWrong = revealed && isSel && optIdx !== q.answer;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setSelectedMap((p) => ({ ...p, [q.id]: optIdx }));
                              setRevealedMap((p) => ({ ...p, [q.id]: true }));
                            }}
                            className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs sm:text-sm transition ${
                              isRight
                                ? "border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:bg-emerald-950/50 dark:text-emerald-100"
                                : isWrong
                                ? "border-red-500 bg-red-50 text-red-950 dark:bg-red-950/50 dark:text-red-100"
                                : "border-slate-200 hover:border-blue-400 dark:border-slate-700"
                            }`}
                          >
                            <span>
                              <strong>{LETTERS[optIdx]})</strong> {opt}
                            </span>
                            {isRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />}
                            {isWrong && <XCircle className="h-4 w-4 shrink-0 text-red-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {revealed && (
                      <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        <div>
                          <strong>Answer:</strong> {LETTERS[q.answer]}) {q.options[q.answer]}
                        </div>
                        <div className="mt-1">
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
      )}
    </div>
  );
}
