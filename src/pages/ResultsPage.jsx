import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Award, Bookmark, CheckCircle2, Clock, FileDown, BookOpen, RotateCcw, Share2, Swords, XCircle, Zap } from "lucide-react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedQuestion } from "../utils/bilingual";
import { KamzoriReport } from "../components/KamzoriReport";
import { getFastLogicForQuestion } from "../utils/fastLogic";
import { buildResultPdfPayload } from "../utils/pdfExport";
import { LETTERS, formatMarksLabel } from "../utils/quizEngine";

function fmtDuration(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s < 10 ? "0" : ""}${s}s`;
}

export function ResultsPage() {
  const { lang, attempts, topics, profile, wrongQuestionIds, toggleBookmark, isBookmarked, exportAsPdf } = useApp();
  const [params, setParams] = useSearchParams();
  const [filter, setFilter] = useState("all");

  const attemptId = params.get("attempt");
  const currentResult = useMemo(() => {
    if (!attempts.length) return null;
    if (attemptId) return attempts.find((a) => a.attemptId === attemptId) || attempts[0];
    return attempts[0];
  }, [attempts, attemptId]);

  const challengeResult = useMemo(() => {
    if (!currentResult) return null;
    try {
      const raw = localStorage.getItem("railprep_challenge_v1");
      if (!raw) return null;
      const ch = JSON.parse(raw);
      if (!ch || !ch.name || !Number.isFinite(ch.scoreNum)) return null;
      if (!currentResult.setNumber || Number(ch.setNumber) !== Number(currentResult.setNumber)) return null;
      if (!currentResult.submittedAt || new Date(currentResult.submittedAt).getTime() < (ch.ts || 0)) return null;
      if (Date.now() - (ch.ts || 0) > 7 * 24 * 3600 * 1000) return null;
      return ch;
    } catch {
      return null;
    }
  }, [currentResult]);

  if (!currentResult) {
    return (
      <div className="space-y-6">
        <SeoHead title="My Results & Answer Key" description="View test results and full explanations." canonicalPath="/results" noIndex />
        <EmptyState
          icon={Award}
          title="No Test Results Found Yet"
          description="Complete any practice set or mock test to unlock your detailed scorecard, negative marking breakdown, and answer explanations."
          action={<Link to="/test?set=1" className="btn-primary">Start Practice Set 1</Link>}
        />
      </div>
    );
  }

  const sectionData = Object.entries(currentResult.sectionStats || {}).map(([name, s]) => ({
    subject: name,
    Correct: s.correct,
    Wrong: s.wrong,
    Skipped: s.skipped
  }));

  const filteredItems = currentResult.reviewItems.filter((item) => filter === "all" || item.status === filter);

  return (
    <div className="space-y-6">
      <SeoHead
        title={`${currentResult.title} - Result & Answer Key`}
        description="Verified test scorecard with negative marking, section breakdown, time per question, and full answer key."
        canonicalPath="/results"
        noIndex
      />

      {/* Score Banner */}
      <section className="rounded-3xl bg-gradient-to-r from-[#0F2744] via-blue-800 to-purple-800 p-5 sm:p-7 text-white shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-200">Verified Scorecard</span>
            <h1 className="mt-1 text-xl font-extrabold sm:text-3xl">{currentResult.title}</h1>
            <p className="mt-1 text-xs text-blue-100">
              Total: {currentResult.totalQuestions} &bull; Attempted: {currentResult.attempted ?? (currentResult.correct + currentResult.wrong)} &bull; Unanswered: {currentResult.unanswered ?? currentResult.skipped} &bull; Positive (+{currentResult.positiveMarks} × {currentResult.correct}) &bull; Negative (-{formatMarksLabel(currentResult.negativeMarks)} × {currentResult.wrong})
            </p>
          </div>
          <div className="text-left sm:text-right">
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-300">
              {currentResult.formattedScore} <span className="text-lg text-white/80">/ {currentResult.maxScore}</span>
            </div>
            <div className="text-xs text-blue-100">Accuracy: {currentResult.accuracy}%</div>
          </div>
        </div>

        <div className="mt-5 flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {currentResult.setNumber && (
            <Link to={`/test?set=${currentResult.setNumber}`} className="btn-primary !bg-emerald-500 hover:!bg-emerald-600 w-full sm:w-auto">
              <RotateCcw className="h-4 w-4" /> Retake Set {currentResult.setNumber}
            </Link>
          )}
          <button
            type="button"
            onClick={() => exportAsPdf(buildResultPdfPayload(currentResult, lang))}
            className="btn-secondary !bg-white !text-slate-900 hover:!bg-slate-100 w-full sm:w-auto"
          >
            <FileDown className="h-4 w-4" /> Download Result PDF
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`🏆 Maine Exam Practice par "${currentResult.title}" me ${currentResult.formattedScore}/${currentResult.maxScore} score kiya (Accuracy: ${currentResult.accuracy}%)! ✅ Tum bhi bilkul FREE me RRB NTPC mock test do 👉 https://exampractice.sk0814629.workers.dev/`)}`}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary !bg-[#25D366] !text-white !border-transparent hover:!bg-[#1eb856] w-full sm:w-auto"
          >
            <Share2 className="h-4 w-4" /> Share on WhatsApp
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent("https://exampractice.sk0814629.workers.dev/")}&text=${encodeURIComponent(`🏆 Maine Exam Practice par "${currentResult.title}" me ${currentResult.formattedScore}/${currentResult.maxScore} score kiya (Accuracy: ${currentResult.accuracy}%)! Tum bhi FREE me RRB NTPC mock test do 👉`)}`}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary !bg-white/15 !text-white !border-white/30 w-full sm:w-auto"
          >
            <Share2 className="h-4 w-4" /> Share on Telegram
          </a>
          {currentResult.setNumber && (
            <a
              href={`https://wa.me/?text=${encodeURIComponent(`🏆 CHALLENGE! Maine Exam Practice par "${currentResult.title}" me ${currentResult.formattedScore}/${currentResult.maxScore} score kiya! Kya tum mujhse zyada score kar sakte ho? 😎 Yehi test do aur jeet ke dikhao 👉 https://exampractice.sk0814629.workers.dev/test?set=${currentResult.setNumber}&chname=${encodeURIComponent(profile?.displayName || "Ek dost")}&cscore=${encodeURIComponent(`${currentResult.formattedScore}/${currentResult.maxScore}`)}`)}`}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary !bg-purple-600 !text-white !border-transparent hover:!bg-purple-500 w-full sm:w-auto"
            >
              <Swords className="h-4 w-4" /> Dost ko Challenge karo
            </a>
          )}
          {currentResult.wrong > 0 && (
            <Link
              to="/mistakes"
              className="btn-secondary !bg-amber-400 !text-slate-900 !border-transparent hover:!bg-amber-300 w-full sm:w-auto"
            >
              <BookOpen className="h-4 w-4" /> Galtiyon ki Copy ({currentResult.wrong} galti)
            </Link>
          )}
          {wrongQuestionIds.length > 0 && (
            <Link
              to={`/test?mode=wrong&count=${Math.min(100, wrongQuestionIds.length)}&minutes=${Math.max(5, wrongQuestionIds.length)}`}
              className="btn-secondary !bg-white/15 !text-white !border-white/30 w-full sm:w-auto"
            >
              Retry Incorrect Questions
            </Link>
          )}
          <Link to="/dashboard" className="btn-secondary !bg-transparent !text-white !border-white/30 w-full sm:w-auto">
            Student Dashboard
          </Link>
        </div>
      </section>

      {/* Challenge Result */}
      {challengeResult && (
        <section className="rounded-3xl border-2 border-purple-300 bg-purple-50 p-5 dark:border-purple-800 dark:bg-purple-950/40">
          <h2 className="text-base font-extrabold text-purple-900 dark:text-purple-200">🏆 Challenge Result</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-4 text-center dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">{challengeResult.name} (Challenger)</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{challengeResult.scoreLabel}</div>
            </div>
            <div className="rounded-2xl bg-white p-4 text-center dark:bg-slate-900">
              <div className="text-xs font-bold uppercase tracking-wide text-slate-500 dark:text-slate-400">Aap</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{currentResult.formattedScore}/{currentResult.maxScore}</div>
            </div>
          </div>
          <p className="mt-3 text-center text-sm font-bold text-purple-900 dark:text-purple-200">
            {Number(currentResult.score) > challengeResult.scoreNum
              ? "🎉 Jeet gaye! Aapne challenge jeet liya!"
              : Number(currentResult.score) < challengeResult.scoreNum
                ? "Haar gaye — koi baat nahi, dobara try karo! 💪"
                : "Barabar! Dono ka score same hai 🤝"}
          </p>
        </section>
      )}

      {/* Kamzori Report */}
      <KamzoriReport topicStatsList={[currentResult.topicStats]} topics={topics} lang={lang} />

      {/* KPI Grid */}
      <section className="grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {[
          ["Total Questions", currentResult.totalQuestions, "text-slate-900 dark:text-white", ""],
          ["Attempted", currentResult.attempted ?? (currentResult.correct + currentResult.wrong), "text-blue-700 dark:text-blue-400", ""],
          ["Correct", currentResult.correct, "text-emerald-600", ""],
          ["Wrong", currentResult.wrong, "text-red-600", ""],
          ["Unanswered", currentResult.unanswered ?? currentResult.skipped, "text-amber-600", ""],
          ["Accuracy / Time", `${currentResult.accuracy}% • ${fmtDuration(currentResult.timeTakenSec)}`, "text-purple-700 dark:text-purple-400 text-lg sm:text-xl", ""]
        ].map(([lbl, val, cls, extra]) => (
          <div key={lbl} className={`saas-card p-4 text-center ${extra}`}>
            <div className={`text-2xl font-extrabold ${cls}`}>{val}</div>
            <div className="text-xs font-medium text-slate-500 mt-0.5">{lbl}</div>
          </div>
        ))}
      </section>

      {/* Section Chart + Table */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-6">
          <h2 className="text-base font-bold mb-4">Section-Wise Chart</h2>
          <div className="h-64 w-full min-w-0">
            <ResponsiveContainer width="100%" height={256} minWidth={0}>
              <BarChart data={sectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="Correct" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Wrong" fill="#dc2626" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Skipped" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-6 overflow-x-auto">
          <h2 className="text-base font-bold mb-4">Section Breakdown</h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-left text-xs text-slate-500 dark:border-slate-800">
                <th className="py-2 pr-3">Subject</th>
                <th className="py-2 px-2">Total</th>
                <th className="py-2 px-2">Attempted</th>
                <th className="py-2 px-2">Correct</th>
                <th className="py-2 px-2">Wrong</th>
                <th className="py-2 px-2">Skipped</th>
                <th className="py-2 pl-2">Score</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(currentResult.sectionStats || {}).map(([sub, s]) => (
                <tr key={sub} className="border-b border-slate-100 dark:border-slate-800/60">
                  <td className="py-2.5 pr-3 font-semibold">{sub}</td>
                  <td className="py-2.5 px-2">{s.total}</td>
                  <td className="py-2.5 px-2">{s.attempted ?? (s.correct + s.wrong)}</td>
                  <td className="py-2.5 px-2 text-emerald-600 font-semibold">{s.correct}</td>
                  <td className="py-2.5 px-2 text-red-600 font-semibold">{s.wrong}</td>
                  <td className="py-2.5 px-2 text-amber-600 font-semibold">{s.skipped}</td>
                  <td className="py-2.5 pl-2 font-bold">{Number(s.score).toFixed(2).replace(/\.00$/, "")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* Answer Key */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-extrabold">Detailed Answer Key &amp; Explanations</h2>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: `All (${currentResult.totalQuestions})` },
              { id: "wrong", label: `Wrong (${currentResult.wrong})` },
              { id: "correct", label: `Correct (${currentResult.correct})` },
              { id: "skipped", label: `Unanswered (${currentResult.skipped})` }
            ].map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
                  filter === f.id
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <EmptyState
            icon={Award}
            title="No Questions Match This Filter"
            description="None of the questions in this test match the selected filter status."
            action={
              <button type="button" onClick={() => setFilter("all")} className="btn-primary !py-2 !text-xs">
                Show All Questions ({currentResult.totalQuestions})
              </button>
            }
          />
        ) : (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const q = getLocalizedQuestion(item.question, lang);
            const order = item.optionOrder || [0, 1, 2, 3];
            const localizedDisplayOpts = order.map((origIdx, displayIdx) => q.options[origIdx] ?? item.displayOptions[displayIdx] ?? "");
            return (
              <article key={q.id} className="saas-card p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold">Q{item.index}. [{q.legacySubject}]</span>
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Clock className="h-3 w-3" /> {item.timeSpentSec}s
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q.id, "bookmark")}
                      className={`rounded-lg border px-2.5 py-1 font-semibold ${
                        isBookmarked(q.id, "bookmark") ? "border-purple-500 text-purple-600" : "border-slate-200 text-slate-500"
                      }`}
                    >
                      <Bookmark className="inline h-3 w-3 mr-1" />
                      {isBookmarked(q.id, "bookmark") ? "Saved" : "Bookmark"}
                    </button>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${
                        item.status === "correct"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.status === "wrong"
                          ? "bg-red-100 text-red-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {item.status === "correct" ? (
                        <><CheckCircle2 className="h-3 w-3" /> Correct</>
                      ) : item.status === "wrong" ? (
                        <><XCircle className="h-3 w-3" /> Wrong</>
                      ) : (
                        "Skipped"
                      )}
                    </span>
                  </div>
                </div>

                <p className="font-semibold text-sm sm:text-base">{q.question}</p>

                <div className="grid gap-1 text-xs sm:text-sm">
                  <div>
                    <strong>Your Answer:</strong>{" "}
                    <span
                      className={
                        item.status === "correct"
                          ? "text-emerald-700 font-semibold"
                          : item.status === "wrong"
                          ? "text-red-600 font-semibold"
                          : "text-amber-700"
                      }
                    >
                      {item.userDisplayAnswer !== null && item.userDisplayAnswer !== undefined
                        ? `${LETTERS[item.userDisplayAnswer]}) ${localizedDisplayOpts[item.userDisplayAnswer]}`
                        : "Not Answered"}
                    </span>
                  </div>
                  <div>
                    <strong>Correct Answer:</strong>{" "}
                    <span className="text-emerald-700 font-bold dark:text-emerald-400">
                      {LETTERS[item.correctDisplayAnswer]}) {localizedDisplayOpts[item.correctDisplayAnswer]}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-3 text-xs text-slate-700 space-y-1.5 dark:bg-slate-800 dark:text-slate-300">
                  <div><strong>Explanation:</strong> {q.explanation}</div>
                  {(() => {
                    const fl = getFastLogicForQuestion(q);
                    return fl ? (
                      <div className="text-blue-800 dark:text-blue-300">
                        <Zap className="inline h-3.5 w-3.5 mr-1 text-amber-500" />
                        <strong>Fast Shortcut ({fl.title}):</strong> {fl.rule}
                      </div>
                    ) : null;
                  })()}
                </div>
              </article>
            );
          })}
        </div>
        )}
      </section>

      {/* Complete Attempt History */}
      <section className="saas-card p-6 space-y-3">
        <h2 className="text-lg font-bold">Complete Test History ({attempts.length})</h2>
        <div className="space-y-2">
          {attempts.map((att) => (
            <div
              key={att.attemptId}
              className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-sm ${
                att.attemptId === currentResult.attemptId
                  ? "border-blue-600 bg-blue-50/70 dark:bg-blue-950/40"
                  : "border-slate-200 dark:border-slate-800"
              }`}
            >
              <div>
                <div className="font-bold">{att.title}</div>
                <div className="text-xs text-slate-500">
                  Score: {att.formattedScore}/{att.maxScore} &bull; Accuracy: {att.accuracy}% &bull;{" "}
                  {new Date(att.submittedAt).toLocaleString()}
                </div>
              </div>
              {att.attemptId === currentResult.attemptId ? (
                <span className="rounded-full bg-blue-700 px-3 py-1 text-xs font-bold text-white">Viewing</span>
              ) : (
                <button
                  type="button"
                  onClick={() => setParams({ attempt: att.attemptId })}
                  className="btn-secondary !py-1.5 !px-3 !text-xs"
                >
                  View Result
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
