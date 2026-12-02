/* =========================================================
   Question Bank Validator & Public Sanitizer
   Validates IDs, 4 options, answer indexes (0..3), duplicates,
   and UTF-8 text fields across all practice sets.
   ========================================================= */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.RRBValidator = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function isNonEmptyString(val) {
    return typeof val === "string" && val.trim().length > 0;
  }

  function validateQuestion(q, seenIds, setKey, index) {
    var errors = [];
    var loc = "Set " + setKey + " question[" + index + "]";

    if (!q || typeof q !== "object") {
      errors.push(loc + ": question entry must be an object.");
      return errors;
    }

    if (!isNonEmptyString(q.id)) {
      errors.push(loc + ": missing or invalid question id.");
    } else {
      var trimmedId = q.id.trim();
      loc = "Set " + setKey + " (" + trimmedId + ")";
      if (seenIds.has(trimmedId)) {
        errors.push(loc + ": duplicate question id \"" + trimmedId + "\".");
      } else {
        seenIds.add(trimmedId);
      }
    }

    if (!isNonEmptyString(q.subject)) {
      errors.push(loc + ": missing or empty subject.");
    }

    if (!isNonEmptyString(q.question)) {
      errors.push(loc + ": missing or empty question text.");
    }

    if (!Array.isArray(q.options) || q.options.length !== 4) {
      errors.push(loc + ": must have exactly 4 options.");
    } else {
      for (var i = 0; i < 4; i++) {
        if (!isNonEmptyString(q.options[i])) {
          errors.push(loc + ": option[" + i + "] must be a non-empty string.");
        }
      }
    }

    if (typeof q.answer !== "number" || !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) {
      errors.push(loc + ": answer index must be an integer between 0 and 3.");
    }

    if (!isNonEmptyString(q.explanation)) {
      errors.push(loc + ": missing or empty explanation.");
    }

    return errors;
  }

  function validateQuestionBank(sets) {
    var errors = [];
    var seenIds = new Set();
    var duplicateIds = [];
    var totalQuestions = 0;
    var setKeys = [];

    if (!sets || typeof sets !== "object" || Array.isArray(sets)) {
      return {
        valid: false,
        setCount: 0,
        totalQuestions: 0,
        errors: ["Question bank is missing or not an object."],
        duplicateIds: []
      };
    }

    setKeys = Object.keys(sets);
    if (setKeys.length === 0) {
      return {
        valid: false,
        setCount: 0,
        totalQuestions: 0,
        errors: ["Question bank contains no practice sets."],
        duplicateIds: []
      };
    }

    setKeys.forEach(function (key) {
      var s = sets[key];
      if (!s || typeof s !== "object") {
        errors.push("Set " + key + ": invalid set object.");
        return;
      }
      if (s.id === undefined || s.id === null || String(s.id).trim() === "") {
        errors.push("Set " + key + ": missing set id.");
      }
      if (!isNonEmptyString(s.title)) {
        errors.push("Set " + key + ": missing set title.");
      }
      if (typeof s.durationMinutes !== "number" || !Number.isFinite(s.durationMinutes) || s.durationMinutes <= 0) {
        errors.push("Set " + key + ": durationMinutes must be a positive number.");
      }
      if (!Array.isArray(s.questions) || s.questions.length === 0) {
        errors.push("Set " + key + ": questions must be a non-empty array.");
        return;
      }

      s.questions.forEach(function (q, idx) {
        totalQuestions += 1;
        var beforeSize = seenIds.size;
        var qErrors = validateQuestion(q, seenIds, key, idx);
        if (q && isNonEmptyString(q.id) && seenIds.size === beforeSize) {
          var dupId = q.id.trim();
          if (duplicateIds.indexOf(dupId) === -1) {
            duplicateIds.push(dupId);
          }
        }
        for (var e = 0; e < qErrors.length; e++) {
          errors.push(qErrors[e]);
        }
      });
    });

    return {
      valid: errors.length === 0,
      setCount: setKeys.length,
      totalQuestions: totalQuestions,
      uniqueQuestions: seenIds.size,
      duplicateIds: duplicateIds,
      errors: errors
    };
  }

  /**
   * Produces a public copy of a practice set for test-taking without
   * exposing `answer` or `explanation` in quiz state.
   */
  function sanitizeSetForTest(setObj) {
    if (!setObj || typeof setObj !== "object" || !Array.isArray(setObj.questions)) {
      return null;
    }
    return {
      id: setObj.id,
      title: String(setObj.title || ""),
      subtitle: String(setObj.subtitle || ""),
      durationMinutes: Number(setObj.durationMinutes),
      description: String(setObj.description || ""),
      questions: setObj.questions.map(function (q) {
        return {
          id: String(q.id),
          subject: String(q.subject),
          question: String(q.question),
          options: Array.isArray(q.options) ? q.options.slice(0, 4).map(String) : []
        };
      })
    };
  }

  /**
   * Removes answer and explanation properties from in-memory global sets
   * during an active test session so quiz scripts cannot read them.
   */
  function stripSensitiveFieldsInPlace(sets) {
    if (!sets || typeof sets !== "object") return;
    Object.keys(sets).forEach(function (key) {
      var s = sets[key];
      if (!s || !Array.isArray(s.questions)) return;
      s.questions.forEach(function (q) {
        if (q && typeof q === "object") {
          delete q.answer;
          delete q.explanation;
        }
      });
    });
  }

  return {
    validateQuestion: validateQuestion,
    validateQuestionBank: validateQuestionBank,
    sanitizeSetForTest: sanitizeSetForTest,
    stripSensitiveFieldsInPlace: stripSensitiveFieldsInPlace
  };
});
