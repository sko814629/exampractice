/* =========================================================
   RRB NTPC CBT-1 Result, Verification & Complete History
   - Never trusts browser-saved scores or tampered payloads
   - Re-validates answers & question IDs via RRBAttemptService
   - Displays complete test attempt history
   ========================================================= */
(function () {
  if (window.__rrbResultInitialized) return;
  window.__rrbResultInitialized = true;

  function showError(errorEl, message, actions) {
    if (!errorEl) return;
    errorEl.innerHTML = "";
    var span = document.createElement("span");
    span.textContent = message;
    errorEl.appendChild(span);

    if (Array.isArray(actions) && actions.length > 0) {
      var wrap = document.createElement("div");
      wrap.className = "state-banner-actions";
      actions.forEach(function (act) {
        if (act.href) {
          var a = document.createElement("a");
          a.href = act.href;
          a.className = act.className || "btn btn-outline btn-sm";
          a.textContent = act.label;
          wrap.appendChild(a);
        } else if (typeof act.onClick === "function") {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = act.className || "btn btn-outline btn-sm";
          btn.textContent = act.label;
          btn.addEventListener("click", act.onClick);
          wrap.appendChild(btn);
        }
      });
      errorEl.appendChild(wrap);
    }

    errorEl.style.display = "flex";
  }

  function formatDuration(sec) {
    var safeSec = Math.max(0, parseInt(sec || 0, 10) || 0);
    var mins = Math.floor(safeSec / 60);
    var secs = safeSec % 60;
    return mins + "m " + (secs < 10 ? "0" : "") + secs + "s";
  }

  function formatDateTime(isoStr) {
    if (!isoStr) return "";
    var dt = new Date(isoStr);
    if (isNaN(dt.getTime())) return "";
    try {
      return dt.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (e) {
      return dt.toISOString().slice(0, 16).replace("T", " ");
    }
  }

  function setText(id, text) {
    var el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function renderHistorySection(historyList, activeAttemptId) {
    var sectionEl = document.getElementById("historySection");
    var listEl = document.getElementById("attemptHistoryList");
    if (!sectionEl || !listEl) return;

    if (!Array.isArray(historyList) || historyList.length === 0) {
      sectionEl.style.display = "none";
      return;
    }

    listEl.innerHTML = "";
    historyList.forEach(function (item) {
      var row = document.createElement("div");
      row.className = "history-item" + (item.attemptId === activeAttemptId ? " is-active" : "");

      var infoDiv = document.createElement("div");
      var titleEl = document.createElement("strong");
      titleEl.textContent = item.setTitle;
      infoDiv.appendChild(titleEl);

      var metaEl = document.createElement("div");
      metaEl.className = "history-meta";
      var dateText = formatDateTime(item.submittedAt);
      metaEl.textContent =
        "Score: " + item.formattedScore + " / " + item.totalQuestions +
        " | Accuracy: " + item.accuracy + "%" +
        " | Time: " + formatDuration(item.timeTakenSec) +
        (dateText ? " | " + dateText : "");
      infoDiv.appendChild(metaEl);

      var actionDiv = document.createElement("div");
      if (item.attemptId === activeAttemptId) {
        var badge = document.createElement("span");
        badge.className = "badge badge-correct";
        badge.textContent = "Viewing";
        actionDiv.appendChild(badge);
      } else {
        var viewLink = document.createElement("a");
        viewLink.href = "result.html?attempt=" + encodeURIComponent(item.attemptId);
        viewLink.className = "btn btn-outline btn-sm";
        viewLink.textContent = "View Result";
        actionDiv.appendChild(viewLink);
      }

      row.appendChild(infoDiv);
      row.appendChild(actionDiv);
      listEl.appendChild(row);
    });

    sectionEl.style.display = "block";
  }

  function initResultPage() {
    var sets = window.RRB_PRACTICE_SETS;
    var validator = window.RRBValidator;
    var attemptService = window.RRBAttemptService;

    var container = document.getElementById("resultRoot");
    var emptyState = document.getElementById("resultEmpty");
    var errorEl = document.getElementById("resultError");

    if (!container) return;

    if (!sets || !validator || !attemptService) {
      container.style.display = "none";
      if (emptyState) emptyState.style.display = "none";
      showError(
        errorEl,
        "Question data failed to load. Please refresh or return to Home.",
        [{ label: "Go to Home", href: "index.html", className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    var bankCheck = validator.validateQuestionBank(sets);
    if (!bankCheck.valid) {
      container.style.display = "none";
      if (emptyState) emptyState.style.display = "none";
      showError(
        errorEl,
        "Question bank error: " + bankCheck.errors[0],
        [{ label: "Go to Home", href: "index.html", className: "btn btn-primary btn-sm" }]
      );
      return;
    }

    var params = new URLSearchParams(window.location.search);
    var requestedAttemptId = params.get("attempt");
    var hashPayload = null;
    var hashParseFailed = false;

    try {
      var hash = window.location.hash || "";
      if (hash.indexOf("#data=") === 0) {
        hashPayload = JSON.parse(decodeURIComponent(hash.slice(6)));
      }
    } catch (e) {
      hashParseFailed = true;
    }

    var verifiedOutcome = null;
    var notFoundError = null;

    if (requestedAttemptId) {
      verifiedOutcome = attemptService.findAttemptInHistory(requestedAttemptId, sets);
      if (!verifiedOutcome) {
        var latestSub = attemptService.readLatestSubmission();
        if (latestSub && latestSub.attemptId === requestedAttemptId) {
          verifiedOutcome = attemptService.verifyAndGradeSubmission(latestSub, sets);
        }
      }
      if (!verifiedOutcome) {
        notFoundError = "Requested test attempt was not found in your saved history.";
      }
    } else if (hashParseFailed) {
      notFoundError = "Invalid result link data.";
    } else if (hashPayload) {
      verifiedOutcome = attemptService.verifyAndGradeSubmission(hashPayload, sets);
    } else {
      var latest = attemptService.readLatestSubmission();
      if (latest) {
        verifiedOutcome = attemptService.verifyAndGradeSubmission(latest, sets);
      }
    }

    if (notFoundError || (verifiedOutcome && !verifiedOutcome.ok)) {
      container.style.display = "none";
      if (emptyState) emptyState.style.display = "none";
      var errMsg = notFoundError || verifiedOutcome.error;
      showError(
        errorEl,
        errMsg,
        [
          { label: "Start Practice Set 1", href: "test.html?set=1", className: "btn btn-primary btn-sm" },
          { label: "Go to Home", href: "index.html", className: "btn btn-outline btn-sm" }
        ]
      );
      var existingHistory = attemptService.getVerifiedAttemptHistory(sets);
      renderHistorySection(existingHistory, null);
      return;
    }

    if (!verifiedOutcome) {
      var fallbackHistory = attemptService.getVerifiedAttemptHistory(sets);
      if (fallbackHistory.length > 0) {
        verifiedOutcome = { ok: true, result: fallbackHistory[0] };
      } else {
        container.style.display = "none";
        if (emptyState) emptyState.style.display = "block";
        renderHistorySection([], null);
        return;
      }
    }

    var result = verifiedOutcome.result;
    attemptService.recordAttemptInHistory(result);
    var fullHistory = attemptService.getVerifiedAttemptHistory(sets);

    if (errorEl) errorEl.style.display = "none";
    if (emptyState) emptyState.style.display = "none";
    container.style.display = "";

    var letters = ["A", "B", "C", "D"];

    setText("resSetTitle", result.setTitle + " - Result");
    setText("resScoreBig", result.formattedScore + " / " + result.totalQuestions);
    setText(
      "resNegNote",
      "Positive (+1 × " + result.correct + ") = " + result.correct +
      " | Negative (-1/3 × " + result.wrong + ") = -" + (result.wrong / 3).toFixed(2)
    );

    setText("statCorrect", String(result.correct));
    setText("statWrong", String(result.wrong));
    setText("statSkipped", String(result.skipped));
    setText("statAccuracy", result.accuracy + "%");
    setText("statTime", formatDuration(result.timeTakenSec));

    var retakeBtn = document.getElementById("retakeBtn");
    if (retakeBtn) {
      retakeBtn.href = "test.html?set=" + encodeURIComponent(result.setId);
    }

    var nextSetBtn = document.getElementById("nextSetBtn");
    if (nextSetBtn) {
      var setKeys = Object.keys(sets);
      var currentIdx = setKeys.indexOf(String(result.setId));
      var nextKey = setKeys.length > 0
        ? setKeys[(currentIdx + 1) % setKeys.length]
        : "1";
      nextSetBtn.href = "test.html?set=" + encodeURIComponent(nextKey);
      nextSetBtn.textContent = "Try Practice Set " + nextKey + " →";
    }

    // Section-wise table
    var secBody = document.getElementById("sectionTableBody");
    if (secBody) {
      secBody.innerHTML = "";
      Object.keys(result.sectionStats).forEach(function (subName) {
        var s = result.sectionStats[subName];
        var tr = document.createElement("tr");
        var cells = [
          subName,
          String(s.total),
          String(s.correct),
          String(s.wrong),
          String(s.skipped),
          s.score.toFixed(2).replace(/\.00$/, "")
        ];
        cells.forEach(function (val) {
          var td = document.createElement("td");
          td.textContent = val;
          tr.appendChild(td);
        });
        secBody.appendChild(tr);
      });
    }

    // Answer Key Renderer
    var answerKeyWrap = document.getElementById("answerKeyList");
    var currentFilter = "all";

    function renderAnswerKey() {
      if (!answerKeyWrap) return;
      answerKeyWrap.innerHTML = "";

      var filtered = result.reviewItems.filter(function (item) {
        return currentFilter === "all" || item.status === currentFilter;
      });

      if (filtered.length === 0) {
        var emptyMsg = document.createElement("p");
        emptyMsg.className = "card";
        emptyMsg.textContent = "Is category mein koi question nahi hai. (No questions in this filter.)";
        answerKeyWrap.appendChild(emptyMsg);
        return;
      }

      filtered.forEach(function (item) {
        var q = item.question;
        var card = document.createElement("article");
        card.className = "review-card is-" + item.status;

        var topRow = document.createElement("div");
        topRow.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;";

        var titleSpan = document.createElement("strong");
        titleSpan.textContent = "Q" + item.index + ". [" + q.subject + "]";

        var badge = document.createElement("span");
        badge.className = "badge badge-" + item.status;
        badge.textContent =
          item.status === "correct"
            ? "Correct (+1)"
            : item.status === "wrong"
            ? "Wrong (-0.33)"
            : "Skipped (0)";

        topRow.appendChild(titleSpan);
        topRow.appendChild(badge);
        card.appendChild(topRow);

        var qP = document.createElement("p");
        qP.style.cssText = "font-weight:600;margin:6px 0 10px;";
        qP.textContent = q.question;
        card.appendChild(qP);

        var ansRow = document.createElement("p");
        ansRow.style.cssText = "margin:4px 0;font-size:0.95rem;";
        var yourAnsText =
          item.userAnswer !== null && item.userAnswer !== undefined && letters[item.userAnswer]
            ? letters[item.userAnswer] + ") " + q.options[item.userAnswer]
            : "Not Answered (छोड़ा गया)";
        var rightAnsText = letters[q.answer] + ") " + q.options[q.answer];

        var strongYour = document.createElement("strong");
        strongYour.textContent = "Your Answer (आपका उत्तर): ";
        var spanYour = document.createElement("span");
        spanYour.textContent = yourAnsText;
        spanYour.style.color = item.status === "correct" ? "#15803d" : item.status === "wrong" ? "#dc2626" : "#9a3412";

        ansRow.appendChild(strongYour);
        ansRow.appendChild(spanYour);
        card.appendChild(ansRow);

        var rightRow = document.createElement("p");
        rightRow.style.cssText = "margin:4px 0;font-size:0.95rem;";
        var strongRight = document.createElement("strong");
        strongRight.textContent = "Correct Answer (सही उत्तर): ";
        var spanRight = document.createElement("span");
        spanRight.textContent = rightAnsText;
        spanRight.style.color = "#15803d";
        spanRight.style.fontWeight = "700";

        rightRow.appendChild(strongRight);
        rightRow.appendChild(spanRight);
        card.appendChild(rightRow);

        var expBox = document.createElement("div");
        expBox.className = "explanation-box";
        var expLabel = document.createElement("strong");
        expLabel.textContent = "Simple Explanation (व्याख्या): ";
        var expText = document.createElement("span");
        expText.textContent = q.explanation;
        expBox.appendChild(expLabel);
        expBox.appendChild(expText);
        card.appendChild(expBox);

        answerKeyWrap.appendChild(card);
      });
    }

    var filterBar = document.querySelector(".filter-bar");
    if (filterBar && !filterBar.dataset.bound) {
      filterBar.dataset.bound = "true";
      filterBar.addEventListener("click", function (event) {
        var btn = event.target.closest("[data-filter]");
        if (!btn || !filterBar.contains(btn)) return;
        currentFilter = btn.getAttribute("data-filter") || "all";
        filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        renderAnswerKey();
      });
    }

    renderAnswerKey();
    renderHistorySection(fullHistory, result.attemptId);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initResultPage, { once: true });
  } else {
    initResultPage();
  }
})();
