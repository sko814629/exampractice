/* Daily one-question challenge, selected consistently for the visitor's local day. */
(function () {
  "use strict";

  function initDailyChallenge() {
    var form = document.getElementById("dailyChallengeForm");
    var questionEl = document.getElementById("dailyChallengeQuestion");
    var subjectEl = document.getElementById("dailyChallengeSubject");
    var optionsEl = document.getElementById("dailyChallengeOptions");
    var feedbackEl = document.getElementById("dailyChallengeFeedback");
    var sets = window.RRB_PRACTICE_SETS;

    if (!form || !questionEl || !subjectEl || !optionsEl || !feedbackEl || !sets) return;

    var questions = [];
    Object.keys(sets).forEach(function (setId) {
      var setQuestions = sets[setId] && sets[setId].questions;
      if (Array.isArray(setQuestions)) questions = questions.concat(setQuestions);
    });
    if (questions.length === 0) return;

    var now = new Date();
    var dayNumber = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() / 86400000);
    var question = questions[((dayNumber % questions.length) + questions.length) % questions.length];

    subjectEl.textContent = question.subject;
    questionEl.textContent = question.question;

    question.options.forEach(function (option, index) {
      var label = document.createElement("label");
      label.className = "daily-option";

      var input = document.createElement("input");
      input.type = "radio";
      input.name = "dailyAnswer";
      input.value = String(index);
      input.required = true;

      var letter = document.createElement("span");
      letter.className = "option-letter";
      letter.textContent = String.fromCharCode(65 + index);

      var text = document.createElement("span");
      text.textContent = option;

      label.appendChild(input);
      label.appendChild(letter);
      label.appendChild(text);
      optionsEl.appendChild(label);
    });

    form.addEventListener("change", function () {
      feedbackEl.textContent = "";
      feedbackEl.className = "daily-challenge-feedback";
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var selected = form.querySelector('input[name="dailyAnswer"]:checked');
      if (!selected) {
        feedbackEl.textContent = "Choose an answer first.";
        feedbackEl.className = "daily-challenge-feedback is-wrong";
        return;
      }

      var isCorrect = Number(selected.value) === question.answer;
      feedbackEl.textContent = (isCorrect ? "Correct! " : "Not quite. The correct answer is " + question.options[question.answer] + ". ") + question.explanation;
      feedbackEl.className = "daily-challenge-feedback " + (isCorrect ? "is-correct" : "is-wrong");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDailyChallenge, { once: true });
  } else {
    initDailyChallenge();
  }
})();
