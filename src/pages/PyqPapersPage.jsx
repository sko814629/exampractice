import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Calendar, CheckCircle2, Eye, FileDown, FileText, Play, ShieldCheck, Timer, XCircle } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { buildQuestionSetPdfPayload } from "../utils/pdfExport";
import { LETTERS } from "../utils/quizEngine";

const CURRENT_YEAR = new Date().getFullYear();
const LAST_15_YEARS = Array.from({ length: 15 }, (_, i) => CURRENT_YEAR - i);

export function PyqPapersPage() {
  const { exams, subjects, pyqPapers, publishedQuestions, toggleBookmark, isBookmarked, exportAsPdf } = useApp();
  const [examFilter, setExamFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [selectedMap, setSelectedMap] = useState({});
  const [revealedMap, setRevealedMap] = useState({});

  // Only show verified historical questions & papers
  const verifiedQuestions = useMemo(
    () => publishedQuestions.filter((q) => q.sourceType === "pyq" && q.sourceVerified === true && q.pyqYear),
    [publishedQuestions]
  );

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

  const filteredPapers = pyqPapers.filter((p) => {
    if (examFilter !== "all" && p.examSlug !== examFilter) return false;
    if (yearFilter !== "all" && String(p.year) !== yearFilter) return false;
    if (subjectFilter !== "all" && p.subjectSlug && p.subjectSlug !== subjectFilter) return false;
    return true;
  });

  const filteredQuestions = verifiedQuestions.filter((q) => {
    if (examFilter !== "all" && q.examSlug !== examFilter) return false;
    if (yearFilter !== "all" && String(q.pyqYear) !== yearFilter) return false;
    if (subjectFilter !== "all" && q.subjectSlug !== subjectFilter) return false;
    return true;
  });

  const practiceQuery = new URLSearchParams({
    mode: "pyq",
    ...(examFilter !== "all" ? { exam: examFilter } : {}),
    ...(yearFilter !== "all" ? { year: yearFilter } : {}),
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
            Filter verified historical exam papers and questions by exam, year, shift, and subject with instant solutions.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" /> Verified Sources Only
        </span>
      </div>

      {/* 15-Year Quick Timeline */}
      <section className="saas-card p-4 space-y-3" aria-label="15-Year PYQ Timeline">
        <div className="flex items-center justify-between text-xs font-bold text-slate-500">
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
          {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{ex.nameEn}</option>)}
        </select>
        <select value={yearFilter} onChange={(e) => setYearFilter(e.target.value)} className="input-field" aria-label="Filter by year">
          <option value="all">All Years</option>
          {years.map((y) => <option key={y} value={String(y)}>{y}</option>)}
        </select>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="input-field" aria-label="Filter by subject">
          <option value="all">All Subjects</option>
          {subjects.map((s) => <option key={s.slug} value={s.slug}>{s.nameEn}</option>)}
        </select>
      </div>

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
                {filteredQuestions.length} Verified PYQ Question(s) Ready
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() =>
                    exportAsPdf(
                      buildQuestionSetPdfPayload({
                        title: `Verified PYQ Paper${yearFilter !== "all" ? ` (${yearFilter})` : ""}`,
                        subtitle: `${filteredQuestions.length} Verified Previous-Year Questions`,
                        questions: filteredQuestions,
                        includeAnswers: true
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
                  <div className="flex gap-2 pt-2">
                    {paper.pdfUrl && (
                      <a href={paper.pdfUrl} target="_blank" rel="noreferrer" className="btn-secondary flex-1 !py-2 !text-xs">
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
                const revealed = Boolean(revealedMap[q.id]) || chosen !== undefined;
                return (
                  <article key={q.id} className="saas-card p-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-blue-700 dark:text-blue-400">
                          PYQ #{idx + 1} &bull; {q.examSlug.toUpperCase()} ({q.pyqYear}{q.pyqShift ? `, ${q.pyqShift}` : ""})
                        </span>
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                          Verified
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
                          onClick={() => setRevealedMap((p) => ({ ...p, [q.id]: !p[q.id] }))}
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
                            onClick={() => setSelectedMap((p) => ({ ...p, [q.id]: optIdx }))}
                            className={`flex items-center justify-between gap-2 rounded-xl border p-2.5 text-left text-xs sm:text-sm transition ${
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
