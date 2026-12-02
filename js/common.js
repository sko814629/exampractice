/* Common UI helpers: Mobile menu + LocalStorage score badges */
(function () {
  if (window.__rrbCommonInitialized) return;
  window.__rrbCommonInitialized = true;

  function initCommonUI() {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("siteNav");

    if (toggle && nav && !toggle.dataset.bound) {
      toggle.dataset.bound = "true";

      toggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
        });
      });

      document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && nav.classList.contains("open")) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
          toggle.focus();
        }
      });

      document.addEventListener("click", function (event) {
        if (nav.classList.contains("open") && !nav.contains(event.target) && !toggle.contains(event.target)) {
          nav.classList.remove("open");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation menu");
        }
      });
    }

    // Show saved last score badges on Home page if present
    var badgeEls = document.querySelectorAll("[data-last-score-set]");
    if (badgeEls.length > 0) {
      try {
        var history = JSON.parse(localStorage.getItem("rrb_set_history") || "{}");
        if (history && typeof history === "object") {
          badgeEls.forEach(function (el) {
            var setId = el.getAttribute("data-last-score-set");
            var item = setId ? history[setId] : null;
            if (item && item.score !== undefined && item.total !== undefined && item.accuracy !== undefined) {
              el.textContent = "Last Score: " + item.score + " / " + item.total + " (" + item.accuracy + "% accuracy)";
              el.style.display = "block";
            }
          });
        }
      } catch (e) {
        // Ignore storage access errors in restricted browsers
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCommonUI, { once: true });
  } else {
    initCommonUI();
  }
})();
