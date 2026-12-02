"use strict";

var assert = require("assert");
var fs = require("fs");
var path = require("path");
var vm = require("vm");

var ROOT = path.resolve(__dirname, "..");

function loadQuestions() {
  var code = fs.readFileSync(path.join(ROOT, "js", "questions.js"), "utf8");
  var ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.RRB_PRACTICE_SETS;
}

var validator = require(path.join(ROOT, "js", "validator.js"));
var attemptService = require(path.join(ROOT, "js", "attempt-service.js"));

function createMemoryStorage() {
  var map = Object.create(null);
  return {
    getItem: function (k) {
      return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null;
    },
    setItem: function (k, v) {
      map[k] = String(v);
    },
    removeItem: function (k) {
      delete map[k];
    }
  };
}

var passed = 0;
function test(name, fn) {
  try {
    fn();
    passed++;
    console.log("PASS:", name);
  } catch (err) {
    console.error("FAIL:", name);
    console.error(err);
    process.exitCode = 1;
  }
}

test("1. All 75 existing questions pass validator with UTF-8 Hindi text intact", function () {
  var sets = loadQuestions();
  var res = validator.validateQuestionBank(sets);
  assert.strictEqual(res.valid, true, "Expected valid bank, got: " + res.errors.join("; "));
  assert.strictEqual(res.setCount, 3);
  assert.strictEqual(res.totalQuestions, 75);
  assert.strictEqual(res.uniqueQuestions, 75);
  assert.deepStrictEqual(res.duplicateIds, []);
  assert.ok(sets[1].questions[0].question.indexOf("यदि किसी संख्या") !== -1, "Hindi UTF-8 preserved");
});

test("2. Validator detects duplicate IDs, bad option counts, and bad answer indexes", function () {
  var badSets = {
    1: {
      id: 1,
      title: "Bad Set",
      durationMinutes: 10,
      questions: [
        { id: "q1", subject: "Maths", question: "Q1", options: ["A", "B", "C", "D"], answer: 0, explanation: "E1" },
        { id: "q1", subject: "Maths", question: "Q2", options: ["A", "B", "C"], answer: 4, explanation: "E2" }
      ]
    }
  };
  var res = validator.validateQuestionBank(badSets);
  assert.strictEqual(res.valid, false);
  assert.deepStrictEqual(res.duplicateIds, ["q1"]);
  assert.ok(res.errors.some(function (e) { return e.indexOf("duplicate question id") !== -1; }));
  assert.ok(res.errors.some(function (e) { return e.indexOf("exactly 4 options") !== -1; }));
  assert.ok(res.errors.some(function (e) { return e.indexOf("between 0 and 3") !== -1; }));
});

test("3. sanitizeSetForTest and stripSensitiveFieldsInPlace remove answers and explanations", function () {
  var sets = loadQuestions();
  var pub = validator.sanitizeSetForTest(sets[1]);
  assert.strictEqual(pub.questions.length, 15);
  assert.strictEqual("answer" in pub.questions[0], false);
  assert.strictEqual("explanation" in pub.questions[0], false);

  validator.stripSensitiveFieldsInPlace(sets);
  Object.keys(sets).forEach(function (k) {
    sets[k].questions.forEach(function (q) {
      assert.strictEqual("answer" in q, false);
      assert.strictEqual("explanation" in q, false);
    });
  });
});

test("4. Draft autosave restores answers, visited, marked, currentIndex, and remaining time after refresh", function () {
  var sets = loadQuestions();
  var pub = validator.sanitizeSetForTest(sets[1]);
  var storage = createMemoryStorage();
  var t0 = 1700000000000;

  var initial = attemptService.createOrRestoreDraft(pub, storage, t0);
  assert.strictEqual(initial.restored, false);
  assert.strictEqual(initial.expired, false);
  assert.strictEqual(initial.remainingSec, 900);

  initial.draft.answers[0] = 1;
  initial.draft.answers[4] = 2;
  initial.draft.visited[1] = true;
  initial.draft.visited[4] = true;
  initial.draft.marked[4] = true;
  initial.draft.currentIndex = 4;
  attemptService.saveDraft(initial.draft, storage, t0 + 10000);

  // Simulate page refresh 120 seconds later
  var restored = attemptService.createOrRestoreDraft(pub, storage, t0 + 120000);
  assert.strictEqual(restored.restored, true);
  assert.strictEqual(restored.expired, false);
  assert.strictEqual(restored.remainingSec, 780);
  assert.strictEqual(restored.draft.attemptId, initial.draft.attemptId);
  assert.strictEqual(restored.draft.answers[0], 1);
  assert.strictEqual(restored.draft.answers[4], 2);
  assert.strictEqual(restored.draft.visited[1], true);
  assert.strictEqual(restored.draft.marked[4], true);
  assert.strictEqual(restored.draft.currentIndex, 4);

  // Simulate expiry after full duration
  var expired = attemptService.createOrRestoreDraft(pub, storage, t0 + 950000);
  assert.strictEqual(expired.restored, true);
  assert.strictEqual(expired.expired, true);
  assert.strictEqual(expired.remainingSec, 0);
});

