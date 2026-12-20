// Portfolio data for the project details modal
const PROJECT_DETAILS = {
  "events-page": {
    type: "Web",
    title: "Barangay Events Page",
    description:
      "A responsive community portal built to keep local residents informed about upcoming assemblies, health drives, and youth programs—with a clean calendar view and simple sign-up flow.",
    highlights: [
      "Responsive layout tailored for mobile-first browsing.",
      "Interactive event schedule with clear date and status indicators.",
      "Accessible sign-up form with client-side validation.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    codeUrl: "https://github.com/mitchmangob/events-page",
  },
  "budget-buddy": {
    type: "App",
    title: "Budget Buddy",
    description:
      "A lightweight personal expense tracker that categorizes daily spending and displays a monthly summary chart. All data stays private in your browser via LocalStorage.",
    highlights: [
      "Add, categorize, and review daily expenses instantly with zero login.",
      "Monthly category breakdown chart powered by Chart.js.",
      "Offline-friendly persistence using browser LocalStorage.",
    ],
    tags: ["JavaScript", "Chart.js", "LocalStorage"],
    codeUrl: "https://github.com/mitchmangob/Port.-Web.git",
  },
  "coffee-landing": {
    type: "Web",
    title: "Coffee Shop Landing Page",
    description:
      "A fast, single-page website for a local café showcasing the menu, opening hours, and embedded location map. Engineered for clarity and speed.",
    highlights: [
      "Scores 95+ on Google Lighthouse performance and accessibility audits.",
      "Readable menu hierarchy with high-contrast typography.",
      "Zero unnecessary JavaScript for instant initial page loads.",
    ],
    tags: ["HTML", "CSS"],
    codeUrl: "https://github.com/mitchmangob/coffee-landing",
  },
  "study-timer": {
    type: "App",
    title: "Study Timer",
    description:
      "A distraction-free Pomodoro-style focus timer designed for study sessions, featuring customizable work/break cycles and a running session log.",
    highlights: [
      "Alternating focus and break countdown cycles with clear visual cues.",
      "Session history log to track completed study blocks.",
      "Keyboard-accessible controls for quick start, pause, and reset.",
    ],
    tags: ["JavaScript", "CSS Grid"],
    codeUrl: "https://github.com/mitchmangob/study-timer",
  },
};

const CONTACT_EMAIL = "mitchmangob@example.com";
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Toast helper
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 2600);
}

// Copy email buttons
document.querySelectorAll(".copy-email-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || CONTACT_EMAIL;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      // Fallback for restricted contexts (e.g., file:// in some browsers)
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(copied ? `Copied ${email}` : `Email: ${email}`);
    }
  });
});

// Mobile navigation toggle
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute("aria-expanded", "false");
  mainNav.classList.remove("open");
}

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mainNav.classList.toggle("open", !isOpen);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (e) => {
    if (!mainNav.classList.contains("open")) return;
    if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });
}

// Scroll progress bar, header state, and back-to-top visibility
const scrollProgress = document.getElementById("scrollProgress");
const siteHeader = document.getElementById("siteHeader");
const toTopBtn = document.getElementById("toTopBtn");

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

  if (scrollProgress) {
    scrollProgress.style.width = `${progress}%`;
  }
  if (siteHeader) {
    siteHeader.classList.toggle("scrolled", scrollTop > 16);
  }
  if (toTopBtn) {
    toTopBtn.hidden = scrollTop < 420;
  }
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();

if (toTopBtn) {
  toTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

// Scroll-spy for active navigation link
const navLinks = Array.from(document.querySelectorAll("#mainNav a[href^='#']"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = `#${entry.target.id}`;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === id);
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );
  sections.forEach((sec) => spyObserver.observe(sec));
}

// Reveal sections on scroll & animate skill bars
const revealEls = document.querySelectorAll(".reveal");
const skillBars = document.querySelectorAll(".bar");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const barObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("on");
          barObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );
  skillBars.forEach((bar) => barObserver.observe(bar));
} else {
  revealEls.forEach((el) => el.classList.add("is-visible"));
  skillBars.forEach((bar) => bar.classList.add("on"));
}

// Project filtering with counts and aria-live status
const chips = document.querySelectorAll(".chip");
const projectCards = Array.from(document.querySelectorAll(".project"));
const filterStatus = document.getElementById("filterStatus");

function updateFilterCounts() {
  const counts = {
    all: projectCards.length,
    web: projectCards.filter((p) => p.dataset.type === "web").length,
    app: projectCards.filter((p) => p.dataset.type === "app").length,
  };
  Object.entries(counts).forEach(([key, value]) => {
    const el = document.querySelector(`[data-count="${key}"]`);
    if (el) el.textContent = String(value);
  });
}
updateFilterCounts();

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const filter = chip.dataset.filter;
    chips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("active", active);
      c.setAttribute("aria-pressed", String(active));
    });

    let visibleCount = 0;
    projectCards.forEach((card) => {
      const show = filter === "all" || card.dataset.type === filter;
      card.hidden = !show;
      if (show) visibleCount += 1;
    });

    if (filterStatus) {
      const noun = visibleCount === 1 ? "project" : "projects";
      filterStatus.textContent = `Showing ${visibleCount} ${noun}.`;
    }
  });
});

// Project details modal
const modal = document.getElementById("projectModal");
const modalType = document.getElementById("modalType");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalHighlights = document.getElementById("modalHighlights");
const modalTags = document.getElementById("modalTags");
const modalCodeLink = document.getElementById("modalCodeLink");
const modalClose = document.getElementById("modalClose");
const modalDoneBtn = document.getElementById("modalDoneBtn");

function openProjectModal(projectId) {
  const data = PROJECT_DETAILS[projectId];
  if (!data || !modal) return;

  modalType.textContent = data.type;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.description;
  modalCodeLink.href = data.codeUrl;

  modalHighlights.innerHTML = "";
  data.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalTags.innerHTML = "";
  data.tags.forEach((tag) => {
    const li = document.createElement("li");
    li.textContent = tag;
    modalTags.appendChild(li);
  });

  if (typeof modal.showModal === "function") {
    modal.showModal();
  }
}

document.querySelectorAll(".open-modal").forEach((btn) => {
  btn.addEventListener("click", () => openProjectModal(btn.dataset.project));
});

[modalClose, modalDoneBtn].forEach((btn) => {
  if (btn && modal) {
    btn.addEventListener("click", () => modal.close());
  }
});

if (modal) {
  modal.addEventListener("click", (e) => {
    // Close when clicking the dialog backdrop
    if (e.target === modal) modal.close();
  });
}

// Desktop cursor spotlight
if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  let rafId = null;
  document.addEventListener(
    "pointermove",
    (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        document.body.classList.add("has-pointer");
        document.documentElement.style.setProperty("--mx", `${e.clientX}px`);
        document.documentElement.style.setProperty("--my", `${e.clientY}px`);
        rafId = null;
      });
    },
    { passive: true }
  );
}
