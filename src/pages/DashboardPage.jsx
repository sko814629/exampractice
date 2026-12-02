import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { ArrowRight, Award, Calendar, CheckCircle2, Clock, Flame, Target, TrendingUp } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";
import { computeExamCountdown } from "../utils/quizEngine";

export function DashboardPage() {
  const { lang, dashboardStats, attempts, exams, topics, profile, updateProfile, drafts, bookmarks, revisions } = useApp();
  const topicNameMap = new Map(topics.map((t) => [t.slug, getLocalizedLabel(t, lang)]));
  const [nowTs, setNowTs] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNowTs(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);

  const targetExamObj = exams.find((ex) => ex.slug === profile.targetExamSlug);
  const countdown = computeExamCountdown(profile.targetExamDate, nowTs);
  const revisedCount = Object.keys(revisions || {}).length;

  return (
    <div className="space-y-6">
      <SeoHead
        title="Student Dashboard"
        description="Track total questions attempted, accuracy percentage, study streak, weak topics, weekly progress charts, and recommended mock tests."
        canonicalPath="/dashboard"
        noIndex
      />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            Welcome, {profile.displayName || "Aspirant"}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Real-time preparation progress, topic mastery, and recommended practice.
          </p>
        </div>
        <Link to="/mock-tests" className="btn-primary w-full sm:w-auto">
          Start New Mock Test <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Target Exam Countdown & Revision Progress */}
      <section className="saas-card p-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-l-4 border-l-blue-700" aria-label="Exam Countdown">
        <div className="space-y-1.5 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            <Calendar className="h-4 w-4" /> Exam Countdown ({targetExamObj ? getLocalizedLabel(targetExamObj, lang) : "Target Exam"})
          </div>
          {countdown ? (
            countdown.isTodayOrPast ? (
              <div className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                {countdown.isToday ? "Exam Day Today — Best of Luck!" : "Target exam date passed — set your next exam date"}
              </div>
            ) : (
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {countdown.days}d : {String(countdown.hours).padStart(2, "0")}h : {String(countdown.minutes).padStart(2, "0")}m
                </span>
                <span className="text-xs text-slate-500">
                  remaining until {profile.targetExamDate}
                </span>
              </div>
            )
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Set your upcoming exam date to track your live countdown, daily pace, and saved revision count ({bookmarks.length} saved &bull; {revisedCount} revised).
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="dashExamDate" className="text-xs font-semibold text-slate-500 inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" /> Exam Date:
          </label>
          <input
            id="dashExamDate"
            type="date"
            value={profile.targetExamDate || ""}
            onChange={(e) => updateProfile({ targetExamDate: e.target.value })}
            className="input-field !w-auto !py-1.5 !text-xs"
          />
          {profile.targetExamDate && (
            <button
              type="button"
              onClick={() => updateProfile({ targetExamDate: "" })}
              className="btn-secondary !py-1.5 !px-3 !text-xs"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          { label: "Tests Completed", val: dashboardStats.totalTests, icon: Award, color: "text-blue-700" },
          { label: "Questions Attempted", val: dashboardStats.totalQuestions, icon: Target, color: "text-purple-700" },
          { label: "Overall Accuracy", val: `${dashboardStats.accuracy}%`, icon: CheckCircle2, color: "text-emerald-600" },
          { label: "Study Streak", val: `${dashboardStats.streak} Days`, icon: Flame, color: "text-amber-600" }
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="saas-card p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">{k.label}</span>
                <Icon className={`h-5 w-5 ${k.color}`} />
              </div>
              <div className="mt-2 text-2xl font-extrabold">{k.val}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Correct Answers</div>
          <div className="text-xl font-bold text-emerald-600">{dashboardStats.totalCorrect}</div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Incorrect Answers</div>
          <div className="text-xl font-bold text-red-600">{dashboardStats.totalWrong}</div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Average Score</div>
          <div className="text-xl font-bold">{dashboardStats.averageScore}</div>
        </div>
        <div className="saas-card p-4">
          <div className="text-xs text-slate-500">Highest Score</div>
          <div className="text-xl font-bold text-blue-700 dark:text-blue-400">{dashboardStats.highestScore}</div>
        </div>
      </div>

      {attempts.length === 0 ? (
        <EmptyState
          icon={TrendingUp}
          title="Complete Your First Test to Populate Analytics"
          description="Your weekly progress chart, subject accuracy, weak topics, and streak appear automatically after your first submitted practice set or mock test."
          action={<Link to="/test?set=1" className="btn-primary">Attempt Practice Set 1 (15 Qs)</Link>}
        />
      ) : (
        <>
          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-12">
            <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-6">
              <h2 className="text-base font-bold mb-4">Weekly Progress (Accuracy %)</h2>
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height={256} minWidth={0}>
                  <AreaChart data={dashboardStats.weeklyProgress}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Area type="monotone" dataKey="accuracy" stroke="#1D4ED8" fill="#93C5FD" fillOpacity={0.35} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-6">
              <h2 className="text-base font-bold mb-4">Subject-Wise Performance (%)</h2>
              <div className="h-64 w-full min-w-0">
                <ResponsiveContainer width="100%" height={256} minWidth={0}>
                  <BarChart data={dashboardStats.subjectPerformance}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip />
                    <Bar dataKey="accuracy" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Weak & Strong Topics + Recommendations */}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <section className="saas-card p-5 space-y-3">
              <h2 className="text-base font-bold text-red-700 dark:text-red-400">Weak Topics (&lt; 65%)</h2>
              {dashboardStats.weakTopics.length === 0 ? (
                <p className="text-xs text-slate-500">Great job — no weak topics flagged yet!</p>
              ) : (
                dashboardStats.weakTopics.slice(0, 5).map((t) => (
                  <div key={t.topicSlug} className="flex items-center justify-between text-xs rounded-xl bg-red-50/70 p-2.5 dark:bg-red-950/30">
                    <span className="font-semibold">{topicNameMap.get(t.topicSlug) || t.topicSlug}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-red-700">{t.accuracy}%</span>
                      <Link to={`/practice/session?topic=${t.topicSlug}`} className="underline text-blue-700">Practice</Link>
                    </div>
                  </div>
                ))
              )}
            </section>

            <section className="saas-card p-5 space-y-3">
              <h2 className="text-base font-bold text-emerald-700 dark:text-emerald-400">Strong Topics (&ge; 65%)</h2>
              {dashboardStats.strongTopics.length === 0 ? (
                <p className="text-xs text-slate-500">Solve more topic quizzes to highlight strengths.</p>
              ) : (
                dashboardStats.strongTopics.slice(0, 5).map((t) => (
                  <div key={t.topicSlug} className="flex items-center justify-between text-xs rounded-xl bg-emerald-50/70 p-2.5 dark:bg-emerald-950/30">
                    <span className="font-semibold">{topicNameMap.get(t.topicSlug) || t.topicSlug}</span>
                    <span className="font-bold text-emerald-700">{t.accuracy}%</span>
                  </div>
                ))
              )}
            </section>

            <section className="saas-card p-5 space-y-3">
              <h2 className="text-base font-bold">Recommended Next</h2>
              <div className="space-y-2 text-xs">
                {dashboardStats.weakTopics[0] && (
                  <Link
                    to={`/practice/session?topic=${dashboardStats.weakTopics[0].topicSlug}`}
                    className="block rounded-xl bg-purple-50 p-3 font-semibold text-purple-900 hover:bg-purple-100 dark:bg-purple-950/40 dark:text-purple-200"
                  >
                    Boost Weak Topic: {topicNameMap.get(dashboardStats.weakTopics[0].topicSlug) || dashboardStats.weakTopics[0].topicSlug} &rarr;
                  </Link>
                )}
                <Link
                  to="/daily-quiz"
                  className="block rounded-xl bg-blue-50 p-3 font-semibold text-blue-900 hover:bg-blue-100 dark:bg-blue-950/40 dark:text-blue-200"
                >
                  Attempt Today&apos;s Daily Quiz &rarr;
                </Link>
                {Object.keys(drafts || {}).length > 0 && (
                  <Link
                    to={Object.values(drafts)[0]?.resumePath || "/mock-tests"}
                    className="block rounded-xl bg-amber-50 p-3 font-semibold text-amber-900 hover:bg-amber-100"
                  >
                    Continue Unfinished Test &rarr;
                  </Link>
                )}
              </div>
            </section>
          </div>

          {/* Recent Activity */}
          <section className="saas-card p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Recent Test Activity</h2>
              <Link to="/results" className="text-xs font-semibold text-blue-700 hover:underline">View All &rarr;</Link>
            </div>
            <div className="space-y-2">
              {attempts.slice(0, 5).map((a) => (
                <div key={a.attemptId} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-800">
                  <div>
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-xs text-slate-500">
                      Score: {a.formattedScore}/{a.maxScore} &bull; Accuracy: {a.accuracy}%
                    </div>
                  </div>
                  <Link to={`/results?attempt=${a.attemptId}`} className="btn-secondary !py-1.5 !px-3 !text-xs">
                    Review
                  </Link>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
