import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CheckCircle2, Play, Timer, Zap } from "lucide-react";
import { SeoHead, getSiteUrl } from "../components/SeoHead";
import { EXAM_SHORTCUT_GROUPS } from "../data/studyShortcuts";
import { SEO_LANDING_PAGES } from "../data/seoLandingConfig";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel, getLocalizedQuestion } from "../utils/bilingual";
import { LETTERS } from "../utils/quizEngine";

export function SeoLandingPage({ pageKey }) {
  const config = SEO_LANDING_PAGES[pageKey] || SEO_LANDING_PAGES["rrb-ntpc-mock-test"];
  const { lang, topics, sets, publishedQuestions } = useApp();

  const matchingTopics = useMemo(
    () => topics.filter((t) => config.subjectSlugs.includes(t.subjectSlug)),
    [topics, config.subjectSlugs]
  );

  const sampleQuestions = useMemo(() => {
    const topicFiltered =
      config.topicSlugs && config.topicSlugs.length
        ? publishedQuestions.filter((q) => config.topicSlugs.includes(q.topicSlug))
        : [];
    const filtered =
      pageKey === "rrb-ntpc-mock-test"
        ? publishedQuestions
        : topicFiltered.length >= 3
          ? topicFiltered
          : publishedQuestions.filter((q) => config.subjectSlugs.includes(q.subjectSlug));
    return filtered.slice(0, 6).map((q) => getLocalizedQuestion(q, lang));
  }, [publishedQuestions, config.subjectSlugs, pageKey, lang]);

  const shortcutGroup = EXAM_SHORTCUT_GROUPS.find((g) => g.id === config.shortcutGroupId);

  const structuredData = useMemo(() => {
    const siteUrl = getSiteUrl();
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
            { "@type": "ListItem", position: 2, name: config.h1, item: `${siteUrl}${config.path}` }
          ]
        },
        ...(config.faqs && config.faqs.length
          ? [{
              "@type": "FAQPage",
              mainEntity: config.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a }
              }))
            }]
          : []),
        {
          "@type": "LearningResource",
          name: config.h1,
          description: config.seoDescription,
          url: `${siteUrl}${config.path}`,
          inLanguage: ["en", "hi"],
          isAccessibleForFree: true,
          educationalLevel: "Competitive Exam Preparation",
          provider: {
            "@type": "EducationalOrganization",
            name: "Exam Practice",
            url: `${siteUrl}/`
          }
        }
      ]
    };
  }, [config]);

  return (
    <div className="space-y-8">
      <SeoHead
        title={config.seoTitle}
        description={config.seoDescription}
        canonicalPath={config.path}
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-br from-[#0F2744] via-[#1E3A8A] to-[#4C1D95] px-5 py-7 text-white shadow-lg sm:px-8 sm:py-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-blue-100">
          {config.badge} &bull; Free Bilingual (Hindi + English)
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">{config.h1}</h1>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-blue-100 sm:text-base">
          {config.intro}
        </p>

        <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <Link to={config.primaryCta.to} className="btn-primary !bg-emerald-500 hover:!bg-emerald-600 w-full sm:w-auto">
            <Play className="h-4 w-4" />
            {config.primaryCta.label}
          </Link>
          <Link
            to={config.secondaryCta.to}
            className="btn-secondary !border-white/30 !bg-white/10 !text-white hover:!bg-white/20 w-full sm:w-auto"
          >
            <Timer className="h-4 w-4" />
            {config.secondaryCta.label}
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {config.patternStats.map((st) => (
            <div key={st.label} className="rounded-xl bg-slate-950/35 p-3">
              <div className="text-sm sm:text-base font-extrabold text-white">{st.value}</div>
              <div className="text-xs text-blue-200">{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Starter Sets when NTPC */}
      {pageKey === "rrb-ntpc-mock-test" && sets.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold">Available RRB NTPC CBT Practice Sets</h2>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sets.map((s) => (
              <article key={s.slug} className="saas-card-hover flex flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-bold">{s.title}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{s.description}</p>
                  <div className="mt-2 text-xs font-semibold text-slate-500">
                    {s.questionIds.length} Qs &bull; {s.durationMinutes} Mins &bull; +{s.positiveMarks ?? 1} / -0.33
                  </div>
                </div>
                <Link
                  to={s.legacySetNumber ? `/test?set=${s.legacySetNumber}` : `/test?setSlug=${s.slug}`}
                  className="btn-primary mt-4 !py-2 !text-xs"
                >
                  Start {s.title} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Syllabus Topics with Crawlable Links */}
      {matchingTopics.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold">Important Syllabus Topics &amp; Chapter Tests</h2>
            <Link to="/practice/topics" className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400">
              View All Topics &rarr;
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {matchingTopics.map((t) => {
              const qCount = publishedQuestions.filter((q) => q.topicSlug === t.slug).length;
              return (
                <article key={t.slug} className="saas-card p-4 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-blue-700 dark:text-blue-400">
                        <BookOpen className="h-3.5 w-3.5" /> {t.subjectSlug.replace(/-/g, " ")}
                      </span>
                      <span className="font-bold text-slate-600 dark:text-slate-400">{qCount} MCQs</span>
                    </div>
                    <h3 className="mt-2 text-base font-bold">{getLocalizedLabel(t, lang)}</h3>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      to={`/practice/session?topic=${t.slug}`}
                      className={`btn-primary flex-1 !py-1.5 !text-xs ${qCount === 0 ? "pointer-events-none opacity-50" : ""}`}
                    >
                      Practice
                    </Link>
                    {qCount > 0 && (
                      <Link
                        to={`/test?mode=random&topic=${t.slug}&count=${Math.min(15, qCount)}&minutes=${Math.max(5, Math.min(15, qCount))}&shuffle=1&neg=1`}
                        className="btn-secondary !py-1.5 !px-3 !text-xs"
                      >
                        Timed Test
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Fast Shortcut Tricks */}
      {shortcutGroup && (
        <section className="saas-card p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold flex items-center gap-2">
              <Zap className="h-5 w-5 text-amber-500" /> Key Shortcut Formulas &amp; Speed Logic
            </h2>
            <Link to={`/shortcuts?subject=${shortcutGroup.id}`} className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400">
              All Shortcuts &amp; Videos &rarr;
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {shortcutGroup.tricks.map((trick) => (
              <div key={trick.title} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1 dark:border-slate-800 dark:bg-slate-800/50">
                <h3 className="text-sm font-bold">{trick.title}</h3>
                <div className="font-mono text-xs text-blue-700 dark:text-blue-300">{trick.formula}</div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{trick.shortcut}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Info Sections (guide-style content, e.g. Cut Off page) */}
      {config.infoSections && config.infoSections.length > 0 && (
        <section className="space-y-4">
          {config.infoSections.map((sec) => (
            <article key={sec.heading} className="saas-card p-5 sm:p-6 space-y-3">
              <h2 className="text-lg sm:text-xl font-extrabold">{sec.heading}</h2>
              {sec.paragraphs &&
                sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {p}
                  </p>
                ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2 text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Crawlable Solved Sample Questions */}
      {sampleQuestions.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-extrabold">Sample Solved MCQs with Bilingual Explanations</h2>
          <div className="space-y-3">
            {sampleQuestions.map((q, idx) => (
              <article key={q.id} className="saas-card p-5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="font-bold text-blue-700 dark:text-blue-400">
                    Q{idx + 1}. {q.legacySubject}
                  </span>
                  <span className="capitalize">Difficulty: {q.difficulty}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{q.question}</h3>
                <ul className="grid gap-1.5 sm:grid-cols-2 text-xs text-slate-700 dark:text-slate-300">
                  {q.options.map((opt, optIdx) => (
                    <li
                      key={optIdx}
                      className={`rounded-lg border px-3 py-1.5 ${
                        optIdx === q.answer
                          ? "border-emerald-400 bg-emerald-50 font-semibold text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
                          : "border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <strong>{LETTERS[optIdx]})</strong> {opt}
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <CheckCircle2 className="inline h-3.5 w-3.5 mr-1 text-emerald-600" />
                  <strong>Answer &amp; Explanation:</strong> {q.explanation}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* FAQ (visible, matches FAQPage schema) */}
      {config.faqs && config.faqs.length > 0 && (
        <section className="saas-card p-5 sm:p-6" aria-label="Aksar poochhe jaane wale sawaal">
          <h2 className="text-lg sm:text-xl font-extrabold">Aksar Poochhe Jaane Wale Sawaal (FAQ)</h2>
          <div className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
            {config.faqs.map((f) => (
              <div key={f.q}>
                <h3 className="font-semibold">{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to="/rrb-ntpc-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Mock Test</Link>
            <Link to="/rrb-ntpc-previous-year-questions" className="btn-secondary !py-1.5 !px-3 !text-xs">Previous Year Questions</Link>
            <Link to="/rrb-ntpc-syllabus" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Syllabus</Link>
            <Link to="/daily-quiz" className="btn-secondary !py-1.5 !px-3 !text-xs">Daily Quiz</Link>
          </div>
        </section>
      )}

      {/* Related SEO Landing Pages Navigation */}
      <nav className="saas-card p-5" aria-label="Related Preparation Sections">
        <h2 className="text-base font-bold mb-3">Explore Dedicated Exam Preparation Guides</h2>
        <div className="flex flex-wrap gap-2">
          {Object.values(SEO_LANDING_PAGES)
            .filter((item) => item.path !== config.path)
            .map((item) => (
              <Link key={item.path} to={item.path} className="btn-secondary !py-1.5 !px-3 !text-xs">
                {item.seoTitle}
              </Link>
            ))}
        </div>
      </nav>
    </div>
  );
}
