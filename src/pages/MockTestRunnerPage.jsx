import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Eraser,
  Flag,
  RotateCcw
} from "lucide-react";
import { SeoHead } from "../components/SeoHead";
import { ErrorBanner, LoadingSkeleton } from "../components/StatusViews";
import { useApp } from "../store/AppContext";
import { getLocalizedLabel, getLocalizedQuestion } from "../utils/bilingual";
import { LETTERS, buildShuffledOptions, formatMarksLabel } from "../utils/quizEngine";
import { isSafeHttpUrl, clampFloat, clampInt } from "../utils/validators";

function formatClock(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m < 10 ? "0" : ""}${m}:${r < 10 ? "0" : ""}${r}`;
}

export function MockTestRunnerPage() {
  const {
    lang,
    exams,
    subjects,
    sets,
    publishedQuestions,
    wrongQuestionIds,
    drafts,
    saveDraft,
    clearDraft,
    submitAttempt,
    toggleBookmark,
    isBookmarked
  } = useApp();

  const [params] = useSearchParams();
  const navigate = useNavigate();

  const setParam = params.get("set");
  const setSlugParam = params.get("setSlug");
  const modeParam = params.get("mode") || (setParam || setSlugParam ? "set" : "random");
  const examParam = params.get("exam") || "rrb-ntpc-cbt-1";
  const subjectParam = params.get("subject") || "all";
  const topicParam = params.get("topic") || "all";
  const diffParam = params.get("difficulty") || "all";
  const yearParam = params.get("year") || "all";
  const countParam = clampInt(params.get("count"), 1, 200, 15);
  const minParam = clampInt(params.get("minutes"), 1, 240, 15);
  const shuffleParam = params.get("shuffle") === "1";
  const negParam = params.get("neg") !== "0";
  const chNameParam = params.get("chname") || "";
  const chScoreParam = params.get("cscore") || "";
  const challenge = useMemo(() => {
    if (!chNameParam || !chScoreParam) return null;
    const scoreNum = parseFloat(String(chScoreParam).split("/")[0]);
    if (!Number.isFinite(scoreNum)) return null;
    return { name: chNameParam.slice(0, 60), scoreLabel: chScoreParam.slice(0, 30), scoreNum };
  }, [chNameParam, chScoreParam]);

  const draftKey = useMemo(() => {
    if (setParam) return `set_${setParam.trim()}`;
    if (setSlugParam) return `slug_${setSlugParam}`;
    return `${modeParam}_${examParam}_${subjectParam}_${topicParam}_${diffParam}_${yearParam}_${countParam}_${shuffleParam ? 1 : 0}_${negParam ? 1 : 0}`;
  }, [setParam, setSlugParam, modeParam, examParam, subjectParam, topicParam, diffParam, yearParam, countParam, shuffleParam, negParam]);

  // Resolve target set or dynamic question pool
  const resolvedConfig = useMemo(() => {
    const qMap = new Map(publishedQuestions.map((q) => [q.id, q]));

    if (setParam !== null) {
      if (!/^\d+$/.test(setParam.trim())) {
        return { error: `Invalid practice set "${setParam}". Please choose a valid set.` };
      }
      const foundSet = sets.find((s) => String(s.legacySetNumber) === setParam.trim());
      if (!foundSet) {
        return { error: `Practice Set ${setParam} was not found.` };
      }
      const uniqueIds = Array.from(new Set(foundSet.questionIds || []));
      const qs = uniqueIds.map((id) => qMap.get(id)).filter(Boolean);
      if (!qs.length) {
        return { error: `No published questions are available in Practice Set ${setParam}.` };
      }
      return {
        title: foundSet.title,
        setNumber: foundSet.legacySetNumber,
        examSlug: foundSet.examSlug || "rrb-ntpc-cbt-1",
        durationSec: clampInt((Number(foundSet.durationMinutes) || 15) * 60, 60, 4 * 3600, 900),
        positiveMarks: clampFloat(foundSet.positiveMarks, 0, 10, 1),
        negativeMarks: clampFloat(foundSet.negativeMarks, 0, 10, 1 / 3),
        questions: qs
      };
    }

    if (setSlugParam) {
      const foundSet = sets.find((s) => s.slug === setSlugParam);
      if (!foundSet) return { error: `Practice set "${setSlugParam}" was not found.` };
      const uniqueIds = Array.from(new Set(foundSet.questionIds || []));
      const qs = uniqueIds.map((id) => qMap.get(id)).filter(Boolean);
      if (!qs.length) {
        return { error: `No published questions are available in "${foundSet.title}".` };
      }
      return {
        title: foundSet.title,
        setNumber: foundSet.legacySetNumber ?? null,
        examSlug: foundSet.examSlug || "rrb-ntpc-cbt-1",
        durationSec: clampInt((Number(foundSet.durationMinutes) || 15) * 60, 60, 4 * 3600, 900),
        positiveMarks: clampFloat(foundSet.positiveMarks, 0, 10, 1),
        negativeMarks: clampFloat(foundSet.negativeMarks, 0, 10, 1 / 3),
        questions: qs
      };
    }

    let pool = publishedQuestions;
    if (modeParam === "pyq") {
      pool = pool.filter((q) => q.sourceType === "pyq" && q.sourceVerified === true);
      if (examParam && examParam !== "all") {
        const examMatched = pool.filter((q) => q.examSlug === examParam);
        if (examMatched.length > 0) pool = examMatched;
      }
      if (yearParam !== "all") pool = pool.filter((q) => String(q.pyqYear) === yearParam);
      if (subjectParam !== "all") pool = pool.filter((q) => q.subjectSlug === subjectParam);
    } else if (modeParam === "wrong") {
      const wSet = new Set(wrongQuestionIds);
      pool = pool.filter((q) => wSet.has(q.id));
    } else if (modeParam === "daily") {
      const dayNum = Math.floor(Date.now() / 86400000);
      const step = Math.max(1, Math.floor(pool.length / 10));
      const picked = [];
      for (let i = 0; i < Math.min(10, pool.length); i++) {
        picked.push(pool[(dayNum + i * step) % pool.length]);
      }
      pool = Array.from(new Map(picked.map((q) => [q.id, q])).values());
    } else {
      if (examParam && examParam !== "all") {
        const examSpecific = pool.filter((q) => q.examSlug === examParam);
        if (examSpecific.length >= Math.min(5, countParam)) {
          pool = examSpecific;
        }
      }
      if (subjectParam !== "all") pool = pool.filter((q) => q.subjectSlug === subjectParam);
      if (topicParam !== "all") pool = pool.filter((q) => q.topicSlug === topicParam);
      if (diffParam !== "all") pool = pool.filter((q) => q.difficulty === diffParam);
    }

    if (!pool.length) {
      return { error: "No questions match the selected test filters." };
    }

    // Non-repeating shuffle for random/mock selection
    const copy = [...pool];
    if (modeParam === "random" || modeParam === "mock") {
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
    }

    const examObj = exams.find((e) => e.slug === examParam);
    const examPos = clampFloat(examObj?.positiveMarks, 0, 10, 1);
    const examNeg = negParam ? clampFloat(examObj?.negativeMarks, 0, 10, 1 / 3) : 0;

    return {
      title:
        modeParam === "daily"
          ? "Daily Challenge Timed Quiz"
          : modeParam === "wrong"
          ? "Wrong Answer Retry Test"
          : modeParam === "pyq"
          ? `PYQ Timed Test${yearParam !== "all" ? ` (${yearParam})` : ""}`
          : `${examObj ? examObj.nameEn : examParam.toUpperCase()} Mock Test`,
      setNumber: null,
      examSlug: examParam,
      durationSec: clampInt(minParam * 60, 60, 4 * 3600, 900),
      positiveMarks: examPos,
      negativeMarks: examNeg,
      questions: copy.slice(0, Math.min(countParam, copy.length))
    };
  }, [exams, sets, publishedQuestions, wrongQuestionIds, setParam, setSlugParam, modeParam, examParam, subjectParam, topicParam, diffParam, yearParam, countParam, minParam, negParam]);

  // Initialize or restore draft
  const [sessionState, setSessionState] = useState(null);
  const [remainingSec, setRemainingSec] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [restoredNotice, setRestoredNotice] = useState(false);
  const [expiredDraft, setExpiredDraft] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittedRef = useRef(false);
  const qStartRef = useRef(Date.now());
  const sessionKeyRef = useRef("");
  const finalizeSubmitRef = useRef(null);

  const configSignature = resolvedConfig.error
    ? `err:${resolvedConfig.error}`
    : `${draftKey}:${resolvedConfig.questions.length}:${shuffleParam ? 1 : 0}`;

  // Persist an accepted friend challenge so the result page can compare scores
  useEffect(() => {
    if (challenge && setParam) {
      try {
        localStorage.setItem(
          "railprep_challenge_v1",
          JSON.stringify({
            name: challenge.name,
            scoreLabel: challenge.scoreLabel,
            scoreNum: challenge.scoreNum,
            setNumber: Number(setParam),
            ts: Date.now()
          })
        );
      } catch {
        // storage unavailable — banner still shows for this visit
      }
    }
  }, [challenge, setParam]);

  useEffect(() => {
    if (resolvedConfig.error || !resolvedConfig.questions?.length) {
      setSessionState(null);
      return;
    }
    if (sessionKeyRef.current === configSignature && sessionState) return;
    sessionKeyRef.current = configSignature;
    submittedRef.current = false;
    setIsSubmitting(false);
    setModalOpen(false);
    setExpiredDraft(null);

    const existing = drafts[draftKey];
    const isFixedSet = setParam !== null || Boolean(setSlugParam);
    const restorePool = isFixedSet ? resolvedConfig.questions : publishedQuestions;
    const qMap = new Map(restorePool.map((q) => [q.id, q]));

    if (
      existing &&
      Array.isArray(existing.questionIds) &&
      existing.questionIds.length > 0 &&
      existing.questionIds.every((id) => qMap.has(id))
    ) {
      if (existing.expiresAt > Date.now()) {
        const clampedIdx = Math.max(0, Math.min(existing.currentIndex || 0, existing.questionIds.length - 1));
        setSessionState({ ...existing, currentIndex: clampedIdx });
        setRemainingSec(Math.max(0, Math.ceil((existing.expiresAt - Date.now()) / 1000)));
        setRestoredNotice(true);
        qStartRef.current = Date.now();
        return;
      }
      // If timer expired while tab was away and answers exist, let student submit or restart cleanly
      if (Object.keys(existing.answerMap || {}).length > 0) {
        setSessionState(existing);
        setRemainingSec(0);
        setExpiredDraft(existing);
        setRestoredNotice(false);
        return;
      }
    }

    const questionIds = resolvedConfig.questions.map((q) => q.id);
    const optionOrders = {};
    resolvedConfig.questions.forEach((q) => {
      optionOrders[q.id] = buildShuffledOptions(q.options, shuffleParam).optionOrder;
    });
    const now = Date.now();
    const fresh = {
      attemptId: crypto.randomUUID ? crypto.randomUUID() : `att_${now}`,
      title: resolvedConfig.title,
      resumePath: `/test?${params.toString()}`,
      questionIds,
      optionOrders,
      answerMap: {},
      visitedMap: { [questionIds[0]]: true },
      markedMap: {},
      timeSpentMap: {},
      currentIndex: 0,
      startedAt: now,
      expiresAt: now + resolvedConfig.durationSec * 1000
    };
    setSessionState(fresh);
    setRemainingSec(resolvedConfig.durationSec);
    setRestoredNotice(false);
    saveDraft(draftKey, fresh);
    qStartRef.current = now;
  }, [configSignature]);

  // Persist draft whenever sessionState updates
  useEffect(() => {
    if (sessionState && !submittedRef.current) {
      saveDraft(draftKey, sessionState);
    }
  }, [sessionState, draftKey]);

  // Wall-clock timer (depends only on expiresAt + ticks immediately + handles tab visibility wakeup)
  const expiresAtTs = sessionState?.expiresAt || 0;
  useEffect(() => {
    if (!expiresAtTs || submittedRef.current || expiredDraft) return;
    function syncTimer() {
      const left = Math.max(0, Math.ceil((expiresAtTs - Date.now()) / 1000));
      setRemainingSec(left);
      if (left <= 0 && !submittedRef.current) {
        finalizeSubmitRef.current?.();
      }
    }
    syncTimer();
    const interval = setInterval(syncTimer, 500);
    document.addEventListener("visibilitychange", syncTimer);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [expiresAtTs, expiredDraft]);

  // Warn before accidentally closing tab with unsaved active test
  useEffect(() => {
    function onBeforeUnload(e) {
      if (!submittedRef.current && sessionState && Object.keys(sessionState.answerMap || {}).length > 0) {
        e.preventDefault();
        e.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [sessionState]);

  // Keyboard shortcuts (1-4 select, N next, P prev, M mark; ignore Ctrl/Meta shortcuts)
  useEffect(() => {
    function onKey(e) {
      if (!sessionState || modalOpen || submittedRef.current || isSubmitting || expiredDraft) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target?.tagName)) return;
      if (["1", "2", "3", "4"].includes(e.key)) {
        selectOption(Number(e.key) - 1);
      } else if (e.key.toLowerCase() === "n") {
        goToIndex(sessionState.currentIndex + 1);
      } else if (e.key.toLowerCase() === "p") {
        goToIndex(sessionState.currentIndex - 1);
      } else if (e.key.toLowerCase() === "m") {
        toggleMark();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sessionState, modalOpen, isSubmitting, expiredDraft]);

  if (resolvedConfig.error) {
    return (
      <div className="space-y-4">
        <SeoHead title="Test Not Found" description="Invalid practice set URL." canonicalPath="/test" noIndex />
        <ErrorBanner
          message={resolvedConfig.error}
          action={
            <div className="flex gap-2">
              <Link to="/test?set=1" className="btn-primary !py-1.5 !text-xs">Start Set 1</Link>
              <Link to="/mock-tests" className="btn-secondary !py-1.5 !text-xs">All Mock Tests</Link>
            </div>
          }
        />
      </div>
    );
  }

  if (!sessionState) return <LoadingSkeleton count={3} />;

  const isFixedSet = setParam !== null || Boolean(setSlugParam);
  const qMap = new Map((isFixedSet ? resolvedConfig.questions : publishedQuestions).map((q) => [q.id, q]));
  const orderedQuestions = sessionState.questionIds.map((id) => qMap.get(id)).filter(Boolean);
  const safeIndex = Math.max(0, Math.min(sessionState.currentIndex || 0, Math.max(0, orderedQuestions.length - 1)));
  const rawCurrentQ = orderedQuestions[safeIndex];
  if (!rawCurrentQ) {
    return (
      <div className="space-y-4">
        <ErrorBanner
          message="Questions for this test session could not be loaded."
          action={<Link to="/mock-tests" className="btn-primary !py-1.5 !text-xs">All Mock Tests</Link>}
        />
      </div>
    );
  }
  const currentQ = getLocalizedQuestion(rawCurrentQ, lang);
  const currentSubjectObj = subjects.find((s) => s.slug === currentQ.subjectSlug);
  const subjectDisplay = currentSubjectObj ? getLocalizedLabel(currentSubjectObj, lang) : currentQ.legacySubject;

  const optionOrder = sessionState.optionOrders?.[currentQ.id] || [0, 1, 2, 3];
  const displayOptions = optionOrder.map((origIdx) => currentQ.options[origIdx]);

  function recordTimeForCurrent(prevState) {
    const idx = Math.max(0, Math.min(prevState.currentIndex || 0, prevState.questionIds.length - 1));
    const curQId = prevState.questionIds[idx];
    if (!curQId) return prevState.timeSpentMap || {};
    const delta = Math.max(0, Math.round((Date.now() - qStartRef.current) / 1000));
    qStartRef.current = Date.now();
    return {
      ...prevState.timeSpentMap,
      [curQId]: (prevState.timeSpentMap?.[curQId] || 0) + delta
    };
  }

  function goToIndex(nextIdx) {
    if (submittedRef.current) return;
    setSessionState((prev) => {
      if (!prev || nextIdx < 0 || nextIdx >= prev.questionIds.length) return prev;
      const nextTimeMap = recordTimeForCurrent(prev);
      const nextQId = prev.questionIds[nextIdx];
      return {
        ...prev,
        currentIndex: nextIdx,
        timeSpentMap: nextTimeMap,
        visitedMap: { ...prev.visitedMap, [nextQId]: true }
      };
    });
  }

  function selectOption(optDisplayIdx) {
    if (submittedRef.current) return;
    setSessionState((prev) => {
      if (!prev) return prev;
      const curIdx = Math.max(0, Math.min(prev.currentIndex || 0, prev.questionIds.length - 1));
      const activeQId = prev.questionIds[curIdx];
      if (!activeQId) return prev;
      return {
        ...prev,
        answerMap: { ...prev.answerMap, [activeQId]: optDisplayIdx }
      };
    });
  }

  function clearResponse() {
    if (submittedRef.current) return;
    setSessionState((prev) => {
      if (!prev) return prev;
      const curIdx = Math.max(0, Math.min(prev.currentIndex || 0, prev.questionIds.length - 1));
      const activeQId = prev.questionIds[curIdx];
      if (!activeQId) return prev;
      const nextAns = { ...prev.answerMap };
      delete nextAns[activeQId];
      const nextMark = { ...prev.markedMap };
      delete nextMark[activeQId];
      return { ...prev, answerMap: nextAns, markedMap: nextMark };
    });
  }

  function toggleMark() {
    if (submittedRef.current) return;
    setSessionState((prev) => {
      if (!prev) return prev;
      const curIdx = Math.max(0, Math.min(prev.currentIndex || 0, prev.questionIds.length - 1));
      const activeQId = prev.questionIds[curIdx];
      if (!activeQId) return prev;
      const nowMarked = !prev.markedMap[activeQId];
      const nextMark = { ...prev.markedMap, [activeQId]: nowMarked };
      if (nowMarked && curIdx < prev.questionIds.length - 1) {
        const nextTimeMap = recordTimeForCurrent(prev);
        const nextIdx = curIdx + 1;
        return {
          ...prev,
          markedMap: nextMark,
          currentIndex: nextIdx,
          timeSpentMap: nextTimeMap,
          visitedMap: { ...prev.visitedMap, [prev.questionIds[nextIdx]]: true }
        };
      }
      return { ...prev, markedMap: nextMark };
    });
  }

  function handleRestartFresh(skipConfirm = false) {
    if (!skipConfirm && !window.confirm("Discard saved progress and start a fresh timer?")) return;
    clearDraft(draftKey);
    submittedRef.current = false;
    setIsSubmitting(false);
    setExpiredDraft(null);
    const now = Date.now();
    const questionIds = resolvedConfig.questions.map((q) => q.id);
    const optionOrders = {};
    resolvedConfig.questions.forEach((q) => {
      optionOrders[q.id] = buildShuffledOptions(q.options, shuffleParam).optionOrder;
    });
    const fresh = {
      attemptId: crypto.randomUUID ? crypto.randomUUID() : `att_${now}`,
      title: resolvedConfig.title,
      resumePath: `/test?${params.toString()}`,
      questionIds,
      optionOrders,
      answerMap: {},
      visitedMap: { [questionIds[0]]: true },
      markedMap: {},
      timeSpentMap: {},
      currentIndex: 0,
      startedAt: now,
      expiresAt: now + resolvedConfig.durationSec * 1000
    };
    setSessionState(fresh);
    setRemainingSec(resolvedConfig.durationSec);
    setRestoredNotice(false);
    qStartRef.current = now;
  }

  function handleFinalizeSubmit() {
    if (submittedRef.current || isSubmitting || !sessionState) return;
    submittedRef.current = true;
    setIsSubmitting(true);
    setModalOpen(false);
    const finalTimeMap = recordTimeForCurrent(sessionState);
    const elapsed = Math.round((Date.now() - sessionState.startedAt) / 1000);

    const res = submitAttempt({
      attemptId: sessionState.attemptId,
      draftKey,
      title: resolvedConfig.title,
      mode: modeParam,
      setNumber: resolvedConfig.setNumber,
      examSlug: resolvedConfig.examSlug,
      assignedQuestions: orderedQuestions,
      optionOrders: sessionState.optionOrders,
      answerMap: sessionState.answerMap,
      timeSpentMap: finalTimeMap,
      positiveMarks: resolvedConfig.positiveMarks,
      negativeMarks: resolvedConfig.negativeMarks,
      durationSeconds: resolvedConfig.durationSec,
      timeTakenSec: elapsed
    });

    if (res.ok) {
      navigate(`/results?attempt=${encodeURIComponent(res.result.attemptId)}`, { replace: true });
    } else {
      submittedRef.current = false;
      setIsSubmitting(false);
    }
  }
  finalizeSubmitRef.current = handleFinalizeSubmit;

  // Summary counts for modal & legend
  const counts = orderedQuestions.reduce(
    (acc, q) => {
      const hasAns = sessionState.answerMap[q.id] !== undefined && sessionState.answerMap[q.id] !== null;
      const isMark = Boolean(sessionState.markedMap[q.id]);
      const isVis = Boolean(sessionState.visitedMap[q.id]);
      if (isMark) acc.marked++;
      if (hasAns) acc.answered++;
      else if (isVis) acc.notAnswered++;
      else acc.notVisited++;
      return acc;
    },
    { answered: 0, notAnswered: 0, marked: 0, notVisited: 0 }
  );
  const unansweredCount = orderedQuestions.length - counts.answered;

  return (
    <div className="space-y-4">
      <SeoHead
        title={resolvedConfig.title}
        description="Interactive CBT practice test with timer, question palette, review marking and negative marking."
        canonicalPath="/test"
        noIndex
      />

      {challenge && (
        <div className="rounded-2xl border border-purple-300 bg-purple-50 px-4 py-3 text-sm text-purple-950 dark:border-purple-800 dark:bg-purple-950/50 dark:text-purple-200">
          🏆 <strong>{challenge.name}</strong> ne aapko challenge kiya hai — unka score: <strong>{challenge.scoreLabel}</strong>. Yehi test do aur dekho kaun jeetega!
        </div>
      )}

      {expiredDraft && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
          <span>
            Your previous test timer ended while away ({counts.answered} answered). Submit those answers now or start fresh.
          </span>
          <div className="flex gap-2">
            <button type="button" onClick={handleFinalizeSubmit} disabled={isSubmitting} className="btn-primary !py-1.5 !px-3 !text-xs">
              {isSubmitting ? "Submitting..." : "Submit Saved Answers"}
            </button>
            <button type="button" onClick={() => handleRestartFresh(true)} className="btn-secondary !py-1.5 !px-3 !text-xs">
              <RotateCcw className="h-3.5 w-3.5" /> Start Fresh
            </button>
          </div>
        </div>
      )}

      {restoredNotice && !expiredDraft && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200">
          <span>Saved progress restored — your answers, review marks, and remaining time were recovered.</span>
          <button type="button" onClick={() => handleRestartFresh(false)} className="btn-secondary !py-1 !px-2.5 !text-xs">
            <RotateCcw className="h-3.5 w-3.5" /> Restart Fresh
          </button>
        </div>
      )}

      {/* Sticky CBT Header */}
      <section className="sticky top-16 z-20 saas-card px-3 py-2.5 sm:px-4 sm:py-3 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="min-w-0">
          <h1 className="text-sm font-extrabold sm:text-lg truncate">{resolvedConfig.title}</h1>
          <p className="text-[11px] sm:text-xs text-slate-500">
            {orderedQuestions.length} Qs &bull; +{resolvedConfig.positiveMarks} / -{formatMarksLabel(resolvedConfig.negativeMarks)}
            <span className="hidden sm:inline"> &bull; Shortcuts: 1-4, N, P, M</span>
          </p>
        </div>
        <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-2 sm:gap-3">
          <div
            className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border-2 px-3 py-1.5 text-xs sm:text-sm font-extrabold ${
              remainingSec <= 120
                ? "border-red-500 bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300"
                : "border-blue-600 bg-blue-50 text-blue-800 dark:bg-blue-950/60 dark:text-blue-200"
            }`}
          >
            <Clock className="h-4 w-4" />
            <span>{formatClock(remainingSec)}</span>
          </div>
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => setModalOpen(true)}
            className="btn-primary !py-2 !px-3.5 !text-xs sm:!text-sm"
          >
            {isSubmitting ? "Submitting..." : "Submit Test"}
          </button>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Question Card */}
        <section className="saas-card min-w-0 p-4 sm:p-6 lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
            <span className="text-sm font-bold text-blue-700 dark:text-blue-400">
              Question {safeIndex + 1} of {orderedQuestions.length}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {subjectDisplay}
              </span>
              {currentQ.sourceVerified && currentQ.pyqYear && (
                <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  PYQ {currentQ.pyqYear}
                </span>
              )}
              <button
                type="button"
                onClick={() => toggleBookmark(currentQ.id, "bookmark")}
                className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                  isBookmarked(currentQ.id, "bookmark")
                    ? "border-purple-500 bg-purple-50 text-purple-700"
                    : "border-slate-200 text-slate-600 dark:border-slate-700 dark:text-slate-300"
                }`}
              >
                <Bookmark className="inline h-3.5 w-3.5 mr-1" />
                Save
              </button>
              <a
                href="#question-palette"
                className="lg:hidden rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-blue-700 hover:bg-blue-50 dark:border-slate-700 dark:text-blue-400"
              >
                Palette ({counts.answered}/{orderedQuestions.length})
              </a>
            </div>
          </div>

          <p className="text-base font-semibold leading-relaxed break-words sm:text-lg">{currentQ.question}</p>

          {currentQ.imageUrl && isSafeHttpUrl(currentQ.imageUrl) && (
            <img
              src={currentQ.imageUrl}
              alt={`Diagram for Question ${safeIndex + 1} (${subjectDisplay})`}
              loading="lazy"
              decoding="async"
              className="max-h-64 rounded-xl border border-slate-200 object-contain"
            />
          )}

          <div className="space-y-2.5" role="group" aria-label="Answer Options">
            {displayOptions.map((optText, idx) => {
              const selected = sessionState.answerMap[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isSubmitting}
                  aria-pressed={selected}
                  onClick={() => selectOption(idx)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-xl border-2 p-3.5 text-left text-sm transition ${
                    selected
                      ? "border-blue-600 bg-blue-50 font-semibold dark:bg-blue-950/60"
                      : "border-slate-200 bg-slate-50/70 hover:border-blue-400 dark:border-slate-700 dark:bg-slate-800/60"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      selected
                        ? "border-blue-600 bg-blue-600 text-white"
                        : "border-slate-300 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200"
                    }`}
                  >
                    {LETTERS[idx]}
                  </span>
                  <span>{optText}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-between gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
            <div className="grid grid-cols-2 sm:flex gap-2">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => goToIndex(safeIndex - 1)}
                className="btn-secondary !py-2 !px-3"
              >
                <ArrowLeft className="h-4 w-4" /> Previous
              </button>
              <button type="button" onClick={clearResponse} className="btn-secondary !py-2 !px-3">
                <Eraser className="h-4 w-4" /> Clear
              </button>
            </div>

            <div className="grid grid-cols-2 sm:flex gap-2">
              <button type="button" onClick={toggleMark} className="btn-accent !py-2 !px-3">
                <Flag className="h-4 w-4" />
                {sessionState.markedMap[currentQ.id] ? "Unmark Review" : "Mark & Next"}
              </button>
              {safeIndex < orderedQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToIndex(safeIndex + 1)}
                  className="btn-primary !py-2 !px-3"
                >
                  Next <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button type="button" disabled={isSubmitting} onClick={() => setModalOpen(true)} className="btn-primary !bg-emerald-600 hover:!bg-emerald-700 !py-2 !px-3">
                  <CheckCircle2 className="h-4 w-4" /> Submit
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Palette */}
        <aside id="question-palette" className="saas-card min-w-0 p-4 sm:p-5 lg:col-span-4 space-y-4 h-fit">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">Question Palette</h2>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-emerald-600" /> Answered ({counts.answered})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-red-500" /> Not Answered ({counts.notAnswered})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-purple-600" /> Marked ({counts.marked})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-slate-300 bg-white dark:bg-slate-800" /> Not Visited ({counts.notVisited})
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {orderedQuestions.map((q, idx) => {
              const hasAns = sessionState.answerMap[q.id] !== undefined && sessionState.answerMap[q.id] !== null;
              const isMark = Boolean(sessionState.markedMap[q.id]);
              const isVis = Boolean(sessionState.visitedMap[q.id]);
              const isCur = idx === safeIndex;

              let cls = "border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200";
              if (isMark && hasAns) cls = "border-emerald-400 border-2 bg-purple-600 text-white";
              else if (isMark) cls = "border-purple-600 bg-purple-600 text-white";
              else if (hasAns) cls = "border-emerald-600 bg-emerald-600 text-white";
              else if (isVis) cls = "border-red-500 bg-red-500 text-white";

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Question ${idx + 1}`}
                  aria-current={isCur ? "true" : undefined}
                  className={`min-h-[40px] rounded-lg border text-xs font-bold transition ${cls} ${
                    isCur ? "ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-slate-900" : ""
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button type="button" disabled={isSubmitting} onClick={() => setModalOpen(true)} className="btn-primary w-full">
            {isSubmitting ? "Submitting..." : "Final Submit Test"}
          </button>
        </aside>
      </div>

      {/* Submit Confirmation Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => { if (e.target === e.currentTarget && !isSubmitting) setModalOpen(false); }}
        >
          <div className="saas-card w-full max-w-md p-6 space-y-4">
            <h2 className="text-lg font-extrabold">Submit Test Confirmation</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Kya aap test submit karna chahte hain? Verify your attempt summary below:
            </p>
            <ul className="space-y-1.5 text-sm rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <li className="flex justify-between"><span>Total Questions:</span> <strong>{orderedQuestions.length}</strong></li>
              <li className="flex justify-between"><span>Attempted (Answered):</span> <strong className="text-emerald-600">{counts.answered}</strong></li>
              <li className="flex justify-between"><span>Unanswered ({counts.notAnswered} skipped, {counts.notVisited} not visited):</span> <strong className="text-amber-600">{unansweredCount}</strong></li>
              <li className="flex justify-between"><span>Marked for Review:</span> <strong className="text-purple-600">{counts.marked}</strong></li>
            </ul>
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-2">
              <button type="button" disabled={isSubmitting} onClick={() => setModalOpen(false)} className="btn-secondary w-full sm:w-auto">Back to Test</button>
              <button type="button" disabled={isSubmitting} onClick={handleFinalizeSubmit} className="btn-primary w-full sm:w-auto">
                {isSubmitting ? "Submitting..." : "Yes, Submit Now"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
