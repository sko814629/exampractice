import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, FileText, ShieldCheck } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";

export function PyqPapersPage() {
  const { exams, subjects, pyqPapers, publishedQuestions } = useApp();
  const [examFilter, setExamFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");

  // Only show verified historical questions & papers
  const verifiedQuestions = useMemo(
    () => publishedQuestions.filter((q) => q.sourceType === "pyq" && q.sourceVerified === true && q.pyqYear),
    [publishedQuestions]
  );

  const years = useMemo(() => {
    const yrs = new Set([
      ...pyqPapers.map((p) => p.year).filter(Boolean),
      ...verifiedQuestions.map((q) => q.pyqYear).filter(Boolean)
    ]);
    return Array.from(yrs).sort((a, b) => b - a);
  }, [pyqPapers, verifiedQuestions]);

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

  return (
    <div className="space-y-6">
      <SeoHead
        title="Verified Previous Year Question Papers (PYQ)"
        description="Browse and practice verified previous-year RRB NTPC, Group D, ALP, and SSC question papers filtered by exam, year, and shift."
        canonicalPath="/pyq"
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Previous Year Question Papers</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Verified historical exam papers and shift-wise questions with official source attribution.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          <ShieldCheck className="h-4 w-4" /> Verified Sources Only
        </span>
      </div>

      {/* Filters */}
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
          title="No Verified Previous-Year Papers Published Yet"
          description="To keep historical data 100% authentic, unverified practice questions are never labeled as previous-year papers. Admins can publish verified PYQ papers and shift PDFs from the Admin Panel."
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/mock-tests" className="btn-primary">Practice CBT Mock Sets</Link>
              <Link to="/admin" className="btn-secondary">Add Paper in Admin Panel</Link>
            </div>
          }
        />
      ) : (
        <div className="space-y-6">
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
                    <Link to={`/practice/session?exam=${paper.examSlug}`} className="btn-primary flex-1 !py-2 !text-xs">
                      Practice Questions
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}

          {filteredQuestions.length > 0 && (
            <div className="saas-card p-5 space-y-3">
              <h2 className="text-lg font-bold">Verified PYQ Questions ({filteredQuestions.length})</h2>
              <div className="space-y-2.5">
                {filteredQuestions.map((q) => (
                  <div key={q.id} className="rounded-xl border border-slate-200 p-3.5 text-sm dark:border-slate-800">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span>{q.examSlug.toUpperCase()} &bull; {q.pyqYear} {q.pyqShift ? `(${q.pyqShift})` : ""}</span>
                      <span className="text-emerald-600 font-semibold">Verified</span>
                    </div>
                    <p className="font-medium">{q.question}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
