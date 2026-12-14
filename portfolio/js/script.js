/* =========================================================================
   KUMKUM KUMARI — PORTFOLIO SCRIPT
   Sections: data, render, filters, modal, theme, nav, scroll fx, form
   ========================================================================= */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -----------------------------------------------------------------------
     1. PROJECT DATA
     Update this array to add, remove or edit projects — the grid, filters
     and modal are all generated from here. `image` paths point at the
     placeholder SVGs in images/projects/; swap them for real screenshots
     whenever you have them (same filenames, just replace the files).
     ----------------------------------------------------------------------- */
  // Note: each project's `github` field currently points at your repositories
  // tab (exact repo URLs weren't provided). Once you have direct links, swap
  // each one in for a more precise "View on GitHub" destination.
  var PROJECTS = [
    {
      id: "resume-screening",
      title: "AI Resume Screening System",
      categories: ["aiml"],
      categoryLabel: "AI/ML · NLP",
      image: "images/projects/resume-screening.svg",
      description: "An intelligent resume screening system that analyzes resumes and compares candidate skills against job requirements to speed up shortlisting.",
      features: [
        "Resume text extraction",
        "Skill extraction",
        "Resume-to-job-description matching",
        "ATS score calculation",
        "Similarity analysis",
        "Resume improvement suggestions"
      ],
      tech: ["Python", "Flask", "NLP", "Scikit-learn"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "3d-optimization",
      title: "3D Model Optimization System",
      categories: ["aiml"],
      categoryLabel: "Machine Learning · 3D Processing",
      image: "images/projects/3d-optimization.svg",
      description: "A machine-learning-based system for optimizing 3D STL models, aimed at making files lighter and cleaner for 3D printing and scanning workflows.",
      features: [
        "STL file processing",
        "Mesh cleaning",
        "Noise removal",
        "Point cloud processing",
        "Triangle optimization",
        "Mesh simplification",
        "Quality analysis"
      ],
      tech: ["Python", "Open3D", "Machine Learning", "NumPy"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "object-detection",
      title: "Real-Time Object Detection & Tracking System",
      categories: ["cv"],
      categoryLabel: "Computer Vision",
      image: "images/projects/object-detection.svg",
      description: "A real-time object detection and tracking system that detects and tracks objects from live camera feeds and video streams, including counting people in and out of a frame.",
      features: [
        "Real-time object detection",
        "Object tracking",
        "Person detection",
        "Video processing",
        "Live camera support",
        "Object counting",
        "IN / OUT counting"
      ],
      tech: ["Python", "YOLO", "OpenCV", "PyTorch", "Flask"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "support-chatbot",
      title: "AI Customer Support Chatbot",
      categories: ["aiml"],
      categoryLabel: "Artificial Intelligence",
      image: "images/projects/support-chatbot.svg",
      description: "An intelligent customer support chatbot capable of answering common customer queries automatically across several support categories.",
      features: [
        "Intent classification",
        "Automated responses",
        "Customer support categories",
        "Order status queries",
        "Payment queries",
        "Refund information",
        "Delivery information",
        "Account support"
      ],
      tech: ["Python", "Machine Learning", "NLP", "Flask"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "spam-classifier",
      title: "Spam Email Classifier",
      categories: ["aiml", "python"],
      categoryLabel: "Machine Learning",
      image: "images/projects/spam-classifier.svg",
      description: "A machine learning model that classifies incoming emails as spam or legitimate based on their content.",
      features: [
        "Email text preprocessing",
        "Text classification",
        "Machine learning prediction",
        "Spam detection",
        "Model training and testing"
      ],
      tech: ["Python", "Scikit-learn", "NLP", "Pandas"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "digit-recognition",
      title: "Handwritten Digit Recognition System",
      categories: ["aiml"],
      categoryLabel: "Deep Learning",
      image: "images/projects/digit-recognition.svg",
      description: "A deep learning system capable of recognizing handwritten digits from images, trained and evaluated for accuracy.",
      features: [
        "Image preprocessing",
        "Digit classification",
        "Model training",
        "Image prediction",
        "Accuracy evaluation"
      ],
      tech: ["Python", "TensorFlow", "Keras", "OpenCV"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "weather-app",
      title: "Weather Application",
      categories: ["python"],
      categoryLabel: "Python Application",
      image: "images/projects/weather-app.svg",
      description: "An application that fetches and displays live weather information for any city the user searches for.",
      features: [
        "City-based weather search",
        "Temperature information",
        "Weather conditions",
        "User-friendly interface"
      ],
      tech: ["Python", "Weather API"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "voice-calculator",
      title: "Voice Calculator Application",
      categories: ["python"],
      categoryLabel: "Python Application",
      image: "images/projects/voice-calculator.svg",
      description: "A calculator application that performs mathematical calculations from spoken voice commands.",
      features: [
        "Voice input",
        "Speech recognition",
        "Mathematical calculations",
        "User-friendly interface"
      ],
      tech: ["Python", "Speech Recognition"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "student-management",
      title: "Student Management System",
      categories: ["web", "python"],
      categoryLabel: "Web Development",
      image: "images/projects/student-management.svg",
      description: "A system for managing student records — from registration to updates and removal — backed by a relational database.",
      features: [
        "Student registration",
        "Student data management",
        "Add student records",
        "Update student information",
        "Delete student records",
        "Database integration"
      ],
      tech: ["Python", "Flask", "MySQL", "HTML", "CSS"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    },
    {
      id: "city-service",
      title: "City Service Platform",
      categories: ["web"],
      categoryLabel: "Web Development",
      image: "images/projects/city-service.svg",
      description: "A hyperlocal service platform connecting users with nearby service providers such as repair, food and tutoring. Built for Hack Horizon 2.0, finishing 25th out of 100+ teams.",
      features: [
        "Service discovery",
        "User-friendly interface",
        "Local service management",
        "Responsive design"
      ],
      tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
      github: "https://github.com/kumkum-2005?tab=repositories",
      demo: ""
    }
  ];

  /* -----------------------------------------------------------------------
     2. RENDER PROJECT CARDS
     ----------------------------------------------------------------------- */
  var grid = document.getElementById("projectsGrid");

  function techTags(list) {
    return list.map(function (t) { return "<span>" + t + "</span>"; }).join("");
  }

  function renderProjects() {
    var html = PROJECTS.map(function (p) {
      var demoBtn = p.demo
        ? '<a href="' + p.demo + '" target="_blank" rel="noopener" class="is-primary">Live Demo</a>'
        : '<span class="is-disabled">Live Demo</span>';
      return (
        '<article class="project-card" data-categories="' + p.categories.join(" ") + '" data-id="' + p.id + '">' +
          '<div class="project-card__media"><img src="' + p.image + '" alt="' + p.title + ' preview" loading="lazy" /></div>' +
          '<div class="project-card__body">' +
            '<span class="project-card__cat">' + p.categoryLabel + '</span>' +
            '<h3 class="project-card__title">' + p.title + '</h3>' +
            '<p class="project-card__desc">' + p.description + '</p>' +
            '<div class="project-card__tech">' + techTags(p.tech) + '</div>' +
            '<div class="project-card__actions">' +
              '<button type="button" class="js-details" data-id="' + p.id + '">Details</button>' +
              '<a href="' + p.github + '" target="_blank" rel="noopener">GitHub</a>' +
              demoBtn +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
    grid.innerHTML = html;
  }

  /* -----------------------------------------------------------------------
     3. FILTERING
     ----------------------------------------------------------------------- */
  var filterButtons = document.querySelectorAll(".filter-btn");

  function applyFilter(filter) {
    var cards = grid.querySelectorAll(".project-card");
    cards.forEach(function (card) {
      var cats = card.getAttribute("data-categories").split(" ");
      var show = filter === "all" || cats.indexOf(filter) !== -1;
      card.classList.toggle("is-hidden", !show);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filterButtons.forEach(function (b) {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      applyFilter(btn.getAttribute("data-filter"));
    });
  });

  /* -----------------------------------------------------------------------
     4. PROJECT DETAIL MODAL
     ----------------------------------------------------------------------- */
  var modal = document.getElementById("projectModal");
  var modalImage = document.getElementById("modalImage");
  var modalCategory = document.getElementById("modalCategory");
  var modalTitle = document.getElementById("modalTitle");
  var modalDescription = document.getElementById("modalDescription");
  var modalFeatures = document.getElementById("modalFeatures");
  var modalTech = document.getElementById("modalTech");
  var modalLinks = document.getElementById("modalLinks");
  var lastFocusedEl = null;

  function openModal(project) {
    modalImage.src = project.image;
    modalImage.alt = project.title + " preview";
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalFeatures.innerHTML = project.features.map(function (f) { return "<li>" + f + "</li>"; }).join("");
    modalTech.innerHTML = techTags(project.tech);

    var links = '<a href="' + project.github + '" target="_blank" rel="noopener" class="btn btn--ghost">View on GitHub</a>';
    if (project.demo) {
      links += '<a href="' + project.demo + '" target="_blank" rel="noopener" class="btn btn--primary">Live Demo</a>';
    }
    modalLinks.innerHTML = links;

    lastFocusedEl = document.activeElement;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal__close").focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  grid.addEventListener("click", function (e) {
    var trigger = e.target.closest(".js-details");
    if (!trigger) return;
    var project = PROJECTS.find(function (p) { return p.id === trigger.getAttribute("data-id"); });
    if (project) openModal(project);
  });

  document.querySelectorAll("[data-close-modal]").forEach(function (el) {
    el.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  /* -----------------------------------------------------------------------
     5. THEME TOGGLE (dark default, persisted for return visits)
     ----------------------------------------------------------------------- */
  var root = document.documentElement;
  var themeToggle = document.getElementById("themeToggle");
  var STORAGE_KEY = "kk-portfolio-theme";

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try { window.localStorage.setItem(STORAGE_KEY, theme); } catch (err) { /* storage unavailable, ignore */ }
  }

  (function initTheme() {
    var saved = null;
    try { saved = window.localStorage.getItem(STORAGE_KEY); } catch (err) { /* ignore */ }
    setTheme(saved === "light" ? "light" : "dark");
  })();

  themeToggle.addEventListener("click", function () {
    var current = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    setTheme(current);
  });

  /* -----------------------------------------------------------------------
     6. NAVIGATION — scroll shadow, mobile menu, active link highlighting
     ----------------------------------------------------------------------- */
  var nav = document.getElementById("siteNav");
  var burger = document.getElementById("navBurger");
  var navLinksEl = document.getElementById("navLinks");
  var navLinkItems = document.querySelectorAll(".nav__link");

  function toggleMenu(open) {
    navLinksEl.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  }

  burger.addEventListener("click", function () {
    toggleMenu(!navLinksEl.classList.contains("is-open"));
  });

  navLinkItems.forEach(function (link) {
    link.addEventListener("click", function () { toggleMenu(false); });
  });

  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id], #home"));

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 12);

    /* scroll progress bar */
    var doc = document.documentElement;
    var scrollTop = doc.scrollTop || document.body.scrollTop;
    var scrollHeight = (doc.scrollHeight || document.body.scrollHeight) - doc.clientHeight;
    var progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    document.getElementById("scrollProgress").style.width = progress + "%";

    /* active nav link */
    var scrollPos = scrollTop + window.innerHeight * 0.3;
    var current = sections[0];
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) current = sec;
    });
    navLinkItems.forEach(function (link) {
      link.classList.toggle("is-active", current && link.getAttribute("href") === "#" + current.id);
    });

    /* back to top visibility */
    backToTop.classList.toggle("is-visible", scrollTop > 500);
  }

  window.addEventListener("scroll", onScroll, { passive: true });

  /* -----------------------------------------------------------------------
     7. BACK TO TOP
     ----------------------------------------------------------------------- */
  var backToTop = document.getElementById("backToTop");
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* -----------------------------------------------------------------------
     8. SCROLL REVEAL ANIMATIONS
     ----------------------------------------------------------------------- */
  function initReveal() {
    var targets = document.querySelectorAll(
      ".skill-card, .project-card, .cert-card, .about__fact, .repo-card, .timeline__item, .contact__row, .stat"
    );
    targets.forEach(function (el) { el.setAttribute("data-reveal", ""); });

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    targets.forEach(function (el) { observer.observe(el); });
  }

  /* -----------------------------------------------------------------------
     9. ANIMATED STAT COUNTERS
     ----------------------------------------------------------------------- */
  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    if (isNaN(target)) return;
    if (prefersReducedMotion) { el.textContent = target; return; }

    var start = 0;
    var duration = 1400;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * (target - start) + start);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target;
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    var counters = document.querySelectorAll(".stat__number[data-count]");
    if (!("IntersectionObserver" in window)) {
      counters.forEach(animateCounter);
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (c) { observer.observe(c); });
  }

  /* -----------------------------------------------------------------------
     10. HERO NETWORK-GRAPH BACKGROUND (canvas)
     ----------------------------------------------------------------------- */
  function initNetworkCanvas() {
    var canvas = document.getElementById("networkCanvas");
    var ctx = canvas.getContext("2d");
    var hero = document.querySelector(".hero");
    var nodes = [];
    var NODE_COUNT = 46;
    var MAX_DIST = 130;
    var width, height, dpr;

    function accentColor() {
      var theme = root.getAttribute("data-theme");
      return theme === "light" ? "91,95,239" : "122,125,245";
    }

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.offsetWidth;
      height = hero.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeNodes() {
      nodes = [];
      for (var i = 0; i < NODE_COUNT; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: (Math.random() - 0.5) * 0.25
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      var color = accentColor();

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (var a = 0; a < nodes.length; a++) {
        for (var b = a + 1; b < nodes.length; b++) {
          var dx = nodes[a].x - nodes[b].x;
          var dy = nodes[a].y - nodes[b].y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < MAX_DIST) {
            ctx.strokeStyle = "rgba(" + color + "," + (0.16 * (1 - dist / MAX_DIST)) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodes[a].x, nodes[a].y);
            ctx.lineTo(nodes[b].x, nodes[b].y);
            ctx.stroke();
          }
        }
      }

      for (var c = 0; c < nodes.length; c++) {
        ctx.fillStyle = "rgba(" + color + ",0.55)";
        ctx.beginPath();
        ctx.arc(nodes[c].x, nodes[c].y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) requestAnimationFrame(draw);
    }

    resize();
    makeNodes();
    draw();

    var resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { resize(); makeNodes(); if (prefersReducedMotion) draw(); }, 200);
    });
  }

  /* -----------------------------------------------------------------------
     11. CONTACT FORM (no backend attached — opens a pre-filled email)
     To wire this up to a real backend later, swap the submit handler
     below for a fetch() call to your endpoint (e.g. Formspree, EmailJS,
     or your own API), or use progressive enhancement.
     ----------------------------------------------------------------------- */
  var form = document.getElementById("contactForm");
  var formStatus = document.getElementById("formStatus");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("emailAddress").value.trim();
    var subject = document.getElementById("subject").value.trim();
    var message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {
      formStatus.textContent = "Please fill in every field before sending.";
      formStatus.classList.add("is-error");
      return;
    }

    var body = "Name: " + name + "\nEmail: " + email + "\n\n" + message;
    var mailto = "mailto:kumkummahto7@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    window.location.href = mailto;
    formStatus.classList.remove("is-error");
    formStatus.textContent = "Opening your email client to send this to Kumkum…";
    form.reset();
  });

  /* -----------------------------------------------------------------------
     12. INIT
     ----------------------------------------------------------------------- */
  document.getElementById("year").textContent = new Date().getFullYear();

  renderProjects();
  initReveal();
  initCounters();
  initNetworkCanvas();
  onScroll();

  window.addEventListener("load", function () {
    var loader = document.getElementById("loader");
    setTimeout(function () { loader.classList.add("is-hidden"); }, 350);
  });
})();
