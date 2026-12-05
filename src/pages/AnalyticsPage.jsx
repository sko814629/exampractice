import React from "react";
import { Link } from "react-router-dom";
import { Award, BarChart3, Flame, Lock, Snowflake, Star, Target, Trophy } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";
import { KamzoriReport } from "../components/KamzoriReport";

export function AnalyticsPage() {
  const { lang, dashboardStats, attempts, topics } = useApp();
  const topicNameMap = new Map(topics.map((t) => [t.slug, getLocalizedLabel(t, lang)]));

  const totalSkipped = attempts.reduce((acc, a) => acc + (a.skipped || 0), 0);
  const pieData = [
    { name: "Correct", value: dashboardStats.totalCorrect, color: "#16a34a" },
    { name: "Wrong", value: dashboardStats.totalWrong, color: "#dc2626" },
    { name: "Skipped", value: totalSkipped, color: "#f59e0b" }
  ].filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <SeoHead
        title="Performance Analytics"
        description="Analyze your RRB and competitive exam accuracy, topic mastery, and question distribution."
        canonicalPath="/analytics"
        noIndex
      />

      <h1 className="text-2xl font-extrabold sm:text-3xl">Performance Analytics</h1>

      {attempts.length === 0 ? (
        <EmptyState
          icon={BarChart3}
          title="No Analytics Data Yet"
          description="Attempt a mock test or practice quiz to unlock answer distribution and topic mastery analytics."
          action={<Link to="/mock-tests" className="btn-primary">Take a Mock Test</Link>}
        />
      ) : (
        <>
        <section className="saas-card p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-base font-bold">
              <Trophy className="h-5 w-5 text-amber-500" /> Rewards — Points & Badges
            </h2>
            <span className="rounded-xl bg-amber-50 px-3 py-1.5 text-sm font-extrabold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
              ⭐ {dashboardStats.points || 0} Points
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Har sahi jawab = 10 points • Har test = 25 points • Har streak din = 10 points. Level:{" "}
            <strong>
              {(dashboardStats.points || 0) >= 1000
                ? "Champion 🏆"
                : (dashboardStats.points || 0) >= 600
                  ? "Star"
                  : (dashboardStats.points || 0) >= 300
                    ? "Achiever"
                    : (dashboardStats.points || 0) >= 100
                      ? "Learner"
                      : "Beginner"}
            </strong>
          </p>
          <p className="mt-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Flame className="h-4 w-4 text-orange-500" /> Streak: {dashboardStats.streak} din
            </span>
            <span className="inline-flex items-center gap-1">
              <Snowflake className="h-4 w-4 text-sky-500" /> Freeze bacha hai:{" "}
              {dashboardStats.streakInfo?.freezesLeft ?? 2}/2 — ek din miss ho jaye to bhi streak nahi tootega
            </span>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { icon: Target, label: "Pehla Kadam", desc: "Pehla test diya", earned: dashboardStats.totalTests >= 1 },
              { icon: Flame, label: "3 Din Regular", desc: "3 din ka streak", earned: dashboardStats.streak >= 3 },
              { icon: Flame, label: "7 Din Streak", desc: "7 din lagatar", earned: dashboardStats.streak >= 7 },
              { icon: Flame, label: "15 Din Streak", desc: "15 din lagatar", earned: dashboardStats.streak >= 15 },
              { icon: Trophy, label: "30 Din Streak", desc: "30 din lagatar", earned: dashboardStats.streak >= 30 },
              { icon: Trophy, label: "60 Din Champion", desc: "60 din lagatar", earned: dashboardStats.streak >= 60 },
              { icon: Award, label: "100 Sahi Jawab", desc: "100 correct answers", earned: dashboardStats.totalCorrect >= 100 },
              { icon: Star, label: "500 Points", desc: "500 points kamao", earned: (dashboardStats.points || 0) >= 500 },
              { icon: Star, label: "Accuracy Star", desc: "80%+ accuracy (3+ tests)", earned: dashboardStats.accuracy >= 80 && dashboardStats.totalTests >= 3 },
              { icon: Trophy, label: "Full Mock Warrior", desc: "100-question mock diya", earned: attempts.some((a) => (a.totalQuestions || 0) >= 100) }
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.label}
                  className={`rounded-2xl border p-3 text-center ${
                    b.earned
                      ? "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40"
                      : "border-slate-200 bg-slate-50 opacity-60 dark:border-slate-800 dark:bg-slate-900"
                  }`}
                >
                  <div className="mx-auto mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm dark:bg-slate-800">
                    {b.earned ? (
                      <Icon className="h-5 w-5 text-amber-500" />
                    ) : (
                      <Lock className="h-4 w-4 text-slate-400" />
                    )}
                  </div>
                  <div className="text-xs font-extrabold text-slate-800 dark:text-slate-100">{b.label}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{b.desc}</div>
                  <div className="mt-0.5 text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    {b.earned ? "Mil gaya ✅" : "Locked"}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <KamzoriReport
          topicStatsList={attempts.map((a) => a.topicStats)}
          topics={topics}
          lang={lang}
          title="Kamzori Report — Sab tests milakar kamzor topics"
        />
        <div className="grid gap-6 lg:grid-cols-12">
          <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-5">
            <h2 className="text-base font-bold mb-4">Overall Answer Distribution</h2>
            <div className="h-64 w-full min-w-0">
              <ResponsiveContainer width="100%" height={256} minWidth={0}>
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                    {pieData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-7 overflow-x-auto">
            <h2 className="text-base font-bold mb-4">Topic Mastery Breakdown</h2>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-left text-xs text-slate-500 dark:border-slate-800">
                  <th className="py-2 pr-3">Topic</th>
                  <th className="py-2 px-2">Correct</th>
                  <th className="py-2 px-2">Wrong</th>
                  <th className="py-2 pl-2">Accuracy</th>
                </tr>
              </thead>
              <tbody>
                {dashboardStats.topicPerformance.map((t) => (
                  <tr key={t.topicSlug} className="border-b border-slate-100 dark:border-slate-800/60">
                    <td className="py-2.5 pr-3 font-semibold">{topicNameMap.get(t.topicSlug) || t.topicSlug}</td>
                    <td className="py-2.5 px-2 text-emerald-600">{t.correct}</td>
                    <td className="py-2.5 px-2 text-red-600">{t.wrong}</td>
                    <td className="py-2.5 pl-2 font-bold">{t.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>
        </>
      )}
    </div>
  );
}
