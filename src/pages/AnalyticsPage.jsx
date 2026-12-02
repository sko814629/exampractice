import React from "react";
import { Link } from "react-router-dom";
import { BarChart3 } from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";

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
      )}
    </div>
  );
}
