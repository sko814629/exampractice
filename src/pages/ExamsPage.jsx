import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Clock, GraduationCap, Layers } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel } from "../utils/bilingual";

export function ExamsPage() {
  const { lang, exams } = useApp();
  const [categoryFilter, setCategoryFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(exams.map((e) => e.category)))];
  const filtered = categoryFilter === "All" ? exams : exams.filter((e) => e.category === categoryFilter);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Competitive Exam Categories & Syllabus",
    itemListElement: exams.map((ex, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: ex.nameEn || ex.slug
    }))
  };

  return (
    <div className="space-y-8">
      <SeoHead
        title="RRB NTPC, Group D & SSC Syllabus"
        description="Explore RRB NTPC CBT-1, CBT-2, Group D, ALP, Technician, SSC CGL, CHSL, Banking, Police and UPSC exam patterns, syllabus, and mock tests."
        canonicalPath="/exams"
        structuredData={structuredData}
      />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">All Competitive Exams &amp; Syllabus</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Select your target exam category to launch tailored mock tests and topic practice.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                categoryFilter === cat
                  ? "bg-blue-700 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((ex) => (
          <article key={ex.slug} className="saas-card-hover flex flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-bold text-purple-700 dark:bg-purple-950/60 dark:text-purple-300">
                  {ex.category}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> {ex.durationMinutes} min
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold">{getLocalizedLabel(ex, lang)}</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{ex.description}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                <span>Questions: <strong>{ex.totalQuestions}</strong></span>
                <span>Marking: <strong>+{ex.positiveMarks} / -{Number(ex.negativeMarks).toFixed(2)}</strong></span>
              </div>
            </div>
            <div className="mt-5 flex gap-2">
              <Link to={`/mock-tests?exam=${ex.slug}`} className="btn-primary flex-1 !py-2 !text-xs">
                Mock Test <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link to={`/practice/session?exam=${ex.slug}`} className="btn-secondary !py-2 !text-xs">
                Practice
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Preserved RRB NTPC CBT-1 Syllabus & 90-Min Study Plan SEO Section */}
      <section className="saas-card p-6 space-y-6">
        <div>
          <h2 className="text-xl font-extrabold">RRB NTPC CBT-1 Complete Syllabus &amp; 90-Min Study Plan</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            सरल हिंदी + अंग्रेजी भाषा में पूरा सिलेबस और रोज़ाना 90 मिनट की तैयारी रणनीति:
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-bold text-blue-700 dark:text-blue-400">Mathematics (30 Qs)</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
              <li>Number System, Decimals &amp; Fractions, LCM/HCF</li>
              <li>Percentage, Ratio &amp; Proportion, Average</li>
              <li>Profit &amp; Loss, SI &amp; CI, Time &amp; Work</li>
              <li>Time-Speed-Distance, Mensuration &amp; Geometry</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-bold text-purple-700 dark:text-purple-400">Reasoning (30 Qs)</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
              <li>Number &amp; Alphabet Series, Analogy, Odd One Out</li>
              <li>Coding-Decoding, Mathematical Operations</li>
              <li>Blood Relations, Direction Sense, Syllogism</li>
              <li>Venn Diagram, Seating Arrangement, Calendar &amp; Clock</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
            <h3 className="font-bold text-emerald-700 dark:text-emerald-400">General Awareness (40 Qs)</h3>
            <ul className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 list-disc pl-4">
              <li>General Science (Physics, Chemistry, Biology 10th level)</li>
              <li>Indian History, Freedom Struggle &amp; Geography</li>
              <li>Indian Polity, Constitution &amp; Economy</li>
              <li>Current Affairs, Indian Railways GK &amp; Computer Basics</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
