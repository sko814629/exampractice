/* =========================================================
   Interactive RRB NTPC CBT-1 Quiz Engine (Browser-Only)
   ========================================================= */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var sets = window.RRB_PRACTICE_SETS;
    if (!sets) return;

    var params = new URLSearchParams(window.location.search);
    var setId = parseInt(params.get("set") || "1", 10);
    if (!sets[setId]) setId = 1;

    var currentSet = sets[setId];
    var questions = currentSet.questions;
    var totalQ = questions.length;
    var totalDurationSec = currentSet.durationMinutes * 60;
    var remainingSec = totalDurationSec;

    // State per question
    var currentIndex = 0;
    var answers = new Array(totalQ).fill(null);
    var visited = new Array(totalQ).fill(false);
    var marked = new Array(totalQ).fill(false);
    visited[0] = true;

    // DOM elements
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

    var modalEl = document.getElementById("submitModal");
    var modalSummaryEl = document.getElementById("modalSummary");
    var cancelSubmitBtn = document.getElementById("cancelSubmitBtn");
    var confirmSubmitBtn = document.getElementById("confirmSubmitBtn");

    var letters = ["A", "B", "C", "D"];
    var timerInterval = null;
    var isSubmitted = false;

    setTitleEl.textContent = currentSet.title;
    setSubEl.textContent = currentSet.subtitle + " | Negative Marking: -1/3";

    // Highlight active set switcher pill if present
    document.querySelectorAll("[data-switch-set]").forEach(function (link) {
      if (parseInt(link.getAttribute("data-switch-set"), 10) === setId) {
        link.classList.add("btn-green");
        link.classList.remove("btn-outline");
      }
    });

    function formatTime(sec) {
      var m = Math.floor(sec / 60);
      var s = sec % 60;
      return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
    }

    function updateTimerUI() {
      timerEl.textContent = "Time Left: " + formatTime(remainingSec);
      if (remainingSec <= 120) {
        timerEl.classList.add("low");
      }
    }

    function startTimer() {
      updateTimerUI();
      timerInterval = setInterval(function () {
        remainingSec -= 1;
        if (remainingSec <= 0) {
          remainingSec = 0;
          updateTimerUI();
          clearInterval(timerInterval);
          finalizeAndRedirect();
          return;
        }
        updateTimerUI();
      }, 1000);
    }

    function renderPalette() {
      paletteWrap.innerHTML = "";
      for (var i = 0; i < totalQ; i++) {
        (function (idx) {
          var btn = document.createElement("button");
          btn.type = "button";
          btn.className = "pal-btn";
          btn.textContent = String(idx + 1);
          btn.setAttribute("aria-label", "Question " + (idx + 1));

          var hasAns = answers[idx] !== null;
          var isMarked = marked[idx];

          if (isMarked && hasAns) {
            btn.classList.add("marked-answered");
          } else if (isMarked) {
            btn.classList.add("marked");
          } else if (hasAns) {
            btn.classList.add("answered");
          } else if (visited[idx]) {
            btn.classList.add("not-answered");
          }

          if (idx === currentIndex) {
            btn.classList.add("current");
          }

          btn.addEventListener("click", function () {
            goToQuestion(idx);
          });

          paletteWrap.appendChild(btn);
        })(i);
      }
    }

    function renderQuestion() {
      var q = questions[currentIndex];
      visited[currentIndex] = true;

      qNumberEl.textContent = "Question " + (currentIndex + 1) + " of " + totalQ;
      qSubjectEl.textContent = q.subject;
      qTextEl.textContent = q.question;

      optionsWrap.innerHTML = "";
      q.options.forEach(function (optText, optIdx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option-btn";
        if (answers[currentIndex] === optIdx) {
          btn.classList.add("selected");
        }

        var letterSpan = document.createElement("span");
        letterSpan.className = "option-letter";
        letterSpan.textContent = letters[optIdx];

        var textSpan = document.createElement("span");
        textSpan.textContent = optText;

        btn.appendChild(letterSpan);
        btn.appendChild(textSpan);

        btn.addEventListener("click", function () {
          answers[currentIndex] = optIdx;
          renderQuestion();
        });

        optionsWrap.appendChild(btn);
      });

      prevBtn.disabled = currentIndex === 0;
      prevBtn.style.opacity = currentIndex === 0 ? "0.55" : "1";
      nextBtn.textContent = currentIndex === totalQ - 1 ? "Save (Last Q)" : "Next →";
      markBtn.textContent = marked[currentIndex] ? "Unmark Review" : "Mark for Review";

      renderPalette();
    }

    function goToQuestion(idx) {
      if (idx < 0 || idx >= totalQ) return;
      currentIndex = idx;
      renderQuestion();
    }

    prevBtn.addEventListener("click", function () {
      if (currentIndex > 0) goToQuestion(currentIndex - 1);
    });

    nextBtn.addEventListener("click", function () {
      if (currentIndex < totalQ - 1) {
        goToQuestion(currentIndex + 1);
      } else {
        openSubmitModal();
      }
    });

    clearBtn.addEventListener("click", function () {
      answers[currentIndex] = null;
      marked[currentIndex] = false;
      renderQuestion();
    });

    markBtn.addEventListener("click", function () {
      marked[currentIndex] = !marked[currentIndex];
      if (marked[currentIndex] && currentIndex < totalQ - 1) {
        goToQuestion(currentIndex + 1);
      } else {
        renderQuestion();
      }
    });

    function getCounts() {
      var ansCount = 0;
      var notAnsCount = 0;
      var markedCount = 0;
      var notVisitedCount = 0;

      for (var i = 0; i < totalQ; i++) {
        if (marked[i]) markedCount++;
        if (answers[i] !== null) {
          ansCount++;
        } else if (visited[i]) {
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

    function openSubmitModal() {
      var c = getCounts();
      modalSummaryEl.innerHTML =
        "<p style='margin:0 0 10px;'>Kya aap test submit karna chahte hain? (Do you want to submit the test?)</p>" +
        "<ul style='margin:0;padding-left:18px;line-height:1.8;'>" +
        "<li><strong>Answered (उत्तर दिए):</strong> " + c.answered + "</li>" +
        "<li><strong>Not Answered (छोड़े गए - देखे हुए):</strong> " + c.notAnswered + "</li>" +
        "<li><strong>Not Visited (नहीं देखे):</strong> " + c.notVisited + "</li>" +
        "<li><strong>Marked for Review:</strong> " + c.marked + "</li>" +
        "</ul>";
      modalEl.classList.add("open");
    }

    submitOpenBtn.addEventListener("click", openSubmitModal);

    cancelSubmitBtn.addEventListener("click", function () {
      modalEl.classList.remove("open");
    });

    confirmSubmitBtn.addEventListener("click", function () {
      finalizeAndRedirect();
    });

    function finalizeAndRedirect() {
      if (isSubmitted) return;
      isSubmitted = true;
      clearInterval(timerInterval);

      var timeTakenSec = totalDurationSec - remainingSec;
      var payload = {
        setId: setId,
        answers: answers,
        timeTakenSec: timeTakenSec,
        submittedAt: new Date().toISOString()
      };

      try {
        localStorage.setItem("rrb_latest_result", JSON.stringify(payload));
      } catch (e) {
        // Fallback via URL hash if localStorage disabled
        window.location.href = "result.html#data=" + encodeURIComponent(JSON.stringify(payload));
        return;
      }

      window.location.href = "result.html";
    }

    renderQuestion();
    startTimer();
  });
})();
