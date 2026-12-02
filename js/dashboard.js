(function () {
  "use strict";

  function byId(id) {
    return document.getElementById(id);
  }

  function dateKey(date) {
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }

  function durationLabel(seconds) {
    var totalMinutes = Math.floor(Math.max(0, Number(seconds) || 0) / 60);
    var hours = Math.floor(totalMinutes / 60);
    var minutes = totalMinutes % 60;
    return hours ? hours + "h " + minutes + "m" : totalMinutes + "m";
  }

  function formatDate(value) {
    var date = new Date(value);
    if (!Number.isFinite(date.getTime())) return "Date unavailable";
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function setText(id, value) {
    var element = byId(id);
    if (element) element.textContent = String(value);
  }

  function renderWeek(history) {
    var chart = byId("weekChart");
    if (!chart) return;
    chart.replaceChildren();
    var today = new Date();
    var days = [];
    var totals = Object.create(null);

    history.forEach(function (attempt) {
      var day = new Date(attempt.submittedAt);
      if (!Number.isFinite(day.getTime())) return;
      var key = dateKey(day);
      totals[key] = (totals[key] || 0) + Math.max(0, attempt.correct + attempt.wrong);
    });

    for (var offset = 6; offset >= 0; offset--) {
      var day = new Date(today.getFullYear(), today.getMonth(), today.getDate() - offset);
      var key = dateKey(day);
      days.push({ date: day, count: totals[key] || 0 });
    }

    var highest = Math.max(1, ...days.map(function (day) { return day.count; }));
    var total = days.reduce(function (sum, day) { return sum + day.count; }, 0);
    setText("weekTotal", total + (total === 1 ? " question" : " questions"));

    days.forEach(function (day) {
      var column = document.createElement("div");
      column.className = "week-day";

      var count = document.createElement("span");
      count.className = "week-day-count";
      count.textContent = String(day.count);

      var track = document.createElement("div");
      track.className = "week-bar-track";
      var bar = document.createElement("div");
      bar.className = "week-bar";
      bar.style.height = day.count ? Math.max(10, Math.round(day.count * 100 / highest)) + "%" : "4px";
      bar.setAttribute("aria-hidden", "true");
      track.appendChild(bar);

      var label = document.createElement("span");
      label.className = "week-day-label";
      label.textContent = day.date.toLocaleDateString("en-IN", { weekday: "short" });

      var dateLabel = document.createElement("span");
      dateLabel.className = "sr-only";
      dateLabel.textContent = day.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });

      column.setAttribute("aria-label", dateLabel.textContent + ": " + day.count + " questions");
      column.append(count, track, label);
      chart.appendChild(column);
    });
  }

  function renderSubjects(history) {
    var body = byId("subjectProgressBody");
    if (!body) return;
    var subjects = Object.create(null);

    history.forEach(function (attempt) {
      Object.keys(attempt.sectionStats || {}).forEach(function (name) {
        var section = attempt.sectionStats[name];
        var stat = subjects[name] || (subjects[name] = { correct: 0, wrong: 0, skipped: 0 });
        stat.correct += Number(section.correct) || 0;
        stat.wrong += Number(section.wrong) || 0;
        stat.skipped += Number(section.skipped) || 0;
      });
    });

    body.replaceChildren();
    var rows = Object.keys(subjects).map(function (name) {
      var stat = subjects[name];
      var attempted = stat.correct + stat.wrong;
      return { name: name, attempted: attempted, accuracy: attempted ? stat.correct * 100 / attempted : 0 };
    }).sort(function (a, b) { return a.accuracy - b.accuracy; });

    if (!rows.length) {
      var empty = document.createElement("tr");
      var cell = document.createElement("td");
      cell.colSpan = 3;
      cell.textContent = "Complete a practice test to see your subject summary.";
      empty.appendChild(cell);
      body.appendChild(empty);
      return;
    }

    rows.forEach(function (item) {
      var row = document.createElement("tr");
      [item.name, String(item.attempted), item.accuracy.toFixed(1) + "%"].forEach(function (value) {
        var cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
      body.appendChild(row);
    });

    var focus = byId("focusSuggestion");
    if (focus && rows.length) {
      focus.hidden = false;
      focus.textContent = "Review " + rows[0].name + " next — it currently has your lowest accuracy.";
    }
  }

  function renderAttempts(history) {
    var list = byId("recentAttempts");
    var empty = byId("dashboardEmpty");
    if (!list) return;
    list.replaceChildren();
    if (!history.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    history.slice(0, 8).forEach(function (attempt) {
      var row = document.createElement("article");
      row.className = "history-item dashboard-attempt";

      var info = document.createElement("div");
      var title = document.createElement("strong");
      title.textContent = attempt.setTitle;
      var meta = document.createElement("div");
      meta.className = "history-meta";
      meta.textContent = formatDate(attempt.submittedAt) + " · " + attempt.correct + " correct · " + attempt.accuracy + "% accuracy · " + durationLabel(attempt.timeTakenSec);
      info.append(title, meta);

      var action = document.createElement("a");
      action.className = "btn btn-outline btn-sm";
      action.href = "result.html?attempt=" + encodeURIComponent(attempt.attemptId);
      action.textContent = "Review answers";
      row.append(info, action);
      list.appendChild(row);
    });
  }

  function renderStreak(history) {
    var daysWithPractice = Object.create(null);
    history.forEach(function (attempt) {
      var parsed = new Date(attempt.submittedAt);
      if (Number.isFinite(parsed.getTime())) daysWithPractice[dateKey(parsed)] = true;
    });
    var today = new Date();
    var cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!daysWithPractice[dateKey(cursor)]) cursor.setDate(cursor.getDate() - 1);
    var streak = 0;
    while (daysWithPractice[dateKey(cursor)]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    setText("dashStreak", streak + (streak === 1 ? " day" : " days"));
  }

  function initDashboard() {
    var sets = window.RRB_PRACTICE_SETS;
    var service = window.RRBAttemptService;
    if (!sets || !service) return;

    var history = service.getVerifiedAttemptHistory(sets);
    var totals = history.reduce(function (result, attempt) {
      result.correct += attempt.correct;
      result.wrong += attempt.wrong;
      result.skipped += attempt.skipped;
      result.time += attempt.timeTakenSec;
      return result;
    }, { correct: 0, wrong: 0, skipped: 0, time: 0 });
    var attempted = totals.correct + totals.wrong;
    setText("dashAttempts", history.length);
    setText("dashAccuracy", (attempted ? (totals.correct * 100 / attempted).toFixed(1) : "0.0") + "%");
    setText("dashQuestions", attempted);
    setText("dashTime", durationLabel(totals.time));
    renderStreak(history);
    renderWeek(history);
    renderSubjects(history);
    renderAttempts(history);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDashboard, { once: true });
  } else {
    initDashboard();
  }
})();
