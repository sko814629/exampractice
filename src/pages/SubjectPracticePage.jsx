import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";

export function SubjectPracticePage() {
  const { subjects, publishedQuestions, dashboardStats } = useApp();
  const [difficulty, setDifficulty] = useState("all");

  const statsMap = new Map(dashboardStats.subjectPerformance.map((s) => [s.subject.toLowerCase(), s]));

  return (
    <div className="space-y-6">
      <SeoHead
        title="Subject-wise MCQ Practice"
        description="Practice Mathematics, Reasoning, General Awareness, General Science, Current Affairs, English and Computer Knowledge MCQs."
        canonicalPath="/practice/subjects"
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">Subject-wise Practice</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Focus on one subject at a time with instant feedback, bookmarking, and detailed explanations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="subDiff" className="text-xs font-semibold text-slate-500">Difficulty:</label>
          <select
            id="subDiff"
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="input-field !w-auto !py-2"
          >
            <option value="all">All Levels</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((sub) => {
          const matching = publishedQuestions.filter(
            (q) =>
              (q.subjectSlug === sub.slug || q.legacySubject?.toLowerCase() === sub.nameEn.toLowerCase()) &&
              (difficulty === "all" || q.difficulty === difficulty)
          );
          const stat = statsMap.get(sub.nameEn.toLowerCase()) || statsMap.get(sub.slug);

          return (
            <article key={sub.slug} className="saas-card-hover flex flex-col justify-between p-5">
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-white"
                    style={{ backgroundColor: sub.color || "#1D4ED8" }}
                  >
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {matching.length} MCQs
                  </span>
                </div>
                <h2 className="mt-4 text-lg font-bold">{sub.nameEn}</h2>
                {sub.nameHi && <p className="text-xs text-slate-500">{sub.nameHi}</p>}
                {stat && (
                  <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Your Accuracy: {stat.accuracy}% ({stat.correct}/{stat.correct + stat.wrong})
                  </p>
                )}
              </div>
              <div className="mt-5 flex gap-2">
                <Link
                  to={`/practice/session?subject=${sub.slug}&difficulty=${difficulty}`}
                  className={`btn-primary flex-1 !py-2 !text-xs ${matching.length === 0 ? "pointer-events-none opacity-50" : ""}`}
                >
                  {matching.length > 0 ? "Practice Now" : "No Questions Yet"}
                  {matching.length > 0 && <ArrowRight className="h-3.5 w-3.5" />}
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
