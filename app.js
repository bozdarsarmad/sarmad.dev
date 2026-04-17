/* =====================================================
   RETRO PORTFOLIO — app.js
   Vanilla JS | SPA Router | LocalStorage | Dark/Light
===================================================== */

/* ── DATA ── */
const PROJECTS = [
  {
    id: 1,
    title: "NeoShop — E-Commerce Platform",
    desc: "Full-stack e-commerce app with React storefront, Node/Express API, MongoDB, and Stripe payments. 99+ Lighthouse score.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    category: "fullstack",
    emoji: "🛒",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 2,
    title: "DataViz Dashboard",
    desc: "Real-time analytics dashboard with D3.js charts, WebSocket live updates, and PostgreSQL time-series data.",
    tags: ["Vue.js", "D3.js", "PostgreSQL", "WebSocket"],
    category: "fullstack",
    emoji: "📊",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 3,
    title: "DevBlog CMS",
    desc: "Headless CMS built from scratch. Markdown support, syntax highlighting, tag system, and RSS feed.",
    tags: ["Next.js", "GraphQL", "SQLite"],
    category: "fullstack",
    emoji: "✍️",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
  },
  {
    id: 4,
    title: "Pixel UI Kit",
    desc: "A retro-themed component library with 40+ components. Published on npm with full Storybook docs.",
    tags: ["React", "TypeScript", "Storybook"],
    category: "frontend",
    emoji: "🎨",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 5,
    title: "API Gateway Service",
    desc: "Rate-limited, authenticated API gateway with Redis caching, request logging, and circuit breaker pattern.",
    tags: ["Node.js", "Redis", "Docker"],
    category: "backend",
    emoji: "⚙️",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Portfolio v1 — Retro Edition",
    desc: "My previous portfolio. Scanline effects, glitch text, synthwave aesthetic. You loved it, so it lives on.",
    tags: ["HTML", "CSS", "Vanilla JS"],
    category: "frontend",
    emoji: "👾",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 7,
    title: "Auth Microservice",
    desc: "JWT + refresh token auth with OAuth2 (Google, GitHub). Docker-deployed, full test coverage.",
    tags: ["Express", "MySQL", "Docker", "JWT"],
    category: "backend",
    emoji: "🔐",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
  {
    id: 8,
    title: "Kanban Board App",
    desc: "Trello-inspired drag-and-drop board with real-time collaboration via Socket.io.",
    tags: ["React", "Socket.io", "MongoDB"],
    category: "fullstack",
    emoji: "📋",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
  },
];

const BLOG_POSTS = [
  {
    id: 1,
    title: "Why I Switched from REST to GraphQL (And Back)",
    excerpt: "After two years of chasing the GraphQL dream, I switched back to REST. Here's what I learned — and when GraphQL is still the right call.",
    date: "2024-03-15",
    category: "BACKEND",
    emoji: "🔄",
    readTime: "8 min read",
  },
  {
    id: 2,
    title: "Building a Retro UI Kit: Lessons from 6 Months of CSS",
    excerpt: "Scanlines, glitch effects, neon glows — everything I learned building a pixel-perfect retro component library with zero dependencies.",
    date: "2024-02-28",
    category: "CSS",
    emoji: "🎨",
    readTime: "12 min read",
  },
  {
    id: 3,
    title: "The Art of the Micro-Interaction",
    excerpt: "Small animations that make your UI feel alive. A deep-dive into timing functions, CSS variables, and the 100ms rule.",
    date: "2024-02-10",
    category: "UX",
    emoji: "✨",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "PostgreSQL Tricks Every Node.js Dev Should Know",
    excerpt: "CTEs, window functions, JSONB operators — the PostgreSQL features I wish someone had shown me on day one.",
    date: "2024-01-22",
    category: "DATABASE",
    emoji: "🗄️",
    readTime: "10 min read",
  },
  {
    id: 5,
    title: "React 19 Server Components: A Real-World Audit",
    excerpt: "I migrated a production Next.js app to full React Server Components. Here's the honest verdict — wins, gotchas, and everything in between.",
    date: "2024-01-08",
    category: "REACT",
    emoji: "⚛️",
    readTime: "15 min read",
  },
  {
    id: 6,
    title: "Docker for Frontend Devs: From Zero to Deploy",
    excerpt: "Containers don't have to be scary. A no-nonsense guide to Dockerizing your Node.js + React app and shipping it to production.",
    date: "2023-12-20",
    category: "DEVOPS",
    emoji: "🐳",
    readTime: "9 min read",
  },
  {
    id: 7,
    title: "TypeScript Patterns I Reach For Every Day",
    excerpt: "Discriminated unions, conditional types, template literal types. The TypeScript tricks that turned me into a believer.",
    date: "2023-12-05",
    category: "TYPESCRIPT",
    emoji: "🔷",
    readTime: "11 min read",
  },
  {
    id: 8,
    title: "Redis as a Cache: Real Numbers, Real Benchmarks",
    excerpt: "I tested Redis caching on a production API under load. The numbers will shock you (in a good way).",
    date: "2023-11-18",
    category: "BACKEND",
    emoji: "⚡",
    readTime: "7 min read",
  },
  {
    id: 9,
    title: "How I Write CSS in 2024",
    excerpt: "Container queries, cascade layers, logical properties — my updated CSS workflow after abandoning utility-first for the most complex projects.",
    date: "2023-11-02",
    category: "CSS",
    emoji: "💅",
    readTime: "8 min read",
  },
  {
    id: 10,
    title: "The Vanishing Art of Vanilla JS",
    excerpt: "Framework fatigue sent me back to vanilla JavaScript for a month. What I found surprised me.",
    date: "2023-10-15",
    category: "JAVASCRIPT",
    emoji: "🍦",
    readTime: "5 min read",
  },
  {
    id: 11,
    title: "Designing for Developers: My Figma Workflow",
    excerpt: "As a dev who designs his own UIs, here's the Figma workflow I've refined over three years of solo projects.",
    date: "2023-10-01",
    category: "DESIGN",
    emoji: "🖌️",
    readTime: "9 min read",
  },
  {
    id: 12,
    title: "MongoDB vs PostgreSQL: Stop Arguing, Start Choosing",
    excerpt: "A practical framework for choosing the right database for your next project. Hint: it's not always SQL.",
    date: "2023-09-14",
    category: "DATABASE",
    emoji: "⚖️",
    readTime: "13 min read",
  },
  {
    id: 13,
    title: "Mastering useEffect: The Complete Mental Model",
    excerpt: "The React hook that trips everyone up. A visual guide to the dependency array, cleanup functions, and when to reach for useLayoutEffect.",
    date: "2023-08-30",
    category: "REACT",
    emoji: "🧠",
    readTime: "10 min read",
  },
];

/* ── CONSTANTS ── */
const POSTS_PER_PAGE = 6;
const TYPEWRITER_STRINGS = [
  "Full Stack Developer",
  "Frontend Engineer",
  "UI/UX Enthusiast",
  "Open Source Contributor",
  "Coffee-Driven Coder",
];

/* ── STATE ── */
let currentRoute = "home";
let currentPage = 1;
let currentFilter = "all";
let typewriterIndex = 0;
let typewriterCharIndex = 0;
let typewriterDeleting = false;
let typewriterTimer = null;

/* ── INIT ── */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initRouter();
  initNavigation();
  initFooter();
  startTypewriter();
  renderHomeFeatured();
  renderProjects();
  renderBlog(1);
  initContactForm();
  initFilters();
});

