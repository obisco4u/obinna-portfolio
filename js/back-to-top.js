/* ==========================================================================
   Obinna - floating back-to-top button
   Shows the button once the visitor has scrolled past the opening screen.
   It steps aside while the footer's own "Back to top" link is on screen so
   the two controls never sit on top of each other.
   ========================================================================== */

(function () {
  "use strict";

  const buttons = Array.from(document.querySelectorAll(".back-to-top"));
  if (!buttons.length) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const footerTopLink = document.querySelector(".footer__top-link");
  let footerLinkVisible = false;
  let visible = false;
  let ticking = false;

  function setVisible(next) {
    if (next === visible) return;
    visible = next;

    buttons.forEach(function (button) {
      button.classList.toggle("is-visible", visible);
      if (visible) {
        button.removeAttribute("aria-hidden");
      } else {
        button.setAttribute("aria-hidden", "true");
      }
    });
  }

  function update() {
    ticking = false;
    const maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    );
    // Stay hidden at the top, then appear after roughly half a screen of
    // scrolling. Shorter pages (e.g. the CV on a tall desktop window) use a
    // fraction of their total scroll range so the button is still reachable.
    const threshold = Math.min(
      Math.max(480, window.innerHeight * 0.6),
      maxScroll * 0.4
    );
    setVisible(
      maxScroll > 0 && window.scrollY > threshold && !footerLinkVisible
    );
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }

  function focusTop() {
    const target =
      document.querySelector(".site-header .logo") ||
      document.querySelector(".cv-toolbar .cv-back") ||
      document.querySelector("main h1") ||
      document.querySelector("main");

    if (!target) return;

    const naturallyFocusable = target.matches("a[href], button, input, select, textarea");
    if (!naturallyFocusable && !target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
  }

  buttons.forEach(function (button) {
    button.setAttribute("aria-hidden", "true");

    button.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
      focusTop();
    });
  });

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);

  if (footerTopLink && "IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(
      function (entries) {
        footerLinkVisible = entries[0].isIntersecting;
        requestUpdate();
      },
      { threshold: 0.01 }
    );
    footerObserver.observe(footerTopLink);
  }

  update();
})();
