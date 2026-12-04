import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { Calendar, Flame, Play, Sparkles, Target } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { getLocalizedQuestion } from "../utils/bilingual";

export function DailyQuizPage() {
  const { lang, publishedQuestions, dashboardStats, attempts } = useApp();
  const todayStr = new Date().toISOString().slice(0, 10);

  const dailyQuestions = useMemo(() => {
    if (!publishedQuestions.length) return [];
    const dayNum = Math.floor(Date.now() / 86400000);
    const picked = [];
    const step = Math.max(1, Math.floor(publishedQuestions.length / 10));
    for (let i = 0; i < Math.min(10, publishedQuestions.length); i++) {
      picked.push(publishedQuestions[(dayNum + i * step) % publishedQuestions.length]);
    }
    return Array.from(new Map(picked.map((q) => [q.id, q])).values()).map((q) => getLocalizedQuestion(q, lang));
  }, [publishedQuestions, lang]);

  const completedToday = attempts.some(
    (a) => a.mode === "daily" && String(a.submittedAt || "").slice(0, 10) === todayStr
  );

  return (
    <div className="space-y-6">
      <SeoHead
        title="Daily RRB Practice Quiz (10 MCQs)"
        description="Attempt today's 10-question RRB & Govt Exam Daily Quiz to build your study streak and sharpen speed."
        canonicalPath="/daily-quiz"
      />

      <section className="rounded-3xl bg-gradient-to-r from-[#0F2744] via-indigo-800 to-purple-800 p-5 sm:p-7 text-white shadow-md">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-2 min-w-0">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <Calendar className="h-3.5 w-3.5" /> {todayStr}
            </span>
            <h1 className="text-2xl font-extrabold sm:text-3xl">Daily Practice Challenge</h1>
            <p className="max-w-xl text-sm text-blue-100">
              Solve today&apos;s curated 10 mixed MCQs across Maths, Reasoning, and General Awareness to maintain your daily streak.
            </p>
          </div>

          <div className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur">
            <div className="inline-flex items-center gap-1.5 text-2xl font-extrabold text-amber-300">
              <Flame className="h-6 w-6" /> {dashboardStats.streak} {dashboardStats.streak === 1 ? "Day" : "Days"}
            </div>
            <div className="text-xs text-blue-100">Current Study Streak</div>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link to="/test?mode=daily&count=10&minutes=10" className="btn-primary !bg-emerald-500 hover:!bg-emerald-600 w-full sm:w-auto">
            <Play className="h-4 w-4" />
            {completedToday ? "Retake Today's Timed Challenge" : "Start Timed Daily Quiz (10 Mins)"}
          </Link>
          <Link
            to="/practice/session?mode=daily"
            className="btn-secondary !border-white/30 !bg-white/10 !text-white hover:!bg-white/20 w-full sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            Untimed Practice Mode
          </Link>
        </div>
      </section>

      <section className="saas-card p-4 sm:p-6">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-blue-700 dark:text-blue-400" />
          Today&apos;s Challenge Syllabus Preview ({dailyQuestions.length} Questions)
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {dailyQuestions.map((q, idx) => (
            <div
              key={q.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span>Q{idx + 1} &bull; {q.legacySubject}</span>
                <span className="capitalize">{q.difficulty}</span>
              </div>
              <p className="line-clamp-2 font-medium text-slate-800 dark:text-slate-200">{q.question}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