/* ==============================
   THEME
============================== */
function initTheme() {
  const saved = localStorage.getItem("portfolio_theme") || "dark";
  setTheme(saved, false);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next, true);
  });
}

function setTheme(theme, save = true) {
  document.documentElement.setAttribute("data-theme", theme);
  const label = document.getElementById("theme-label");
  if (label) label.textContent = theme === "dark" ? "LIGHT" : "DARK";
  if (save) localStorage.setItem("portfolio_theme", theme);
}

/* ==============================
   ROUTER
============================== */
function initRouter() {
  const saved = localStorage.getItem("portfolio_route") || "home";
  navigateTo(saved, false);
}

function navigateTo(route, save = true) {
  const validRoutes = ["home", "work", "blog", "about"];
  if (!validRoutes.includes(route)) route = "home";

  // Hide all pages
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));

  // Show target page
  const target = document.getElementById(`page-${route}`);
  if (target) target.classList.add("active");

  // Update nav active state
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.route === route);
  });

  currentRoute = route;
  if (save) localStorage.setItem("portfolio_route", route);

  // Close mobile menu
  closeMobileMenu();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ==============================
   NAVIGATION
============================== */
function initNavigation() {
  // Nav links
  document.querySelectorAll("[data-route]").forEach(el => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo(el.dataset.route);
    });
  });

  // Logo -> home
  document.getElementById("nav-logo").addEventListener("click", () => navigateTo("home"));

  // Hamburger
  const hamburger = document.getElementById("hamburger");
  hamburger.addEventListener("click", () => {
    const isOpen = hamburger.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", isOpen);
    document.getElementById("nav-links").classList.toggle("open", isOpen);
  });

  // Close menu on outside click
  document.addEventListener("click", (e) => {
    const nav = document.querySelector(".nav-links");
    const burger = document.getElementById("hamburger");
    if (!nav.contains(e.target) && !burger.contains(e.target)) {
      closeMobileMenu();
    }
  });
}

function closeMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  hamburger.classList.remove("open");
  hamburger.setAttribute("aria-expanded", false);
  document.getElementById("nav-links").classList.remove("open");
}

/* ==============================
   TYPEWRITER
============================== */
function startTypewriter() {
  const el = document.getElementById("typewriter");
  if (!el) return;

  function tick() {
    const str = TYPEWRITER_STRINGS[typewriterIndex];

    if (typewriterDeleting) {
      typewriterCharIndex--;
      el.textContent = str.slice(0, typewriterCharIndex);

      if (typewriterCharIndex === 0) {
        typewriterDeleting = false;
        typewriterIndex = (typewriterIndex + 1) % TYPEWRITER_STRINGS.length;
        typewriterTimer = setTimeout(tick, 500);
        return;
      }
      typewriterTimer = setTimeout(tick, 45);
    } else {
      typewriterCharIndex++;
      el.textContent = str.slice(0, typewriterCharIndex);

      if (typewriterCharIndex === str.length) {
        typewriterDeleting = true;
        typewriterTimer = setTimeout(tick, 2200);
        return;
      }
      typewriterTimer = setTimeout(tick, 80);
    }
  }

  tick();
}

/* ==============================
   HOME — FEATURED PROJECTS
============================== */
function renderHomeFeatured() {
  const container = document.getElementById("home-featured");
  if (!container) return;

  const featured = PROJECTS.filter(p => p.featured).slice(0, 3);
  container.innerHTML = featured.map(p => projectCardHTML(p)).join("");
}

/* ==============================
   WORK PAGE
============================== */
function initFilters() {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProjects();
    });
  });
}

function renderProjects() {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  const filtered = currentFilter === "all"
    ? PROJECTS
    : PROJECTS.filter(p => p.category === currentFilter);

  if (filtered.length === 0) {
    container.innerHTML = `<div style="color:var(--text-muted);font-size:0.85rem;padding:2rem 0;grid-column:1/-1;">// No projects found for this filter.</div>`;
    return;
  }

  container.innerHTML = filtered.map((p, i) => projectCardHTML(p, i)).join("");
}

function projectCardHTML(p, i = 0) {
  const tagsHTML = p.tags.map(t => `<span class="project-tag">${t}</span>`).join("");
  return `
    <div class="project-card card-animate" style="animation-delay:${i * 0.06}s">
      <div class="project-img-placeholder">${p.emoji}</div>
      <div class="project-body">
        <div class="project-tags">${tagsHTML}</div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.desc}</p>
        <div class="project-links">
          <a href="${p.liveUrl}" class="project-link" target="_blank">LIVE →</a>
          <a href="${p.githubUrl}" class="project-link" target="_blank">GITHUB →</a>
        </div>
      </div>
    </div>
  `;
}

