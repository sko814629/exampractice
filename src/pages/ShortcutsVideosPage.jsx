import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ExternalLink, FileDown, PlayCircle, Sparkles, Video, Zap } from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EXAM_SHORTCUT_GROUPS, VIDEO_PREP_SECTIONS } from "../data/studyShortcuts";
import { useApp } from "../store/AppContext";
import { buildShortcutsPdfPayload } from "../utils/pdfExport";

export function ShortcutsVideosPage() {
  const { videos, exportAsPdf } = useApp();
  const [params, setParams] = useSearchParams();
  const urlSubject = params.get("subject") || "all";
  const urlTab = params.get("view") === "videos" ? "videos" : params.get("view") === "shortcuts" ? "shortcuts" : "all";

  const [viewMode, setViewMode] = useState(urlTab);
  const [subjectFilter, setSubjectFilter] = useState(urlSubject);

  useEffect(() => {
    setViewMode(urlTab);
    setSubjectFilter(urlSubject);
  }, [urlTab, urlSubject]);

  function updateFilters(nextView, nextSubject) {
    setViewMode(nextView);
    setSubjectFilter(nextSubject);
    const next = new URLSearchParams();
    if (nextSubject !== "all") next.set("subject", nextSubject);
    if (nextView !== "all") next.set("view", nextView);
    setParams(next, { replace: true });
  }

  const visibleShortcutGroups =
    subjectFilter === "all"
      ? EXAM_SHORTCUT_GROUPS
      : EXAM_SHORTCUT_GROUPS.filter((g) => g.id === subjectFilter);

  const visibleVideoSections =
    subjectFilter === "all"
      ? VIDEO_PREP_SECTIONS
      : VIDEO_PREP_SECTIONS.filter((v) => v.id === subjectFilter);

  const pageTitleMap = {
    mathematics: "Maths Shortcuts & Top Prep Videos",
    reasoning: "Reasoning Tricks & Top Prep Videos",
    "general-awareness": "GK & Science Shortcuts & Prep Videos"
  };

  return (
    <div className="space-y-8">
      <SeoHead
        title={pageTitleMap[subjectFilter] || "Fast MCQ Shortcuts & Prep Videos"}
        description="Learn 10-second MCQ shortcut tricks, high-speed formulas, and watch top subject-wise YouTube preparation lessons for Mathematics, Reasoning, and General Awareness."
        canonicalPath="/shortcuts"
      />

      {/* Hero Header */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0F2744] via-blue-800 to-purple-800 p-5 sm:p-7 text-white shadow-md">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
          <Zap className="h-3.5 w-3.5 text-amber-300" /> Fast Exam Passing Kit
        </span>
        <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
          Fast MCQ Logic Shortcuts &amp; Top Subject Videos
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-blue-100">
          Save precious exam seconds with verified shortcut tricks and explore separate top YouTube video sections for
          Mathematics, Reasoning, and General Awareness / Science.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "all", label: "Shortcuts + Videos" },
            { id: "shortcuts", label: "Fast Logic & Tricks Only" },
            { id: "videos", label: "Top YouTube Videos Only" }
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => updateFilters(t.id, subjectFilter)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                viewMode === t.id
                  ? "bg-white text-blue-900 shadow-sm"
                  : "bg-white/15 text-white hover:bg-white/25"
              }`}
            >
              {t.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => exportAsPdf(buildShortcutsPdfPayload(visibleShortcutGroups))}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-600 transition"
          >
            <FileDown className="h-3.5 w-3.5" /> Download Shortcuts PDF
          </button>
        </div>
      </section>

      {/* Subject Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: "All Subjects" },
          { id: "mathematics", label: "Mathematics" },
          { id: "reasoning", label: "Reasoning" },
          { id: "general-awareness", label: "General Awareness & Science" }
        ].map((sub) => (
          <button
            key={sub.id}
            type="button"
            onClick={() => updateFilters(viewMode, sub.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              subjectFilter === sub.id
                ? "bg-blue-700 text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {sub.label}
          </button>
        ))}
      </div>

      {/* Section A: Fast Logic & Shortcut Tricks */}
      {viewMode !== "videos" && (
        <section className="space-y-6" aria-labelledby="shortcuts-heading">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <h2 id="shortcuts-heading" className="text-xl font-extrabold">
              10-Second Exam Shortcuts &amp; Formula Bank
            </h2>
          </div>

          <div className="space-y-6">
            {visibleShortcutGroups.map((group) => (
              <div key={group.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{group.subject}</h3>
                  <span className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                    {group.badge}
                  </span>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {group.tricks.map((trick) => (
                    <article key={trick.title} className="saas-card min-w-0 p-4 sm:p-5 flex flex-col justify-between space-y-3">
                      <div className="space-y-2 min-w-0">
                        <h4 className="font-bold text-sm sm:text-base">{trick.title}</h4>
                        <div className="rounded-xl bg-slate-100 px-3 py-2 font-mono text-xs text-blue-900 break-words overflow-x-auto dark:bg-slate-800 dark:text-blue-300">
                          {trick.formula}
                        </div>
                        <p className="text-xs leading-relaxed text-slate-600 break-words dark:text-slate-300">
                          <strong>Fast Logic:</strong> {trick.shortcut}
                        </p>
                      </div>
                      <div className="pt-1 flex justify-end">
                        <Link
                          to={`/practice/session?topic=${trick.topicSlug}`}
                          className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline dark:text-blue-400"
                        >
                          Practice Topic MCQs <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Section B: Separate Top YouTube Video Prep Sections */}
      {viewMode !== "shortcuts" && (
        <section className="space-y-6" aria-labelledby="videos-heading">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <Video className="h-5 w-5 text-red-600" />
              <h2 id="videos-heading" className="text-xl font-extrabold">
                Top YouTube Video Preparation (Subject-Wise Sections)
              </h2>
            </div>
            <Link to="/admin" className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400">
              Admin: Pin Custom YouTube Videos &rarr;
            </Link>
          </div>

          <div className="space-y-6">
            {visibleVideoSections.map((sec) => {
              const adminVideos = videos.filter((v) => v.subjectGroup === sec.id);
              return (
                <div key={sec.id} className="saas-card min-w-0 p-4 sm:p-6 space-y-4">
                  <div className="border-b border-slate-200 pb-3 dark:border-slate-800">
                    <h3 className="text-lg font-extrabold">{sec.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{sec.subtitle}</p>
                  </div>

                  {/* Admin-pinned embedded YouTube videos if added */}
                  {adminVideos.length > 0 && (
                    <div className="grid gap-4 md:grid-cols-2">
                      {adminVideos.map((vid) => (
                        <div key={vid.id} className="rounded-2xl border border-slate-200 overflow-hidden dark:border-slate-800">
                          <div className="aspect-video bg-slate-900">
                            <iframe
                              className="h-full w-full"
                              src={`https://www.youtube-nocookie.com/embed/${vid.youtubeId}`}
                              title={vid.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              loading="lazy"
                            />
                          </div>
                          <div className="p-3 text-sm font-bold">{vid.title}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Curated Topic YouTube Lesson Launchers */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    {sec.topics.map((topic) => (
                      <div
                        key={topic.name}
                        className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/50"
                      >
                        <div>
                          <div className="flex items-center gap-2 text-xs font-bold text-red-600 dark:text-red-400">
                            <PlayCircle className="h-4 w-4" />
                            <span>YouTube Study Lesson</span>
                          </div>
                          <h4 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-white">{topic.name}</h4>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(topic.query)}`}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-primary !bg-red-600 hover:!bg-red-700 !py-1.5 !px-3 !text-xs flex-1"
                          >
                            Watch Top Videos <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                          <Link
                            to={`/practice/session?topic=${topic.topicSlug}`}
                            className="btn-secondary !py-1.5 !px-3 !text-xs"
                          >
                            Practice MCQs
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
