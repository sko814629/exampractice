import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { EXTRA_PRACTICE_QUESTIONS } from "../data/extraPracticeQuestions";
import { NEW_PRACTICE_QUESTIONS } from "../data/newPracticeQuestions";
import { PYQ_QUESTIONS } from "../data/pyqQuestions";
import legacyData from "../data/legacyQuestions.json";
import { DEFAULT_EXAMS, DEFAULT_SUBJECTS, DEFAULT_TOPICS } from "../data/catalog";
import { syncRemoteQuestionBank } from "../lib/dataService";
import { isSupabaseConfigured, supabase } from "../lib/supabase";
import {
  getLocalSession,
  loginLocalAccount,
  logoutLocalAccount,
  registerLocalAccount,
  updateLocalAccountProfile
} from "../utils/localAuth";
import {
  computeStudyStreak,
  computeStudyStreakInfo,
  dedupeQuestions,
  normalizeQuestionStem,
  verifyAndGradeAttempt
} from "../utils/quizEngine";

const AppContext = createContext(null);

const BASELINE_QUESTIONS = dedupeQuestions([
  ...legacyData.questions,
  ...EXTRA_PRACTICE_QUESTIONS,
  ...NEW_PRACTICE_QUESTIONS,
  ...PYQ_QUESTIONS
]);

function mergeBySlug(storedList, defaults) {
  const safeStored = Array.isArray(storedList) ? storedList.filter((item) => item && item.slug) : [];
  if (!safeStored.length) return defaults;
  const bySlug = new Map(safeStored.map((item) => [item.slug, item]));
  defaults.forEach((def) => {
    const existing = bySlug.get(def.slug);
    bySlug.set(def.slug, existing ? { ...def, ...existing } : def);
  });
  return Array.from(bySlug.values());
}

function mergeSets(storedSets, defaultSets) {
  const safeStored = Array.isArray(storedSets) ? storedSets.filter((s) => s && s.slug) : [];
  if (!safeStored.length) {
    return defaultSets.map((s) => ({ ...s, questionIds: Array.from(new Set(s.questionIds || [])) }));
  }
  const bySlug = new Map(safeStored.map((s) => [s.slug, s]));
  defaultSets.forEach((def) => {
    const existing = bySlug.get(def.slug);
    const mergedIds = Array.from(new Set(existing?.questionIds?.length ? existing.questionIds : def.questionIds || []));
    bySlug.set(def.slug, existing ? { ...def, ...existing, questionIds: mergedIds } : { ...def, questionIds: mergedIds });
  });
  return Array.from(bySlug.values());
}

function reconcileQuestions(storedQuestions) {
  const safeStored = Array.isArray(storedQuestions) ? storedQuestions : [];
  if (!safeStored.length) return BASELINE_QUESTIONS;
  const baseById = new Map(BASELINE_QUESTIONS.map((q) => [q.id, q]));
  const storedById = new Map(safeStored.filter((q) => q && q.id).map((q) => [q.id, q]));

  const merged = BASELINE_QUESTIONS.map((baseQ) => {
    const prev = storedById.get(baseQ.id);
    if (!prev) return baseQ;
    return {
      ...prev,
      ...baseQ,
      isPublished: prev.isPublished === false ? false : baseQ.isPublished
    };
  });

  safeStored.forEach((q) => {
    if (q && q.id && !baseById.has(q.id)) {
      merged.push(q);
    }
  });

  return dedupeQuestions(merged);
}

const KEYS = {
  DARK: "railprep_dark_v1",
  LANG: "railprep_lang_v1",
  QUESTIONS: "railprep_questions_v1",
  EXAMS: "railprep_exams_v1",
  SUBJECTS: "railprep_subjects_v1",
  TOPICS: "railprep_topics_v1",
  SETS: "railprep_sets_v1",
  PYQ_PAPERS: "railprep_pyq_papers_v1",
  VIDEOS: "railprep_videos_v1",
  ANNOUNCEMENTS: "railprep_announcements_v1",
  REPORTS: "railprep_reports_v1",
  ATTEMPTS: "railprep_attempts_v2",
  BOOKMARKS: "railprep_bookmarks_v1",
  REVISIONS: "railprep_revisions_v1",
  DRAFTS: "railprep_drafts_v1",
  GUEST_PROFILE: "railprep_guest_profile_v1",
  LEGACY_SET_BADGES: "rrb_set_history"
};

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota/private-mode storage errors
  }
}

