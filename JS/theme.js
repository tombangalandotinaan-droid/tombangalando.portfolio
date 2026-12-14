/* ============================================================================
   theme.js · Modern Theme Engine with Smooth Transition
   Handles System, Light, and Dark mode persistence & animated toggle
   ========================================================================== */

(function () {
  "use strict";

  var KEY = "portfolio_theme";
  var root = document.documentElement;
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function readPref() {
    try {
      var v = localStorage.getItem(KEY);
      return v === "dark" || v === "light" ? v : "dark";
    } catch (e) {
      return "dark";
    }
  }

  function isDark(pref) {
    return pref === "dark" || (pref === "system" && !!mq && mq.matches);
  }

  function syncSwitchers(pref) {
    var opts = document.querySelectorAll("[data-theme-opt]");
    var selected = pref === "system" ? (isDark(pref) ? "dark" : "light") : pref;
    for (var i = 0; i < opts.length; i++) {
      var current = opts[i].getAttribute("data-theme-opt");
      opts[i].classList.toggle("is-active", current === selected);
      opts[i].setAttribute("aria-pressed", current === selected ? "true" : "false");
    }
  }

  function apply(pref) {
    var dark = isDark(pref);
    root.classList.toggle("dark", dark);
    root.setAttribute("data-theme", dark ? "dark" : "light");
    syncSwitchers(pref);
  }

  /* Animated circle wipe or smooth transition */
  function reveal(pref, x, y) {
    if (!document.startViewTransition) {
      root.style.transition = "background-color 0.4s ease, color 0.4s ease";
      apply(pref);
      setTimeout(function () {
        root.style.transition = "";
      }, 450);
      return;
    }

    var r = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    var vt = document.startViewTransition(function () {
      apply(pref);
    });

    if (!vt || !vt.ready) return;

    vt.ready.then(function () {
      root.animate(
        {
          clipPath: [
            "circle(0px at " + x + "px " + y + "px)",
            "circle(" + r + "px at " + x + "px " + y + "px)"
          ]
        },
        {
          duration: 480,
          easing: "cubic-bezier(0.25, 1, 0.5, 1)",
          pseudoElement: "::view-transition-new(root)"
        }
      );
    }).catch(function () {});
  }

  window.setTheme = function (pref, event) {
    try {
      localStorage.setItem(KEY, pref);
    } catch (e) {}

    var x = (event && event.clientX) || window.innerWidth / 2;
    var y = (event && event.clientY) || window.innerHeight / 2;
    reveal(pref, x, y);
  };

  window.toggleTheme = function (event) {
    setTheme(root.classList.contains("dark") ? "light" : "dark", event);
  };

  // Immediate init
  apply(readPref());

  document.addEventListener("DOMContentLoaded", function () {
    apply(readPref());
  });

  if (mq) {
    mq.addEventListener("change", function () {
      if (readPref() === "system") {
        apply("system");
      }
    });
  }
})();
