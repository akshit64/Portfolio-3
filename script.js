/* ============================================================
   Interactive Portfolio Controller — Mayank Singh
   ============================================================ */

(() => {
  "use strict";

  const app = document.getElementById("portfolioApp");
  const preloader = document.getElementById("preloader");

  // 1. Preloader Dismissal
  const hidePreloader = () => {
    if (preloader && !preloader.classList.contains("is-done")) {
      preloader.classList.add("is-done");
    }
  };
  window.addEventListener("load", () => setTimeout(hidePreloader, 280));
  setTimeout(hidePreloader, 1200);

  // 2. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const THEME_KEY = "mayank_portfolio_theme";

  const applyTheme = (isDark) => {
    app.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
    }
  };

  try {
    if (localStorage.getItem(THEME_KEY) === "dark") {
      applyTheme(true);
    }
  } catch (_) {
    // Ignore storage errors in restricted contexts
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextDark = !app.classList.contains("dark-mode");
      applyTheme(nextDark);
      try {
        localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
      } catch (_) {}
    });
  }

  // 3. Cursor-Aware Radial Button Spread (.btn-spread)
  document.querySelectorAll(".btn-spread").forEach((btn) => {
    const updateOrigin = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      btn.style.setProperty("--spread-x", `${x.toFixed(1)}%`);
      btn.style.setProperty("--spread-y", `${y.toFixed(1)}%`);
    };
    btn.addEventListener("mouseenter", updateOrigin);
    btn.addEventListener("mousemove", updateOrigin);
  });

  // 4. Mobile Navigation Menu
  const navToggle = document.getElementById("navToggle");
  const mobileNav = document.getElementById("mobileNav");

  const closeMobileNav = () => {
    if (!mobileNav || !navToggle) return;
    mobileNav.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      navToggle.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    document.addEventListener("click", (e) => {
      if (!mobileNav.hidden && !mobileNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMobileNav();
      }
    });
  }

  // 5. Scroll-Spy Active Navigation Highlighting
  const navLinks = Array.from(document.querySelectorAll(".navbar .nav-link, .mobile-nav-link"));
  const sections = Array.from(document.querySelectorAll("main .section"));

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 6. Experience Auto-Rotating Carousel
  const expSlides = Array.from(document.querySelectorAll(".exp-slide"));
  const expDots = Array.from(document.querySelectorAll(".exp-dot"));
  const expToggleBtn = document.getElementById("expToggleBtn");
  const expToggleIcon = document.getElementById("expToggleIcon");
  const expProgressFill = document.getElementById("expProgressFill");

  let expIndex = 0;
  let expPlaying = true;
  let expTimer = null;

  const restartProgressBar = () => {
    if (!expProgressFill) return;
    expProgressFill.classList.remove("is-running");
    void expProgressFill.offsetWidth;
    if (expPlaying) {
      expProgressFill.classList.add("is-running");
    }
  };

  const showExpSlide = (idx) => {
    expIndex = (idx + expSlides.length) % expSlides.length;
    expSlides.forEach((slide, i) => slide.classList.toggle("is-active", i === expIndex));
    expDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === expIndex);
      dot.setAttribute("aria-selected", String(i === expIndex));
    });
    restartProgressBar();
  };

  const startExpAuto = () => {
    clearInterval(expTimer);
    if (!expPlaying) return;
    restartProgressBar();
    expTimer = setInterval(() => showExpSlide(expIndex + 1), 6000);
  };

  expDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const target = Number(dot.dataset.target || 0);
      showExpSlide(target);
      startExpAuto();
    });
  });

  if (expToggleBtn) {
    expToggleBtn.addEventListener("click", () => {
      expPlaying = !expPlaying;
      if (expToggleIcon) {
        expToggleIcon.textContent = expPlaying ? "❚❚" : "▶";
      }
      expToggleBtn.setAttribute("aria-label", expPlaying ? "Pause auto-rotation" : "Resume auto-rotation");
      if (expPlaying) {
        startExpAuto();
      } else {
        clearInterval(expTimer);
        if (expProgressFill) expProgressFill.classList.remove("is-running");
      }
    });
  }

  if (expSlides.length) {
    startExpAuto();
  }

  // 7. Featured Projects Slider Controls
  const projectsSlider = document.getElementById("projectsSlider");
  const projPrev = document.getElementById("projPrev");
  const projNext = document.getElementById("projNext");

  if (projectsSlider && projPrev && projNext) {
    projPrev.addEventListener("click", () => {
      projectsSlider.scrollBy({ left: -370, behavior: "smooth" });
    });
    projNext.addEventListener("click", () => {
      projectsSlider.scrollBy({ left: 370, behavior: "smooth" });
    });
  }

  // 8. Horizontal Expandable Skills Accordion
  const skillPanels = Array.from(document.querySelectorAll(".skill-panel"));
  const activateSkillPanel = (targetPanel) => {
    skillPanels.forEach((panel) => {
      const active = panel === targetPanel;
      panel.classList.toggle("is-expanded", active);
      panel.setAttribute("aria-expanded", String(active));
    });
  };

  skillPanels.forEach((panel) => {
    panel.addEventListener("click", () => activateSkillPanel(panel));
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        activateSkillPanel(panel);
      }
    });
  });

  // 9. Document, Certificate Image & Case Study Modal
  const docModal = document.getElementById("docModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalOpenTab = document.getElementById("modalOpenTab");
  const modalDownload = document.getElementById("modalDownload");
  const imageToolbar = document.getElementById("imageToolbar");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalFooterClose = document.getElementById("modalFooterClose");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const rotateLeftBtn = document.getElementById("rotateLeftBtn");
  const rotateRightBtn = document.getElementById("rotateRightBtn");

  let zoomLevel = 1;
  let rotationDeg = 0;
  let lastFocusedEl = null;

  const caseStudies = [
    {
      title: "Digital Marketing & Social Media Impact Analysis",
      badge: "Published Research · JETIR Journal",
      overview: "Examined how integrated social media campaigns and content analytics improve customer acquisition efficiency and brand recall for emerging businesses.",
      highlights: [
        "Analyzed consumer engagement touchpoints across social platforms and digital ad funnels.",
        "Evaluated metrics including reach, engagement rate, conversion attribution, and brand loyalty.",
        "Published in the Journal of Emerging Technologies and Innovative Research (JETIR)."
      ],
      tools: ["Digital Marketing", "Consumer Behavior", "Market Research", "Brand Positioning"]
    },
    {
      title: "Predictive Modeling & Business Intelligence Suite",
      badge: "IBM PA0101EN · PY0101EN · DV0101EN",
      overview: "Developed end-to-end data science and visualization workflows using Python to translate historical datasets into forward-looking business insights.",
      highlights: [
        "Applied Python data cleaning, exploratory data analysis, and visual storytelling.",
        "Built baseline predictive modeling pipelines for demand forecasting and risk framing.",
        "Backed by three verified IBM Skills Network / Cognitive Class certifications."
      ],
      tools: ["Python", "Data Visualization", "Predictive Modeling", "Business Intelligence"]
    },
    {
      title: "Agentic AI & Spreadsheet Automation Playbook",
      badge: "EY eLearning Suite · Nov 2026",
      overview: "Synthesized prompt engineering, AI spreadsheet formulas, and responsible AI governance into repeatable productivity workflows for MBA case analysis.",
      highlights: [
        "Structured prompt patterns for rapid market research synthesis and financial spreadsheet modeling.",
        "Incorporated Responsible AI & Ethics and AI-Powered Cybersecurity best practices.",
        "Completed 10 verified EY eLearning modules across Agentic AI, Productivity, and Creativity."
      ],
      tools: ["Agentic AI", "Prompt Engineering", "AI in Spreadsheets", "Responsible AI"]
    },
    {
      title: "Enterprise Design Thinking & UX Journey Map",
      badge: "IBM Practitioner & EY UX/UI Certified",
      overview: "Applied human-centered Design Thinking frameworks to diagnose customer friction and design intuitive service blueprints.",
      highlights: [
        "Formulated user empathy maps, problem statements (Hills), and rapid solution hypotheses.",
        "Aligned UX/UI fundamentals with commercial KPIs and customer onboarding goals.",
        "Verified via IBM Enterprise Design Thinking Practitioner badge & EY UX/UI certificate."
      ],
      tools: ["Enterprise Design Thinking", "UX/UI Strategy", "Journey Mapping", "Rapid Prototyping"]
    },
    {
      title: "Industrial Supply Chain & Quality Audit Map",
      badge: "Rayana Paper Board Industries Internship",
      overview: "On-site operations and marketing study covering raw material purchasing, production floor workflows, quality control, and B2B finished goods dispatch.",
      highlights: [
        "Tracked procurement of raw materials and supplier coordination to support uninterrupted mill runs.",
        "Studied pulp mill operations, boiler plant management, and final paper quality testing.",
        "Connected production quality assurance directly to customer engagement and sales positioning."
      ],
      tools: ["Supply Chain", "Quality Testing", "Production Operations", "B2B Marketing"]
    }
  ];

  const applyImgTransform = () => {
    const img = modalBody.querySelector(".modal-preview-img");
    if (img) {
      img.style.transform = `scale(${zoomLevel}) rotate(${rotationDeg}deg)`;
    }
  };

  const openModal = ({ type, src, title, projectIndex }) => {
    lastFocusedEl = document.activeElement;
    modalTitle.textContent = title || "Preview";
    modalBody.innerHTML = "";
    zoomLevel = 1;
    rotationDeg = 0;

    if (type === "pdf") {
      imageToolbar.hidden = true;
      modalOpenTab.style.display = "inline-flex";
      modalDownload.style.display = "inline-flex";
      modalOpenTab.href = src;
      modalDownload.href = src;

      const iframe = document.createElement("iframe");
      iframe.className = "modal-pdf-frame";
      iframe.src = src;
      iframe.title = title;
      modalBody.appendChild(iframe);
    } else if (type === "image") {
      imageToolbar.hidden = false;
      modalOpenTab.style.display = "inline-flex";
      modalDownload.style.display = "inline-flex";
      modalOpenTab.href = src;
      modalDownload.href = src;

      const stage = document.createElement("div");
      stage.className = "modal-img-stage";
      const img = document.createElement("img");
      img.className = "modal-preview-img";
      img.src = src;
      img.alt = title;
      stage.appendChild(img);
      modalBody.appendChild(stage);
    } else if (type === "case-study") {
      imageToolbar.hidden = true;
      modalOpenTab.style.display = "none";
      modalDownload.style.display = "none";
      const study = caseStudies[projectIndex] || caseStudies[0];

      const box = document.createElement("div");
      box.className = "modal-case-study";
      box.innerHTML = `
        <span class="project-badge">${study.badge}</span>
        <h4>${study.title}</h4>
        <p>${study.overview}</p>
        <ul>${study.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>
        <div class="project-tags">${study.tools.map((t) => `<span>${t}</span>`).join("")}</div>
      `;
      modalBody.appendChild(box);
    }

    docModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  };

  const closeModal = () => {
    if (docModal.hidden) return;
    docModal.hidden = true;
    modalBody.innerHTML = "";
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  };

  // Trigger bindings
  const openResumeBtn = document.getElementById("openResumeBtn");
  if (openResumeBtn) {
    openResumeBtn.addEventListener("click", () => {
      openModal({
        type: "pdf",
        src: "new%20resume%20mayanksingh-1.pdf",
        title: "Curriculum Vitae — Mayank Singh"
      });
    });
  }

  document.querySelectorAll(".doc-trigger").forEach((el) => {
    el.addEventListener("click", () => {
      openModal({
        type: el.dataset.docType,
        src: el.dataset.docSrc,
        title: el.dataset.docTitle
      });
    });
  });

  document.querySelectorAll(".project-open-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openModal({
        type: "case-study",
        title: "Project Case Study",
        projectIndex: Number(btn.dataset.project || 0)
      });
    });
  });

  if (zoomInBtn) zoomInBtn.addEventListener("click", () => { zoomLevel = Math.min(2.4, +(zoomLevel + 0.25).toFixed(2)); applyImgTransform(); });
  if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { zoomLevel = Math.max(0.5, +(zoomLevel - 0.25).toFixed(2)); applyImgTransform(); });
  if (rotateLeftBtn) rotateLeftBtn.addEventListener("click", () => { rotationDeg -= 90; applyImgTransform(); });
  if (rotateRightBtn) rotateRightBtn.addEventListener("click", () => { rotationDeg += 90; applyImgTransform(); });

  modalCloseBtn.addEventListener("click", closeModal);
  modalFooterClose.addEventListener("click", closeModal);
  docModal.addEventListener("click", (e) => {
    if (e.target === docModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMobileNav();
    }
  });
})();
