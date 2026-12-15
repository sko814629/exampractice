import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Clock, FileDown, Shuffle, Sparkles, Timer } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";
import { buildQuestionSetPdfPayload } from "../utils/pdfExport";
import { clampInt } from "../utils/validators";

export function MockTestsPage() {
  const { lang, exams, subjects, topics, sets, publishedQuestions, drafts, exportAsPdf, notify } = useApp();
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const urlExam = params.get("exam") || "rrb-ntpc-cbt-1";
  const [examSlug, setExamSlug] = useState(urlExam);

  useEffect(() => {
    setExamSlug(urlExam);
  }, [urlExam]);
  const [subjectSlug, setSubjectSlug] = useState("all");
  const [topicSlug, setTopicSlug] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [questionCount, setQuestionCount] = useState(15);
  const [durationMin, setDurationMin] = useState(15);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [negativeMarking, setNegativeMarking] = useState(true);

  function launchCustomMock(e) {
    e.preventDefault();
    const maxCount = Math.max(5, publishedQuestions.length);
    const safeCount = clampInt(questionCount, 1, maxCount, 15);
    const safeMin = clampInt(durationMin, 1, 180, 15);
    const qs = new URLSearchParams({
      mode: "random",
      exam: examSlug,
      subject: subjectSlug,
      topic: topicSlug,
      difficulty,
      count: String(safeCount),
      minutes: String(safeMin),
      shuffle: shuffleOptions ? "1" : "0",
      neg: negativeMarking ? "1" : "0"
    });
    navigate(`/test?${qs.toString()}`);
  }

  return (
    <div className="space-y-8">
      <SeoHead
        title="Free RRB CBT Mock Tests & Test Builder"
        description="Attempt timed RRB NTPC CBT-1, CBT-2, Group D, ALP, Technician full mock tests or build a custom random mock test with -1/3 negative marking."
        canonicalPath="/mock-tests"
      />

      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">Online Mock Tests (CBT Mode)</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Real railway CBT interface with countdown timer, question palette, mark for review, and automatic refresh recovery.
        </p>
      </div>

      {/* Saved Drafts if any */}
      {Object.keys(drafts || {}).length > 0 && (
        <section className="saas-card border-blue-200 bg-blue-50/70 p-5 dark:border-blue-900 dark:bg-blue-950/40">
          <h2 className="text-sm font-bold text-blue-900 dark:text-blue-200 mb-2">Resume Unfinished Tests</h2>
          <div className="flex flex-wrap gap-3">
            {Object.entries(drafts).map(([key, d]) => (
              <Link key={key} to={d.resumePath || "/test?set=1"} className="btn-primary !py-2 !text-xs">
                Resume: {d.title || key} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Official / Starter Sets */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Practice &amp; Mock Sets</h2>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {sets.map((s) => (
            <article key={s.slug} className="saas-card-hover flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="rounded-full bg-blue-50 px-2.5 py-1 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    {s.setType === "full_mock"
                      ? "Full Mock"
                      : s.legacySetNumber
                      ? `Practice Set ${s.legacySetNumber}`
                      : "Practice Set"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <Clock className="h-3.5 w-3.5" /> {s.durationMinutes} min
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{s.description}</p>
                <div className="mt-3 text-xs text-slate-500">
                  {s.questionIds.length} Questions &bull; +{s.positiveMarks ?? 1} / -{Number(s.negativeMarks ?? 0.33).toFixed(2)}
                </div>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row gap-2">
                <Link
                  to={s.legacySetNumber ? `/test?set=${s.legacySetNumber}` : `/test?setSlug=${s.slug}`}
                  className="btn-primary flex-1"
                >
                  <Timer className="h-4 w-4" /> Start Mock Test
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    const qMap = new Map(publishedQuestions.map((q) => [q.id, q]));
                    const qs = s.questionIds.map((id) => qMap.get(id)).filter(Boolean);
                    if (!qs.length) {
                      notify("No published questions available to export in this set.", "error");
                      return;
                    }
                    exportAsPdf(
                      buildQuestionSetPdfPayload({
                        title: s.title,
                        subtitle: s.subtitle,
                        questions: qs,
                        includeAnswers: true,
                        lang
                      })
                    );
                  }}
                  className="btn-secondary !px-3.5"
                  title="Download Set PDF"
                >
                  <FileDown className="h-4 w-4" /> PDF
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Full-Length Exam Mocks */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold">Full-Length Exam Pattern Mocks</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {exams.slice(0, 5).map((ex) => (
            <div key={ex.slug} className="saas-card p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-sm">{getLocalizedLabel(ex, lang)}</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Target: {ex.totalQuestions} Qs &bull; {ex.durationMinutes} Min
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Is exam ke tagged: {publishedQuestions.filter((q) => q.examSlug === ex.slug).length} Qs
                  <br />
                  Mock shared bank ({publishedQuestions.length} Qs) se banta hai
                </p>
              </div>
              <Link
                to={`/test?mode=mock&exam=${ex.slug}&count=${Math.min(ex.totalQuestions, publishedQuestions.length)}&minutes=${ex.durationMinutes}&shuffle=1&neg=1`}
                className="btn-secondary mt-4 w-full !py-2 !text-xs"
              >
                Launch CBT Mock
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Custom Random Test Generator */}
      <section className="saas-card p-5 sm:p-6">
        <div className="flex items-center gap-2 mb-4">
          <Shuffle className="h-5 w-5 text-purple-600" />
          <h2 className="text-xl font-bold">Custom Random Test Generator</h2>
        </div>
        <form onSubmit={launchCustomMock} className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Exam</label>
            <select value={examSlug} onChange={(e) => setExamSlug(e.target.value)} className="input-field">
              {exams.map((ex) => <option key={ex.slug} value={ex.slug}>{getLocalizedLabel(ex, lang)}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Subject</label>
            <select value={subjectSlug} onChange={(e) => { setSubjectSlug(e.target.value); setTopicSlug("all"); }} className="input-field">
              <option value="all">All Subjects (Mixed)</option>
              {subjects.map((s) => <option key={s.slug} value={s.slug}>{getLocalizedLabel(s, lang)}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Topic</label>
            <select value={topicSlug} onChange={(e) => setTopicSlug(e.target.value)} className="input-field">
              <option value="all">All Topics</option>
              {topics
                .filter((t) => subjectSlug === "all" || t.subjectSlug === subjectSlug)
                .map((t) => <option key={t.slug} value={t.slug}>{getLocalizedLabel(t, lang)}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Difficulty</label>
            <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="input-field">
              <option value="all">Mixed</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Questions</label>
            <input
              type="number"
              min={5}
              max={Math.max(5, publishedQuestions.length)}
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Duration (Minutes)</label>
            <input
              type="number"
              min={5}
              max={180}
              value={durationMin}
              onChange={(e) => setDurationMin(Number(e.target.value))}
              className="input-field"
            />
          </div>
          <div className="flex flex-col justify-center gap-2 pt-2 text-xs font-medium">
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={shuffleOptions} onChange={(e) => setShuffleOptions(e.target.checked)} />
              Randomize option order
            </label>
            <label className="inline-flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={negativeMarking} onChange={(e) => setNegativeMarking(e.target.checked)} />
              Apply -1/3 negative marking
            </label>
          </div>
          <div className="flex items-end">
            <button type="submit" className="btn-accent w-full">
              <Sparkles className="h-4 w-4" /> Generate &amp; Start
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