test("5. Submission omits scores, validates assigned questions, rejects tampering, and computes -1/3 accurately", function () {
  var sets = loadQuestions();
  var pub = validator.sanitizeSetForTest(sets[1]);
  var storage = createMemoryStorage();
  var t0 = 1700000000000;

  var state = attemptService.createOrRestoreDraft(pub, storage, t0);
  // Set 1: first 3 correct, next 3 wrong, rest skipped -> 3 - 3*(1/3) = 2
  state.draft.answers[0] = sets[1].questions[0].answer;
  state.draft.answers[1] = sets[1].questions[1].answer;
  state.draft.answers[2] = sets[1].questions[2].answer;
  state.draft.answers[3] = (sets[1].questions[3].answer + 1) % 4;
  state.draft.answers[4] = (sets[1].questions[4].answer + 1) % 4;
  state.draft.answers[5] = (sets[1].questions[5].answer + 1) % 4;

  var submission = attemptService.buildSubmissionPayload(state.draft, t0 + 95000);
  assert.strictEqual("score" in submission, false);
  assert.strictEqual("correct" in submission, false);

  // Inject tampered score into submission to prove grading ignores client marks
  submission.score = 15;
  submission.correct = 15;
  submission.timeTakenSec = 999999; // Should clamp to 900

  var graded = attemptService.verifyAndGradeSubmission(submission, sets);
  assert.strictEqual(graded.ok, true);
  assert.strictEqual(graded.result.correct, 3);
  assert.strictEqual(graded.result.wrong, 3);
  assert.strictEqual(graded.result.skipped, 9);
  assert.strictEqual(graded.result.formattedScore, "2");
  assert.strictEqual(graded.result.accuracy, "50.0");
  assert.strictEqual(graded.result.timeTakenSec, 900);

  // Reject tampered answer index
  var badOpt = JSON.parse(JSON.stringify(submission));
  badOpt.answerMap.s1q1 = 99;
  assert.strictEqual(attemptService.verifyAndGradeSubmission(badOpt, sets).ok, false);

  // Reject answer for unassigned question ID
  var wrongQ = JSON.parse(JSON.stringify(submission));
  wrongQ.answerMap.s2q1 = 1;
  assert.strictEqual(attemptService.verifyAndGradeSubmission(wrongQ, sets).ok, false);
});

test("6. Complete test history saves multiple attempts separately, deduplicates refreshes, and resists score edits", function () {
  var sets = loadQuestions();
  var storage = createMemoryStorage();

  var sub1 = {
    attemptId: "attempt-1",
    setId: 1,
    questionIds: sets[1].questions.map(function (q) { return q.id; }),
    answers: sets[1].questions.map(function (q, i) { return i === 0 ? q.answer : null; }),
    timeTakenSec: 60,
    submittedAt: "2026-11-30T09:00:00.000Z"
  };
  var sub2 = {
    attemptId: "attempt-2",
    setId: 2,
    questionIds: sets[2].questions.map(function (q) { return q.id; }),
    answers: sets[2].questions.map(function (q, i) { return i < 2 ? q.answer : null; }),
    timeTakenSec: 120,
    submittedAt: "2026-11-30T09:10:00.000Z"
  };

  var g1 = attemptService.verifyAndGradeSubmission(sub1, sets);
  var g2 = attemptService.verifyAndGradeSubmission(sub2, sets);
  attemptService.recordAttemptInHistory(g1.result, storage);
  attemptService.recordAttemptInHistory(g1.result, storage); // duplicate refresh
  attemptService.recordAttemptInHistory(g2.result, storage);

  // Tamper stored history JSON with a fake score field
  var rawHist = JSON.parse(storage.getItem(attemptService.HISTORY_KEY));
  assert.strictEqual(rawHist.length, 2);
  rawHist[0].score = 999;
  storage.setItem(attemptService.HISTORY_KEY, JSON.stringify(rawHist));

  var verifiedHist = attemptService.getVerifiedAttemptHistory(sets, storage);
  assert.strictEqual(verifiedHist.length, 2);
  assert.strictEqual(verifiedHist[0].attemptId, "attempt-2");
  assert.strictEqual(verifiedHist[0].formattedScore, "2");
  assert.strictEqual(verifiedHist[1].attemptId, "attempt-1");
  assert.strictEqual(verifiedHist[1].formattedScore, "1");
});

