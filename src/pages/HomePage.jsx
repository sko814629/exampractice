import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  GraduationCap,
  Play,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp
} from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { ExamCountdown } from "../components/ExamCountdown";
import { InstallPrompt } from "../components/InstallPrompt";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel, getLocalizedQuestion } from "../utils/bilingual";
import { pickDailyQuestions } from "../utils/dailyQuestions";
import { LETTERS } from "../utils/quizEngine";

export function HomePage() {
  const {
    lang,
    exams,
    sets,
    publishedQuestions,
    attempts,
    drafts,
    announcements,
    dashboardStats
  } = useApp();

  // Aaj Ka Sawaal — the FIRST question of today's Daily Quiz set, picked with
  // the exact same date-rotation logic as DailyQuizPage (shared helper), so the
  // homepage teaser, the Daily Quiz and the Instagram daily question all match.
  // The answer is deliberately NOT revealed here — students check it in the quiz.
  const qotd = useMemo(() => {
    const picked = pickDailyQuestions(publishedQuestions, 10);
    return picked.length ? getLocalizedQuestion(picked[0], lang) : null;
  }, [publishedQuestions, lang]);

  const lastSetBadges = useMemo(() => {
    const map = {};
    for (const att of attempts) {
      if (att.setNumber && !map[att.setNumber]) {
        map[att.setNumber] = att;
      }
    }
    return map;
  }, [attempts]);

  const activeDrafts = Object.entries(drafts || {});

  const structuredData = [
    {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Exam Practice - RRB Practice Set",
    url: "https://exampractice.sk0814629.workers.dev/",
    description:
      "Free RRB NTPC CBT-1, CBT-2, Group D, ALP, SSC and competitive exam MCQ practice and mock test platform."
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        { "@type": "Question", name: "Kya RRB NTPC mock test bilkul free hai?", acceptedAnswer: { "@type": "Answer", text: "Haan, Exam Practice par full mock test, daily quiz aur topic-wise practice bilkul free hai. Login ke bina guest mode me bhi test shuru kar sakte hain." } },
        { "@type": "Question", name: "Mock test me kitne sawaal aur kitna samay milta hai?", acceptedAnswer: { "@type": "Answer", text: "Full mock me asli CBT-1 pattern par 100 sawaal, 90 minute aur -1/3 negative marking hoti hai." } },
        { "@type": "Question", name: "Kya sawaal Hindi aur English dono me milte hain?", acceptedAnswer: { "@type": "Answer", text: "Haan, sawaal Hindi + English bilingual mode me milte hain aur har sawaal ka solution bhi diya jata hai." } }
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <SeoHead
        title="Free RRB NTPC Mock Test 2026"
        description="Free bilingual (Hindi + English) RRB NTPC, Group D, ALP, and SSC CBT mock tests with -1/3 negative marking, analytics, and instant solutions."
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* Continue Unfinished Session Banner */}
      {activeDrafts.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-200 bg-blue-50 px-5 py-3.5 dark:border-blue-900 dark:bg-blue-950/50">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-blue-700 dark:text-blue-400" />
            <div className="text-sm">
              <strong className="text-slate-900 dark:text-white">Unfinished Test Saved:</strong>{" "}
              <span className="text-slate-700 dark:text-slate-300">
                You have {activeDrafts.length} saved session(s) ready to resume.
              </span>
            </div>
          </div>
          <Link to={activeDrafts[0][1]?.resumePath || "/mock-tests"} className="btn-primary !py-2 !text-xs">
            Resume Session <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0F2744] via-[#1E3A8A] to-[#4C1D95] px-4 py-5 text-white shadow-lg sm:px-10 sm:py-10">
        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-3 min-w-0">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-blue-100 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
              100% Free &bull; Login zaroori nahi &bull; Hindi + English
            </span>
            <h1 className="text-[22px] leading-snug font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              RRB NTPC ka Free Mock Test — bilkul asli exam jaisa
            </h1>
            <p className="max-w-2xl text-[13px] leading-snug text-blue-100 sm:text-lg">
              100 sawal, 90 minute, -1/3 negative marking. Bina login, bina paisa — abhi test shuru karo
              aur turant result + har sawal ka solution dekho. Group D, ALP aur SSC ke liye bhi practice hai.
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
              <Link to="/test?set=1" className="btn-primary !bg-emerald-500 hover:!bg-emerald-600 !px-6 !py-3.5 !text-base w-full sm:w-auto">
                <Play className="h-5 w-5" />
                Free Test Shuru Karo
              </Link>
              <Link
                to="/daily-quiz"
                className="btn-secondary !border-white/30 !bg-white/10 !text-white hover:!bg-white/20 !px-5 !py-3 w-full sm:w-auto"
              >
                Aaj Ka Daily Quiz
              </Link>
              <Link
                to="/mock-tests"
                className="btn-secondary !border-white/30 !bg-transparent !text-blue-100 hover:!bg-white/10 !px-5 !py-3 w-full sm:w-auto"
              >
                Saare Mock Tests Dekho
              </Link>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-blue-100">
              <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Koi paisa nahi</li>
              <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Login ke bina guest start</li>
              <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Hindi + English dono me</li>
              <li className="inline-flex items-center gap-1"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" /> Har sawal ka solution</li>
            </ul>
          </div>

          {/* Live Platform Stats Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-200">
                  {dashboardStats.totalTests > 0 ? "Your Prep Snapshot" : "Yahan Kya Milega"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-200">
                  <Flame className="h-3.5 w-3.5" /> {dashboardStats.streak} Day Streak
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-950/35 p-3.5">
                  <div className="text-2xl font-extrabold">{publishedQuestions.length}+</div>
                  <div className="text-xs text-blue-200">Practice Sawaal (solution ke saath)</div>
                </div>
                {dashboardStats.totalTests > 0 ? (
                  <>
                    <div className="rounded-xl bg-slate-950/35 p-3.5">
                      <div className="text-2xl font-extrabold">{dashboardStats.totalTests}</div>
                      <div className="text-xs text-blue-200">Tests Completed</div>
                    </div>
                    <div className="rounded-xl bg-slate-950/35 p-3.5">
                      <div className="text-2xl font-extrabold">{dashboardStats.accuracy}%</div>
                      <div className="text-xs text-blue-200">Overall Accuracy</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl bg-slate-950/35 p-3.5">
                      <div className="text-2xl font-extrabold">100</div>
                      <div className="text-xs text-blue-200">Sawaal Full Mock me (90 min)</div>
                    </div>
                    <div className="rounded-xl bg-slate-950/35 p-3.5">
                      <div className="text-2xl font-extrabold">Roz</div>
                      <div className="text-xs text-blue-200">Naya Daily Quiz, bilkul free</div>
                    </div>
                  </>
                )}
                <div className="rounded-xl bg-slate-950/35 p-3.5">
                  <div className="text-2xl font-extrabold">{exams.length}</div>
                  <div className="text-xs text-blue-200">Exam Categories</div>
                </div>
              </div>
              <Link
                to="/dashboard"
                className="flex items-center justify-between rounded-xl bg-white/15 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white/25 transition"
              >
                <span>Open Student Analytics Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Exam Countdown */}
      <ExamCountdown />

      {/* Save-as-app hint — renders only when the browser offers PWA install */}
      <InstallPrompt />

            {/* Announcements if published by Admin */}
      {announcements.length > 0 && (
        <section className="saas-card p-5 border-l-4 border-l-purple-600">
          <h2 className="text-sm font-bold uppercase tracking-wider text-purple-700 dark:text-purple-400">
            Latest Exam Announcements
          </h2>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {announcements.slice(0, 4).map((a) => (
              <div key={a.id} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800/70">
                <div className="font-semibold text-sm">{a.title}</div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">{a.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Existing 3 Practice Sets (Preserved) */}
      <section aria-labelledby="starter-sets-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 id="starter-sets-heading" className="text-2xl font-extrabold text-slate-900 dark:text-white">
              RRB NTPC CBT-1 Practice Sets
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Instant guest start with timer, question palette, -1/3 negative marking &amp; full explanations.
            </p>
          </div>
          <Link to="/mock-tests" className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">
            Custom &amp; Full-Length Mocks &rarr;
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {sets.map((s) => {
            const last = lastSetBadges[s.legacySetNumber];
            return (
              <article key={s.slug} className="saas-card-hover flex flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/70 dark:text-blue-300">
                      Set {s.legacySetNumber}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      {s.durationMinutes} Mins &bull; {s.questionIds.length} Qs
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-slate-900 dark:text-white">{s.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{s.description}</p>
                  <div className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                    Marking: <strong className="text-emerald-600">+1</strong> /{" "}
                    <strong className="text-red-600">-0.33</strong>
                  </div>
                  {last && (
                    <div className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                      Last Score: {last.formattedScore} / {last.totalQuestions} ({last.accuracy}% accuracy)
                    </div>
                  )}
                </div>
                <Link to={`/test?set=${s.legacySetNumber}`} className="btn-primary mt-5 w-full">
                  Start Practice Set {s.legacySetNumber}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Aaj Ka Sawaal — today's Daily Quiz teaser (answer revealed only inside the quiz) */}
      {qotd && (
        <section className="saas-card p-6" aria-labelledby="qotd-heading">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-purple-100 text-purple-700 dark:bg-purple-950 dark:text-purple-300">
                <Target className="h-4 w-4" />
              </span>
              <div>
                <h2 id="qotd-heading" className="text-lg font-bold">🚂 Aaj Ka Sawaal — Question of the Day</h2>
                <p className="text-xs text-slate-500">
                  {qotd.legacySubject} &bull; Difficulty: {qotd.difficulty} &bull; Roz subah naya sawaal
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
              <Flame className="h-3.5 w-3.5" /> Daily Quiz ka pehla sawaal
            </span>
          </div>

          <p className="text-base font-semibold text-slate-900 dark:text-white mb-4">{qotd.question}</p>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {qotd.options.map((opt, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm dark:border-slate-700"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 text-xs font-bold dark:border-slate-600">
                  {LETTERS[idx]}
                </span>
                <span>{opt}</span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-500">
              Sahi jawab yahan nahi milega — Daily Quiz me jawab do, wahan answer + explanation ke saath result milega.
            </p>
            <Link to="/daily-quiz" className="btn-primary !py-2">
              Daily Quiz me Jawab Do <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Telegram channel strip */}
      <section className="saas-card p-5 border-l-4 border-l-sky-500" aria-labelledby="telegram-strip-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-xl dark:bg-sky-950">
              📲
            </span>
            <div>
              <h2 id="telegram-strip-heading" className="text-base font-bold">
                Roz ka sawaal Telegram par bhi
              </h2>
              <p className="text-xs text-slate-500">
                Exam Practice ke Telegram channel par roz Aaj Ka Sawaal + free mock test updates — bilkul free.
              </p>
            </div>
          </div>
          <a
            href="https://t.me/exampracticej6"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary !py-2 !bg-sky-500 hover:!bg-sky-600"
          >
            Join Telegram Channel <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Exam Categories */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-extrabold">Target Exam Categories</h2>
          <Link to="/exams" className="text-sm font-semibold text-blue-700 hover:underline dark:text-blue-400">
            View All Exams &rarr;
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
          {exams.slice(0, 5).map((ex) => (
            <Link key={ex.slug} to={`/mock-tests?exam=${ex.slug}`} className="saas-card-hover p-4">
              <div className="flex items-center justify-between">
                <GraduationCap className="h-5 w-5 text-blue-700 dark:text-blue-400" />
                <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400">
                  {ex.category}
                </span>
              </div>
              <h3 className="mt-3 text-sm font-bold text-slate-900 dark:text-white">{getLocalizedLabel(ex, lang)}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {ex.totalQuestions} Qs &bull; {ex.durationMinutes} Mins
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Platform Features */}
      <section className="space-y-4" aria-labelledby="features-heading">
        <h2 id="features-heading" className="sr-only">Core Platform Features</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Clock,
            title: "Autosave & Refresh Safe",
            desc: "Wall-clock timer, selected answers, and review marks survive page refreshes."
          },
          {
            icon: ShieldCheck,
            title: "Tamper-Proof Scoring",
            desc: "Answers are validated against assigned question IDs with -1/3 negative marking."
          },
          {
            icon: BookOpen,
            title: "Smart Revision Notebook",
            desc: "Bookmark questions, review wrong answers, and retry weak topics anytime."
          },
          {
            icon: TrendingUp,
            title: "Visual Analytics",
            desc: "Track subject-wise accuracy, weekly progress charts, and daily study streaks."
          }
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.title} className="saas-card p-5">
              <Icon className="h-6 w-6 text-blue-700 dark:text-blue-400" />
              <h3 className="mt-3 text-base font-bold">{f.title}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">{f.desc}</p>
            </div>
          );
        })}
        </div>
      </section>

      {/* Fast Shortcuts & Top Subject Video Prep Section */}
      <section className="saas-card p-6 space-y-4" aria-labelledby="fast-prep-heading">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="fast-prep-heading" className="text-xl font-extrabold">
              Fast Exam Shortcuts &amp; Top Subject YouTube Prep
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              10-second MCQ tricks and separate top video preparation sections for Maths, Reasoning &amp; General Awareness.
            </p>
          </div>
          <Link to="/shortcuts" className="btn-accent !py-2 !text-xs">
            Open All Shortcuts &amp; Videos <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {[
            {
              id: "mathematics",
              title: "Mathematics Shortcuts & Videos",
              seoTo: "/maths-mcq-practice",
              desc: "LCM Work method, 5/18 train trick, fraction % scaling, CI-SI 2-year formula."
            },
            {
              id: "reasoning",
              title: "Reasoning Shortcuts & Videos",
              seoTo: "/reasoning-mcq-practice",
              desc: "EJOTY letter ranks, series differences, syllogism rules, L+R-1 ranking."
            },
            {
              id: "general-awareness",
              title: "GK & Science Shortcuts & Videos",
              seoTo: "/gk-mcq-practice",
              desc: "WBC vitamins, alloy formulas, Polity articles, Railway zones & timelines."
            }
          ].map((card) => (
            <div key={card.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between gap-3 dark:border-slate-800 dark:bg-slate-800/50">
              <div>
                <h3 className="font-bold text-sm sm:text-base">
                  <Link to={card.seoTo} className="hover:text-blue-700 dark:hover:text-blue-400">
                    {card.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{card.desc}</p>
              </div>
              <div className="flex gap-2">
                <Link to={`/shortcuts?subject=${card.id}`} className="btn-secondary !py-1.5 !px-3 !text-xs flex-1">
                  Fast Tricks
                </Link>
                <Link to={`/shortcuts?subject=${card.id}&view=videos`} className="btn-primary !py-1.5 !px-3 !text-xs flex-1">
                  Top Videos
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RRB Exam Pattern Summary */}
      <section className="saas-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-extrabold">RRB NTPC CBT-1 Exam Pattern (परीक्षा पैटर्न)</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              100 Objective Questions &bull; 90 Minutes &bull; -1/3 Negative Marking
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to="/rrb-ntpc-mock-test" className="btn-primary !text-xs">
              RRB NTPC Mock Tests
            </Link>
            <Link to="/exams" className="btn-secondary !text-xs">
              Full Syllabus &amp; 90-Min Plan
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            ["100", "Total Questions"],
            ["90 Min", "Exam Duration"],
            ["40 Qs", "General Awareness"],
            ["30 Qs", "Mathematics"],
            ["30 Qs", "Reasoning"],
            ["-1/3", "Negative Marking"]
          ].map(([num, lbl]) => (
            <div
              key={lbl}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center dark:border-slate-800 dark:bg-slate-800/60"
            >
              <div className="text-lg font-extrabold text-blue-700 dark:text-blue-400">{num}</div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400">{lbl}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ + internal links (SEO) */}
      <section className="saas-card p-5 sm:p-6" aria-label="Aksar poochhe jaane wale sawaal">
        <h2 className="text-lg font-bold">Aksar Poochhe Jaane Wale Sawaal</h2>
        <div className="mt-3 space-y-3 text-sm text-slate-700 dark:text-slate-300">
          <div><h3 className="font-semibold">Kya RRB NTPC mock test bilkul free hai?</h3>
          <p>Haan, <Link className="text-blue-700 underline dark:text-blue-400" to="/mock-tests">full mock test</Link>, <Link className="text-blue-700 underline dark:text-blue-400" to="/daily-quiz">daily quiz</Link> aur topic-wise practice bilkul free hai — login ke bina bhi shuru kar sakte hain.</p></div>
          <div><h3 className="font-semibold">Mock test me kitne sawaal aur kitna samay milta hai?</h3>
          <p>Asli CBT-1 pattern par 100 sawaal, 90 minute aur -1/3 negative marking. <Link className="text-blue-700 underline dark:text-blue-400" to="/rrb-ntpc-syllabus">Syllabus aur pattern</Link> yahan dekhein.</p></div>
          <div><h3 className="font-semibold">Kya sawaal Hindi aur English dono me milte hain?</h3>
          <p>Haan, bilingual mode me dono bhashaon me sawaal aur har sawaal ka solution milta hai. <Link className="text-blue-700 underline dark:text-blue-400" to="/rrb-ntpc-previous-year-questions">Previous year questions</Link> bhi practice kar sakte hain.</p></div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/rrb-ntpc-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Mock Test</Link>
          <Link to="/rrb-ntpc-previous-year-questions" className="btn-secondary !py-1.5 !px-3 !text-xs">Previous Year Questions</Link>
          <Link to="/rrb-ntpc-syllabus" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Syllabus</Link>
          <Link to="/daily-quiz" className="btn-secondary !py-1.5 !px-3 !text-xs">Daily Quiz</Link>
          <Link to="/rrb-ntpc-cut-off" className="btn-secondary !py-1.5 !px-3 !text-xs">RRB NTPC Cut Off</Link>
          <Link to="/rrb-group-d-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">Group D Mock Test</Link>
          <Link to="/rrb-alp-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">ALP Mock Test</Link>
          <Link to="/maths-tricks-for-rrb" className="btn-secondary !py-1.5 !px-3 !text-xs">Maths Tricks</Link>
          <Link to="/ssc-cgl-mock-test" className="btn-secondary !py-1.5 !px-3 !text-xs">SSC CGL Mock Test</Link>
        </div>
      </section>
    </div>
  );
}
