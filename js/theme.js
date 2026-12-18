/* ==========================================================================
   Obinna - theme preference
   Follows the OS light/dark setting by default. The header toggle stores an
   explicit choice in localStorage; clearing storage returns to system mode.
   Loaded synchronously in <head> so the theme is set before first paint.
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "obinna-theme";
  var root = document.documentElement;
  var systemDark = window.matchMedia
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  function readStored() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  var stored = readStored();

  function systemTheme() {
    return systemDark && systemDark.matches ? "dark" : "light";
  }

  function resolvedTheme() {
    return stored || systemTheme();
  }

  function applyTheme() {
    var theme = resolvedTheme();
    root.setAttribute("data-theme", theme);

    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#12100d" : "#f2ece0");
    }

    var next = theme === "dark" ? "light" : "dark";
    var label = "Switch to " + next + " theme";
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-label", label);
      buttons[i].setAttribute("title", label);
    }
  }

  // Set the attribute immediately (before CSS paints) to avoid a flash.
  root.setAttribute("data-theme", resolvedTheme());

  function wire() {
    applyTheme();
    var buttons = document.querySelectorAll("[data-theme-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var next = resolvedTheme() === "dark" ? "light" : "dark";
        stored = next;
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch (error) {
          /* storage unavailable: the choice still applies for this page */
        }
        applyTheme();
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wire);
  } else {
    wire();
  }

  if (systemDark) {
    var onSystemChange = function () {
      if (!stored) applyTheme();
    };
    if (systemDark.addEventListener) {
      systemDark.addEventListener("change", onSystemChange);
    } else if (systemDark.addListener) {
      systemDark.addListener(onSystemChange);
    }
  }

  window.addEventListener("storage", function (event) {
    if (event.key !== STORAGE_KEY) return;
    stored = readStored();
    applyTheme();
  });
})();
