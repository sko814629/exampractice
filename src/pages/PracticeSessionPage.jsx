import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Flag,
  HelpCircle,
  RotateCcw,
  Shuffle,
  SkipForward,
  Sparkles,
  Video,
  XCircle,
  Zap
} from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { EmptyState } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel, getLocalizedQuestion } from "../utils/bilingual";
import { getFastLogicForQuestion } from "../utils/fastLogic";
import { LETTERS } from "../utils/quizEngine";
import { isSafeHttpUrl } from "../utils/validators";

function readPracticeState(key) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function PracticeSessionPage() {
  const {
    lang,
    exams,
    publishedQuestions,
    subjects,
    topics,
    wrongQuestionIds,
    bookmarks,
    toggleBookmark,
    isBookmarked,
    markRevised,
    reportQuestion,
    submitAttempt
  } = useApp();

  const [params] = useSearchParams();
  const examParam = params.get("exam") || "";
  const subjectParam = params.get("subject") || "";
  const topicParam = params.get("topic") || "";
  const diffParam = params.get("difficulty") || "all";
  const keywordParam = params.get("q") || "";
  const yearParam = params.get("year") || "";
  const modeParam = params.get("mode") || "practice";
  const tagParam = params.get("tag") || "";

  const [difficultyFilter, setDifficultyFilter] = useState(diffParam);
  const [keyword, setKeyword] = useState(keywordParam);
  const [shuffleOrder, setShuffleOrder] = useState(params.get("shuffle") === "1");
  const [shuffleSeed, setShuffleSeed] = useState(1);

  const sessionStorageKey = `railprep_practice_${modeParam}_${examParam}_${subjectParam}_${topicParam}_${yearParam}`;
  const [index, setIndex] = useState(() => readPracticeState(sessionStorageKey)?.index || 0);
  const [selectedMap, setSelectedMap] = useState(() => readPracticeState(sessionStorageKey)?.selectedMap || {});
  const [submittedMap, setSubmittedMap] = useState(() => readPracticeState(sessionStorageKey)?.submittedMap || {});
  const [skippedMap, setSkippedMap] = useState(() => readPracticeState(sessionStorageKey)?.skippedMap || {});
  const [showAiHint, setShowAiHint] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Wrong answer / typo");
  const [reportDetails, setReportDetails] = useState("");
  const [finished, setFinished] = useState(() => Boolean(readPracticeState(sessionStorageKey)?.finished));
  const [isFinishing, setIsFinishing] = useState(false);
  const finishedLockRef = useRef(false);
  const loadedKeyRef = useRef(sessionStorageKey);

  useEffect(() => {
    setDifficultyFilter(diffParam);
    setKeyword(keywordParam);
    const saved = readPracticeState(sessionStorageKey);
    setIndex(saved?.index || 0);
    setSelectedMap(saved?.selectedMap || {});
    setSubmittedMap(saved?.submittedMap || {});
    setSkippedMap(saved?.skippedMap || {});
    const wasFinished = Boolean(saved?.finished);
    setFinished(wasFinished);
    setIsFinishing(false);
    finishedLockRef.current = wasFinished;
    setShowAiHint(false);
    loadedKeyRef.current = sessionStorageKey;
  }, [sessionStorageKey, diffParam, keywordParam]);

  useEffect(() => {
    if (loadedKeyRef.current !== sessionStorageKey) return;
    try {
      sessionStorage.setItem(
        sessionStorageKey,
        JSON.stringify({ index, selectedMap, submittedMap, skippedMap, finished })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [sessionStorageKey, index, selectedMap, submittedMap, skippedMap, finished]);

  const { sessionQuestions, usingCrossExamFallback } = useMemo(() => {
    let list = publishedQuestions;
    let fallbackBanner = false;
    if (modeParam === "pyq") {
      list = list.filter((q) => q.sourceType === "pyq" && q.sourceVerified === true);
      if (yearParam) {
        list = list.filter((q) => String(q.pyqYear) === yearParam);
      }
    } else if (modeParam === "wrong") {
      const wrongSet = new Set(wrongQuestionIds);
      list = list.filter((q) => wrongSet.has(q.id));
    } else if (modeParam === "bookmarks") {
      const bmSet = new Set(bookmarks.filter((b) => !tagParam || b.tag === tagParam).map((b) => b.questionId));
      list = list.filter((q) => bmSet.has(q.id));
    } else if (modeParam === "daily") {
      const dayNum = Math.floor(Date.now() / 86400000);
      const step = Math.max(1, Math.floor(list.length / 10));
      const picked = [];
      for (let i = 0; i < Math.min(10, list.length); i++) {
        picked.push(list[(dayNum + i * step) % list.length]);
      }
      list = Array.from(new Map(picked.map((q) => [q.id, q])).values());
    }

    if (examParam) {
      const exactExamList = list.filter((q) => q.examSlug === examParam);
      if (exactExamList.length > 0) {
        list = exactExamList;
      } else if (!examParam.startsWith("rrb") && list.length > 0) {
        // Core Maths, Reasoning, GK & English aptitude practice works across SSC/Banking/Police/UPSC
        fallbackBanner = true;
      }
    }
    if (subjectParam) {
      list = list.filter(
        (q) =>
          q.subjectSlug === subjectParam ||
          q.legacySubject?.toLowerCase().includes(subjectParam.replace(/-/g, " "))
      );
    }
    if (topicParam) {
      list = list.filter((q) => q.topicSlug === topicParam);
    }
    if (difficultyFilter !== "all") {
      list = list.filter((q) => q.difficulty === difficultyFilter);
    }
    if (keyword.trim()) {
      const kw = keyword.trim().toLowerCase();
      list = list.filter((q) => {
        const localized = getLocalizedQuestion(q, "bi");
        return (
          q.question.toLowerCase().includes(kw) ||
          (localized?.question || "").toLowerCase().includes(kw) ||
          (q.explanation || "").toLowerCase().includes(kw) ||
          (localized?.explanation || "").toLowerCase().includes(kw) ||
          (q.topicSlug || "").toLowerCase().includes(kw)
        );
      });
    }
    if (shuffleOrder && list.length > 1) {
      const copy = [...list];
      let s = shuffleSeed;
      for (let i = copy.length - 1; i > 0; i--) {
        s = (s * 1664525 + 1013904223) >>> 0;
        const j = s % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      list = copy;
    }
    return { sessionQuestions: list, usingCrossExamFallback: fallbackBanner };
  }, [publishedQuestions, modeParam, tagParam, yearParam, wrongQuestionIds, bookmarks, examParam, subjectParam, topicParam, difficultyFilter, keyword, shuffleOrder, shuffleSeed]);

  const safeIdx = Math.min(index, Math.max(0, sessionQuestions.length - 1));
  const rawCurrentQ = sessionQuestions[safeIdx];
  const currentQ = useMemo(() => getLocalizedQuestion(rawCurrentQ, lang), [rawCurrentQ, lang]);

  const stats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let wrong = 0;
    sessionQuestions.forEach((q) => {
      if (submittedMap[q.id]) {
        attempted++;
        if (selectedMap[q.id] === q.answer) correct++;
        else wrong++;
      }
    });
    const accuracy = attempted > 0 ? Number(((correct / attempted) * 100).toFixed(1)) : 0;
    return {
      attempted,
      unanswered: sessionQuestions.length - attempted,
      correct,
      wrong,
      accuracy
    };
  }, [sessionQuestions, submittedMap, selectedMap]);

  function handleSelectOption(optIdx) {
    if (!currentQ || submittedMap[currentQ.id]) return;
    setSelectedMap((prev) => ({ ...prev, [currentQ.id]: optIdx }));
  }

  function handleSubmitAnswer() {
    if (!currentQ || selectedMap[currentQ.id] === undefined) return;
    setSubmittedMap((prev) => ({ ...prev, [currentQ.id]: true }));
    setSkippedMap((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
  }

  function handleSkip() {
    if (!currentQ) return;
    setSkippedMap((prev) => ({ ...prev, [currentQ.id]: true }));
    if (safeIdx < sessionQuestions.length - 1) {
      setIndex(safeIdx + 1);
      setShowAiHint(false);
    }
  }

  function handleFinishPractice() {
    if (finishedLockRef.current || isFinishing || finished) return;
    finishedLockRef.current = true;
    setIsFinishing(true);
    if (stats.attempted > 0) {
      submitAttempt({
        title: `Practice Session (${subjectParam || topicParam || modeParam})`,
        mode: modeParam === "wrong" ? "retry_wrong" : modeParam,
        examSlug: examParam || "rrb-ntpc-cbt-1",
        assignedQuestions: sessionQuestions,
        answerMap: Object.fromEntries(
          sessionQuestions.map((q) => [q.id, submittedMap[q.id] ? selectedMap[q.id] : null])
        ),
        positiveMarks: 1,
        negativeMarks: 0,
        durationSeconds: sessionQuestions.length * 60,
        timeTakenSec: stats.attempted * 30
      });
    }
    setFinished(true);
  }

  function handleReset() {
    finishedLockRef.current = false;
    setIsFinishing(false);
    setIndex(0);
    setSelectedMap({});
    setSubmittedMap({});
    setSkippedMap({});
    setShowAiHint(false);
    setFinished(false);
  }

  const subObj = subjects.find((s) => s.slug === currentQ?.subjectSlug);
  const topObj = topics.find((t) => t.slug === currentQ?.topicSlug);
  const subjectLabel = subObj ? getLocalizedLabel(subObj, lang) : currentQ?.legacySubject;
  const topicLabel = topObj ? getLocalizedLabel(topObj, lang) : currentQ?.topicSlug;
  const examObj = exams.find((e) => e.slug === examParam);
  const fastLogic = getFastLogicForQuestion(currentQ);
  const activeTitlePrefix = topicParam
    ? `${topicLabel || topicParam} MCQ Practice`
    : subjectParam
    ? `${subjectLabel || subjectParam} MCQ Practice`
    : examParam && examObj
    ? `${getLocalizedLabel(examObj, lang)} MCQ Practice`
    : modeParam === "daily"
    ? "Daily MCQ Practice Session"
    : modeParam === "pyq"
    ? "Previous Year Question Practice"
    : "Interactive MCQ Practice Mode";
  const shouldNoIndexSession = Boolean(
    keywordParam || modeParam === "bookmarks" || modeParam === "wrong"
  );

  return (
    <div className="space-y-6">
      <SeoHead
        title={activeTitlePrefix}
        description="Practice chapter-wise and subject-wise MCQs with instant answer verification, detailed explanations, bookmarking, and difficulty filters."
        canonicalPath="/practice/session"
        noIndex={shouldNoIndexSession}
      />

      {usingCrossExamFallback && examObj && (
        <div className="rounded-2xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs text-blue-900 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
          Showing core Quantitative, Reasoning, General Awareness &amp; English MCQs matching <strong>{getLocalizedLabel(examObj, lang)}</strong> syllabus.
        </div>
      )}

      {/* Filter Bar */}
      <div className="saas-card p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1">
          <input
            type="search"
            value={keyword}
            onChange={(e) => { setKeyword(e.target.value); setIndex(0); }}
            placeholder="Search keyword in questions..."
            className="input-field w-full sm:!w-64"
            aria-label="Search questions by keyword"
          />
          <select
            value={difficultyFilter}
            onChange={(e) => { setDifficultyFilter(e.target.value); setIndex(0); }}
            className="input-field w-full sm:!w-auto"
            aria-label="Filter by difficulty"
          >
            <option value="all">All Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <button
            type="button"
            onClick={() => {
              setShuffleOrder((v) => !v);
              setShuffleSeed((n) => n + 1);
              setIndex(0);
            }}
            className={`btn-secondary !py-2 !px-3 !text-xs ${shuffleOrder ? "!border-blue-600 !bg-blue-50 !text-blue-700 dark:!bg-blue-950/60 dark:!text-blue-300" : ""}`}
            title="Randomize question order"
          >
            <Shuffle className="h-3.5 w-3.5" /> {shuffleOrder ? "Randomized" : "Randomize"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            Total: {sessionQuestions.length}
          </span>
          <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
            Attempted: {stats.attempted}
          </span>
          <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
            Unanswered: {stats.unanswered}
          </span>
          <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
            Score: {stats.correct}/{sessionQuestions.length} ({stats.accuracy}%)
          </span>
        </div>
      </div>

      {sessionQuestions.length === 0 ? (
        <EmptyState
          title="No Questions Matched Your Filter"
          description="Try resetting the difficulty/keyword filter or explore all topics."
          action={
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => { setKeyword(""); setDifficultyFilter("all"); }}
                className="btn-primary"
              >
                Clear Filters
              </button>
              <Link to="/practice/topics" className="btn-secondary">Browse Topics</Link>
            </div>
          }
        />
      ) : finished ? (
        <div className="saas-card p-8 text-center space-y-5">
          <h1 className="text-2xl font-extrabold">Practice Session Complete!</h1>
          <div className="mx-auto grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-5">
            <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{sessionQuestions.length}</div>
              <div className="text-xs text-slate-500">Total Qs</div>
            </div>
            <div className="rounded-2xl bg-blue-50 p-4 dark:bg-blue-950/50">
              <div className="text-2xl font-extrabold text-blue-700 dark:text-blue-400">{stats.attempted}</div>
              <div className="text-xs text-slate-500">Attempted</div>
            </div>
            <div className="rounded-2xl bg-amber-50 p-4 dark:bg-amber-950/50">
              <div className="text-2xl font-extrabold text-amber-700 dark:text-amber-400">{stats.unanswered}</div>
              <div className="text-xs text-slate-500">Unanswered</div>
            </div>
            <div className="rounded-2xl bg-emerald-50 p-4 dark:bg-emerald-950/50">
              <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-400">{stats.correct}/{sessionQuestions.length}</div>
              <div className="text-xs text-slate-500">Final Score ({stats.wrong} wrong)</div>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl bg-purple-50 p-4 dark:bg-purple-950/50">
              <div className="text-2xl font-extrabold text-purple-700 dark:text-purple-400">{stats.accuracy}%</div>
              <div className="text-xs text-slate-500">Accuracy</div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={handleReset} className="btn-primary">
              <RotateCcw className="h-4 w-4" /> Practice Again
            </button>
            <Link to="/results" className="btn-secondary">View My Results</Link>
            <Link to="/bookmarks" className="btn-accent">Open Revision Notebook</Link>
          </div>
        </div>
      ) : (
        <div className="saas-card min-w-0 p-4 sm:p-6 space-y-5">
          {/* Question Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                Question {safeIdx + 1} of {sessionQuestions.length}
              </span>
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {subjectLabel} &bull; {topicLabel}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                  currentQ.sourceVerified && currentQ.pyqYear
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {currentQ.sourceVerified && currentQ.pyqYear
                  ? `Verified PYQ ${currentQ.pyqYear}${currentQ.pyqShift ? ` • ${currentQ.pyqShift}` : ""}`
                  : "Practice Question"}
              </span>
              <span
                className={`rounded-lg px-2.5 py-1 text-xs font-bold capitalize ${
                  currentQ.difficulty === "hard"
                    ? "bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300"
                    : currentQ.difficulty === "easy"
                    ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
                    : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300"
                }`}
              >
                {currentQ.difficulty}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => toggleBookmark(currentQ.id, "bookmark")}
                className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  isBookmarked(currentQ.id, "bookmark")
                    ? "border-purple-500 bg-purple-50 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" />
                {isBookmarked(currentQ.id, "bookmark") ? "Bookmarked" : "Bookmark"}
              </button>
              <button
                type="button"
                onClick={() => toggleBookmark(currentQ.id, "difficult")}
                className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  isBookmarked(currentQ.id, "difficult")
                    ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                    : "border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" />
                Difficult
              </button>
              <button
                type="button"
                onClick={() => setReportModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300"
              >
                <Flag className="h-3.5 w-3.5" /> Report
              </button>
            </div>
          </div>

          {/* Question Text & Optional Image */}
          <div className="space-y-3">
            <h1 className="text-lg font-bold leading-relaxed break-words text-slate-900 dark:text-white">
              {currentQ.question}
            </h1>
            {currentQ.imageUrl && isSafeHttpUrl(currentQ.imageUrl) && (
              <img
                src={currentQ.imageUrl}
                alt={`Diagram for Question ${safeIdx + 1}: ${topicLabel || subjectLabel || "MCQ"}`}
                loading="lazy"
                decoding="async"
                className="max-h-64 rounded-xl border border-slate-200 object-contain"
              />
            )}
          </div>

          {/* Options */}
          <div className="space-y-2.5" role="group" aria-label="Answer options">
            {currentQ.options.map((opt, optIdx) => {
              const isSubmitted = Boolean(submittedMap[currentQ.id]);
              const isSelected = selectedMap[currentQ.id] === optIdx;
              const isCorrect = optIdx === currentQ.answer;

              let style = "border-slate-200 bg-slate-50/70 hover:border-blue-500 dark:border-slate-700 dark:bg-slate-800/60";
              if (isSubmitted) {
                if (isCorrect) {
                  style = "border-emerald-500 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/50 dark:text-emerald-100";
                } else if (isSelected) {
                  style = "border-red-500 bg-red-50 text-red-950 dark:bg-red-950/50 dark:text-red-100";
                }
              } else if (isSelected) {
                style = "border-blue-600 bg-blue-50 font-semibold dark:bg-blue-950/60";
              }

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border-2 p-3.5 text-left text-sm transition ${style}`}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-slate-300 bg-white text-xs font-bold text-slate-800 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100">
                      {LETTERS[optIdx]}
                    </span>
                    <span>{opt}</span>
                  </span>
                  {isSubmitted && isCorrect && <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="h-5 w-5 shrink-0 text-red-600" />}
                </button>
              );
            })}
          </div>

          {/* Feedback & Smart Explanation Assistant */}
          {submittedMap[currentQ.id] && (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5 dark:border-slate-800 dark:bg-slate-800/70">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`text-sm font-bold ${
                    selectedMap[currentQ.id] === currentQ.answer
                      ? "text-emerald-700 dark:text-emerald-400"
                      : "text-red-700 dark:text-red-400"
                  }`}
                >
                  {selectedMap[currentQ.id] === currentQ.answer
                    ? "Correct Answer!"
                    : `Incorrect — Right option is ${LETTERS[currentQ.answer]}`}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAiHint((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-lg bg-purple-100 px-2.5 py-1 text-xs font-semibold text-purple-800 hover:bg-purple-200 dark:bg-purple-950 dark:text-purple-200"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {showAiHint ? "Hide Step-by-Step Breakdown" : "Smart Explanation Breakdown"}
                  </button>
                  {modeParam === "wrong" || modeParam === "bookmarks" ? (
                    <button
                      type="button"
                      onClick={() => markRevised(currentQ.id)}
                      className="rounded-lg bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200"
                    >
                      Mark Revised
                    </button>
                  ) : null}
                </div>
              </div>
              <div className="text-sm text-emerald-800 dark:text-emerald-300 font-semibold">
                Correct Answer: {LETTERS[currentQ.answer]}) {currentQ.options[currentQ.answer]}
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                <strong>Explanation:</strong> {currentQ.explanation}
              </p>
              {fastLogic && (
                <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-3 text-xs text-blue-950 space-y-1 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 font-bold">
                      <Zap className="h-3.5 w-3.5 text-amber-500" /> Fast Logic: {fastLogic.title}
                    </span>
                    <a
                      href={`https://www.youtube.com/results?search_query=${encodeURIComponent(fastLogic.youtubeQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-red-600 hover:underline dark:text-red-400"
                    >
                      <Video className="h-3.5 w-3.5" /> Watch Topic Video
                    </a>
                  </div>
                  <p>{fastLogic.rule}</p>
                </div>
              )}
              {showAiHint && (
                <div className="rounded-xl border border-purple-200 bg-purple-50/70 p-3 text-xs text-purple-950 space-y-1 dark:border-purple-900 dark:bg-purple-950/40 dark:text-purple-200">
                  <div><strong>Concept Tag:</strong> {subjectLabel} &rarr; {topicLabel} ({currentQ.difficulty})</div>
                  <div><strong>Verified Key:</strong> Option {LETTERS[currentQ.answer]} — {currentQ.options[currentQ.answer]}</div>
                  <div><strong>Study Tip:</strong> Review the formula or core fact in the explanation above and bookmark if you want to revise it later.</div>
                </div>
              )}
            </div>
          )}

          {/* Action Controls */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2.5 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="grid grid-cols-2 sm:flex gap-2">
              <button
                type="button"
                disabled={safeIdx === 0}
                onClick={() => { setIndex(safeIdx - 1); setShowAiHint(false); }}
                className="btn-secondary !py-2"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
              <button
                type="button"
                onClick={handleSkip}
                disabled={safeIdx >= sessionQuestions.length - 1}
                className="btn-secondary !py-2"
              >
                <SkipForward className="h-4 w-4" /> Skip
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
              {!submittedMap[currentQ.id] && (
                <button
                  type="button"
                  disabled={selectedMap[currentQ.id] === undefined}
                  onClick={handleSubmitAnswer}
                  className="btn-primary !py-2"
                >
                  Submit Answer
                </button>
              )}
              {safeIdx < sessionQuestions.length - 1 && (
                <button
                  type="button"
                  onClick={() => { setIndex(safeIdx + 1); setShowAiHint(false); }}
                  className={submittedMap[currentQ.id] ? "btn-primary !py-2" : "btn-secondary !py-2"}
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              )}

              <button
                type="button"
                disabled={isFinishing}
                onClick={handleFinishPractice}
                className="btn-accent !py-2 col-span-2 sm:col-span-1"
              >
                {isFinishing ? "Saving..." : "Finish Session"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Report Question Modal */}
      {reportModalOpen && currentQ && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4" role="dialog" aria-modal="true">
          <div className="saas-card w-full max-w-md p-6 space-y-4">
            <h2 className="text-lg font-bold">Report Question ({currentQ.id})</h2>
            <div className="space-y-3">
              <select
                value={reportReason}
                onChange={(e) => setReportReason(e.target.value)}
                className="input-field"
              >
                <option>Wrong answer / typo</option>
                <option>Unclear Hindi / English wording</option>
                <option>Duplicate question</option>
                <option>Out of syllabus</option>
              </select>
              <textarea
                rows={3}
                value={reportDetails}
                onChange={(e) => setReportDetails(e.target.value)}
                placeholder="Describe the issue briefly..."
                className="input-field"
              />
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setReportModalOpen(false)} className="btn-secondary">Cancel</button>
              <button
                type="button"
                onClick={() => {
                  reportQuestion(currentQ.id, reportReason, reportDetails);
                  setReportDetails("");
                  setReportModalOpen(false);
                }}
                className="btn-primary"
              >
                Submit Report
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
