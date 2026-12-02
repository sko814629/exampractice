import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Database,
  Download,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  Megaphone,
  Plus,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Upload
} from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { ErrorBanner, LoadingSkeleton } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { extractYouTubeId } from "../utils/fastLogic";
import { LETTERS, parseCsvQuestions, validateQuestionRecord } from "../utils/quizEngine";
import { clampFloat, clampInt, isSafeHttpUrl } from "../utils/validators";

const PAGE_SIZE = 10;

export function AdminPage() {
  const {
    user,
    isAdmin,
    authLoading,
    isSupabaseConfigured,
    exams,
    subjects,
    topics,
    sets,
    questions,
    pyqPapers,
    videos,
    announcements,
    reports,
    attempts,
    upsertQuestion,
    deleteQuestion,
    togglePublishQuestion,
    bulkImportQuestions,
    upsertExam,
    upsertSubject,
    upsertTopic,
    upsertSet,
    addPyqPaper,
    addVideoLesson,
    deleteVideoLesson,
    addAnnouncement,
    resolveReport,
    notify
  } = useApp();

  const [tab, setTab] = useState("questions");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  // Question Form Modal State
  const [editingQ, setEditingQ] = useState(null);
  const [formErrors, setFormErrors] = useState([]);

  // CSV Import State
  const [csvPreview, setCsvPreview] = useState(null);

  // Taxonomy Forms
  const [newExam, setNewExam] = useState({ slug: "", nameEn: "", category: "Railway", durationMinutes: 90, totalQuestions: 100 });
  const [newSubject, setNewSubject] = useState({ slug: "", nameEn: "", nameHi: "" });
  const [newTopic, setNewTopic] = useState({ slug: "", subjectSlug: "mathematics", nameEn: "", nameHi: "" });

  // Practice Set & PYQ Forms
  const [newSet, setNewSet] = useState({
    slug: "",
    title: "",
    examSlug: "rrb-ntpc-cbt-1",
    durationMinutes: 30,
    positiveMarks: 1,
    negativeMarks: 0.3333
  });
  const [newPyq, setNewPyq] = useState({
    title: "",
    examSlug: "rrb-ntpc-cbt-1",
    year: 2022,
    shift: "Shift 1",
    subjectSlug: "",
    sourceNote: "",
    pdfUrl: ""
  });
  const [newAnnouncement, setNewAnnouncement] = useState({ title: "", body: "" });
  const [newVideo, setNewVideo] = useState({ title: "", subjectGroup: "mathematics", url: "", teacher: "" });

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter(
      (item) =>
        item.id.toLowerCase().includes(q) ||
        item.question.toLowerCase().includes(q) ||
        (item.topicSlug || "").toLowerCase().includes(q)
    );
  }, [questions, search]);

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const pagedQuestions = filteredQuestions.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  // Wait cleanly while session & role verification finishes before showing access gate
  if (authLoading) {
    return <LoadingSkeleton count={4} />;
  }

  // Enforce admin role when Supabase is connected, and block signed-in student accounts locally
  if ((isSupabaseConfigured && !isAdmin) || (!isSupabaseConfigured && user && !isAdmin)) {
    return (
      <div className="space-y-4">
        <SeoHead title="Admin Panel - Access Denied" description="Admin privileges required." canonicalPath="/admin" noIndex />
        <ErrorBanner
          message={
            user
              ? "Access Denied: Student accounts do not have Admin permissions."
              : "Authentication Required: Sign in with a verified admin account to access the Admin Panel."
          }
          action={
            !user ? <Link to="/login" className="btn-primary !py-1.5 !text-xs">Sign In</Link> : null
          }
        />
      </div>
    );
  }

  function openNewQuestionModal() {
    setFormErrors([]);
    setEditingQ({
      id: `q_${Date.now()}`,
      examSlug: exams[0]?.slug || "rrb-ntpc-cbt-1",
      subjectSlug: subjects[0]?.slug || "mathematics",
      legacySubject: subjects[0]?.nameEn || "Mathematics",
      topicSlug: topics[0]?.slug || "percentage",
      difficulty: "medium",
      question: "",
      options: ["", "", "", ""],
      answer: 0,
      explanation: "",
      imageUrl: "",
      sourceType: "practice",
      sourceVerified: false,
      pyqYear: "",
      pyqShift: "",
      isPublished: true
    });
  }

  function handleSaveQuestion(e) {
    e.preventDefault();
    const subObj = subjects.find((s) => s.slug === editingQ.subjectSlug);
    const candidate = {
      ...editingQ,
      legacySubject: subObj?.nameEn || editingQ.legacySubject || "General Awareness",
      pyqYear: editingQ.pyqYear ? Number(editingQ.pyqYear) : null,
      sourceVerified: editingQ.sourceType === "pyq" ? Boolean(editingQ.sourceVerified) : false
    };
    const errs = validateQuestionRecord(candidate, new Set());
    if (candidate.imageUrl && !isSafeHttpUrl(candidate.imageUrl)) {
      errs.push("Image URL must start with https://, http://, or /.");
    }
    if (candidate.sourceType === "pyq" && (!Number.isInteger(candidate.pyqYear) || candidate.pyqYear < 1950 || candidate.pyqYear > new Date().getFullYear() + 1)) {
      errs.push("Enter a valid PYQ exam year.");
    }
    if (errs.length) {
      setFormErrors(errs);
      return;
    }
    if (upsertQuestion(candidate)) {
      setEditingQ(null);
    }
  }

  function handleCsvFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = parseCsvQuestions(String(reader.result || ""));
      setCsvPreview(result);
    };
    reader.readAsText(file, "UTF-8");
  }

  function downloadCsvTemplate() {
    const header = "id,exam_slug,subject_slug,topic_slug,difficulty,question,option_a,option_b,option_c,option_d,answer_index,explanation,pyq_year,pyq_shift,source_verified,is_published\n";
    const sample = 'sample_q1,rrb-ntpc-cbt-1,mathematics,percentage,easy,"What is 25% of 200?",40,50,60,80,1,"25% of 200 = 50.",,,false,true\n';
    const blob = new Blob([header + sample], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "railprep_questions_template.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Admin Panel" description="Manage questions, CSV import, exams, subjects, PYQ papers and results." canonicalPath="/admin" noIndex />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            <ShieldCheck className="h-4 w-4" />
            {isSupabaseConfigured ? "Server-Verified Admin Session" : "Local Preview Admin Store"}
          </span>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Admin Content &amp; Exam Control</h1>
          <p className="text-xs text-slate-500">
            Any question, category, set, or PYQ paper saved here updates the student portal immediately.
          </p>
        </div>

        <button type="button" onClick={openNewQuestionModal} className="btn-primary">
          <Plus className="h-4 w-4" /> Add New Question
        </button>
      </div>

      {!isSupabaseConfigured && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
          <ShieldAlert className="inline h-4 w-4 mr-1" />
          Running in local browser store mode. Set <code>VITE_SUPABASE_URL</code> &amp; <code>VITE_SUPABASE_ANON_KEY</code> and deploy{" "}
          <code>supabase/functions/admin-api</code> for production server-enforced <code>admin_roles</code> checks.
        </div>
      )}

      {/* Admin Stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Total Questions</div>
          <div className="text-2xl font-extrabold">{questions.length}</div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Published / Draft</div>
          <div className="text-2xl font-extrabold">
            {questions.filter((q) => q.isPublished !== false).length} / {questions.filter((q) => q.isPublished === false).length}
          </div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Exams / Subjects</div>
          <div className="text-2xl font-extrabold">{exams.length} / {subjects.length}</div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Recorded Attempts</div>
          <div className="text-2xl font-extrabold">{attempts.length}</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "questions", label: "Questions CRUD", icon: Database },
          { id: "csv", label: "CSV Bulk Import", icon: Upload },
          { id: "taxonomy", label: "Exams & Subjects", icon: Plus },
          { id: "sets", label: "Mock Sets & PYQ Papers", icon: FileText },
          { id: "community", label: `Announcements & Reports (${reports.filter((r) => r.status === "open").length})`, icon: Megaphone }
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

      {/* Tab 1: Questions CRUD */}
      {tab === "questions" && (
        <section className="saas-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <input
              type="search"
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search questions by ID, text, or topic..."
              className="input-field w-full sm:max-w-sm"
            />
            <span className="text-xs text-slate-500">
              Showing {pagedQuestions.length} of {filteredQuestions.length} questions
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500 dark:border-slate-800">
                  <th className="py-2 pr-3">ID</th>
                  <th className="py-2 px-2">Question</th>
                  <th className="py-2 px-2">Subject / Topic</th>
                  <th className="py-2 px-2">Status</th>
                  <th className="py-2 pl-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pagedQuestions.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                      No questions matched &ldquo;{search}&rdquo;.{" "}
                      {search && (
                        <button type="button" onClick={() => setSearch("")} className="font-semibold text-blue-700 underline ml-1">
                          Clear Search
                        </button>
                      )}
                    </td>
                  </tr>
                ) : (
                  pagedQuestions.map((q) => (
                  <tr key={q.id} className="border-b border-slate-100 dark:border-slate-800/60">
                    <td className="py-2.5 pr-3 font-mono text-xs font-bold">{q.id}</td>
                    <td className="py-2.5 px-2 max-w-[180px] sm:max-w-md truncate">{q.question}</td>
                    <td className="py-2.5 px-2 text-xs text-slate-500">
                      {q.legacySubject} &bull; {q.topicSlug}
                    </td>
                    <td className="py-2.5 px-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          q.isPublished !== false
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {q.isPublished !== false ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="py-2.5 pl-2 text-right space-x-1 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => togglePublishQuestion(q.id)}
                        className="rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                        title={q.isPublished !== false ? "Unpublish" : "Publish"}
                      >
                        {q.isPublished !== false ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => { setFormErrors([]); setEditingQ({ ...q, options: [...q.options] }); }}
                        className="rounded-lg p-1.5 text-blue-700 hover:bg-blue-50 dark:text-blue-400"
                        title="Edit"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => { if (window.confirm(`Delete ${q.id}?`)) deleteQuestion(q.id); }}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between text-xs">
            <button type="button" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))} className="btn-secondary !py-1.5 !px-3">
              Previous
            </button>
            <span>Page {safePage} of {totalPages}</span>
            <button type="button" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))} className="btn-secondary !py-1.5 !px-3">
              Next
            </button>
          </div>
        </section>
      )}

      {/* Tab 2: CSV Bulk Import */}
      {tab === "csv" && (
        <section className="saas-card p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold">Bulk Import Questions via CSV (UTF-8)</h2>
              <p className="text-xs text-slate-500">
                Supports Hindi &amp; English UTF-8 text. Every row is validated for 4 options, 0..3 answer index, and unique IDs.
              </p>
            </div>
            <button type="button" onClick={downloadCsvTemplate} className="btn-secondary !text-xs">
              <Download className="h-4 w-4" /> Download CSV Template
            </button>
          </div>

          <input type="file" accept=".csv,text/csv" onChange={handleCsvFile} className="input-field" />

          {csvPreview && (
            <div className="space-y-3 rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <div className="text-sm font-bold">
                Valid Rows Ready: <span className="text-emerald-600">{csvPreview.validRows.length}</span> &bull; Errors:{" "}
                <span className="text-red-600">{csvPreview.errors.length}</span>
              </div>
              {csvPreview.errors.length > 0 && (
                <ul className="list-disc pl-5 text-xs text-red-600 max-h-36 overflow-y-auto">
                  {csvPreview.errors.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              )}
              {csvPreview.validRows.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    bulkImportQuestions(csvPreview.validRows);
                    setCsvPreview(null);
                  }}
                  className="btn-primary"
                >
                  <CheckCircle2 className="h-4 w-4" /> Import {csvPreview.validRows.length} Questions
                </button>
              )}
            </div>
          )}
        </section>
      )}

      {/* Tab 3: Exams, Subjects, Topics CRUD */}
      {tab === "taxonomy" && (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newExam.nameEn.trim()) return;
              const cleanSlug =
                newExam.slug.trim() ||
                newExam.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
                `exam-${Date.now()}`;
              if (
                upsertExam({
                  ...newExam,
                  nameEn: newExam.nameEn.trim(),
                  slug: cleanSlug,
                  durationMinutes: clampInt(newExam.durationMinutes, 1, 300, 90),
                  totalQuestions: clampInt(newExam.totalQuestions, 1, 300, 100),
                  positiveMarks: 1,
                  negativeMarks: 1 / 3,
                  description: `${newExam.nameEn.trim()} practice & mock tests.`
                })
              ) {
                setNewExam({ slug: "", nameEn: "", category: "Railway", durationMinutes: 90, totalQuestions: 100 });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Add Exam Category</h2>
            <input type="text" placeholder="Exam Name (e.g. SSC GD)" value={newExam.nameEn} onChange={(e) => setNewExam({ ...newExam, nameEn: e.target.value })} className="input-field" required />
            <input type="text" placeholder="Category (Railway/SSC/State)" value={newExam.category} onChange={(e) => setNewExam({ ...newExam, category: e.target.value })} className="input-field" />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" placeholder="Duration" value={newExam.durationMinutes} onChange={(e) => setNewExam({ ...newExam, durationMinutes: Number(e.target.value) })} className="input-field" />
              <input type="number" placeholder="Questions" value={newExam.totalQuestions} onChange={(e) => setNewExam({ ...newExam, totalQuestions: Number(e.target.value) })} className="input-field" />
            </div>
            <button type="submit" className="btn-primary w-full !py-2">Save Exam</button>
          </form>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newSubject.nameEn.trim()) return;
              const cleanSlug =
                newSubject.slug.trim() ||
                newSubject.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
                `subject-${Date.now()}`;
              if (
                upsertSubject({
                  slug: cleanSlug,
                  nameEn: newSubject.nameEn.trim(),
                  nameHi: newSubject.nameHi.trim(),
                  color: "#1D4ED8"
                })
              ) {
                setNewSubject({ slug: "", nameEn: "", nameHi: "" });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Add Subject</h2>
            <input type="text" placeholder="Subject Name (English)" value={newSubject.nameEn} onChange={(e) => setNewSubject({ ...newSubject, nameEn: e.target.value })} className="input-field" required />
            <input type="text" placeholder="Subject Name (Hindi)" value={newSubject.nameHi} onChange={(e) => setNewSubject({ ...newSubject, nameHi: e.target.value })} className="input-field" />
            <button type="submit" className="btn-primary w-full !py-2">Save Subject</button>
          </form>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newTopic.nameEn.trim()) return;
              const cleanSlug =
                newTopic.slug.trim() ||
                newTopic.nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
                `topic-${Date.now()}`;
              if (
                upsertTopic({
                  slug: cleanSlug,
                  subjectSlug: newTopic.subjectSlug,
                  nameEn: newTopic.nameEn.trim(),
                  nameHi: newTopic.nameHi.trim()
                })
              ) {
                setNewTopic({ slug: "", subjectSlug: subjects[0]?.slug || "mathematics", nameEn: "", nameHi: "" });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Add Topic</h2>
            <select value={newTopic.subjectSlug} onChange={(e) => setNewTopic({ ...newTopic, subjectSlug: e.target.value })} className="input-field">
              {subjects.map((s) => <option key={s.slug} value={s.slug}>{s.nameEn}</option>)}
            </select>
            <input type="text" placeholder="Topic Name (English)" value={newTopic.nameEn} onChange={(e) => setNewTopic({ ...newTopic, nameEn: e.target.value })} className="input-field" required />
            <input type="text" placeholder="Topic Name (Hindi)" value={newTopic.nameHi} onChange={(e) => setNewTopic({ ...newTopic, nameHi: e.target.value })} className="input-field" />
            <button type="submit" className="btn-primary w-full !py-2">Save Topic</button>
          </form>
        </div>
      )}

      {/* Tab 4: Mock Sets & PYQ Papers */}
      {tab === "sets" && (
        <div className="grid gap-6 xl:grid-cols-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newSet.title) return;
              const nextSetNumber = Math.max(0, ...sets.map((s) => Number(s.legacySetNumber) || 0)) + 1;
              const published = questions.filter((q) => q.isPublished !== false);
              const matchingExam = published.filter((q) => q.examSlug === newSet.examSlug);
              const chosen = (matchingExam.length >= 10 ? matchingExam : published).slice(0, 15);
              const cleanSlug =
                newSet.slug.trim() ||
                newSet.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") ||
                `set-${nextSetNumber}`;
              if (
                upsertSet({
                  slug: cleanSlug,
                  legacySetNumber: nextSetNumber,
                  examSlug: newSet.examSlug,
                  setType: "full_mock",
                  title: newSet.title.trim(),
                  subtitle: `${clampInt(newSet.durationMinutes, 1, 240, 30)} Minutes`,
                  description: "Admin-configured mock test set.",
                  durationMinutes: clampInt(newSet.durationMinutes, 1, 240, 30),
                  positiveMarks: clampFloat(newSet.positiveMarks, 0, 10, 1),
                  negativeMarks: clampFloat(newSet.negativeMarks, 0, 10, 0.3333),
                  questionIds: chosen.map((q) => q.id)
                })
              ) {
                setNewSet({ slug: "", title: "", examSlug: "rrb-ntpc-cbt-1", durationMinutes: 30, positiveMarks: 1, negativeMarks: 0.3333 });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Create Practice / Mock Set</h2>
            <input type="text" placeholder="Set Title" value={newSet.title} onChange={(e) => setNewSet({ ...newSet, title: e.target.value })} className="input-field" required />
            <select value={newSet.examSlug} onChange={(e) => setNewSet({ ...newSet, examSlug: e.target.value })} className="input-field">
              {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{ex.nameEn}</option>)}
            </select>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input type="number" step="1" placeholder="Mins" value={newSet.durationMinutes} onChange={(e) => setNewSet({ ...newSet, durationMinutes: e.target.value })} className="input-field" />
              <input type="number" step="0.25" placeholder="+Marks" value={newSet.positiveMarks} onChange={(e) => setNewSet({ ...newSet, positiveMarks: e.target.value })} className="input-field" />
              <input type="number" step="0.01" placeholder="-Marks" value={newSet.negativeMarks} onChange={(e) => setNewSet({ ...newSet, negativeMarks: e.target.value })} className="input-field" />
            </div>
            <button type="submit" className="btn-primary w-full !py-2">Create Set</button>
          </form>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newPyq.title.trim() || !newPyq.sourceNote.trim()) return;
              if (newPyq.pdfUrl && !isSafeHttpUrl(newPyq.pdfUrl, false)) {
                notify("Paper PDF URL must be a valid http(s) link.", "error");
                return;
              }
              const safeYear = clampInt(newPyq.year, 1950, new Date().getFullYear(), 2022);
              if (addPyqPaper({ ...newPyq, title: newPyq.title.trim(), sourceNote: newPyq.sourceNote.trim(), year: safeYear })) {
                setNewPyq({ title: "", examSlug: "rrb-ntpc-cbt-1", year: 2022, shift: "Shift 1", subjectSlug: "", sourceNote: "", pdfUrl: "" });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Add Verified Previous-Year Paper</h2>
            <input type="text" placeholder="Paper Title (e.g. RRB NTPC CBT-1 28 Dec 2020 Shift 1)" value={newPyq.title} onChange={(e) => setNewPyq({ ...newPyq, title: e.target.value })} className="input-field" required />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <select value={newPyq.examSlug} onChange={(e) => setNewPyq({ ...newPyq, examSlug: e.target.value })} className="input-field">
                {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{ex.nameEn}</option>)}
              </select>
              <input type="number" placeholder="Year" value={newPyq.year} onChange={(e) => setNewPyq({ ...newPyq, year: e.target.value })} className="input-field" required />
              <input type="text" placeholder="Shift" value={newPyq.shift} onChange={(e) => setNewPyq({ ...newPyq, shift: e.target.value })} className="input-field" />
            </div>
            <input type="text" placeholder="Verified Source Reference" value={newPyq.sourceNote} onChange={(e) => setNewPyq({ ...newPyq, sourceNote: e.target.value })} className="input-field" required />
            <input type="url" placeholder="Paper PDF URL (or Supabase Storage URL)" value={newPyq.pdfUrl} onChange={(e) => setNewPyq({ ...newPyq, pdfUrl: e.target.value })} className="input-field" />
            <button type="submit" className="btn-primary w-full !py-2">Publish Verified PYQ Paper</button>
          </form>

          {/* Top Subject YouTube Videos Manager */}
          <div className="saas-card p-5 space-y-4 lg:col-span-2">
            <h2 className="font-bold">Publish YouTube Preparation Videos (Maths / Reasoning / General Awareness)</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const ytId = extractYouTubeId(newVideo.url);
                if (!ytId) {
                  notify("Please enter a valid YouTube video URL (youtube.com/watch?v=... or youtu.be/...).", "error");
                  return;
                }
                if (addVideoLesson({ ...newVideo, youtubeId: ytId })) {
                  setNewVideo({ title: "", subjectGroup: "mathematics", url: "", teacher: "" });
                }
              }}
              className="grid gap-3 grid-cols-1 md:grid-cols-2 xl:grid-cols-4"
            >
              <input
                type="text"
                placeholder="Video Title (e.g. Percentage Fast Trick)"
                value={newVideo.title}
                onChange={(e) => setNewVideo({ ...newVideo, title: e.target.value })}
                className="input-field"
                required
              />
              <select
                value={newVideo.subjectGroup}
                onChange={(e) => setNewVideo({ ...newVideo, subjectGroup: e.target.value })}
                className="input-field"
              >
                <option value="mathematics">Mathematics</option>
                <option value="reasoning">Reasoning</option>
                <option value="general-awareness">General Awareness &amp; Science</option>
              </select>
              <input
                type="url"
                placeholder="YouTube URL (https://youtu.be/...)"
                value={newVideo.url}
                onChange={(e) => setNewVideo({ ...newVideo, url: e.target.value })}
                className="input-field"
                required
              />
              <button type="submit" className="btn-primary !py-2">Add Video Lesson</button>
            </form>

            {videos.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {videos.map((v) => (
                  <div key={v.id} className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs dark:border-slate-800">
                    <div>
                      <div className="font-bold">{v.title}</div>
                      <div className="text-slate-500 capitalize">{v.subjectGroup} &bull; ID: {v.youtubeId}</div>
                    </div>
                    <button type="button" onClick={() => deleteVideoLesson(v.id)} className="text-red-600 font-semibold hover:underline">
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 5: Announcements & Reports */}
      {tab === "community" && (
        <div className="grid gap-6 xl:grid-cols-2">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newAnnouncement.title.trim() || !newAnnouncement.body.trim()) return;
              if (addAnnouncement({ title: newAnnouncement.title.trim(), body: newAnnouncement.body.trim() })) {
                setNewAnnouncement({ title: "", body: "" });
              }
            }}
            className="saas-card p-5 space-y-3"
          >
            <h2 className="font-bold">Publish Announcement</h2>
            <input type="text" placeholder="Announcement Title" value={newAnnouncement.title} onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })} className="input-field" required />
            <textarea rows={3} placeholder="Details for students..." value={newAnnouncement.body} onChange={(e) => setNewAnnouncement({ ...newAnnouncement, body: e.target.value })} className="input-field" required />
            <button type="submit" className="btn-primary !py-2">Publish</button>
          </form>

          <div className="saas-card p-5 space-y-3">
            <h2 className="font-bold">Student Question Reports ({reports.length})</h2>
            {reports.length === 0 ? (
              <p className="text-xs text-slate-500">No question reports submitted yet.</p>
            ) : (
              reports.map((r) => (
                <div key={r.id} className="rounded-xl border border-slate-200 p-3 text-xs space-y-1 dark:border-slate-800">
                  <div className="flex justify-between font-bold">
                    <span>Question: {r.questionId} ({r.reason})</span>
                    <span className="capitalize">{r.status}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{r.details}</p>
                  {r.status === "open" && (
                    <button type="button" onClick={() => resolveReport(r.id, "resolved")} className="text-blue-700 font-semibold hover:underline">
                      Mark Resolved
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Add/Edit Question Modal */}
      {editingQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true">
          <div className="saas-card w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <h2 className="text-lg font-extrabold">Add / Edit MCQ Question</h2>
            {formErrors.length > 0 && <ErrorBanner message={formErrors.join(" ")} />}

            <form onSubmit={handleSaveQuestion} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Question ID</label>
                  <input type="text" value={editingQ.id} onChange={(e) => setEditingQ({ ...editingQ, id: e.target.value })} className="input-field" required />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Subject</label>
                  <select value={editingQ.subjectSlug} onChange={(e) => setEditingQ({ ...editingQ, subjectSlug: e.target.value })} className="input-field">
                    {subjects.map((s) => <option key={s.slug} value={s.slug}>{s.nameEn}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Topic</label>
                  <select value={editingQ.topicSlug} onChange={(e) => setEditingQ({ ...editingQ, topicSlug: e.target.value })} className="input-field">
                    {topics.map((t) => <option key={t.slug} value={t.slug}>{t.nameEn}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Exam</label>
                  <select value={editingQ.examSlug} onChange={(e) => setEditingQ({ ...editingQ, examSlug: e.target.value })} className="input-field">
                    {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{ex.nameEn}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Difficulty</label>
                  <select value={editingQ.difficulty} onChange={(e) => setEditingQ({ ...editingQ, difficulty: e.target.value })} className="input-field">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Source Type</label>
                  <select value={editingQ.sourceType} onChange={(e) => setEditingQ({ ...editingQ, sourceType: e.target.value })} className="input-field">
                    <option value="practice">Practice</option>
                    <option value="pyq">Verified PYQ</option>
                    <option value="ai_draft">AI Draft (Requires Approval)</option>
                    <option value="unverified">Unverified</option>
                  </select>
                </div>
              </div>

              {editingQ.sourceType === "pyq" && (
                <div className="grid gap-3 sm:grid-cols-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 dark:border-emerald-900 dark:bg-emerald-950/30">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Exam Year</label>
                    <input
                      type="number"
                      min={1990}
                      max={2030}
                      placeholder="e.g. 2021"
                      value={editingQ.pyqYear || ""}
                      onChange={(e) => setEditingQ({ ...editingQ, pyqYear: e.target.value })}
                      className="input-field"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Shift / Date</label>
                    <input
                      type="text"
                      placeholder="e.g. Shift 1"
                      value={editingQ.pyqShift || ""}
                      onChange={(e) => setEditingQ({ ...editingQ, pyqShift: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div className="flex items-end pb-2">
                    <label className="inline-flex items-center gap-2 text-xs font-semibold">
                      <input
                        type="checkbox"
                        checked={Boolean(editingQ.sourceVerified)}
                        onChange={(e) => setEditingQ({ ...editingQ, sourceVerified: e.target.checked })}
                      />
                      Verified Official Paper
                    </label>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1">Question Text (Hindi / English)</label>
                <textarea rows={2} value={editingQ.question} onChange={(e) => setEditingQ({ ...editingQ, question: e.target.value })} className="input-field" required />
              </div>

              <div className="grid gap-2 sm:grid-cols-2">
                {editingQ.options.map((opt, idx) => (
                  <div key={idx}>
                    <label className="block text-xs font-semibold mb-1">Option {LETTERS[idx]}</label>
                    <input
                      type="text"
                      value={opt}
                      onChange={(e) => {
                        const next = [...editingQ.options];
                        next[idx] = e.target.value;
                        setEditingQ({ ...editingQ, options: next });
                      }}
                      className="input-field"
                      required
                    />
                  </div>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold mb-1">Correct Answer</label>
                  <select value={editingQ.answer} onChange={(e) => setEditingQ({ ...editingQ, answer: Number(e.target.value) })} className="input-field">
                    {LETTERS.map((l, idx) => <option key={l} value={idx}>Option {l}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Optional Image URL</label>
                  <input type="url" value={editingQ.imageUrl || ""} onChange={(e) => setEditingQ({ ...editingQ, imageUrl: e.target.value })} className="input-field" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Detailed Explanation</label>
                <textarea rows={2} value={editingQ.explanation} onChange={(e) => setEditingQ({ ...editingQ, explanation: e.target.value })} className="input-field" required />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Fast Logic / 10-Second Shortcut (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. 20% = 1/5 so 60% = 3 × value directly"
                  value={editingQ.fastLogic || ""}
                  onChange={(e) => setEditingQ({ ...editingQ, fastLogic: e.target.value })}
                  className="input-field"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={editingQ.isPublished !== false}
                  onChange={(e) => setEditingQ({ ...editingQ, isPublished: e.target.checked })}
                />
                Publish immediately to student bank
              </label>

              <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-2">
                <button type="button" onClick={() => setEditingQ(null)} className="btn-secondary w-full sm:w-auto">Cancel</button>
                <button type="submit" className="btn-primary w-full sm:w-auto">Save Question</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