test("7. All HTML pages exist, declare UTF-8, and have non-empty brand image alt attributes", function () {
  ["index.html", "test.html", "result.html", "about-exam.html", "contact.html"].forEach(function (file) {
    var html = fs.readFileSync(path.join(ROOT, file), "utf8");
    assert.ok(html.indexOf('<meta charset="UTF-8">') !== -1, file + " has UTF-8 meta");
    assert.ok(html.indexOf('alt="RRB Practice Set"') !== -1, file + " has descriptive brand logo alt");
    assert.strictEqual(html.indexOf("onclick="), -1, file + " has no inline onclick");
  });
});

function createMiniDOM(initialIds) {
  var elements = Object.create(null);
  function makeClassList() {
    var set = new Set();
    return {
      add: function (c) { set.add(c); },
      remove: function (c) { set.delete(c); },
      toggle: function (c, force) {
        if (force === undefined) {
          if (set.has(c)) { set.delete(c); return false; }
          set.add(c); return true;
        }
        if (force) set.add(c); else set.delete(c);
        return Boolean(force);
      },
      contains: function (c) { return set.has(c); }
    };
  }
  function makeEl(tag, id) {
    var el = {
      tagName: (tag || "div").toUpperCase(),
      id: id || "",
      children: [],
      dataset: {},
      style: {},
      attributes: Object.create(null),
      listeners: Object.create(null),
      classList: makeClassList(),
      _text: "",
      _html: "",
      set className(v) {
        var self = this;
        this.classList = makeClassList();
        String(v || "").split(/\s+/).filter(Boolean).forEach(function (c) { self.classList.add(c); });
      },
      get textContent() { return this._text; },
      set textContent(v) { this._text = String(v); },
      get innerHTML() { return this._html; },
      set innerHTML(v) { this._html = String(v); if (v === "") this.children = []; },
      setAttribute: function (k, v) { this.attributes[k] = String(v); },
      getAttribute: function (k) { return Object.prototype.hasOwnProperty.call(this.attributes, k) ? this.attributes[k] : null; },
      removeAttribute: function (k) { delete this.attributes[k]; },
      appendChild: function (child) { child.parentNode = this; this.children.push(child); return child; },
      addEventListener: function (evt, fn) {
        if (!this.listeners[evt]) this.listeners[evt] = [];
        this.listeners[evt].push(fn);
      },
      dispatchEvent: function (evt) {
        evt.target = evt.target || this;
        var list = this.listeners[evt.type] || [];
        list.forEach(function (fn) { fn(evt); });
      },
      querySelectorAll: function (sel) {
        var attrMatch = sel.match(/^\[([^\]]+)\]$/);
        if (!attrMatch) return [];
        var attrName = attrMatch[1];
        var found = [];
        function walk(node) {
          (node.children || []).forEach(function (c) {
            if (c.getAttribute && c.getAttribute(attrName) !== null) found.push(c);
            walk(c);
          });
        }
        walk(this);
        return found;
      },
      querySelector: function (sel) { return this.querySelectorAll(sel)[0] || null; },
      contains: function (node) {
        if (node === this) return true;
        return this.children.some(function (c) { return c.contains && c.contains(node); });
      },
      closest: function (sel) {
        var m = sel.match(/^\[([^\]]+)\]$/);
        if (!m) return null;
        var cur = this;
        while (cur) {
          if (cur.getAttribute && cur.getAttribute(m[1]) !== null) return cur;
          cur = cur.parentNode;
        }
        return null;
      },
      focus: function () {}
    };
    if (id) elements[id] = el;
    return el;
  }

  initialIds.forEach(function (id) { makeEl("div", id); });
  var doc = {
    readyState: "complete",
    listeners: Object.create(null),
    getElementById: function (id) { return elements[id] || null; },
    createElement: function (tag) { return makeEl(tag, ""); },
    createTextNode: function (t) { return { textContent: String(t) }; },
    querySelectorAll: function () { return []; },
    querySelector: function () { return null; },
    addEventListener: function (evt, fn) {
      if (!this.listeners[evt]) this.listeners[evt] = [];
      this.listeners[evt].push(fn);
    }
  };
  return { doc: doc, elements: elements };
}

