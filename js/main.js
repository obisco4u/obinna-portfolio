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

  /* ---------------------------------------------------------------------
     Work section sticky stacking
     Each project card sticks under the header; as the next card slides
     over it, the covered card scales down towards 0.8 (scroll-linked,
     the Portavia stacking effect). The banner closing the section acts
     as the final cover for the last card.

     Fluidity (Apple HIG motion guidance: feedback should follow the
     gesture directly, stay brief, and never lag the input):
     - No layout reads per frame. Natural card positions are cached
       (grid top + layout heights, both immune to sticky/scale shifts)
       and re-measured only on load/fonts/resize.
     - Scale maps 1:1 to scroll position — applied on the compositor
       via the CSS `scale` property, with no smoothing lag trailing
       the finger and no writes when a card's value is unchanged.
     - The frame loop only runs while the section is near the viewport.
     --------------------------------------------------------------------- */
  const stackCards = Array.from(
    document.querySelectorAll(".work-grid > .work-card:not(.work-card--wide)")
  );
  const stackBanner = document.querySelector(".work-card--wide");
  const stackGrid = document.querySelector(".work-grid");

  if (stackCards.length && stackGrid && !reduceMotion.matches) {
    let stickyTop = 100;
    let viewportH = window.innerHeight;
    let stackTicking = false;
    let stackDocTops = [];
    let stackDocBottom = 0;
    const appliedScales = stackCards.map(function () {
      return 1;
    });

    function measureStack() {
      // Match the CSS stick offset exactly (the header element can be
      // shorter than its --header-h token on small screens).
      const headerToken = parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-h"
        )
      );
      stickyTop = (isNaN(headerToken) ? 84 : headerToken) + 16;
      viewportH = window.innerHeight;

      // Natural (unstuck) document positions from the static grid
      // container plus layout heights/margins — valid at any scroll
      // position and unaffected by sticky shifts or scale transforms.
      let cursor = stackGrid.getBoundingClientRect().top + window.scrollY;
      const items = stackBanner
        ? stackCards.concat(stackBanner)
        : stackCards;
      stackDocTops = items.map(function (el) {
        const top = cursor;
        const marginBottom =
          parseFloat(getComputedStyle(el).marginBottom) || 0;
        cursor += el.offsetHeight + marginBottom;
        return top;
      });
      stackDocBottom = cursor;
    }

    function stackFrame() {
      stackTicking = false;
      const y = window.scrollY;

      // Sleep while the section is far from the viewport.
      if (y + viewportH < stackDocTops[0] - 200 || y > stackDocBottom + 200) {
        return;
      }

      const travel = Math.max(1, viewportH - stickyTop);

      stackCards.forEach(function (card, index) {
        const coverDocTop = stackDocTops[index + 1];
        if (coverDocTop === undefined) return;
        // Pure arithmetic from the cached layout: no reads, no reflow.
        const progress = Math.min(
          1,
          Math.max(0, (viewportH - (coverDocTop - y)) / travel)
        );
        const scale = Math.round((1 - progress * 0.2) * 1000) / 1000;
        if (scale === appliedScales[index]) return;
        appliedScales[index] = scale;
        card.style.scale = scale >= 0.9995 ? "" : String(scale);
        // Promote a layer only while this card is actually transitioning.
        card.style.willChange =
          progress > 0.02 && progress < 0.98 ? "scale" : "";
      });
    }

    function requestStackUpdate() {
      if (!stackTicking) {
        stackTicking = true;
        window.requestAnimationFrame(stackFrame);
      }
    }

    let resizeTimer = 0;
    window.addEventListener("scroll", requestStackUpdate, { passive: true });
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        measureStack();
        requestStackUpdate();
      }, 120);
    });
    window.addEventListener("load", function () {
      measureStack();
      requestStackUpdate();
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        measureStack();
        requestStackUpdate();
      });
    }
    measureStack();
    requestStackUpdate();
  }

  /* ---------------------------------------------------------------------
     Case-study carousels
     Native horizontal scroll-snap tracks with prev/next controls and a
     position counter. Same-size slides keep the artwork uncropped.
     --------------------------------------------------------------------- */
  const carousels = document.querySelectorAll(".case-carousel");

  carousels.forEach(function (carousel) {
    const track = carousel.querySelector(".case-carousel__track");
    const slides = track
      ? Array.from(track.querySelectorAll(".case-carousel__slide"))
      : [];
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const indexEl = carousel.querySelector("[data-carousel-index]");

    if (!track || !slides.length || !prevBtn || !nextBtn || !indexEl) return;

    let step = 1;
    let ticking = false;

    /* Slides are lazy-loaded images inside a horizontal track, so the browser
       would not fetch a slide until it is scrolled into view -- leaving a gap
       when the next button is pressed. Load the whole set shortly before the
       carousel reaches the viewport. */
    if ("IntersectionObserver" in window) {
      const preloadSlides = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            slides.forEach(function (slide) {
              const img = slide.querySelector("img");
              if (img && img.loading !== "eager") img.loading = "eager";
            });
            preloadSlides.disconnect();
          });
        },
        { rootMargin: "1000px 0px" }
      );

      preloadSlides.observe(carousel);
    }

    function measureCarousel() {
      const styles = window.getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      step = slides[0].getBoundingClientRect().width + gap || 1;
    }

    function updateCarousel() {
      ticking = false;
      const max = Math.max(track.scrollWidth - track.clientWidth, 0);
      let index = Math.round(track.scrollLeft / step) + 1;
      if (track.scrollLeft >= max - 2) index = slides.length;
      index = Math.min(Math.max(index, 1), slides.length);

      indexEl.textContent = String(index);
      prevBtn.disabled = track.scrollLeft <= 2;
      nextBtn.disabled = track.scrollLeft >= max - 2;
    }

    function requestCarouselUpdate() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateCarousel);
    }

    function moveCarousel(direction) {
      track.scrollBy({
        left: direction * step,
        behavior: reduceMotion.matches ? "auto" : "smooth",
      });
    }

    prevBtn.addEventListener("click", function () {
      moveCarousel(-1);
    });

    nextBtn.addEventListener("click", function () {
      moveCarousel(1);
    });

    track.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCarousel(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCarousel(1);
      }
    });

    track.addEventListener("scroll", requestCarouselUpdate, { passive: true });

    window.addEventListener("resize", function () {
      measureCarousel();
      requestCarouselUpdate();
    });

    measureCarousel();
    updateCarousel();
  });

  /* ---------------------------------------------------------------------
     Case-study image lightbox
     Click or tap a case image to view it full size; click again to zoom
     to its natural size. Arrow keys browse, Escape closes.
     --------------------------------------------------------------------- */
  const lightboxItems = Array.from(
    document.querySelectorAll(".case-hero__media img, .case-flow .case-media img")
  )
    .filter(function (img) {
      return !img.closest("a") && !img.closest(".case-media--macbook");
    })
    .map(function (img) {
      const figure = img.closest("figure");
      const captionEl = figure ? figure.querySelector("figcaption") : null;
      return {
        img: img,
        trigger: figure || img,
        src: img.currentSrc || img.src,
        alt: img.alt || "",
        caption:
          (captionEl && captionEl.textContent.trim()) || img.alt || "",
      };
    });

  if (lightboxItems.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image viewer");
    lightbox.hidden = true;
    lightbox.innerHTML =
      '<button type="button" class="lightbox__btn lightbox__close" aria-label="Close image viewer">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>' +
      '<button type="button" class="lightbox__btn lightbox__prev" aria-label="Previous image">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>' +
      '<button type="button" class="lightbox__btn lightbox__next" aria-label="Next image">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>' +
      '<div class="lightbox__stage"><img alt="" /></div>' +
      '<p class="lightbox__caption"><span class="lightbox__caption-text"></span>' +
      '<span class="lightbox__count"></span></p>';
    document.body.appendChild(lightbox);

    const stage = lightbox.querySelector(".lightbox__stage");
    const stageImg = stage.querySelector("img");
    const captionText = lightbox.querySelector(".lightbox__caption-text");
    const counter = lightbox.querySelector(".lightbox__count");
    const closeBtn = lightbox.querySelector(".lightbox__close");
    const prevBtn = lightbox.querySelector(".lightbox__prev");
    const nextBtn = lightbox.querySelector(".lightbox__next");
    const multiple = lightboxItems.length > 1;

    let currentIndex = 0;
    let lastTrigger = null;
    let isOpen = false;

    prevBtn.hidden = !multiple;
    nextBtn.hidden = !multiple;

    function preloadItem(index) {
      const item = lightboxItems[index];
      if (!item) return;
      const preloader = new Image();
      preloader.src = item.src;
    }

    function showItem(index) {
      currentIndex =
        ((index % lightboxItems.length) + lightboxItems.length) %
        lightboxItems.length;
      const item = lightboxItems[currentIndex];

      lightbox.classList.remove("is-zoomed");
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
      stageImg.src = item.src;
      stageImg.alt = item.alt;
      captionText.textContent = item.caption;
      counter.textContent =
        lightboxItems.length > 1
          ? currentIndex + 1 + " / " + lightboxItems.length
          : "";

      if (multiple) {
        preloadItem(currentIndex + 1);
        preloadItem(currentIndex - 1);
      }
    }

    function openLightbox(index, trigger) {
      lastTrigger = trigger || null;
      isOpen = true;
      showItem(index);
      lightbox.hidden = false;
      document.body.classList.add("lightbox-open");
      window.requestAnimationFrame(function () {
        lightbox.classList.add("is-open");
      });
      closeBtn.focus({ preventScroll: true });
    }

    function closeLightbox() {
      isOpen = false;
      lightbox.classList.remove("is-open", "is-zoomed");
      lightbox.hidden = true;
      document.body.classList.remove("lightbox-open");
      stageImg.removeAttribute("src");
      if (lastTrigger && document.contains(lastTrigger)) {
        lastTrigger.focus({ preventScroll: true });
      }
    }

    lightboxItems.forEach(function (item, index) {
      const trigger = item.trigger;
      trigger.setAttribute("tabindex", "0");
      trigger.setAttribute("role", "button");
      trigger.setAttribute(
        "aria-label",
        item.caption ? "View full-size image: " + item.caption : "View full-size image"
      );

      item.img.addEventListener("click", function (event) {
        event.preventDefault();
        openLightbox(index, trigger);
      });

      trigger.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openLightbox(index, trigger);
        }
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", function () {
      showItem(currentIndex - 1);
    });
    nextBtn.addEventListener("click", function () {
      showItem(currentIndex + 1);
    });

    stage.addEventListener("click", function (event) {
      if (event.target === stageImg) {
        lightbox.classList.toggle("is-zoomed");
      } else if (event.target === stage) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!isOpen) return;

      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft" && multiple) {
        showItem(currentIndex - 1);
      } else if (event.key === "ArrowRight" && multiple) {
        showItem(currentIndex + 1);
      } else if (event.key === "Tab") {
        const focusable = [closeBtn, prevBtn, nextBtn].filter(function (button) {
          return !button.hidden;
        });
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Initial paint
  onScroll();
})();