function makeUuid() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "id_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 9);
}

function userScopedKey(baseKey, userId) {
  return userId ? `${baseKey}_u_${userId}` : baseKey;
}

export function AppProvider({ children }) {
  const [darkMode, setDarkMode] = useState(() => Boolean(readStorage(KEYS.DARK, false)));
  const [lang, setLang] = useState(() => readStorage(KEYS.LANG, "bi"));

  // Dynamic Catalog & Question Bank (reconciles defaults + user/admin edits seamlessly)
  const [exams, setExams] = useState(() => mergeBySlug(readStorage(KEYS.EXAMS, DEFAULT_EXAMS), DEFAULT_EXAMS));
  const [subjects, setSubjects] = useState(() => mergeBySlug(readStorage(KEYS.SUBJECTS, DEFAULT_SUBJECTS), DEFAULT_SUBJECTS));
  const [topics, setTopics] = useState(() => mergeBySlug(readStorage(KEYS.TOPICS, DEFAULT_TOPICS), DEFAULT_TOPICS));
  const [sets, setSets] = useState(() => mergeSets(readStorage(KEYS.SETS, legacyData.sets), legacyData.sets));
  const [questions, setQuestions] = useState(() => reconcileQuestions(readStorage(KEYS.QUESTIONS, null)));
  const [pyqPapers, setPyqPapers] = useState(() => readStorage(KEYS.PYQ_PAPERS, []));
  const [videos, setVideos] = useState(() => readStorage(KEYS.VIDEOS, []));
  const [announcements, setAnnouncements] = useState(() => readStorage(KEYS.ANNOUNCEMENTS, []));
  const [reports, setReports] = useState(() => readStorage(KEYS.REPORTS, []));
  const [syncStatus, setSyncStatus] = useState("ready");
  const [dataError, setDataError] = useState(null);

  const initialLocalUser = !isSupabaseConfigured ? getLocalSession() : null;

  // User Auth & Profile
  const [user, setUser] = useState(initialLocalUser);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [profile, setProfile] = useState(() => {
    if (initialLocalUser) {
      return {
        displayName: initialLocalUser.displayName || initialLocalUser.email,
        targetExamSlug: initialLocalUser.targetExamSlug || "rrb-ntpc-cbt-1",
        preferredLanguage: initialLocalUser.preferredLanguage || "bi",
        targetExamDate: initialLocalUser.targetExamDate || ""
      };
    }
    return readStorage(KEYS.GUEST_PROFILE, {
      displayName: "Guest Aspirant",
      targetExamSlug: "rrb-ntpc-cbt-1",
      preferredLanguage: "bi",
      targetExamDate: ""
    });
  });

  const activeUid = user?.id || null;

  // Student Progress & Smart Revision State (scoped per user when signed in)
  const [rawAttempts, setRawAttempts] = useState(() =>
    readStorage(userScopedKey(KEYS.ATTEMPTS, initialLocalUser?.id), [])
  );
  const [bookmarks, setBookmarks] = useState(() =>
    readStorage(userScopedKey(KEYS.BOOKMARKS, initialLocalUser?.id), [])
  );
  const [revisions, setRevisions] = useState(() =>
    readStorage(userScopedKey(KEYS.REVISIONS, initialLocalUser?.id), {})
  );
  const [drafts, setDrafts] = useState(() =>
    readStorage(userScopedKey(KEYS.DRAFTS, initialLocalUser?.id), {})
  );
  const [toast, setToast] = useState(null);
  const [printSheet, setPrintSheet] = useState(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    writeStorage(KEYS.DARK, darkMode);
  }, [darkMode]);

  useEffect(() => {
    const validLang = ["bi", "hi", "en"].includes(lang) ? lang : "bi";
    if (validLang !== lang) {
      setLang("bi");
      return;
    }
    document.documentElement.lang = validLang === "hi" ? "hi" : "en";
    writeStorage(KEYS.LANG, validLang);
  }, [lang]);

  const syncInFlightRef = useRef(false);
  const lastSyncedUidRef = useRef(null);

  const retryRemoteSync = useCallback(async () => {
    if (syncInFlightRef.current) return;
    syncInFlightRef.current = true;
    if (isSupabaseConfigured || import.meta.env.VITE_ENABLE_WORKER_API === "true") {
      setSyncStatus("syncing");
    }
    setDataError(null);
    try {
      const res = await syncRemoteQuestionBank();
      if (res.ok && res.source === "supabase") {
        if (Array.isArray(res.exams) && res.exams.length) setExams((prev) => mergeBySlug(prev, res.exams));
        if (Array.isArray(res.subjects) && res.subjects.length) setSubjects((prev) => mergeBySlug(prev, res.subjects));
        if (Array.isArray(res.topics) && res.topics.length) setTopics((prev) => mergeBySlug(prev, res.topics));
        if (Array.isArray(res.questions) && res.questions.length) {
          setQuestions((prev) => dedupeQuestions([...res.questions, ...prev]));
        }
        setSyncStatus("ready");
        return;
      }
      if (res.ok && res.source === "worker-api") {
        if (Array.isArray(res.workerExams) && res.workerExams.length) {
          setExams((prev) => mergeBySlug(prev, res.workerExams));
        }
        setSyncStatus("ready");
        return;
      }
      if (!res.ok && res.error) {
        setDataError(res.error);
        setSyncStatus("fallback");
      } else {
        setSyncStatus("ready");
      }
    } finally {
      syncInFlightRef.current = false;
    }
  }, []);

  useEffect(() => {
    retryRemoteSync();
  }, [retryRemoteSync]);

  useEffect(() => { writeStorage(KEYS.EXAMS, exams); }, [exams]);
  useEffect(() => { writeStorage(KEYS.SUBJECTS, subjects); }, [subjects]);
  useEffect(() => { writeStorage(KEYS.TOPICS, topics); }, [topics]);
  useEffect(() => { writeStorage(KEYS.SETS, sets); }, [sets]);
  useEffect(() => { writeStorage(KEYS.QUESTIONS, questions); }, [questions]);
  useEffect(() => { writeStorage(KEYS.PYQ_PAPERS, pyqPapers); }, [pyqPapers]);
  useEffect(() => { writeStorage(KEYS.VIDEOS, videos); }, [videos]);
  useEffect(() => { writeStorage(KEYS.ANNOUNCEMENTS, announcements); }, [announcements]);
  useEffect(() => { writeStorage(KEYS.REPORTS, reports); }, [reports]);
  useEffect(() => { writeStorage(userScopedKey(KEYS.ATTEMPTS, activeUid), rawAttempts); }, [rawAttempts, activeUid]);
  useEffect(() => { writeStorage(userScopedKey(KEYS.BOOKMARKS, activeUid), bookmarks); }, [bookmarks, activeUid]);
  useEffect(() => { writeStorage(userScopedKey(KEYS.REVISIONS, activeUid), revisions); }, [revisions, activeUid]);
  useEffect(() => { writeStorage(userScopedKey(KEYS.DRAFTS, activeUid), drafts); }, [drafts, activeUid]);
  useEffect(() => {
    if (!activeUid) writeStorage(KEYS.GUEST_PROFILE, profile);
  }, [profile, activeUid]);

  // Hydrate Supabase Auth & Role safely if configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    let active = true;
    async function syncSession(session) {
      if (!active) return;
      try {
        const currentUser = session?.user ?? null;
        setUser(currentUser);

        if (currentUser) {
          if (lastSyncedUidRef.current === currentUser.id) return;
          lastSyncedUidRef.current = currentUser.id;
          const [{ data: roleData, error: roleErr }, { data: profData, error: profErr }] = await Promise.all([
            supabase.from("admin_roles").select("role").eq("user_id", currentUser.id).maybeSingle(),
            supabase.from("profiles").select("*").eq("id", currentUser.id).maybeSingle()
          ]);
          if (!active) return;
          setIsAdmin(!roleErr && Boolean(roleData && ["admin", "editor"].includes(roleData.role)));
          const savedDate = readStorage(userScopedKey("railprep_exam_date_v1", currentUser.id), "");
          if (!profErr && profData) {
            setProfile({
              displayName: profData.display_name || currentUser.email,
              targetExamSlug: profData.target_exam_slug || "rrb-ntpc-cbt-1",
              preferredLanguage: profData.preferred_language || "bi",
              targetExamDate: savedDate || ""
            });
          } else {
            const fallbackName = currentUser.user_metadata?.display_name || currentUser.email;
            setProfile({
              displayName: fallbackName,
              targetExamSlug: "rrb-ntpc-cbt-1",
              preferredLanguage: "bi",
              targetExamDate: savedDate || ""
            });
            // Self-heal: create the missing profile row so the name sticks everywhere
            supabase.from("profiles").upsert({ id: currentUser.id, display_name: fallbackName }).then(() => {}, () => {});
          }
        } else {
          lastSyncedUidRef.current = null;
          setIsAdmin(false);
        }
      } catch (err) {
        if (active) {
          setIsAdmin(false);
          setDataError(err?.message || "Unable to verify cloud session; using local mode.");
        }
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => syncSession(session));
    supabase.auth
      .getSession()
      .then(({ data }) => syncSession(data?.session ?? null))
      .catch(() => {
        if (active) setAuthLoading(false);
      });
    return () => {
      active = false;
      sub?.subscription?.unsubscribe();
    };
  }, []);

  function notify(message, type = "info") {
    setToast({ id: Date.now(), message, type });
    setTimeout(() => {
      setToast((prev) => (prev && Date.now() - prev.id >= 3800 ? null : prev));
    }, 4000);
  }

  // Always re-verify stored attempts against current trusted question bank so localStorage score edits have zero effect
  const verifiedAttempts = useMemo(() => {
    const qMap = new Map(questions.map((q) => [q.id, q]));
    const out = [];
    for (const raw of rawAttempts) {
      const assigned = (raw.questionIds || []).map((id) => qMap.get(id)).filter(Boolean);
      if (!assigned.length) continue;
      const graded = verifyAndGradeAttempt({
        attemptId: raw.attemptId,
        title: raw.title,
        mode: raw.mode,
        setNumber: raw.setNumber ?? null,
        examSlug: raw.examSlug || "rrb-ntpc-cbt-1",
        assignedQuestions: assigned,
        optionOrders: raw.optionOrders || null,
        answerMap: raw.answerMap || {},
        timeSpentMap: raw.timeSpentMap || {},
        positiveMarks: raw.positiveMarks ?? 1,
        negativeMarks: raw.negativeMarks ?? 1 / 3,
        durationSeconds: raw.durationSeconds ?? 1800,
        timeTakenSec: raw.timeTakenSec ?? 0,
        submittedAt: raw.submittedAt
      });
      if (graded.ok) out.push(graded.result);
    }
    return out;
  }, [rawAttempts, questions]);

  // Published questions for students
  const publishedQuestions = useMemo(
    () => questions.filter((q) => q.isPublished !== false),
    [questions]
  );

  // Wrong answer notebook derived from real verified attempts
  const wrongQuestionIds = useMemo(() => {
    const ids = new Set();
    for (const att of verifiedAttempts) {
      for (const item of att.reviewItems) {
        if (item.status === "wrong") ids.add(item.questionId);
      }
    }
    return Array.from(ids);
  }, [verifiedAttempts]);

  // Dashboard metrics derived strictly from real attempts
  const dashboardStats = useMemo(() => {
    const totalTests = verifiedAttempts.length;
    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalWrong = 0;
    let scoreSum = 0;
    let highestScore = 0;
    const subjectAgg = {};
    const topicAgg = {};

    for (const att of verifiedAttempts) {
      totalQuestions += att.correct + att.wrong;
      totalCorrect += att.correct;
      totalWrong += att.wrong;
      scoreSum += att.score;
      if (att.score > highestScore) highestScore = att.score;

      Object.entries(att.sectionStats || {}).forEach(([sub, s]) => {
        if (!subjectAgg[sub]) subjectAgg[sub] = { subject: sub, correct: 0, wrong: 0, total: 0 };
        subjectAgg[sub].correct += s.correct;
        subjectAgg[sub].wrong += s.wrong;
        subjectAgg[sub].total += s.total;
      });

      Object.entries(att.topicStats || {}).forEach(([tSlug, t]) => {
        if (!topicAgg[tSlug]) topicAgg[tSlug] = { topicSlug: tSlug, correct: 0, wrong: 0, total: 0 };
        topicAgg[tSlug].correct += t.correct;
        topicAgg[tSlug].wrong += t.wrong;
        topicAgg[tSlug].total += t.total;
      });
    }

    const accuracy = totalQuestions > 0 ? Number(((totalCorrect / totalQuestions) * 100).toFixed(1)) : 0;
    const averageScore = totalTests > 0 ? Number((scoreSum / totalTests).toFixed(2)) : 0;
    const streak = computeStudyStreak(verifiedAttempts);
    const streakInfo = computeStudyStreakInfo(verifiedAttempts);
    const points = totalCorrect * 10 + totalTests * 25 + streak * 10;

    const subjectPerformance = Object.values(subjectAgg).map((s) => {
      const att = s.correct + s.wrong;
      return {
        ...s,
        accuracy: att > 0 ? Number(((s.correct / att) * 100).toFixed(1)) : 0
      };
    });

    const topicPerformance = Object.values(topicAgg).map((t) => {
      const att = t.correct + t.wrong;
      return {
        ...t,
        accuracy: att > 0 ? Number(((t.correct / att) * 100).toFixed(1)) : 0
      };
    });

    const weakTopics = topicPerformance
      .filter((t) => t.correct + t.wrong > 0 && t.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy);

    const strongTopics = topicPerformance
      .filter((t) => t.correct + t.wrong > 0 && t.accuracy >= 65)
      .sort((a, b) => b.accuracy - a.accuracy);

    // Weekly progress grouped by date (last 7 active/recent days)
    const dayMap = new Map();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      dayMap.set(d, { day: d.slice(5), attempted: 0, correct: 0, accuracy: 0 });
    }
    verifiedAttempts.forEach((att) => {
      const d = String(att.submittedAt || "").slice(0, 10);
      if (dayMap.has(d)) {
        const entry = dayMap.get(d);
        entry.attempted += att.correct + att.wrong;
        entry.correct += att.correct;
        entry.accuracy = entry.attempted > 0 ? Math.round((entry.correct / entry.attempted) * 100) : 0;
      }
    });

    return {
      totalTests,
      totalQuestions,
      totalCorrect,
      totalWrong,
      accuracy,
      averageScore,
      highestScore: totalTests > 0 ? Number(highestScore.toFixed(2)) : 0,
      streak,
      streakInfo,
      points,
      subjectPerformance,
      topicPerformance,
      weakTopics,
      strongTopics,
      weeklyProgress: Array.from(dayMap.values())
    };
  }, [verifiedAttempts]);

  // Draft management
  function saveDraft(draftKey, draftPayload) {
    setDrafts((prev) => ({
      ...prev,
      [draftKey]: { ...draftPayload, updatedAt: Date.now() }
    }));
  }

  function clearDraft(draftKey) {
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[draftKey];
      return next;
    });
  }

  // Submit & grade attempt
  function submitAttempt({
    attemptId = makeUuid(),
    draftKey = null,
    title,
    mode = "mock",
    setNumber = null,
    examSlug = "rrb-ntpc-cbt-1",
    assignedQuestions,
    optionOrders = null,
    answerMap = {},
    timeSpentMap = {},
    positiveMarks = 1,
    negativeMarks = 1 / 3,
    durationSeconds = 900,
    timeTakenSec = 0
  }) {
    const graded = verifyAndGradeAttempt({
      attemptId,
      title,
      mode,
      setNumber,
      examSlug,
      assignedQuestions,
      optionOrders,
      answerMap,
      timeSpentMap,
      positiveMarks,
      negativeMarks,
      durationSeconds,
      timeTakenSec,
      submittedAt: new Date().toISOString()
    });

    if (!graded.ok) {
      notify(graded.error, "error");
      return graded;
    }

    // Store ONLY raw ungraded submission snapshot; score is always recomputed
    const rawRecord = {
      attemptId: graded.result.attemptId,
      title,
      mode,
      setNumber,
      examSlug,
      questionIds: assignedQuestions.map((q) => q.id),
      optionOrders,
      answerMap,
      timeSpentMap,
      positiveMarks,
      negativeMarks,
      durationSeconds,
      timeTakenSec: graded.result.timeTakenSec,
      submittedAt: graded.result.submittedAt
    };

    setRawAttempts((prev) => {
      const filtered = prev.filter((a) => a.attemptId !== rawRecord.attemptId);
      return [rawRecord, ...filtered].slice(0, 150);
    });

    if (setNumber !== null && setNumber !== undefined) {
      const badges = readStorage(KEYS.LEGACY_SET_BADGES, {});
      badges[String(setNumber)] = {
        score: graded.result.formattedScore,
        total: graded.result.totalQuestions,
        accuracy: String(graded.result.accuracy),
        attemptId: graded.result.attemptId,
        submittedAt: graded.result.submittedAt
      };
      writeStorage(KEYS.LEGACY_SET_BADGES, badges);
    }

    if (draftKey) clearDraft(draftKey);
    notify("Test submitted and graded!", "success");
    return graded;
  }

  // Bookmarks / Difficult / Collections / Revisions
  function toggleBookmark(questionId, tag = "bookmark", collectionName = "General") {
    setBookmarks((prev) => {
      const exists = prev.find((b) => b.questionId === questionId && b.tag === tag);
      if (exists) {
        notify("Removed from saved list", "info");
        return prev.filter((b) => !(b.questionId === questionId && b.tag === tag));
      }
      notify(tag === "difficult" ? "Saved to Difficult Questions" : "Question bookmarked", "success");
      return [
        { id: makeUuid(), questionId, tag, collectionName, createdAt: new Date().toISOString() },
        ...prev
      ];
    });
  }

  function isBookmarked(questionId, tag = "bookmark") {
    return bookmarks.some((b) => b.questionId === questionId && b.tag === tag);
  }

  function markRevised(questionId) {
    setRevisions((prev) => {
      const cur = prev[questionId] || { count: 0, lastRevisedAt: null };
      return {
        ...prev,
        [questionId]: { count: cur.count + 1, lastRevisedAt: new Date().toISOString() }
      };
    });
    notify("Marked as revised!", "success");
  }

  function reportQuestion(questionId, reason, details = "") {
    setReports((prev) => [
      {
        id: makeUuid(),
        questionId,
        reason,
        details,
        status: "open",
        reportedBy: user?.email || profile.displayName || "Guest",
        createdAt: new Date().toISOString()
      },
      ...prev
    ]);
    notify("Question report submitted for admin review.", "success");
  }

  function loadUserProgressIntoState(uid, carryGuestOnNewSignup = false) {
    const savedAttempts = readStorage(userScopedKey(KEYS.ATTEMPTS, uid), null);
    const savedBookmarks = readStorage(userScopedKey(KEYS.BOOKMARKS, uid), null);
    const savedRevisions = readStorage(userScopedKey(KEYS.REVISIONS, uid), null);
    const savedDrafts = readStorage(userScopedKey(KEYS.DRAFTS, uid), null);

    if (carryGuestOnNewSignup) {
      const guestAttempts = readStorage(KEYS.ATTEMPTS, []);
      const guestBookmarks = readStorage(KEYS.BOOKMARKS, []);
      const guestRevisions = readStorage(KEYS.REVISIONS, {});
      setRawAttempts(savedAttempts ?? guestAttempts);
      setBookmarks(savedBookmarks ?? guestBookmarks);
      setRevisions(savedRevisions ?? guestRevisions);
      setDrafts(savedDrafts ?? {});
    } else {
      setRawAttempts(savedAttempts ?? []);
      setBookmarks(savedBookmarks ?? []);
      setRevisions(savedRevisions ?? {});
      setDrafts(savedDrafts ?? {});
    }
  }

  // Auth Actions (Supabase when configured, local salted-SHA256 student accounts otherwise)
  async function signIn(email, password) {
    if (!isSupabaseConfigured || !supabase) {
      const res = await loginLocalAccount({ email, password });
      if (!res.ok) return res;
      setUser(res.user);
      setIsAdmin(false);
      setProfile({
        displayName: res.user.displayName,
        targetExamSlug: res.user.targetExamSlug || "rrb-ntpc-cbt-1",
        preferredLanguage: res.user.preferredLanguage || "bi"
      });
      loadUserProgressIntoState(res.user.id, false);
      notify(`Welcome back, ${res.user.displayName}!`, "success");
      return res;
    }

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) return { ok: false, error: error.message };
      notify("Signed in successfully!", "success");
      return { ok: true, user: data.user };
    } catch (err) {
      return { ok: false, error: err?.message || "Unable to connect to authentication server." };
    }
  }

  async function signUp(email, password, displayName) {
    if (!isSupabaseConfigured || !supabase) {
      const res = await registerLocalAccount({ email, password, displayName });
      if (!res.ok) return res;
      setUser(res.user);
      setIsAdmin(false);
      setProfile({
        displayName: res.user.displayName,
        targetExamSlug: res.user.targetExamSlug || "rrb-ntpc-cbt-1",
        preferredLanguage: res.user.preferredLanguage || "bi"
      });
      loadUserProgressIntoState(res.user.id, true);
      notify("Student account created successfully!", "success");
      return res;
    }

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { display_name: displayName } }
      });
      if (error) return { ok: false, error: error.message };
      if (data.user) {
        await supabase.from("profiles").upsert({ id: data.user.id, display_name: displayName || email });
        setProfile({
          displayName: displayName || email,
          targetExamSlug: "rrb-ntpc-cbt-1",
          preferredLanguage: "bi",
          targetExamDate: ""
        });
      }
      notify("Account created! Check your email if confirmation is enabled.", "success");
      return { ok: true, user: data.user };
    } catch (err) {
      return { ok: false, error: err?.message || "Unable to complete sign up right now." };
    }
  }

  async function signOut() {
    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
      } else {
        logoutLocalAccount();
      }
    } catch {
      // Clear local session regardless of remote sign-out network errors
    }
    setUser(null);
    setIsAdmin(false);
    setProfile(
      readStorage(KEYS.GUEST_PROFILE, {
        displayName: "Guest Aspirant",
        targetExamSlug: "rrb-ntpc-cbt-1",
        preferredLanguage: "bi",
        targetExamDate: ""
      })
    );
    loadUserProgressIntoState(null, false);
    notify("Signed out.", "info");
  }

  function updateProfile(patch) {
    setProfile((prev) => ({ ...prev, ...patch }));
    if (patch.targetExamDate !== undefined && activeUid) {
      writeStorage(userScopedKey("railprep_exam_date_v1", activeUid), patch.targetExamDate);
    }
    if (isSupabaseConfigured && supabase && user) {
      supabase
        .from("profiles")
        .upsert({
          id: user.id,
          display_name: patch.displayName ?? profile.displayName,
          target_exam_slug: patch.targetExamSlug ?? profile.targetExamSlug,
          preferred_language: patch.preferredLanguage ?? profile.preferredLanguage
        })
        .then(({ error }) => {
          if (error) notify("Saved locally (cloud sync pending).", "info");
        })
        .catch(() => {});
    } else if (user?.isLocal) {
      updateLocalAccountProfile(user.id, patch);
    }
    notify("Profile updated.", "success");
  }

  // Admin Operations (protected by server-verified isAdmin when Supabase is connected;
  // also rejects signed-in student accounts in local mode)
  function canUseAdmin() {
    if (isSupabaseConfigured && !isAdmin) {
      notify("Access denied: Server-verified admin role required.", "error");
      return false;
    }
    if (!isSupabaseConfigured && user && !isAdmin) {
      notify("Access denied: Student accounts cannot access Admin Panel.", "error");
      return false;
    }
    return true;
  }

  function upsertQuestion(q) {
    if (!canUseAdmin()) return false;
    const item = { ...q, id: q.id?.trim() || `q_${Date.now()}` };
    const newStem = normalizeQuestionStem(item.question);
    const dupText = questions.find((x) => x.id !== item.id && normalizeQuestionStem(x.question) === newStem);
    if (dupText) {
      notify(`Duplicate question prevented (matches existing ID: ${dupText.id}).`, "error");
      return false;
    }
    setQuestions((prev) => {
      const idx = prev.findIndex((x) => x.id === item.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], ...item };
        return copy;
      }
      return [item, ...prev];
    });
    notify("Question saved & published to student bank.", "success");
    return true;
  }

  function deleteQuestion(questionId) {
    if (!canUseAdmin()) return false;
    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
    notify("Question deleted.", "info");
    return true;
  }

  function togglePublishQuestion(questionId) {
    if (!canUseAdmin()) return false;
    setQuestions((prev) =>
      prev.map((q) => (q.id === questionId ? { ...q, isPublished: q.isPublished === false } : q))
    );
    notify("Question publish status updated.", "info");
    return true;
  }

  function bulkImportQuestions(rows) {
    if (!canUseAdmin()) return 0;
    const merged = dedupeQuestions([...(rows || []), ...questions]);
    const addedCount = Math.max(0, merged.length - questions.length);
    setQuestions(merged);
    notify(
      addedCount > 0
        ? `Imported ${addedCount} unique validated question(s).`
        : "No new unique questions imported (duplicates skipped).",
      addedCount > 0 ? "success" : "info"
    );
    return addedCount;
  }

  function upsertExam(exam) {
    if (!canUseAdmin()) return false;
    setExams((prev) => {
      const exists = prev.some((e) => e.slug === exam.slug);
      return exists ? prev.map((e) => (e.slug === exam.slug ? exam : e)) : [...prev, exam];
    });
    notify("Exam category saved.", "success");
    return true;
  }

  function upsertSubject(subject) {
    if (!canUseAdmin()) return false;
    setSubjects((prev) => {
      const exists = prev.some((s) => s.slug === subject.slug);
      return exists ? prev.map((s) => (s.slug === subject.slug ? subject : s)) : [...prev, subject];
    });
    notify("Subject saved.", "success");
    return true;
  }

  function upsertTopic(topic) {
    if (!canUseAdmin()) return false;
    setTopics((prev) => {
      const exists = prev.some((t) => t.slug === topic.slug);
      return exists ? prev.map((t) => (t.slug === topic.slug ? topic : t)) : [...prev, topic];
    });
    notify("Topic saved.", "success");
    return true;
  }

  function upsertSet(practiceSet) {
    if (!canUseAdmin()) return false;
    setSets((prev) => {
      const exists = prev.some((s) => s.slug === practiceSet.slug);
      return exists ? prev.map((s) => (s.slug === practiceSet.slug ? practiceSet : s)) : [...prev, practiceSet];
    });
    notify("Practice / Mock set saved.", "success");
    return true;
  }

  function addPyqPaper(paper) {
    if (!canUseAdmin()) return false;
    setPyqPapers((prev) => [{ ...paper, id: paper.id || makeUuid(), createdAt: new Date().toISOString() }, ...prev]);
    notify("Verified previous-year paper added.", "success");
    return true;
  }

  function addVideoLesson(video) {
    if (!canUseAdmin()) return false;
    setVideos((prev) => [{ ...video, id: video.id || makeUuid(), createdAt: new Date().toISOString() }, ...prev]);
    notify("YouTube video lesson published.", "success");
    return true;
  }

  function deleteVideoLesson(videoId) {
    if (!canUseAdmin()) return false;
    setVideos((prev) => prev.filter((v) => v.id !== videoId));
    notify("Video lesson removed.", "info");
    return true;
  }

  function addAnnouncement(item) {
    if (!canUseAdmin()) return false;
    setAnnouncements((prev) => [{ ...item, id: makeUuid(), createdAt: new Date().toISOString() }, ...prev]);
    notify("Announcement published.", "success");
    return true;
  }

  function resolveReport(reportId, status = "resolved") {
    if (!canUseAdmin()) return false;
    setReports((prev) => prev.map((r) => (r.id === reportId ? { ...r, status } : r)));
    notify("Report status updated.", "info");
    return true;
  }

  function exportAsPdf(sheetPayload) {
    if (!sheetPayload) return;
    const prevTitle = document.title;
    setPrintSheet(sheetPayload);
    if (sheetPayload.filename) {
      document.title = sheetPayload.filename;
    }
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    setTimeout(() => {
      window.print();
      setTimeout(restore, 1500);
    }, 80);
  }

  const value = {
    darkMode,
    setDarkMode,
    lang,
    setLang,
    exams,
    subjects,
    topics,
    sets,
    questions,
    publishedQuestions,
    pyqPapers,
    videos,
    announcements,
    reports,
    user,
    isAdmin,
    authLoading,
    profile,
    isSupabaseConfigured,
    attempts: verifiedAttempts,
    bookmarks,
    revisions,
    wrongQuestionIds,
    drafts,
    dashboardStats,
    toast,
    notify,
    syncStatus,
    dataError,
    retryRemoteSync,
    printSheet,
    exportAsPdf,
    saveDraft,
    clearDraft,
    submitAttempt,
    toggleBookmark,
    isBookmarked,
    markRevised,
    reportQuestion,
    signIn,
    signUp,
    signOut,
    updateProfile,
    upsertQuestion,
    deleteQuestion,
    togglePublishQuestion,
    bulkImportQuestions,
    upsertExam,
    upsertSubject,
    upsertTopic,
    upsertSet,
    addPyqPaper,
    addVideoLesson,
    deleteVideoLesson,
    addAnnouncement,
    resolveReport
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
