/* =========================================================
   Attempt Persistence, Validation & Grading Service
   - Draft autosave & wall-clock timer recovery (localStorage)
   - Complete attempt history (append-only, deduplicated by attemptId)
   - Strict answer validation & server-ready grading contract
   ========================================================= */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RRBAttemptService = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var DRAFT_PREFIX = "rrb_draft_attempt_v1_set_";
  var LATEST_SUBMISSION_KEY = "rrb_latest_submission_v1";
  var LEGACY_LATEST_KEY = "rrb_latest_result";
  var HISTORY_KEY = "rrb_attempt_history_v1";
  var SET_HISTORY_KEY = "rrb_set_history";
  var MAX_HISTORY_ITEMS = 100;

  function getDefaultStorage() {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        return window.localStorage;
      }
    } catch (e) {
      return null;
    }
    return null;
  }

  function safeGetItem(storage, key) {
    if (!storage) return null;
    try {
      return storage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSetItem(storage, key, value) {
    if (!storage) return false;
    try {
      storage.setItem(key, value);
      return true;
    } catch (e) {
      return false;
    }
  }

  function safeRemoveItem(storage, key) {
    if (!storage) return false;
    try {
      storage.removeItem(key);
      return true;
    } catch (e) {
      return false;
    }
  }

  function generateAttemptId() {
    if (typeof crypto !== "undefined") {
      if (typeof crypto.randomUUID === "function") {
        return crypto.randomUUID();
      }
      if (typeof crypto.getRandomValues === "function") {
        var bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        bytes[6] = (bytes[6] & 0x0f) | 0x40;
        bytes[8] = (bytes[8] & 0x3f) | 0x80;
        var hex = [];
        for (var i = 0; i < bytes.length; i++) {
          hex.push((bytes[i] < 16 ? "0" : "") + bytes[i].toString(16));
        }
        return (
          hex.slice(0, 4).join("") + "-" +
          hex.slice(4, 6).join("") + "-" +
          hex.slice(6, 8).join("") + "-" +
          hex.slice(8, 10).join("") + "-" +
          hex.slice(10, 16).join("")
        );
      }
    }
    return "att_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
  }

  function isValidOptionIndex(val) {
    return val === null || val === undefined || (typeof val === "number" && Number.isInteger(val) && val >= 0 && val <= 3);
  }

  function getDraftKey(setId) {
    return DRAFT_PREFIX + String(setId);
  }

  function createFreshDraft(publicSet, nowMs) {
    var now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    var totalQ = publicSet.questions.length;
    var durationSec = Math.round(publicSet.durationMinutes * 60);
    var visited = new Array(totalQ).fill(false);
    visited[0] = true;

    return {
      version: 1,
      attemptId: generateAttemptId(),
      setId: publicSet.id,
      questionIds: publicSet.questions.map(function (q) { return String(q.id); }),
      answers: new Array(totalQ).fill(null),
      visited: visited,
      marked: new Array(totalQ).fill(false),
      currentIndex: 0,
      durationSec: durationSec,
      startedAt: now,
      expiresAt: now + durationSec * 1000,
      updatedAt: now
    };
  }

  function arraysEqual(a, b) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  function isValidDraftForSet(draft, publicSet) {
    if (!draft || typeof draft !== "object" || !publicSet || !Array.isArray(publicSet.questions)) {
      return false;
    }
    if (String(draft.setId) !== String(publicSet.id)) return false;
    if (typeof draft.attemptId !== "string" || !draft.attemptId.trim()) return false;

    var expectedIds = publicSet.questions.map(function (q) { return String(q.id); });
    if (!arraysEqual(draft.questionIds, expectedIds)) return false;

    var totalQ = expectedIds.length;
    if (!Array.isArray(draft.answers) || draft.answers.length !== totalQ) return false;
    if (!Array.isArray(draft.visited) || draft.visited.length !== totalQ) return false;
    if (!Array.isArray(draft.marked) || draft.marked.length !== totalQ) return false;

    for (var i = 0; i < totalQ; i++) {
      if (!isValidOptionIndex(draft.answers[i])) return false;
    }

    if (typeof draft.startedAt !== "number" || !Number.isFinite(draft.startedAt)) return false;
    if (typeof draft.expiresAt !== "number" || !Number.isFinite(draft.expiresAt)) return false;
    if (draft.expiresAt <= draft.startedAt) return false;

    return true;
  }

  function createOrRestoreDraft(publicSet, storageOpt, nowMs) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    var now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    var raw = safeGetItem(storage, getDraftKey(publicSet.id));

    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (isValidDraftForSet(parsed, publicSet)) {
          var totalQ = publicSet.questions.length;
          var idx = typeof parsed.currentIndex === "number" && Number.isInteger(parsed.currentIndex)
            ? Math.max(0, Math.min(totalQ - 1, parsed.currentIndex))
            : 0;
          parsed.currentIndex = idx;
          parsed.visited = parsed.visited.map(Boolean);
          parsed.marked = parsed.marked.map(Boolean);
          parsed.answers = parsed.answers.map(function (a) {
            return a === undefined ? null : a;
          });
          parsed.visited[idx] = true;

          var remainingSec = Math.max(0, Math.ceil((parsed.expiresAt - now) / 1000));
          return {
            draft: parsed,
            restored: true,
            expired: remainingSec <= 0,
            remainingSec: remainingSec
          };
        }
      } catch (e) {
        // Ignore corrupted draft JSON and start fresh
      }
    }

    var fresh = createFreshDraft(publicSet, now);
    saveDraft(fresh, storage);
    return {
      draft: fresh,
      restored: false,
      expired: false,
      remainingSec: fresh.durationSec
    };
  }

  function saveDraft(draft, storageOpt, nowMs) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    if (!draft || draft.setId === undefined) return false;
    draft.updatedAt = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    return safeSetItem(storage, getDraftKey(draft.setId), JSON.stringify(draft));
  }

  function clearDraft(setId, storageOpt) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    return safeRemoveItem(storage, getDraftKey(setId));
  }

  /**
   * Builds a submission payload containing ONLY attempt identity,
   * assigned question IDs, selected option indexes, and timestamps.
   * Never includes client-computed scores or answer keys.
   */
  function buildSubmissionPayload(draft, nowMs) {
    var now = typeof nowMs === "number" && Number.isFinite(nowMs) ? nowMs : Date.now();
    var elapsedSec = Math.max(0, Math.round((now - draft.startedAt) / 1000));
    var clampedTimeSec = Math.min(draft.durationSec, elapsedSec);

    var answerMap = {};
    for (var i = 0; i < draft.questionIds.length; i++) {
      answerMap[draft.questionIds[i]] = draft.answers[i] === undefined ? null : draft.answers[i];
    }

    return {
      version: 1,
      attemptId: draft.attemptId,
      setId: draft.setId,
      questionIds: draft.questionIds.slice(),
      answers: draft.answers.map(function (a) { return a === undefined ? null : a; }),
      answerMap: answerMap,
      startedAt: new Date(draft.startedAt).toISOString(),
      submittedAt: new Date(now).toISOString(),
      timeTakenSec: clampedTimeSec
    };
  }

  function persistSubmissionForResult(submission, storageOpt) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    var serialized = JSON.stringify(submission);
    var savedNew = safeSetItem(storage, LATEST_SUBMISSION_KEY, serialized);
    // Remove legacy unverified payload key if present so stale data isn't reused
    safeRemoveItem(storage, LEGACY_LATEST_KEY);
    return savedNew;
  }

  /**
   * Validates an ungraded submission against trusted question sets and
   * computes authoritative counts, negative marking (+1 / -1/3), and review items.
   * Ignores any tampered score/count fields if present in rawPayload.
   */
  function verifyAndGradeSubmission(rawPayload, trustedSets) {
    if (!rawPayload || typeof rawPayload !== "object") {
      return { ok: false, error: "Submission payload is missing or invalid." };
    }

    if (!trustedSets || typeof trustedSets !== "object") {
      return { ok: false, error: "Question bank is unavailable for verification." };
    }

    var setId = rawPayload.setId;
    var currentSet = trustedSets[setId];
    if (!currentSet || !Array.isArray(currentSet.questions) || currentSet.questions.length === 0) {
      return { ok: false, error: "Invalid or unknown practice set in submission." };
    }

    var questions = currentSet.questions;
    var totalQ = questions.length;
    var assignedIdSet = new Set();
    var assignedIds = questions.map(function (q) {
      var idStr = String(q.id);
      assignedIdSet.add(idStr);
      return idStr;
    });

    // Validate assigned questionIds if supplied
    if (rawPayload.questionIds !== undefined) {
      if (!Array.isArray(rawPayload.questionIds) || rawPayload.questionIds.length !== totalQ) {
        return { ok: false, error: "Submitted question list does not match the questions assigned to this attempt." };
      }
      var seenSubmittedQIds = new Set();
      for (var qIdx = 0; qIdx < rawPayload.questionIds.length; qIdx++) {
        var submittedQId = String(rawPayload.questionIds[qIdx]);
        if (!assignedIdSet.has(submittedQId) || seenSubmittedQIds.has(submittedQId)) {
          return { ok: false, error: "Submitted question IDs do not match this attempt." };
        }
        seenSubmittedQIds.add(submittedQId);
      }
    }

    var hasAnswerMap = rawPayload.answerMap && typeof rawPayload.answerMap === "object" && !Array.isArray(rawPayload.answerMap);
    var hasAnswersArr = Array.isArray(rawPayload.answers);

    if (!hasAnswerMap && !hasAnswersArr) {
      return { ok: false, error: "No valid answer list found in submission." };
    }

    if (hasAnswerMap) {
      var mapKeys = Object.keys(rawPayload.answerMap);
      for (var k = 0; k < mapKeys.length; k++) {
        if (!assignedIdSet.has(mapKeys[k])) {
          return { ok: false, error: "Answer submitted for a question not assigned to this attempt (" + mapKeys[k] + ")." };
        }
      }
    }

    if (hasAnswersArr && rawPayload.answers.length !== totalQ) {
      return { ok: false, error: "Submitted answer count (" + rawPayload.answers.length + ") does not match set length (" + totalQ + ")." };
    }

    var normalizedAnswers = [];
    var normalizedAnswerMap = {};
    var correct = 0;
    var wrong = 0;
    var skipped = 0;
    var sectionStats = {};
    var reviewItems = [];

    for (var i = 0; i < totalQ; i++) {
      var q = questions[i];
      var qId = String(q.id);
      var ua = hasAnswerMap ? rawPayload.answerMap[qId] : rawPayload.answers[i];
      if (ua === undefined) ua = null;

      if (!isValidOptionIndex(ua)) {
        return { ok: false, error: "Invalid option selection for question " + qId + "." };
      }

      normalizedAnswers.push(ua);
      normalizedAnswerMap[qId] = ua;

      if (!sectionStats[q.subject]) {
        sectionStats[q.subject] = { total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 };
      }
      var sec = sectionStats[q.subject];
      sec.total += 1;

      var status = "skipped";
      if (ua === null) {
        skipped += 1;
        sec.skipped += 1;
      } else if (ua === q.answer) {
        correct += 1;
        sec.correct += 1;
        sec.score += 1;
        status = "correct";
      } else {
        wrong += 1;
        sec.wrong += 1;
        sec.score -= 1 / 3;
        status = "wrong";
      }

      reviewItems.push({
        index: i + 1,
        question: q,
        userAnswer: ua,
        status: status
      });
    }

    var rawScore = correct - wrong / 3;
    var formattedScore = rawScore.toFixed(2).replace(/\.00$/, "");
    var attempted = correct + wrong;
    var accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : "0.0";

    var maxDurationSec = Math.round((currentSet.durationMinutes || 0) * 60);
    var parsedTime = parseInt(rawPayload.timeTakenSec || 0, 10);
    if (!Number.isFinite(parsedTime) || parsedTime < 0) parsedTime = 0;
    if (maxDurationSec > 0 && parsedTime > maxDurationSec) parsedTime = maxDurationSec;

    var attemptId = typeof rawPayload.attemptId === "string" && rawPayload.attemptId.trim()
      ? rawPayload.attemptId.trim()
      : generateAttemptId();

    var submittedAt = typeof rawPayload.submittedAt === "string" && !isNaN(Date.parse(rawPayload.submittedAt))
      ? rawPayload.submittedAt
      : new Date().toISOString();

    return {
      ok: true,
      result: {
        attemptId: attemptId,
        setId: currentSet.id,
        setTitle: currentSet.title,
        totalQuestions: totalQ,
        correct: correct,
        wrong: wrong,
        skipped: skipped,
        rawScore: rawScore,
        formattedScore: formattedScore,
        accuracy: accuracy,
        timeTakenSec: parsedTime,
        submittedAt: submittedAt,
        sectionStats: sectionStats,
        reviewItems: reviewItems,
        submission: {
          version: 1,
          attemptId: attemptId,
          setId: currentSet.id,
          questionIds: assignedIds,
          answers: normalizedAnswers,
          answerMap: normalizedAnswerMap,
          startedAt: rawPayload.startedAt || submittedAt,
          submittedAt: submittedAt,
          timeTakenSec: parsedTime
        }
      }
    };
  }

  function readStoredSubmissions(storageOpt) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    var raw = safeGetItem(storage, HISTORY_KEY);
    if (!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  /**
   * Saves the ungraded submission snapshot in complete history (deduplicated by attemptId)
   * and updates `rrb_set_history` summary badges.
   * Note: Stored history keeps the raw submission; scores are always recomputed
   * via verifyAndGradeSubmission() when read so localStorage score edits have no effect.
   */
  function recordAttemptInHistory(gradedResult, storageOpt) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    if (!gradedResult || !gradedResult.submission) return [];

    var list = readStoredSubmissions(storage);
    var sub = gradedResult.submission;
    var existingIdx = -1;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].attemptId === sub.attemptId) {
        existingIdx = i;
        break;
      }
    }

    if (existingIdx >= 0) {
      list[existingIdx] = sub;
    } else {
      list.unshift(sub);
    }

    if (list.length > MAX_HISTORY_ITEMS) {
      list = list.slice(0, MAX_HISTORY_ITEMS);
    }

    safeSetItem(storage, HISTORY_KEY, JSON.stringify(list));

    // Keep per-set latest badge summary synced for index.html
    try {
      var badgeRaw = safeGetItem(storage, SET_HISTORY_KEY);
      var badges = badgeRaw ? JSON.parse(badgeRaw) : {};
      if (!badges || typeof badges !== "object" || Array.isArray(badges)) badges = {};
      badges[String(gradedResult.setId)] = {
        score: gradedResult.formattedScore,
        total: gradedResult.totalQuestions,
        accuracy: gradedResult.accuracy,
        attemptId: gradedResult.attemptId,
        submittedAt: gradedResult.submittedAt
      };
      safeSetItem(storage, SET_HISTORY_KEY, JSON.stringify(badges));
    } catch (e) {
      // Ignore badge storage error
    }

    return list;
  }

  /**
   * Returns all valid stored attempts with freshly computed scores from trustedSets.
   */
  function getVerifiedAttemptHistory(trustedSets, storageOpt) {
    var submissions = readStoredSubmissions(storageOpt);
    var verified = [];
    for (var i = 0; i < submissions.length; i++) {
      var res = verifyAndGradeSubmission(submissions[i], trustedSets);
      if (res.ok) {
        verified.push(res.result);
      }
    }
    return verified;
  }

  function findAttemptInHistory(attemptId, trustedSets, storageOpt) {
    if (!attemptId) return null;
    var submissions = readStoredSubmissions(storageOpt);
    for (var i = 0; i < submissions.length; i++) {
      if (submissions[i] && submissions[i].attemptId === attemptId) {
        return verifyAndGradeSubmission(submissions[i], trustedSets);
      }
    }
    return null;
  }

  function readLatestSubmission(storageOpt) {
    var storage = storageOpt !== undefined ? storageOpt : getDefaultStorage();
    var raw = safeGetItem(storage, LATEST_SUBMISSION_KEY) || safeGetItem(storage, LEGACY_LATEST_KEY);
    if (raw) {
      try {
        return JSON.parse(raw);
      } catch (e) {
        return null;
      }
    }
    var list = readStoredSubmissions(storage);
    return list.length > 0 ? list[0] : null;
  }

  return {
    DRAFT_PREFIX: DRAFT_PREFIX,
    LATEST_SUBMISSION_KEY: LATEST_SUBMISSION_KEY,
    HISTORY_KEY: HISTORY_KEY,
    SET_HISTORY_KEY: SET_HISTORY_KEY,
    generateAttemptId: generateAttemptId,
    isValidOptionIndex: isValidOptionIndex,
    createOrRestoreDraft: createOrRestoreDraft,
    createFreshDraft: createFreshDraft,
    saveDraft: saveDraft,
    clearDraft: clearDraft,
    buildSubmissionPayload: buildSubmissionPayload,
    persistSubmissionForResult: persistSubmissionForResult,
    verifyAndGradeSubmission: verifyAndGradeSubmission,
    recordAttemptInHistory: recordAttemptInHistory,
    getVerifiedAttemptHistory: getVerifiedAttemptHistory,
    findAttemptInHistory: findAttemptInHistory,
    readLatestSubmission: readLatestSubmission
  };
});
