/* =========================================================
   Interactive RRB NTPC CBT-1 Quiz Engine
   - Validates question bank & URL parameters
   - Strips answer keys from active test runtime state
   - Autosaves & restores progress, marks, and wall-clock timer
   - Prevents duplicate listeners and accidental loss
   ========================================================= */
(function () {
  if (window.__rrbTestInitialized) return;
  window.__rrbTestInitialized = true;

  function showStateBanner(bannerEl, kind, message, actions) {
    if (!bannerEl) return;
    bannerEl.className = "state-banner is-" + (kind || "info");
    bannerEl.innerHTML = "";

    var msgSpan = document.createElement("span");
    msgSpan.textContent = message;
    bannerEl.appendChild(msgSpan);

    if (Array.isArray(actions) && actions.length > 0) {
      var actWrap = document.createElement("div");
      actWrap.className = "state-banner-actions";
      actions.forEach(function (act) {
        if (act.href) {
          var a = document.createElement("a");
          a.href = act.href;
          a.className = act.className || "btn btn-outline btn-sm";
          a.textContent = act.label;
          actWrap.appendChild(a);
        } else if (typeof act.onClick === "function") {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = act.className || "btn btn-outline btn-sm";
          btn.textContent = act.label;
          btn.addEventListener("click", act.onClick);
          actWrap.appendChild(btn);
        }
      });
      bannerEl.appendChild(actWrap);
    }

    bannerEl.style.display = "flex";
  }

  function initTestPage() {
    var rawSets = window.RRB_PRACTICE_SETS;
    var validator = window.RRBValidator;
    var attemptService = window.RRBAttemptService;

    var bannerEl = document.getElementById("testStateBanner");
    var statusLiveEl = document.getElementById("testStatusLive");
    var workspaceEl = document.getElementById("testWorkspace");

    if (!rawSets || !validator || !attemptService) {
      if (workspaceEl) workspaceEl.style.display = "none";
      showStateBanner(
        bannerEl,
        "error",
        "Test data failed to load. Please refresh the page or return to Home.",
        [{ label: "Go to Home", href: "index.html", className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    var validation = validator.validateQuestionBank(rawSets);
    if (!validation.valid) {
      if (workspaceEl) workspaceEl.style.display = "none";
      showStateBanner(
        bannerEl,
        "error",
        "Question bank validation error: " + validation.errors[0],
        [{ label: "Go to Home", href: "index.html", className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var rawSetParam = params.get("set");
    var setKey = rawSetParam === null || rawSetParam.trim() === "" ? "1" : rawSetParam.trim();
    var validSetKeys = Object.keys(rawSets);

    if (!/^\d+$/.test(setKey) || !rawSets[setKey]) {
      if (workspaceEl) workspaceEl.style.display = "none";
      var invalidActions = validSetKeys.map(function (k) {
        return { label: "Start Set " + k, href: "test.html?set=" + encodeURIComponent(k), className: "btn btn-green btn-sm" };
      });
      invalidActions.push({ label: "Home", href: "index.html", className: "btn btn-outline btn-sm" });
      showStateBanner(
        bannerEl,
        "error",
        "Invalid practice set \"" + setKey + "\". Please select a valid practice set below.",
        invalidActions
      );
      return;
    }

    var setId = rawSets[setKey].id;
    var publicSet = validator.sanitizeSetForTest(rawSets[setKey]);
    // Strip answers and explanations from in-memory global sets during test session
    validator.stripSensitiveFieldsInPlace(rawSets);

    if (!publicSet || publicSet.questions.length === 0) {
      if (workspaceEl) workspaceEl.style.display = "none";
      showStateBanner(
        bannerEl,
        "error",
        "This practice set currently has no questions available.",
        [{ label: "Go to Home", href: "index.html", className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    // DOM elements (guarded)
    var setTitleEl = document.getElementById("testSetTitle");
    var setSubEl = document.getElementById("testSetSub");
    var timerEl = document.getElementById("testTimer");
    var qNumberEl = document.getElementById("qNumber");
    var qSubjectEl = document.getElementById("qSubject");
    var qTextEl = document.getElementById("qText");
    var optionsWrap = document.getElementById("optionsList");
    var paletteWrap = document.getElementById("questionPalette");

    var prevBtn = document.getElementById("prevBtn");
    var nextBtn = document.getElementById("nextBtn");
    var clearBtn = document.getElementById("clearBtn");
    var markBtn = document.getElementById("markBtn");
    var submitOpenBtn = document.getElementById("submitOpenBtn");
    var sidebarSubmitBtn = document.getElementById("sidebarSubmitBtn");

    var modalEl = document.getElementById("submitModal");
    var modalSummaryEl = document.getElementById("modalSummary");
    var cancelSubmitBtn = document.getElementById("cancelSubmitBtn");
    var confirmSubmitBtn = document.getElementById("confirmSubmitBtn");

    if (!optionsWrap || !paletteWrap || !qTextEl || !qNumberEl || !timerEl) {
      if (workspaceEl) workspaceEl.style.display = "none";
      showStateBanner(
        bannerEl,
        "error",
        "Required test interface elements are missing on this page.",
        [{ label: "Reload Page", onClick: function () { window.location.reload(); }, className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    var questions = publicSet.questions;
    var totalQ = questions.length;
    var letters = ["A", "B", "C", "D"];
    var timerInterval = null;
    var lastRenderedSec = -1;
    var announcedLowTime = false;
    var isSubmitted = false;
    var lastFocusedBeforeModal = null;

    var draftState = attemptService.createOrRestoreDraft(publicSet);
    var draft = draftState.draft;

    if (setTitleEl) setTitleEl.textContent = publicSet.title;
    if (setSubEl) setSubEl.textContent = publicSet.subtitle + " | Negative Marking: -1/3";

    // Highlight active set switcher pill & guard against accidental progress loss
    document.querySelectorAll("[data-switch-set]").forEach(function (link) {
      var targetSet = link.getAttribute("data-switch-set");
      if (String(targetSet) === String(setId)) {
        link.classList.add("btn-green");
        link.classList.remove("btn-outline");
      }
      if (!link.dataset.switchBound) {
        link.dataset.switchBound = "true";
        link.addEventListener("click", function (event) {
          if (String(targetSet) === String(setId)) {
            event.preventDefault();
            return;
          }
          if (!isSubmitted && hasUserProgress()) {
            var ok = window.confirm(
              "Aapka current test abhi submit nahi hua hai. Kya aap Set " + targetSet + " par jaana chahte hain? (Your saved draft for this set will remain available if you come back.)"
            );
            if (!ok) {
              event.preventDefault();
            } else {
              attemptService.saveDraft(draft);
            }
          }
        });
      }
    });

    function hasUserProgress() {
      for (var i = 0; i < totalQ; i++) {
        if (draft.answers[i] !== null || draft.marked[i]) return true;
      }
      return draft.currentIndex > 0;
    }

    function announceLive(text) {
      if (statusLiveEl) {
        statusLiveEl.textContent = text;
      }
    }

    function formatTime(sec) {
      var safeSec = Math.max(0, sec);
      var m = Math.floor(safeSec / 60);
      var s = safeSec % 60;
      return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }

    function getRemainingSec() {
      return Math.max(0, Math.ceil((draft.expiresAt - Date.now()) / 1000));
    }

    function updateTimerUI() {
      var rem = getRemainingSec();
      if (rem !== lastRenderedSec) {
        lastRenderedSec = rem;
        timerEl.textContent = "Time Left: " + formatTime(rem);
        if (rem <= 120) {
          timerEl.classList.add("low");
          if (!announcedLowTime && rem > 0) {
            announcedLowTime = true;
            announceLive("Warning: 2 minutes remaining.");
          }
        } else {
          timerEl.classList.remove("low");
        }
      }
      return rem;
    }

    function startTimer() {
      if (timerInterval) clearInterval(timerInterval);
      var rem = updateTimerUI();
      if (rem <= 0) {
        finalizeAndRedirect();
        return;
      }
      timerInterval = setInterval(function () {
        var left = updateTimerUI();
        if (left <= 0) {
          clearInterval(timerInterval);
          timerInterval = null;
          finalizeAndRedirect();
        }
      }, 500);
    }

    function initPalette() {
      paletteWrap.innerHTML = "";
      for (var i = 0; i < totalQ; i++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pal-btn";
        btn.textContent = String(i + 1);
        btn.setAttribute("data-q-index", String(i));
        btn.setAttribute("aria-label", "Question " + (i + 1));
        paletteWrap.appendChild(btn);
      }
    }

    function updatePaletteUI() {
      var buttons = paletteWrap.querySelectorAll("[data-q-index]");
      buttons.forEach(function (btn) {
        var idx = parseInt(btn.getAttribute("data-q-index"), 10);
        btn.className = "pal-btn";

        var hasAns = draft.answers[idx] !== null;
        var isMarked = draft.marked[idx];

        if (isMarked && hasAns) {
          btn.classList.add("marked-answered");
        } else if (isMarked) {
          btn.classList.add("marked");
        } else if (hasAns) {
          btn.classList.add("answered");
        } else if (draft.visited[idx]) {
          btn.classList.add("not-answered");
        }

        if (idx === draft.currentIndex) {
          btn.classList.add("current");
          btn.setAttribute("aria-current", "step");
        } else {
          btn.removeAttribute("aria-current");
        }
      });
    }

    function updateOptionSelectionUI() {
      var selectedIdx = draft.answers[draft.currentIndex];
      var optionBtns = optionsWrap.querySelectorAll("[data-option-index]");
      optionBtns.forEach(function (btn) {
        var idx = parseInt(btn.getAttribute("data-option-index"), 10);
        var isSelected = selectedIdx === idx;
        btn.classList.toggle("selected", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
      });
    }

    function renderQuestion() {
      var currentIdx = draft.currentIndex;
      var q = questions[currentIdx];
      draft.visited[currentIdx] = true;

      if (qNumberEl) qNumberEl.textContent = "Question " + (currentIdx + 1) + " of " + totalQ;
      if (qSubjectEl) qSubjectEl.textContent = q.subject;
      if (qTextEl) qTextEl.textContent = q.question;

      optionsWrap.innerHTML = "";
      q.options.forEach(function (optText, optIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        btn.setAttribute("data-option-index", String(optIdx));
        var isSelected = draft.answers[currentIdx] === optIdx;
        if (isSelected) btn.classList.add("selected");
        btn.setAttribute("aria-pressed", String(isSelected));

        var letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[optIdx];

        var textSpan = document.createElement("span");
        textSpan.textContent = optText;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);
        optionsWrap.appendChild(btn);
      });

      if (prevBtn) {
        prevBtn.disabled = currentIdx === 0;
        prevBtn.style.opacity = currentIdx === 0 ? "0.55" : "1";
      }
      if (nextBtn) {
        nextBtn.textContent = currentIdx === totalQ - 1 ? "Save (Last Q)" : "Next →";
      }
      if (markBtn) {
        markBtn.textContent = draft.marked[currentIdx] ? "Unmark Review" : "Mark for Review";
      }

      updatePaletteUI();
      attemptService.saveDraft(draft);
    }

    function goToQuestion(idx) {
      if (idx < 0 || idx >= totalQ) return;
      draft.currentIndex = idx;
      renderQuestion();
    }

    // Event delegation on optionsWrap (single listener, preserves button focus)
    if (!optionsWrap.dataset.bound) {
      optionsWrap.dataset.bound = "true";
      optionsWrap.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-option-index]");
        if (!btn || !optionsWrap.contains(btn)) return;
        var optIdx = parseInt(btn.getAttribute("data-option-index"), 10);
        if (!Number.isInteger(optIdx) || optIdx < 0 || optIdx > 3) return;
        draft.answers[draft.currentIndex] = optIdx;
        updateOptionSelectionUI();
        updatePaletteUI();
        attemptService.saveDraft(draft);
      });
    }

    // Event delegation on paletteWrap (single listener)
    if (!paletteWrap.dataset.bound) {
      paletteWrap.dataset.bound = "true";
      paletteWrap.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-q-index]");
        if (!btn || !paletteWrap.contains(btn)) return;
        var idx = parseInt(btn.getAttribute("data-q-index"), 10);
        goToQuestion(idx);
      });
    }

    if (prevBtn && !prevBtn.dataset.bound) {
      prevBtn.dataset.bound = "true";
      prevBtn.addEventListener("click", function () {
        if (draft.currentIndex > 0) goToQuestion(draft.currentIndex - 1);
      });
    }

    if (nextBtn && !nextBtn.dataset.bound) {
      nextBtn.dataset.bound = "true";
      nextBtn.addEventListener("click", function () {
        if (draft.currentIndex < totalQ - 1) {
          goToQuestion(draft.currentIndex + 1);
        } else {
          openSubmitModal(nextBtn);
        }
      });
    }

    if (clearBtn && !clearBtn.dataset.bound) {
      clearBtn.dataset.bound = "true";
      clearBtn.addEventListener("click", function () {
        draft.answers[draft.currentIndex] = null;
        draft.marked[draft.currentIndex] = false;
        updateOptionSelectionUI();
        if (markBtn) markBtn.textContent = "Mark for Review";
        updatePaletteUI();
        attemptService.saveDraft(draft);
      });
    }

    if (markBtn && !markBtn.dataset.bound) {
      markBtn.dataset.bound = "true";
      markBtn.addEventListener("click", function () {
        draft.marked[draft.currentIndex] = !draft.marked[draft.currentIndex];
        if (draft.marked[draft.currentIndex] && draft.currentIndex < totalQ - 1) {
          goToQuestion(draft.currentIndex + 1);
        } else {
          markBtn.textContent = draft.marked[draft.currentIndex] ? "Unmark Review" : "Mark for Review";
          updatePaletteUI();
          attemptService.saveDraft(draft);
        }
      });
    }

    function getCounts() {
      var ansCount = 0;
      var notAnsCount = 0;
      var markedCount = 0;
      var notVisitedCount = 0;

      for (var i = 0; i < totalQ; i++) {
        if (draft.marked[i]) markedCount++;
        if (draft.answers[i] !== null) {
          ansCount++;
        } else if (draft.visited[i]) {
          notAnsCount++;
        } else {
          notVisitedCount++;
        }
      }

      return {
        answered: ansCount,
        notAnswered: notAnsCount,
        marked: markedCount,
        notVisited: notVisitedCount
      };
    }

    function buildModalSummary(counts) {
      if (!modalSummaryEl) return;
      modalSummaryEl.innerHTML = "";

      var p = document.createElement("p");
      p.style.margin = "0 0 10px";
      p.textContent = "Kya aap test submit karna chahte hain? (Do you want to submit the test?)";
      modalSummaryEl.appendChild(p);

      var ul = document.createElement("ul");
      ul.style.cssText = "margin:0;padding-left:18px;line-height:1.8;";

      var rows = [
        ["Answered (उत्तर दिए): ", counts.answered],
        ["Not Answered (छोड़े गए - देखे हुए): ", counts.notAnswered],
        ["Not Visited (नहीं देखे): ", counts.notVisited],
        ["Marked for Review: ", counts.marked]
      ];
      rows.forEach(function (row) {
        var li = document.createElement("li");
        var strong = document.createElement("strong");
        strong.textContent = row[0];
        li.appendChild(strong);
        li.appendChild(document.createTextNode(String(row[1])));
        ul.appendChild(li);
      });

      modalSummaryEl.appendChild(ul);
    }

    function openSubmitModal(triggerEl) {
      if (!modalEl) {
        finalizeAndRedirect();
        return;
      }
      lastFocusedBeforeModal = triggerEl || document.activeElement;
      buildModalSummary(getCounts());
      modalEl.classList.add("open");
      if (cancelSubmitBtn) cancelSubmitBtn.focus();
    }

    function closeSubmitModal() {
      if (!modalEl || !modalEl.classList.contains("open")) return;
      modalEl.classList.remove("open");
      if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
        lastFocusedBeforeModal.focus();
      }
    }

    if (submitOpenBtn && !submitOpenBtn.dataset.bound) {
      submitOpenBtn.dataset.bound = "true";
      submitOpenBtn.addEventListener("click", function () {
        openSubmitModal(submitOpenBtn);
      });
    }

    if (sidebarSubmitBtn && !sidebarSubmitBtn.dataset.bound) {
      sidebarSubmitBtn.dataset.bound = "true";
      sidebarSubmitBtn.addEventListener("click", function () {
        openSubmitModal(sidebarSubmitBtn);
      });
    }

    if (cancelSubmitBtn && !cancelSubmitBtn.dataset.bound) {
      cancelSubmitBtn.dataset.bound = "true";
      cancelSubmitBtn.addEventListener("click", closeSubmitModal);
    }

    if (confirmSubmitBtn && !confirmSubmitBtn.dataset.bound) {
      confirmSubmitBtn.dataset.bound = "true";
      confirmSubmitBtn.addEventListener("click", function () {
        finalizeAndRedirect();
      });
    }

    if (modalEl && !modalEl.dataset.bound) {
      modalEl.dataset.bound = "true";
      modalEl.addEventListener("click", function (event) {
        if (event.target === modalEl) {
          closeSubmitModal();
        }
      });
      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && modalEl.classList.contains("open")) {
          closeSubmitModal();
        }
      });
    }

    // Persist progress when backgrounding / closing & warn on accidental leave
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && !isSubmitted) {
        attemptService.saveDraft(draft);
      } else if (document.visibilityState === "visible" && !isSubmitted) {
        var left = updateTimerUI();
        if (left <= 0) {
          finalizeAndRedirect();
        }
      }
    });

    window.addEventListener("pagehide", function () {
      if (!isSubmitted) {
        attemptService.saveDraft(draft);
      }
    });

    window.addEventListener("beforeunload", function (event) {
      if (!isSubmitted && hasUserProgress()) {
        attemptService.saveDraft(draft);
        event.preventDefault();
        event.returnValue = "";
      }
    });

    function finalizeAndRedirect() {
      if (isSubmitted) return;
      isSubmitted = true;
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }

      var payload = attemptService.buildSubmissionPayload(draft);
      attemptService.clearDraft(setId);

      var saved = attemptService.persistSubmissionForResult(payload);
      if (!saved) {
        window.location.href = "result.html#data=" + encodeURIComponent(JSON.stringify(payload));
        return;
      }

      window.location.href = "result.html?attempt=" + encodeURIComponent(payload.attemptId);
    }

    if (draftState.expired) {
      showStateBanner(
        bannerEl,
        "warn",
        "Your saved test timer expired while away. Submitting your saved responses..."
      );
      initPalette();
      renderQuestion();
      finalizeAndRedirect();
      return;
    }

    if (draftState.restored) {
      showStateBanner(
        bannerEl,
        "info",
        "Saved progress restored — your answers, visited questions, review marks, and remaining time were recovered.",
        [
          {
            label: "Restart Fresh",
            className: "btn btn-outline btn-sm",
            onClick: function () {
              if (!window.confirm("Kya aap purana progress hata kar naya test shuru karna chahte hain? (Discard saved progress and restart?)")) {
                return;
              }
              attemptService.clearDraft(setId);
              draftState = attemptService.createOrRestoreDraft(publicSet);
              draft = draftState.draft;
              lastRenderedSec = -1;
              announcedLowTime = false;
              if (bannerEl) bannerEl.style.display = "none";
              initPalette();
              renderQuestion();
              startTimer();
            }
          }
        ]
      );
    }

    initPalette();
    renderQuestion();
    startTimer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initTestPage, { once: true });
  } else {
    initTestPage();
  }
})();
