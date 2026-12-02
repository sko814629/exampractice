import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Layers, Search, Timer } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";

export function TopicPracticePage() {
  const { lang, topics, subjects, publishedQuestions, dashboardStats } = useApp();
  const [params] = useSearchParams();
  const urlQuery = params.get("q") || "";
  const [query, setQuery] = useState(urlQuery);
  const [subjectFilter, setSubjectFilter] = useState("all");

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const weakSet = new Set(dashboardStats.weakTopics.map((w) => w.topicSlug));
  const subNameMap = new Map(subjects.map((s) => [s.slug, getLocalizedLabel(s, lang)]));

  const filtered = topics.filter((t) => {
    const matchesSubject = subjectFilter === "all" || t.subjectSlug === subjectFilter;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      !q || t.nameEn.toLowerCase().includes(q) || (t.nameHi || "").toLowerCase().includes(q);
    return matchesSubject && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <SeoHead
        title="Topic-wise MCQ Practice"
        description="Practice Percentage, Profit & Loss, Time & Work, Number Series, Coding-Decoding, Indian History, Geography, Polity and General Science topics."
        canonicalPath="/practice/topics"
      />

      <div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">Topic-wise Practice</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Master individual exam chapters and strengthen weak topics flagged by your analytics.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative w-full sm:flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topics (e.g. Percentage, Polity)..."
            className="input-field !pl-9"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="input-field w-full sm:!w-auto"
          aria-label="Filter by subject"
        >
          <option value="all">All Subjects</option>
          {subjects.map((s) => (
            <option key={s.slug} value={s.slug}>{s.nameEn}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No matching topics found"
          description="Try clearing your search keyword or selecting All Subjects."
          action={
            <button
              type="button"
              onClick={() => { setQuery(""); setSubjectFilter("all"); }}
              className="btn-primary"
            >
              Reset Filters
            </button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => {
            const count = publishedQuestions.filter((q) => q.topicSlug === t.slug).length;
            const isWeak = weakSet.has(t.slug);
            return (
              <div key={t.slug} className="saas-card-hover flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      {subNameMap.get(t.subjectSlug) || t.subjectSlug}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {isWeak && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                          Weak Topic
                        </span>
                      )}
                      <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                        {count} Qs
                      </span>
                    </div>
                  </div>
                  <h2 className="mt-2.5 text-base font-bold">{getLocalizedLabel(t, lang)}</h2>
                </div>

                <div className="mt-4 flex gap-2">
                  <Link
                    to={`/practice/session?topic=${t.slug}`}
                    className={`btn-primary flex-1 !py-2 !text-xs ${count === 0 ? "pointer-events-none opacity-50" : ""}`}
                  >
                    {count > 0 ? "Practice Topic" : "Questions Coming Soon"}
                    {count > 0 && <ArrowRight className="h-3.5 w-3.5" />}
                  </Link>
                  {count > 0 && (
                    <Link
                      to={`/test?mode=random&topic=${t.slug}&count=${Math.min(15, count)}&minutes=${Math.max(5, Math.min(15, count))}&shuffle=1&neg=1`}
                      className="btn-secondary !py-2 !px-3 !text-xs"
                      title="Timed randomized topic test"
                    >
                      <Timer className="h-3.5 w-3.5" /> Topic Test
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