test("8. test.js handles invalid ?set=99 cleanly without crashing or loading Set 1", function () {
  var sets = loadQuestions();
  var dom = createMiniDOM([
    "testStateBanner", "testStatusLive", "testWorkspace", "testSetTitle", "testSetSub",
    "testTimer", "qNumber", "qSubject", "qText", "optionsList", "questionPalette",
    "prevBtn", "nextBtn", "clearBtn", "markBtn", "submitOpenBtn", "sidebarSubmitBtn",
    "submitModal", "modalSummary", "cancelSubmitBtn", "confirmSubmitBtn"
  ]);
  var win = {
    RRB_PRACTICE_SETS: sets,
    RRBValidator: validator,
    RRBAttemptService: attemptService,
    location: { search: "?set=99", href: "test.html?set=99" },
    addEventListener: function () {},
    confirm: function () { return true; }
  };
  var ctx = {
    window: win,
    document: dom.doc,
    URLSearchParams: URLSearchParams,
    setInterval: function () { return 1; },
    clearInterval: function () {}
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "test.js"), "utf8"), ctx);
  assert.strictEqual(dom.elements.testWorkspace.style.display, "none");
  assert.strictEqual(dom.elements.testStateBanner.style.display, "flex");
  assert.ok(dom.elements.testStateBanner.children[0].textContent.indexOf('Invalid practice set "99"') !== -1);
});

test("9. test.js strips answers in memory, saves progress on option click, and submits without score", function () {
  var sets = loadQuestions();
  var storage = createMemoryStorage();
  var dom = createMiniDOM([
    "testStateBanner", "testStatusLive", "testWorkspace", "testSetTitle", "testSetSub",
    "testTimer", "qNumber", "qSubject", "qText", "optionsList", "questionPalette",
    "prevBtn", "nextBtn", "clearBtn", "markBtn", "submitOpenBtn", "sidebarSubmitBtn",
    "submitModal", "modalSummary", "cancelSubmitBtn", "confirmSubmitBtn"
  ]);
  var win = {
    RRB_PRACTICE_SETS: sets,
    RRBValidator: validator,
    RRBAttemptService: {
      createOrRestoreDraft: function (s) { return attemptService.createOrRestoreDraft(s, storage); },
      saveDraft: function (d) { return attemptService.saveDraft(d, storage); },
      clearDraft: function (id) { return attemptService.clearDraft(id, storage); },
      buildSubmissionPayload: attemptService.buildSubmissionPayload,
      persistSubmissionForResult: function (sub) { return attemptService.persistSubmissionForResult(sub, storage); }
    },
    localStorage: storage,
    location: { search: "?set=1", href: "test.html?set=1" },
    addEventListener: function () {},
    confirm: function () { return true; }
  };
  var timers = [];
  var ctx = {
    window: win,
    document: dom.doc,
    URLSearchParams: URLSearchParams,
    setInterval: function (fn) { timers.push(fn); return timers.length; },
    clearInterval: function () {}
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "test.js"), "utf8"), ctx);

  // Sensitive fields stripped from global sets during active test
  assert.strictEqual("answer" in sets[1].questions[0], false);
  assert.strictEqual("explanation" in sets[1].questions[0], false);

  // Select option B (index 1) on question 1
  var optBtn = dom.elements.optionsList.children[1];
  dom.elements.optionsList.dispatchEvent({ type: "click", target: optBtn });

  var draftRaw = JSON.parse(storage.getItem(attemptService.DRAFT_PREFIX + "1"));
  assert.strictEqual(draftRaw.answers[0], 1);

  // Submit via confirmSubmitBtn
  dom.elements.confirmSubmitBtn.dispatchEvent({ type: "click", target: dom.elements.confirmSubmitBtn });
  assert.strictEqual(storage.getItem(attemptService.DRAFT_PREFIX + "1"), null, "Draft cleared on submit");
  var latestSub = JSON.parse(storage.getItem(attemptService.LATEST_SUBMISSION_KEY));
  assert.strictEqual(latestSub.answers[0], 1);
  assert.strictEqual("score" in latestSub, false);
  assert.ok(win.location.href.indexOf("result.html?attempt=") === 0);
});

