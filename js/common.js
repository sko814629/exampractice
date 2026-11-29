/* Common UI helpers: Mobile menu + LocalStorage score badges */
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("siteNav");

    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.focus();
        }
      });
    }

    // Show saved last score badges on Home page if present
    var badgeEls = document.querySelectorAll("[data-last-score-set]");
    if (badgeEls.length > 0) {
      try {
        var history = JSON.parse(localStorage.getItem("rrb_set_history") || "{}");
        badgeEls.forEach(function (el) {
          var setId = el.getAttribute("data-last-score-set");
          if (history[setId]) {
            var item = history[setId];
            el.textContent = "Last Score: " + item.score + " / " + item.total + " (" + item.accuracy + "% accuracy)";
            el.style.display = "block";
          }
        });
      } catch (e) {
        // Ignore storage access errors in restricted browsers
      }
    }
  });
})();
