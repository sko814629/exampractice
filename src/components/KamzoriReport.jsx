import React from "react";
import { Link } from "react-router-dom";
import { Target } from "lucide-react";
import { getLocalizedLabel } from "../utils/bilingual";

// Merge one or more attempt topicStats objects ({ slug: {total, correct, wrong, skipped} })
// into rows sorted weakest first (lowest accuracy; tie-break: more questions first).
export function buildKamzoriRows(topicStatsList) {
  const merged = {};
  for (const ts of topicStatsList || []) {
    if (!ts) continue;
    for (const [slug, s] of Object.entries(ts)) {
      if (!merged[slug]) merged[slug] = { total: 0, correct: 0, wrong: 0, skipped: 0 };
      merged[slug].total += s.total || 0;
      merged[slug].correct += s.correct || 0;
      merged[slug].wrong += s.wrong || 0;
      merged[slug].skipped += s.skipped || 0;
    }
  }
  return Object.entries(merged)
    .map(([slug, s]) => {
      const attempted = s.correct + s.wrong;
      const accuracy = attempted > 0 ? Math.round((s.correct / attempted) * 1000) / 10 : 0;
      return { slug, total: s.total, correct: s.correct, wrong: s.wrong, skipped: s.skipped, attempted, accuracy };
    })
    .sort((a, b) => a.accuracy - b.accuracy || b.total - a.total);
}

export function KamzoriReport({ topicStatsList, topics, lang, title = "Kamzori Report — Aapke kamzor topics" }) {
  const rows = buildKamzoriRows(topicStatsList);
  if (!rows.length) return null;
  const topicNameMap = new Map((topics || []).map((t) => [t.slug, getLocalizedLabel(t, lang)]));

  return (
    <section className="saas-card p-4 sm:p-5">
      <h2 className="flex items-center gap-2 text-base font-bold">
        <Target className="h-5 w-5 text-red-500" /> {title}
      </h2>
      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
        Sabse kamzor topic sabse upar hai — pehle usi ki practice karo, score sabse jaldi wahi se badhega.
      </p>
      <div className="mt-3 space-y-2">
        {rows.map((r) => (
          <div
            key={r.slug}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 p-3 dark:border-slate-800"
          >
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-800 dark:text-slate-100">
                {topicNameMap.get(r.slug) || r.slug}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Sahi: {r.correct}/{r.total} • Galat: {r.wrong} • Chhode: {r.skipped}
                {r.total <= 2 && <span className="ml-1 font-semibold text-amber-600 dark:text-amber-400">(kam questions — aur practice karo)</span>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-sm font-extrabold ${
                  r.accuracy < 50 ? "text-red-600 dark:text-red-400" : r.accuracy < 75 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"
                }`}
              >
                {r.accuracy}%
              </span>
              <Link
                to={`/practice/session?topic=${encodeURIComponent(r.slug)}`}
                className="btn-primary !px-3 !py-1.5 !text-xs"
              >
                Practice karo
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
