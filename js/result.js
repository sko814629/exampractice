/* =========================================================
   RRB NTPC CBT-1 Result & Answer Key Calculator (Browser-Only)
   Negative Marking: +1 Correct, -1/3 Wrong, 0 Skipped
   ========================================================= */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var sets = window.RRB_PRACTICE_SETS;
    var container = document.getElementById("resultRoot");
    var emptyState = document.getElementById("resultEmpty");
    if (!sets || !container) return;

    var payload = null;
    try {
      var hash = window.location.hash || "";
      if (hash.indexOf("#data=") === 0) {
        payload = JSON.parse(decodeURIComponent(hash.slice(6)));
      } else {
        var raw = localStorage.getItem("rrb_latest_result");
        if (raw) payload = JSON.parse(raw);
      }
    } catch (e) {
      payload = null;
    }

    if (!payload || !sets[payload.setId] || !Array.isArray(payload.answers)) {
      if (emptyState) emptyState.style.display = "block";
      container.style.display = "none";
      return;
    }

    var currentSet = sets[payload.setId];
    var questions = currentSet.questions;
    var userAnswers = payload.answers;
    var totalQ = questions.length;
    var letters = ["A", "B", "C", "D"];

    var correct = 0;
    var wrong = 0;
    var skipped = 0;
    var sectionStats = {};

    var reviewItems = questions.map(function (q, idx) {
      if (!sectionStats[q.subject]) {
        sectionStats[q.subject] = { total: 0, correct: 0, wrong: 0, skipped: 0, score: 0 };
      }
      var sec = sectionStats[q.subject];
      sec.total += 1;

      var ua = userAnswers[idx];
      var status = "skipped";
      if (ua === null || ua === undefined) {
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

      return {
        index: idx + 1,
        question: q,
        userAnswer: ua,
        status: status
      };
    });

    var rawScore = correct - wrong / 3;
    var formattedScore = rawScore.toFixed(2).replace(/\.00$/, "");
    var attempted = correct + wrong;
    var accuracy = attempted > 0 ? ((correct / attempted) * 100).toFixed(1) : "0.0";

    var timeSec = Math.max(0, parseInt(payload.timeTakenSec || 0, 10));
    var mins = Math.floor(timeSec / 60);
    var secs = timeSec % 60;
    var timeFormatted = mins + "m " + (secs < 10 ? "0" : "") + secs + "s";

    // Save set history for Home page cards
    try {
      var history = JSON.parse(localStorage.getItem("rrb_set_history") || "{}");
      history[String(currentSet.id)] = {
        score: formattedScore,
        total: totalQ,
        accuracy: accuracy
      };
      localStorage.setItem("rrb_set_history", JSON.stringify(history));
    } catch (e) {
      // Ignore storage errors
    }

    // Populate summary banner & stats
    document.getElementById("resSetTitle").textContent = currentSet.title + " - Result";
    document.getElementById("resScoreBig").textContent = formattedScore + " / " + totalQ;
    document.getElementById("resNegNote").textContent =
      "Positive (+1 × " + correct + ") = " + correct +
      " | Negative (-1/3 × " + wrong + ") = -" + (wrong / 3).toFixed(2);

    document.getElementById("statCorrect").textContent = String(correct);
    document.getElementById("statWrong").textContent = String(wrong);
    document.getElementById("statSkipped").textContent = String(skipped);
    document.getElementById("statAccuracy").textContent = accuracy + "%";
    document.getElementById("statTime").textContent = timeFormatted;

    // Action buttons (Retake & Next Set)
    var retakeBtn = document.getElementById("retakeBtn");
    retakeBtn.href = "test.html?set=" + currentSet.id;

    var nextSetBtn = document.getElementById("nextSetBtn");
    var nextId = currentSet.id < 3 ? currentSet.id + 1 : 1;
    nextSetBtn.href = "test.html?set=" + nextId;
    nextSetBtn.textContent = "Try Practice Set " + nextId + " →";

    // Section-wise table
    var secBody = document.getElementById("sectionTableBody");
    secBody.innerHTML = "";
    Object.keys(sectionStats).forEach(function (subName) {
      var s = sectionStats[subName];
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

    // Answer Key Renderer
    var answerKeyWrap = document.getElementById("answerKeyList");
    var currentFilter = "all";

    function renderAnswerKey() {
      answerKeyWrap.innerHTML = "";
      var filtered = reviewItems.filter(function (item) {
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
          item.userAnswer !== null && item.userAnswer !== undefined
            ? letters[item.userAnswer] + ") " + q.options[item.userAnswer]
            : "Not Answered (छोड़ा गया)";
        var rightAnsText = letters[q.answer] + ") " + q.options[q.answer];

        ansRow.innerHTML = "";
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

    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        currentFilter = btn.getAttribute("data-filter");
        document.querySelectorAll("[data-filter]").forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");
        renderAnswerKey();
      });
    });

    renderAnswerKey();
  });
})();
