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
     Project dialog
     --------------------------------------------------------------------- */
  const projects = {
    notjustevent: {
      title: "NotJustEvent",
      eyebrow: "Marketing & product design · 2025",
      summary:
        "NotJustEvent is a SaaS platform that connects event organisers with trusted vendors. As the graphic designer behind its marketing, I created social flyers, reels, blog covers and email templates, and designed the landing page and mobile app experience. The work supported a launch that welcomed over a thousand vendors and organisers.",
      role: "Graphic design, motion and product design",
      deliverables: ["Social flyers & reels", "Blog covers", "Email templates", "Landing page & app UI"],
      tools: "Photoshop · Illustrator · After Effects · Figma",
      cover: "assets/work/notjustevent/cover.webp",
      alt: "NotJustEvent social media flyers and marketing designs",
      dribbble: "https://dribbble.com/shots/26306812-NotJustEvent-Marketing-Designs",
      media: [
        { type: "image", src: "assets/work/notjustevent/cover.webp", alt: "NotJustEvent marketing overview" },
        { type: "image", src: "assets/work/notjustevent/airdrop.webp", alt: "NotJustEvent airdrop campaign flyer" },
        { type: "image", src: "assets/work/notjustevent/design-and-print.webp", alt: "NotJustEvent design and print flyer" },
        { type: "image", src: "assets/work/notjustevent/drink-vendor.webp", alt: "NotJustEvent drink vendor flyer" },
        { type: "image", src: "assets/work/notjustevent/entertainer.webp", alt: "NotJustEvent entertainer vendor flyer" },
        { type: "image", src: "assets/work/notjustevent/event-rentals.webp", alt: "NotJustEvent event rentals vendor flyer" },
        { type: "image", src: "assets/work/notjustevent/hairstylist.webp", alt: "NotJustEvent hairstylist vendor flyer" },
        { type: "image", src: "assets/work/notjustevent/keep-your-eyes-open.webp", alt: "NotJustEvent Keep Your Eyes Open campaign flyer" },
        { type: "image", src: "assets/work/notjustevent/new-month.webp", alt: "NotJustEvent new month campaign flyer" },
        { type: "image", src: "assets/work/notjustevent/nje-referral-2.webp", alt: "NotJustEvent referral campaign flyer" },
        { type: "image", src: "assets/work/notjustevent/oct-24.webp", alt: "NotJustEvent October campaign flyer" },
        { type: "image", src: "assets/work/notjustevent/platform-for-event-vendors.webp", alt: "NotJustEvent platform for event vendors flyer" },
        { type: "image", src: "assets/work/notjustevent/three-problems-6.webp", alt: "NotJustEvent Three Problems social flyer" },
        { type: "image", src: "assets/work/notjustevent/three-problems-10.webp", alt: "NotJustEvent Three Problems social flyer" },
        { type: "image", src: "assets/work/notjustevent/videographer.webp", alt: "NotJustEvent videographer vendor flyer" },
        { type: "image", src: "assets/work/notjustevent/your-business-needs-notjustevent.webp", alt: "NotJustEvent Your Business Needs NotJustEvent flyer" },
        {
          type: "video",
          src: "assets/work/notjustevent/video.mp4",
          poster: "assets/work/notjustevent/video-poster.webp",
          alt: "NotJustEvent social media video",
        },
      ],
    },
    "fly-birdie": {
      title: "Fly Birdie",
      eyebrow: "Campaign flyers · 2024",
      summary:
        "Fly Birdie is a Web 3 game with a playful, high-energy world. This flyer series translates that energy into bold typography, character-led visuals and a flexible campaign frame that holds up across social posts and promo screens.",
      role: "Campaign design & art direction",
      deliverables: ["Flyer series", "Social campaign visuals", "Promo graphics"],
      tools: "Photoshop · Illustrator",
      cover: "assets/work/fly-birdie/cover.webp",
      alt: "Fly Birdie Web 3 game flyer designs in a bold campaign style",
      dribbble: "https://dribbble.com/shots/24971966-Fly-Birdie-Web-3-Game-Flyer-Designs",
      media: [
        { type: "image", src: "assets/work/fly-birdie/cover.webp", alt: "Fly Birdie campaign flyer design" },
        { type: "image", src: "assets/work/fly-birdie/1.webp", alt: "Fly Birdie game flyer design" },
        { type: "image", src: "assets/work/fly-birdie/2.webp", alt: "Fly Birdie social media flyer" },
        { type: "image", src: "assets/work/fly-birdie/3.webp", alt: "Fly Birdie promotional graphic" },
      ],
    },
    "rei-opt-outside": {
      title: "REI Opt Outside",
      eyebrow: "Social campaign · 2023",
      summary:
        "A set of ad mockups exploring REI's Opt Outside campaign across social and outdoor placements. Expansive outdoor imagery and clear, confident type keep the message immediate in a feed or on the street.",
      role: "Campaign design & mockup art direction",
      deliverables: ["Social ad mockups", "Out-of-home placements", "Campaign visuals"],
      tools: "Photoshop · Illustrator",
      cover: "assets/work/rei-opt-outside/cover.webp",
      alt: "REI Opt Outside social media ad mockups with outdoor imagery",
      dribbble:
        "https://dribbble.com/shots/23590137-Ad-Mockups-for-REI-Opt-Outside-Social-Media-Marketing-Campaign",
      media: [
        { type: "image", src: "assets/work/rei-opt-outside/cover.webp", alt: "REI Opt Outside campaign ad mockup" },
        { type: "image", src: "assets/work/rei-opt-outside/1.webp", alt: "REI Opt Outside social media ad" },
        { type: "image", src: "assets/work/rei-opt-outside/2.webp", alt: "REI Opt Outside outdoor placement" },
        { type: "image", src: "assets/work/rei-opt-outside/3.webp", alt: "REI Opt Outside campaign graphic" },
      ],
    },
    "pay-with-tether": {
      title: "Pay with Tether",
      eyebrow: "Campaign & motion · 2023",
      summary:
        "A multi-touch campaign for Pay with Tether. I designed the social flyers, built the campaign video and shaped the landing page, keeping one clear visual language across every touchpoint.",
      role: "Campaign design, motion & landing page",
      deliverables: ["Social flyers", "Campaign video", "Landing page"],
      tools: "Photoshop · Illustrator · After Effects · Figma",
      cover: "assets/work/pay-with-tether/cover.webp",
      alt: "Pay with Tether campaign flyers and green brand visuals",
      dribbble: "https://dribbble.com/shots/21704770-Pay-with-Tether-Marketing-Campaign",
      media: [
        { type: "image", src: "assets/work/pay-with-tether/cover.webp", alt: "Pay with Tether campaign overview" },
        { type: "image", src: "assets/work/pay-with-tether/1.webp", alt: "Pay with Tether social media flyer" },
        { type: "image", src: "assets/work/pay-with-tether/2.webp", alt: "Pay with Tether campaign graphic" },
        { type: "image", src: "assets/work/pay-with-tether/3.webp", alt: "Pay with Tether landing page visual" },
        {
          type: "video",
          src: "assets/work/pay-with-tether/video.mp4",
          poster: "assets/work/pay-with-tether/video-poster.webp",
          alt: "Pay with Tether campaign video",
        },
      ],
    },
    truzact: {
      title: "Truzact",
      eyebrow: "Product marketing · 2023",
      summary:
        "Truzact is a crypto savings and investment app. Working with the founders and marketing team, I created a friendly fintech visual language (blue, human, approachable) and produced the product videos and social flyers used to promote new features.",
      role: "Visual design, motion & campaign assets",
      deliverables: ["Product videos", "Social flyers", "Feature update graphics"],
      tools: "Photoshop · Illustrator · After Effects",
      cover: "assets/work/truzact/cover.webp",
      alt: "Truzact crypto app product promotion designs in blue",
      dribbble: "https://dribbble.com/shots/21258628-Truzact-Product-Promotion-Designs",
      media: [
        { type: "image", src: "assets/work/truzact/cover.webp", alt: "Truzact product promotion overview" },
        { type: "image", src: "assets/work/truzact/1.webp", alt: "Truzact social media flyer" },
        { type: "image", src: "assets/work/truzact/2.webp", alt: "Truzact feature update graphic" },
        { type: "image", src: "assets/work/truzact/3.webp", alt: "Truzact app promotion visual" },
        {
          type: "video",
          src: "assets/work/truzact/video.mp4",
          poster: "assets/work/truzact/video-poster.webp",
          alt: "Truzact product promotion video",
        },
      ],
    },
    "coders-triangle": {
      title: "Coders Triangle",
      eyebrow: "Rebranding · 2023",
      summary:
        "A full rebrand for Coders Triangle. I interviewed the founders to understand the brand's goals, audience and the emotions the logo should evoke, then moved from notes and sketches to a final identity the team approved. The system rolled out across social banners and motion.",
      role: "Brand strategy, identity design & rollout",
      deliverables: ["Logo redesign", "Brand system", "Social banners", "Logo animation"],
      tools: "Illustrator · Photoshop · After Effects",
      cover: "assets/work/coders-triangle/cover.webp",
      alt: "Coders Triangle rebrand logo and social media assets",
      dribbble: "https://dribbble.com/shots/21258523-Coders-Triangle-Re-Branding",
      media: [
        { type: "image", src: "assets/work/coders-triangle/cover.webp", alt: "Coders Triangle rebrand overview" },
        { type: "image", src: "assets/work/coders-triangle/1.webp", alt: "Coders Triangle logo design" },
        { type: "image", src: "assets/work/coders-triangle/2.webp", alt: "Coders Triangle brand application" },
        { type: "image", src: "assets/work/coders-triangle/3.webp", alt: "Coders Triangle social media banner" },
        {
          type: "video",
          src: "assets/work/coders-triangle/video.mp4",
          poster: "assets/work/coders-triangle/video-poster.webp",
          alt: "Coders Triangle logo animation",
        },
      ],
    },
    skiipeapp: {
      title: "SkiipeApp",
      eyebrow: "App launch · 2023",
      summary:
        "Skiipe is a social e-commerce app connecting people with merchants nearby. I worked with the founders to translate their vision into launch visuals for the App Store and Google Play, plus a product video, logo animation and Instagram carousels that explained the app to new users.",
      role: "Visual design, motion & launch campaign",
      deliverables: ["App store banners", "Product video", "Logo animation", "Social carousels"],
      tools: "Photoshop · Illustrator · After Effects · Figma",
      cover: "assets/work/skiipeapp/cover.webp",
      alt: "SkiipeApp app store banners and social launch designs",
      dribbble: "https://dribbble.com/shots/21256158-SkiipeApp-Graphic-Designs",
      media: [
        { type: "image", src: "assets/work/skiipeapp/cover.webp", alt: "SkiipeApp launch campaign overview" },
        { type: "image", src: "assets/work/skiipeapp/1.webp", alt: "SkiipeApp app store banner" },
        { type: "image", src: "assets/work/skiipeapp/2.webp", alt: "SkiipeApp social media carousel" },
        { type: "image", src: "assets/work/skiipeapp/3.webp", alt: "SkiipeApp promotional graphic" },
        {
          type: "video",
          src: "assets/work/skiipeapp/video.mp4",
          poster: "assets/work/skiipeapp/video-poster.webp",
          alt: "SkiipeApp launch video",
        },
      ],
    },
  };

  const dialog = document.getElementById("project-dialog");
  const dialogImage = document.getElementById("project-dialog-image");
  const dialogVideo = document.getElementById("project-dialog-video");
  const dialogThumbs = document.getElementById("project-dialog-thumbs");
  const dialogEyebrow = document.getElementById("project-dialog-eyebrow");
  const dialogTitle = document.getElementById("project-dialog-title");
  const dialogSummary = document.getElementById("project-dialog-summary");
  const dialogRole = document.getElementById("project-dialog-role");
  const dialogDeliverables = document.getElementById("project-dialog-deliverables");
  const dialogTools = document.getElementById("project-dialog-tools");
  const dialogClose = document.querySelector(".project-dialog__close");
  const dialogCta = document.getElementById("project-dialog-cta");
  const dialogLink = document.getElementById("project-dialog-link");

  function stopDialogVideo() {
    if (!dialogVideo) return;
    dialogVideo.pause();
    dialogVideo.hidden = true;
    dialogVideo.removeAttribute("src");
    dialogVideo.removeAttribute("poster");
    dialogVideo.load();
  }

  function showMedia(item, autoplay) {
    if (!item) return;

    if (item.type === "video") {
      if (dialogImage) dialogImage.hidden = true;
      if (!dialogVideo) return;

      dialogVideo.hidden = false;
      if (dialogVideo.getAttribute("src") !== item.src) {
        dialogVideo.src = item.src;
        dialogVideo.poster = item.poster || "";
        dialogVideo.load();
      }
      dialogVideo.setAttribute("aria-label", item.alt || "Project video");

      if (autoplay && !reduceMotion.matches) {
        const play = dialogVideo.play();
        if (play && play.catch) play.catch(function () {});
      }
      return;
    }

    if (dialogVideo) {
      dialogVideo.pause();
      dialogVideo.hidden = true;
    }
    if (dialogImage) {
      dialogImage.hidden = false;
      dialogImage.src = item.src;
      dialogImage.alt = item.alt || "";
    }
  }

  function buildThumbs(project) {
    if (!dialogThumbs) return;
    dialogThumbs.replaceChildren();

    project.media.forEach(function (item, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "project-dialog__thumb";
      if (item.type === "video") button.classList.add("project-dialog__thumb--video");
      button.setAttribute(
        "aria-label",
        (item.type === "video" ? "Play " : "View ") + (item.alt || "project media")
      );
      button.setAttribute("aria-pressed", index === 0 ? "true" : "false");

      const thumb = document.createElement("img");
      thumb.src = item.type === "video" ? item.poster : item.src;
      thumb.alt = "";
      thumb.decoding = "async";
      button.appendChild(thumb);

      button.addEventListener("click", function () {
        Array.prototype.forEach.call(dialogThumbs.children, function (thumbButton) {
          thumbButton.setAttribute("aria-pressed", "false");
        });
        button.setAttribute("aria-pressed", "true");
        showMedia(item, item.type === "video");
      });

      dialogThumbs.appendChild(button);
    });
  }

  function openProject(key) {
    const project = projects[key];
    if (!project || !dialog) return;

    dialogEyebrow.textContent = project.eyebrow;
    dialogTitle.textContent = project.title;
    dialogSummary.textContent = project.summary;
    dialogRole.textContent = project.role;
    dialogTools.textContent = project.tools;

    if (dialogLink) dialogLink.href = project.dribbble;

    dialogDeliverables.replaceChildren();
    project.deliverables.forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      dialogDeliverables.appendChild(li);
    });

    stopDialogVideo();
    buildThumbs(project);
    showMedia(project.media[0], false);

    dialog.showModal();
    document.body.classList.add("dialog-open");
    if (dialogClose) dialogClose.focus({ preventScroll: true });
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
      stopDialogVideo();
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