/* ==============================
   BLOG PAGE
============================== */
function renderBlog(page) {
  currentPage = page;
  const totalPages = Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE);

  // Clamp
  if (page < 1) { currentPage = 1; page = 1; }
  if (page > totalPages) { currentPage = totalPages; page = totalPages; }

  const start = (page - 1) * POSTS_PER_PAGE;
  const end   = start + POSTS_PER_PAGE;
  const posts  = BLOG_POSTS.slice(start, end);

  const grid = document.getElementById("blog-grid");
  if (!grid) return;

  // Animate out then in
  grid.style.opacity = "0";
  grid.style.transform = "translateY(10px)";
  grid.style.transition = "opacity 0.2s, transform 0.2s";

  setTimeout(() => {
    grid.innerHTML = posts.map((p, i) => blogCardHTML(p, i)).join("");
    grid.style.opacity = "1";
    grid.style.transform = "translateY(0)";

    // Scroll blog grid into view
    const blogPage = document.getElementById("page-blog");
    if (blogPage && blogPage.classList.contains("active")) {
      const top = blogPage.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }
  }, 200);

  renderPagination(page, totalPages);
}

function blogCardHTML(p, i = 0) {
  const d = new Date(p.date);
  const dateStr = d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "2-digit" });

  return `
    <article class="blog-card card-animate" style="animation-delay:${i * 0.06}s" role="article">
      <div class="blog-img-placeholder">${p.emoji}</div>
      <div class="blog-body">
        <div class="blog-meta">
          <span class="blog-date">${dateStr}</span>
          <span class="blog-category">${p.category}</span>
          <span class="blog-date">${p.readTime}</span>
        </div>
        <h3 class="blog-title">${p.title}</h3>
        <p class="blog-excerpt">${p.excerpt}</p>
        <span class="blog-read-more">READ MORE →</span>
      </div>
    </article>
  `;
}

function renderPagination(page, total) {
  const prev = document.getElementById("prev-btn");
  const next = document.getElementById("next-btn");
  const nums = document.getElementById("page-numbers");
  if (!prev || !next || !nums) return;

  prev.disabled = page <= 1;
  next.disabled = page >= total;

  prev.onclick = () => {
    if (page > 1) renderBlog(page - 1);
  };
  next.onclick = () => {
    if (page < total) renderBlog(page + 1);
  };

  // Page number buttons
  nums.innerHTML = "";
  for (let i = 1; i <= total; i++) {
    const btn = document.createElement("button");
    btn.className = "page-num-btn" + (i === page ? " active" : "");
    btn.textContent = String(i).padStart(2, "0");
    btn.addEventListener("click", () => renderBlog(i));
    nums.appendChild(btn);
  }
}

/* ==============================
   CONTACT FORM
============================== */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateForm()) submitForm();
  });

  // Clear errors on input
  ["cf-name", "cf-email", "cf-subject", "cf-message"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", () => clearError(id));
  });
}

function validateForm() {
  let valid = true;

  const name    = document.getElementById("cf-name").value.trim();
  const email   = document.getElementById("cf-email").value.trim();
  const subject = document.getElementById("cf-subject").value.trim();
  const message = document.getElementById("cf-message").value.trim();

  if (!name) { showError("err-name", "Name is required"); valid = false; }
  if (!email) { showError("err-email", "Email is required"); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError("err-email", "Enter a valid email"); valid = false; }
  if (!subject) { showError("err-subject", "Subject is required"); valid = false; }
  if (!message || message.length < 10) { showError("err-message", "Message must be at least 10 characters"); valid = false; }

  return valid;
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = "// " + msg;
}

function clearError(inputId) {
  const errMap = {
    "cf-name": "err-name",
    "cf-email": "err-email",
    "cf-subject": "err-subject",
    "cf-message": "err-message",
  };
  const errEl = document.getElementById(errMap[inputId]);
  if (errEl) errEl.textContent = "";
}

function submitForm() {
  const btn     = document.getElementById("form-submit");
  const textEl  = btn.querySelector(".submit-text");
  const sendEl  = btn.querySelector(".submit-sending");
  const success = document.getElementById("form-success");

  btn.disabled = true;
  textEl.style.display = "none";
  sendEl.style.display = "inline";

  // Simulate API call
  setTimeout(() => {
    btn.disabled = false;
    textEl.style.display = "inline";
    sendEl.style.display = "none";
    success.style.display = "block";
    document.getElementById("contact-form").reset();

    setTimeout(() => {
      success.style.display = "none";
    }, 5000);
  }, 1800);
}

/* ==============================
   FOOTER
============================== */
function initFooter() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}