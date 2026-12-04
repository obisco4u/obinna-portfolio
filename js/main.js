/* ==========================================================================
   Obinna — portfolio interactions
   ========================================================================== */

(function () {
  "use strict";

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
      link.classList.toggle("is-active", link.dataset.nav === current);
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

  function openMenu() {
    if (!menu) return;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    document.body.classList.add("menu-open");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    window.setTimeout(function () {
      if (menuNavLinks[0]) menuNavLinks[0].focus({ preventScroll: true });
    }, 250);
  }

  function closeMenu(restoreFocus) {
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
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
    if (event.key === "Escape" && menu && menu.classList.contains("is-open")) {
      closeMenu(true);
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
     Project dialog
     --------------------------------------------------------------------- */
  const projects = {
    aso: {
      title: "Aso Atelier",
      eyebrow: "Brand identity · 2025",
      summary:
        "A contemporary fashion label rooted in texture and craft needed an identity that could feel quiet next to the garments, yet bold enough to hold a lookbook cover, a woven label or a phone screen. I built a system around a confident wordmark, a warm neutral palette and one unmistakable orange accent.",
      role: "Identity design, art direction & brand guidelines",
      deliverables: ["Logo suite", "Colour & type system", "Brand guidelines", "Social templates"],
      tools: "Illustrator · Photoshop · Figma",
      image: "assets/work/aso.svg",
      alt: "Aso Atelier identity: bold black and orange circles with oversized serif type",
    },
    kola: {
      title: "Kola Coffee",
      eyebrow: "Packaging · 2025",
      summary:
        "A small-batch coffee roaster needed packaging that could stand out in a crowded independent aisle without shouting. The result is a tactile, shelf-ready system built around a confident orange label, a warm cream pouch and a wordmark that reads from three metres away.",
      role: "Packaging design & art direction",
      deliverables: ["Pouch & label system", "Range variants", "Print-ready artwork", "Retail mockups"],
      tools: "Illustrator · Photoshop",
      image: "assets/work/kola.svg",
      alt: "Kola Coffee packaging: cream coffee pouch with an orange label on cobalt blue",
    },
    pulse: {
      title: "Pulse Festival",
      eyebrow: "Campaign · 2024",
      summary:
        "A three-day music festival needed a campaign with the energy of a headline set. Concentric rings, hard type and a fluorescent palette gave the team one flexible visual language that could stretch from billboards and posters to wristbands and social cut-downs.",
      role: "Campaign concept, art direction & layout",
      deliverables: ["Key visual", "Poster series", "Social kit", "Merchandise graphics"],
      tools: "Illustrator · Photoshop · Figma",
      image: "assets/work/pulse.svg",
      alt: "Pulse Festival poster: concentric rings and bold black type on orange",
    },
    dune: {
      title: "Dune Journal",
      eyebrow: "Editorial · 2024",
      summary:
        "An independent culture journal wanted its fourth issue to feel collectible. A restrained grid, dramatic photography and a masthead with real presence turned the cover into an object people want to keep on the shelf — not just scroll past.",
      role: "Editorial design & art direction",
      deliverables: ["Cover design", "Spread system", "Typographic hierarchy", "Print specification"],
      tools: "Photoshop · Illustrator",
      image: "assets/work/dune.svg",
      alt: "Dune Journal cover with a desert photograph and oversized serif masthead",
    },
    mila: {
      title: "Mila Skin",
      eyebrow: "Identity & packaging · 2023",
      summary:
        "Mila Skin needed an identity that felt calm, considered and genuinely modern. Soft packaging shapes, a warm sage and terracotta palette and a serif wordmark created a brand that feels as good on a bathroom shelf as it does in a feed.",
      role: "Identity & packaging design",
      deliverables: ["Wordmark & monogram", "Packaging system", "Label artwork", "Brand sheet"],
      tools: "Illustrator · Photoshop · Figma",
      image: "assets/work/mila.svg",
      alt: "Mila Skin bottles in cream and sage with a terracotta sun",
    },
    orbit: {
      title: "Orbit",
      eyebrow: "Digital campaign · 2023",
      summary:
        "A fintech app launch needed thumb-stopping creative for paid social and the app stores. I built a high-contrast campaign system that balanced product screens with a playful, human tone — and kept every format recognisably Orbit.",
      role: "Campaign design & digital art direction",
      deliverables: ["Key visuals", "Social ad set", "App store screens", "Motion-ready assets"],
      tools: "Figma · Photoshop · Illustrator",
      image: "assets/work/orbit.svg",
      alt: "Orbit fintech campaign artwork with a dark app screen on a yellow background",
    },
  };

  const dialog = document.getElementById("project-dialog");
  const dialogImage = document.getElementById("project-dialog-image");
  const dialogEyebrow = document.getElementById("project-dialog-eyebrow");
  const dialogTitle = document.getElementById("project-dialog-title");
  const dialogSummary = document.getElementById("project-dialog-summary");
  const dialogRole = document.getElementById("project-dialog-role");
  const dialogDeliverables = document.getElementById("project-dialog-deliverables");
  const dialogTools = document.getElementById("project-dialog-tools");
  const dialogClose = document.querySelector(".project-dialog__close");
  const dialogCta = document.getElementById("project-dialog-cta");
  let lastFocused = null;

  function openProject(key) {
    const project = projects[key];
    if (!project || !dialog) return;

    lastFocused = document.activeElement;
    dialogImage.src = project.image;
    dialogImage.alt = project.alt;
    dialogEyebrow.textContent = project.eyebrow;
    dialogTitle.textContent = project.title;
    dialogSummary.textContent = project.summary;
    dialogRole.textContent = project.role;
    dialogTools.textContent = project.tools;

    dialogDeliverables.replaceChildren();
    project.deliverables.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      dialogDeliverables.appendChild(li);
    });

    dialog.showModal();
    document.body.classList.add("dialog-open");
  }

  function closeProject() {
    if (dialog && dialog.open) dialog.close();
  }

  document.querySelectorAll("[data-project]").forEach(function (card) {
    const key = card.dataset.project;

    const open = function (event) {
      if (event.type === "click" && event.target.closest("a")) return;
      openProject(key);
    };

    card.addEventListener("click", function (event) {
      const button = event.target.closest(".work-card__media");
      if (button) {
        event.preventDefault();
        openProject(key);
      } else {
        open(event);
      }
    });
  });

  if (dialog) {
    dialog.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
    });

    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) closeProject();
    });

    if (dialogClose) dialogClose.addEventListener("click", closeProject);

    if (dialogCta) {
      dialogCta.addEventListener("click", function () {
        closeProject();
      });
    }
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
            showToast("Email copied — talk soon.");
          })
          .catch(function () {
            showToast(legacyCopy(text) ? "Email copied — talk soon." : text);
          });
      } else {
        showToast(legacyCopy(text) ? "Email copied — talk soon." : text);
      }
    });
  });

  /* ---------------------------------------------------------------------
     Contact form → mailto
     --------------------------------------------------------------------- */
  const form = document.getElementById("contact-form");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const status = form.querySelector(".form-status");

      if (!form.checkValidity()) {
        form.reportValidity();
        if (status) status.textContent = "Please fill in the required fields so I can reply.";
        return;
      }

      const name = form.elements.name.value.trim();
      const from = form.elements.email.value.trim();
      const type = form.elements["project-type"].value;
      const message = form.elements.message.value.trim();

      const subject = "Project enquiry — " + type + " (" + name + ")";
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
        "\n\n— Sent from your portfolio site";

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
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      const behavior = reduceMotion.matches ? "auto" : "smooth";
      target.scrollIntoView({ behavior: behavior, block: "start" });

      if (history.replaceState) {
        history.replaceState(null, "", targetId);
      }
    });
  });

  // Initial paint
  onScroll();
})();