test("10. result.js rejects tampered answers and renders verified score + history cleanly", function () {
  var sets = loadQuestions();
  var storage = createMemoryStorage();
  var badSub = {
    attemptId: "bad-1",
    setId: 1,
    questionIds: sets[1].questions.map(function (q) { return q.id; }),
    answers: sets[1].questions.map(function () { return 99; }),
    timeTakenSec: 20,
    submittedAt: "2026-11-30T09:00:00.000Z"
  };
  storage.setItem(attemptService.LATEST_SUBMISSION_KEY, JSON.stringify(badSub));

  var dom = createMiniDOM([
    "resultRoot", "resultEmpty", "resultError", "historySection", "attemptHistoryList",
    "resSetTitle", "resScoreBig", "resNegNote", "statCorrect", "statWrong",
    "statSkipped", "statAccuracy", "statTime", "retakeBtn", "nextSetBtn",
    "sectionTableBody", "answerKeyList"
  ]);
  var win = {
    RRB_PRACTICE_SETS: sets,
    RRBValidator: validator,
    RRBAttemptService: {
      findAttemptInHistory: function (id, s) { return attemptService.findAttemptInHistory(id, s, storage); },
      readLatestSubmission: function () { return attemptService.readLatestSubmission(storage); },
      verifyAndGradeSubmission: attemptService.verifyAndGradeSubmission,
      recordAttemptInHistory: function (r) { return attemptService.recordAttemptInHistory(r, storage); },
      getVerifiedAttemptHistory: function (s) { return attemptService.getVerifiedAttemptHistory(s, storage); }
    },
    location: { search: "", hash: "" }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "result.js"), "utf8"), {
    window: win,
    document: dom.doc,
    URLSearchParams: URLSearchParams
  });

  assert.strictEqual(dom.elements.resultRoot.style.display, "none");
  assert.strictEqual(dom.elements.resultError.style.display, "flex");
  assert.ok(dom.elements.resultError.children[0].textContent.indexOf("Invalid option selection") !== -1);
});

test("11. result.js renders verified score + complete history, and common.js mobile nav toggles cleanly", function () {
  var sets = loadQuestions();
  var storage = createMemoryStorage();
  var validSub = {
    attemptId: "valid-att-1",
    setId: 1,
    questionIds: sets[1].questions.map(function (q) { return q.id; }),
    answers: sets[1].questions.map(function (q, idx) { return idx === 0 ? q.answer : null; }),
    timeTakenSec: 45,
    submittedAt: "2026-11-30T09:15:00.000Z"
  };
  storage.setItem(attemptService.LATEST_SUBMISSION_KEY, JSON.stringify(validSub));

  var dom = createMiniDOM([
    "resultRoot", "resultEmpty", "resultError", "historySection", "attemptHistoryList",
    "resSetTitle", "resScoreBig", "resNegNote", "statCorrect", "statWrong",
    "statSkipped", "statAccuracy", "statTime", "retakeBtn", "nextSetBtn",
    "sectionTableBody", "answerKeyList"
  ]);
  var win = {
    RRB_PRACTICE_SETS: sets,
    RRBValidator: validator,
    RRBAttemptService: {
      findAttemptInHistory: function (id, s) { return attemptService.findAttemptInHistory(id, s, storage); },
      readLatestSubmission: function () { return attemptService.readLatestSubmission(storage); },
      verifyAndGradeSubmission: attemptService.verifyAndGradeSubmission,
      recordAttemptInHistory: function (r) { return attemptService.recordAttemptInHistory(r, storage); },
      getVerifiedAttemptHistory: function (s) { return attemptService.getVerifiedAttemptHistory(s, storage); }
    },
    location: { search: "", hash: "" }
  };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "result.js"), "utf8"), {
    window: win,
    document: dom.doc,
    URLSearchParams: URLSearchParams
  });

  assert.strictEqual(dom.elements.resScoreBig.textContent, "1 / 15");
  assert.strictEqual(dom.elements.statCorrect.textContent, "1");
  assert.strictEqual(dom.elements.statSkipped.textContent, "14");
  assert.strictEqual(dom.elements.historySection.style.display, "block");
  assert.strictEqual(dom.elements.attemptHistoryList.children.length, 1);

  // Verify common.js mobile nav toggle and Escape key without duplicate listeners
  var navDom = createMiniDOM(["navToggle", "siteNav"]);
  var navWin = { localStorage: storage };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, "js", "common.js"), "utf8"), {
    window: navWin,
    document: navDom.doc,
    localStorage: storage
  });
  navDom.elements.navToggle.dispatchEvent({ type: "click" });
  assert.strictEqual(navDom.elements.siteNav.classList.contains("open"), true);
  assert.strictEqual(navDom.elements.navToggle.getAttribute("aria-expanded"), "true");
  (navDom.doc.listeners.keydown || []).forEach(function (fn) { fn({ key: "Escape" }); });
  assert.strictEqual(navDom.elements.siteNav.classList.contains("open"), false);
  assert.strictEqual(navDom.elements.navToggle.getAttribute("aria-expanded"), "false");
});

console.log("\nAll " + passed + " Phase 1 tests passed.");
