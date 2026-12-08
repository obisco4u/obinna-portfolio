/* ==========================================================================
   Obinna — portfolio interactions
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.dataset.enhanced = "true";

  const email = "obiscosys@gmail.com";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------------------------------------------------------------
     Footer year
     --------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------------------------------------------------------------------
     Scroll progress + sticky header state
     --------------------------------------------------------------------- */
  const progressBar = document.querySelector(".scroll-progress span");
  const header = document.querySelector(".site-header");
  let ticking = false;

  function onScroll() {
    const scrollTop = window.scrollY;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar) {
      progressBar.style.width = (scrollable > 0 ? (scrollTop / scrollable) * 100 : 0) + "%";
    }

    if (header) {
      header.classList.toggle("is-scrolled", scrollTop > 12);
    }

    updateActiveNav(scrollTop);
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ---------------------------------------------------------------------
     Active nav link
     --------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const navSections = navLinks
    .map(function (link) {
      return document.getElementById(link.dataset.nav);
    })
    .filter(Boolean);

  function updateActiveNav(scrollTop) {
    if (!navSections.length) return;

    let current = null;
    navSections.forEach(function (section) {
      if (section.offsetTop - 140 <= scrollTop) current = section.id;
    });

    navLinks.forEach(function (link) {
      const isActive = link.dataset.nav === current;
      link.classList.toggle("is-active", isActive);
      if (isActive) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  /* ---------------------------------------------------------------------
     Mobile menu
     --------------------------------------------------------------------- */
  const menu = document.getElementById("mobile-menu");
  const menuToggle = document.querySelector(".menu-toggle");
  const menuClose = document.querySelector(".menu-close");
  const menuLinks = menu ? Array.from(menu.querySelectorAll("a")) : [];
  const menuNavLinks = menu ? Array.from(menu.querySelectorAll(".mobile-menu__nav a")) : [];
  const menuInertTargets = [
    document.querySelector(".site-header"),
    document.getElementById("main"),
    document.querySelector(".site-footer"),
    document.querySelector(".skip-link"),
  ].filter(Boolean);
  let menuFocusTimer = null;

  function openMenu() {
    if (!menu || menu.classList.contains("is-open")) return;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    menu.inert = false;
    document.body.classList.add("menu-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    menuInertTargets.forEach(function (element) {
      element.inert = true;
    });

    window.clearTimeout(menuFocusTimer);
    menuFocusTimer = window.setTimeout(function () {
      if (menu.classList.contains("is-open") && menuNavLinks[0]) {
        menuNavLinks[0].focus({ preventScroll: true });
      }
    }, 0);
  }

  function closeMenu(restoreFocus) {
    if (!menu) return;
    window.clearTimeout(menuFocusTimer);
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    document.body.classList.remove("menu-open");
    menuInertTargets.forEach(function (element) {
      element.inert = false;
    });
    if (menuToggle) {
      menuToggle.setAttribute("aria-expanded", "false");
      if (restoreFocus) menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", function () {
      if (menu.classList.contains("is-open")) closeMenu(true);
      else openMenu();
    });
  }

  if (menuClose) {
    menuClose.addEventListener("click", function () {
      closeMenu(true);
    });
  }

  menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (!menu || !menu.classList.contains("is-open")) return;

    if (event.key === "Escape") {
      closeMenu(true);
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = Array.from(menu.querySelectorAll("a[href], button:not([disabled])"));
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || !menu.contains(active))) {
      event.preventDefault();
      last.focus({ preventScroll: true });
    } else if (!event.shiftKey && (active === last || !menu.contains(active))) {
      event.preventDefault();
      first.focus({ preventScroll: true });
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && menu && menu.classList.contains("is-open")) {
      closeMenu(false);
    }
  });

  /* ---------------------------------------------------------------------
     Scroll reveals
     --------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  /* ---------------------------------------------------------------------
     Hero pointer parallax
     --------------------------------------------------------------------- */
  const hero = document.querySelector(".hero");
  const stage = document.querySelector(".hero-stage");

  if (hero && stage && window.matchMedia("(pointer: fine)").matches && !reduceMotion.matches) {
    hero.addEventListener("pointermove", function (event) {
      const rect = hero.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      stage.style.setProperty("--px", x.toFixed(3));
      stage.style.setProperty("--py", y.toFixed(3));
    });

    hero.addEventListener("pointerleave", function () {
      stage.style.setProperty("--px", 0);
      stage.style.setProperty("--py", 0);
    });
  }

  /* ---------------------------------------------------------------------
     Copy email
     --------------------------------------------------------------------- */
  const toast = document.querySelector(".toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  function legacyCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  document.querySelectorAll("[data-copy-email]").forEach(function (button) {
    button.addEventListener("click", function () {
      const text = button.dataset.copyEmail;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard
          .writeText(text)
          .then(function () {
            showToast("Email copied. Talk soon.");
          })
          .catch(function () {
            showToast(legacyCopy(text) ? "Email copied. Talk soon." : text);
          });
      } else {
        showToast(legacyCopy(text) ? "Email copied. Talk soon." : text);
      }
    });
  });

  /* ---------------------------------------------------------------------
     Contact form → mailto
     --------------------------------------------------------------------- */
  const form = document.getElementById("contact-form");

  if (form) {
    const status = form.querySelector(".form-status");
    const fields = Array.from(form.querySelectorAll("input, select, textarea")).filter(function (field) {
      return field.willValidate;
    });

    function setFieldError(field, message) {
      const error = document.getElementById(field.id + "-error");
      if (!error) return;

      if (message) {
        error.textContent = message;
        error.hidden = false;
        field.setAttribute("aria-invalid", "true");
        field.setAttribute("aria-describedby", error.id);
      } else {
        error.textContent = "";
        error.hidden = true;
        field.removeAttribute("aria-invalid");
        field.removeAttribute("aria-describedby");
      }
    }

    function validateField(field) {
      if (field.validity.valid) {
        setFieldError(field, "");
        return true;
      }

      let message = "Please complete this field.";
      if (field.validity.valueMissing) {
        message = "This field is required.";
      } else if (field.validity.typeMismatch && field.type === "email") {
        message = "Enter an email address like name@studio.com.";
      }
      setFieldError(field, message);
      return false;
    }

    fields.forEach(function (field) {
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("change", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
      field.addEventListener("blur", function () {
        if (field.value.trim()) validateField(field);
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const invalid = fields.filter(function (field) {
        return !validateField(field);
      });

      if (invalid.length) {
        if (status) {
          status.classList.remove("is-success");
          status.textContent = "Please check the highlighted fields so I can reply.";
        }
        invalid[0].focus();
        return;
      }

      const name = form.elements.name.value.trim();
      const from = form.elements.email.value.trim();
      const type = form.elements["project-type"].value;
      const message = form.elements.message.value.trim();

      const subject = "Project enquiry: " + type + " (" + name + ")";
      const body =
        "Hi Obinna,\n\n" +
        "Name: " +
        name +
        "\nEmail: " +
        from +
        "\nProject: " +
        type +
        "\n\n" +
        message +
        "\n\nSent from your portfolio site";

      if (status) {
        status.textContent = "Opening your email app…";
        status.classList.add("is-success");
      }

      window.location.href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }

  /* ---------------------------------------------------------------------
     Smooth in-page links (respect reduced motion)
     --------------------------------------------------------------------- */
  function moveFocusToTarget(target) {
    if (!target) return;

    if (target.id === "top") {
      const logo = target.querySelector(".logo");
      if (logo) {
        logo.focus({ preventScroll: true });
        return;
      }
    }

    const heading = target.matches("h1, h2, h3") ? target : target.querySelector("h1, h2, h3");
    const focusTarget = heading || target;

    if (!focusTarget.hasAttribute("tabindex")) {
      focusTarget.setAttribute("tabindex", "-1");
    }
    focusTarget.focus({ preventScroll: true });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const behavior = reduceMotion.matches ? "auto" : "smooth";
      target.scrollIntoView({ behavior: behavior, block: "start" });
      moveFocusToTarget(target);

      if (history.replaceState) {
        history.replaceState(null, "", targetId);
      }
    });
  });

  // Initial paint
  onScroll();
})();
