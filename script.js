/* ═══════════════════════════════════════════════════════════════════
   VIVEK RAJAWAT — PORTFOLIO JAVASCRIPT
   script.js

   TABLE OF CONTENTS:
   ──────────────────────────────────────────────────────────────────
   ★ SECTION A — DATA (EDIT HERE TO UPDATE PORTFOLIO CONTENT)
      A1. Projects Data
      A2. AI Systems Data
      A3. Skills Data
      A4. Learning Roadmap Data

   ★ SECTION B — RENDER FUNCTIONS (don't edit unless you know what you're doing)
      B1. Render Projects
      B2. Render AI Cards
      B3. Render Skills
      B4. Render Learning

   ★ SECTION C — ANIMATIONS & INTERACTIONS
      C1. Hero Canvas — Particle & Grid System
      C2. Scroll Reveal (IntersectionObserver)
      C3. Navbar scroll effect + active link
      C4. Mobile nav toggle
      C5. 3D Card Tilt (mouse tracking)
      C6. Custom Cursor Glow
      C7. Progress Bar Animation
      C8. Contact Form Handler

   ★ SECTION D — INIT (runs on DOMContentLoaded)
   ──────────────────────────────────────────────────────────────────
═══════════════════════════════════════════════════════════════════ */



/* ═══════════════════════════════════════════════════════════════════
   SECTION A — DATA
   ★ This is the main area you'll edit to customize content.
═══════════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────────────────────────────
   A1. PROJECTS DATA
   ★ Add or edit project objects here.
   Fields:
     name       → project title
     desc       → short description (2-3 sentences)
     stack      → array of tech names shown as chips
     tags       → array of { label, cls } — cls options: tag-cyan, tag-violet, tag-green, tag-amber
     featured   → true = large featured card, false = regular card
     liveLink   → URL for "Live Demo" link (set to "" to hide)
     sourceLink → URL for "Source Code" link (set to "" to hide)
   ─────────────────────────────────────────────────────────────────*/
const PROJECTS = [
  {
    name: "Resume Analyzer AI",
    desc: "Intelligent resume parsing and analysis platform powered by Generative AI. Upload any resume and get structured insights, skill gap analysis, ATS scoring, and personalized improvement recommendations, all in seconds.",
    stack: ["React", "Node.js", "Express", "OpenAI API", "MongoDB", "JWT Auth"],
    tags: [
      { label: "Gen AI", cls: "tag-violet" },
      { label: "Full Stack", cls: "tag-cyan" }
    ],
    featured: true,
    liveLink: "https://resume-ai-one-mu.vercel.app/",         // ★ Replace with your live URL
    sourceLink: "https://github.com/vivek1rajawat/resumeAi.git"        // ★ Replace with your GitHub repo URL
  },
  {
  name: "FocusOS",
  desc: "A full-stack MERN productivity platform unifying Kanban task management, goal tracking, notes, calendar, and analytics behind JWT-authenticated sessions. Integrated KAI, an autonomous AI agent (Groq/Llama 3.3 70B with automatic fallback) that manages real tasks and goals via LLM function-calling, grounded in live database IDs to prevent hallucinated actions. Built a drag-and-drop Kanban board, a Recharts analytics dashboard, and native PDF export.",
  stack: ["React", "Node.js", "Express", "MongoDB", "Groq/Llama 3.3 70B", "JWT Auth", "Recharts"],
  tags: [
    { label: "AI Agent", cls: "tag-violet" },
    { label: "Full Stack", cls: "tag-cyan" }
  ],
  featured: true,
  liveLink: "https://focus-os-iota.vercel.app/login",
  sourceLink: "https://github.com/vivek1rajawat/FocusOS.git"
},
  {
  name: "Crypto Tracker",
  desc: "React-based cryptocurrency tracking app with live price data, interactive charts, and real-time market insights using external APIs. Includes search, filtering, and a clean responsive UI.",
  stack: ["React", "REST API", "Chart.js", "CSS"],
  tags: [
    { label: "Frontend", cls: "tag-cyan" },
    { label: "API Integration", cls: "tag-purple" }
  ],
  featured: true,
  liveLink: "https://crypto-project-sand.vercel.app/",
  sourceLink: "https://github.com/vivek1rajawat/Crypto-Project.git"
},
  {
  name: "Eatify",
  desc: "Modern food delivery UI built with React and Tailwind CSS. Features menu browsing, category filtering, cart management, and a responsive design for a smooth ordering experience.",
  stack: ["React", "Tailwind CSS", "JavaScript"],
  tags: [
    { label: "Frontend", cls: "tag-cyan" },
    { label: "UI/UX", cls: "tag-pink" }
  ],
  featured: false,
  liveLink: "https://eatify-one.vercel.app/",
  sourceLink: "https://github.com/vivek1rajawat/eatify.git"
},
];


/* ─────────────────────────────────────────────────────────────────
   A2. AI SYSTEMS DATA
   ★ Edit ai cards here.
   Fields:
     icon        → emoji icon
     title       → card heading
     desc        → description text
     flagship    → true = large featured card
     model       → model chip label (e.g. "GPT-4 / Claude") — set to "" to hide
     details     → array of { label, val } — shown in flagship card grid
   ─────────────────────────────────────────────────────────────────*/
const AI_CARDS = [
  {
    icon: "🧩",
    title: "KAI — Autonomous Agent inside FocusOS",
    desc: "My headline AI project. KAI is an autonomous agent (Groq/Llama 3.3 70B with automatic fallback) that manages a user's real tasks and goals through LLM function-calling — grounded in live database IDs so it acts on real records instead of hallucinating them. It plans, calls tools, and executes multi-step actions inside a production Kanban + goals platform.",
    flagship: true,
    model: "Groq / Llama 3.3 70B",
    details: [
      { label: "Pattern",  val: "LLM Function-Calling / Tool Use" },
      { label: "Grounding", val: "Live DB IDs — no hallucinated actions" },
      { label: "Stack",    val: "React + Node.js + MongoDB" },
      { label: "Status",   val: "✓ Shipped & Live" },
      { label: "Resilience", val: "Automatic model fallback" },
      { label: "Scope",    val: "Tasks, Goals, Notes, Analytics" },
    ]
  },
  {
    icon: "📄",
    title: "Resume Analyzer AI",
    desc: "A 4-stage pipeline — input → backend API → AI response parsing → structured UI output — that turns raw resume text into role-specific improvement recommendations, tailored interview questions, and a rewritten resume draft using the OpenAI API.",
    flagship: false,
    model: "OpenAI API",
    details: []
  },
  {
    icon: "🧠",
    title: "Generative AI — Core Focus",
    desc: "Prompt engineering, LLM function-calling & agentic tool use, LangChain basics, and RAG pipelines — applied to production full-stack applications, not just demos.",
    flagship: false,
    model: "",
    details: []
  },
];


/* ─────────────────────────────────────────────────────────────────
   A3. SKILLS DATA
   ★ Edit skill categories and individual skills here.
   Structure: { "Category Name": [ ...skills ] }
   Skill fields:
     icon    → emoji
     name    → skill name
     type    → "core" = cyan highlight (JS ecosystem)
               "core-ai" = violet highlight (Gen AI)
               "" = normal card
   ─────────────────────────────────────────────────────────────────*/
const SKILLS = {
  "Languages & Frontend": [
    { icon: "🟨", name: "JavaScript (ES6+)", type: "core" },
    { icon: "⚛",  name: "React.js",          type: "core" },
    { icon: "🔴", name: "Redux Toolkit",      type: "core" },
    { icon: "🔷", name: "TanStack Query",     type: "core" },
    { icon: "🧭", name: "React Router",       type: "core" },
    { icon: "🎨", name: "Tailwind CSS",       type: "core" },
    { icon: "🎞",  name: "Framer Motion",      type: "core" },
    { icon: "📄", name: "HTML5 / CSS3",       type: "core" },
  ],
  "Backend & APIs": [
    { icon: "🟢", name: "Node.js",       type: "core" },
    { icon: "🚂", name: "Express.js",   type: "core" },
    { icon: "📡", name: "REST API Design", type: "core" },
    { icon: "🔐", name: "JWT Authentication", type: "core" },
    { icon: "🔄", name: "Socket.io (WebSockets)", type: "core" },
    { icon: "🔑", name: "bcrypt",        type: "core" },
    { icon: "🍃", name: "MongoDB",       type: "core" },
    { icon: "🧬", name: "Mongoose",      type: "core" },
  ],
  "Generative AI": [
    { icon: "🤖", name: "OpenAI-Compatible APIs", type: "core-ai" },
    { icon: "💬", name: "Prompt Engineering",     type: "core-ai" },
    { icon: "🧩", name: "LLM Function-Calling",   type: "core-ai" },
    { icon: "🦜", name: "LangChain Basics",       type: "core-ai" },
    { icon: "🔍", name: "RAG Pipelines",          type: "core-ai" },
  ],
  "DevOps, Cloud & Tools": [
    { icon: "🐳", name: "Docker",              type: "" },
    { icon: "☁",  name: "AWS ECS",              type: "" },
    { icon: "⚖",  name: "Elastic Load Balancer", type: "" },
    { icon: "🔁", name: "GitHub Actions (CI/CD)", type: "" },
    { icon: "▲",  name: "Vercel",               type: "" },
    { icon: "🚀", name: "Render",               type: "" },
    { icon: "🔧", name: "Git & GitHub",         type: "" },
    { icon: "📮", name: "Postman",              type: "" },
  ],
  "Core CS": [
    { icon: "🧮", name: "Data Structures & Algorithms", type: "" },
    { icon: "🏛",  name: "Object-Oriented Programming",  type: "" },
    { icon: "🗄",  name: "DBMS",                          type: "" },
    { icon: "🐧", name: "Linux CLI",                     type: "" },
  ],
};


/* ─────────────────────────────────────────────────────────────────
   A4. LEARNING ROADMAP DATA
   ★ Edit your learning status, descriptions, and progress here.
   Fields:
     title        → learning topic
     status       → "Active" | "Learning" | "Planned"
     statusCls    → "status-active" | "status-learning" | "status-queued"
     stateClass   → "learning-state" adds violet accent (use for non-active)
     desc         → description text
     progress     → number 0–100 (percentage for progress bar)
     progressCls  → "fill-green" | "fill-cyan" | "fill-violet"
   ─────────────────────────────────────────────────────────────────*/
const LEARNING = [
  {
    title: "Data Structures & Algorithms",
    status: "Active",
    statusCls: "status-active",
    stateClass: "",
    desc: "Deepening DSA fundamentals ahead of technical interviews — arrays, linked lists, trees, graphs, and dynamic programming patterns, alongside distributed-systems fundamentals.",
    progress: 55,
    progressCls: "fill-green",
  },
  {
    title: "System Design",
    status: "Learning",
    statusCls: "status-learning",
    stateClass: "learning-state",
    desc: "Load balancing, caching strategies, microservice patterns, and scalable web application fundamentals.",
    progress: 35,
    progressCls: "fill-cyan",
  },
  {
    title: "Backend & Data",
    status: "Learning",
    statusCls: "status-learning",
    stateClass: "learning-state",
    desc: "Redis for caching and pub/sub patterns, MySQL for relational data modeling alongside MongoDB.",
    progress: 30,
    progressCls: "fill-violet",
  },
  {
    title: "Cloud — AWS",
    status: "Planned",
    statusCls: "status-queued",
    stateClass: "learning-state",
    desc: "EC2, S3, and Lambda fundamentals, building on existing hands-on experience with AWS ECS and Elastic Load Balancer.",
    progress: 20,
    progressCls: "fill-cyan",
  },
];


/* ─────────────────────────────────────────────────────────────────
   A5. EDUCATION & BEYOND DATA
   ★ Reuses the ai-card visual style for a consistent look.
   ─────────────────────────────────────────────────────────────────*/
const EDUCATION = [
  {
    icon: "🎓",
    title: "Bachelor of Engineering — Electronics & Communication",
    desc: "Cambridge Institute of Technology, Bengaluru, India. CGPA: 7.93/10. Expected Graduation: 2027. Final-year student targeting MERN Full-Stack Developer roles.",
    flagship: true,
    model: "",
    details: [
      { label: "Degree",   val: "BE, Electronics & Communication Engg." },
      { label: "CGPA",     val: "7.93 / 10" },
      { label: "Graduation", val: "Expected 2027" },
      { label: "Focus",    val: "MERN Full-Stack + Generative AI" },
    ]
  },
  {
    icon: "♟",
    title: "Chess — College Tournament Champion",
    desc: "College Tournament Champion (#1) with All-India level experience. Drawn to the strategic depth of the game — the same pattern-recognition and forward-planning mindset carries directly into system design and debugging.",
    flagship: false,
    model: "",
    details: []
  },
];


/* ═══════════════════════════════════════════════════════════════════
   SECTION B — RENDER FUNCTIONS
═══════════════════════════════════════════════════════════════════ */

/* B1. RENDER PROJECTS ─────────────────────────────────────────────*/
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  if (!grid) return;

  PROJECTS.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = `project-card${p.featured ? " featured" : ""}`;
    card.setAttribute("data-reveal", "");
    card.style.transitionDelay = `${i * 0.07}s`;

    const tagsHTML = p.tags.map(t => `<span class="card-tag ${t.cls}">${t.label}</span>`).join("");
    const stackHTML = p.stack.map(s => `<span class="stack-chip">${s}</span>`).join("");
    const liveLinkHTML  = p.liveLink   ? `<a href="${p.liveLink}"   class="card-link" target="_blank">Live Demo →</a>`   : "";
    const srcLinkHTML   = p.sourceLink ? `<a href="${p.sourceLink}" class="card-link secondary" target="_blank">Source ↗</a>` : "";

    card.innerHTML = `
      <div class="card-spotlight"></div>
      <div class="card-inner">
        <div class="card-top">
          <div class="card-badge-row">
            ${p.featured ? `<span class="featured-badge">★ Featured</span>` : ""}
            ${tagsHTML}
          </div>
          <div class="card-title">${p.name}</div>
          <div class="card-desc">${p.desc}</div>
        </div>
        <div class="card-bottom">
          <div class="card-stack">${stackHTML}</div>
          <div class="card-links">
            ${liveLinkHTML}
            ${srcLinkHTML}
          </div>
        </div>
      </div>`;

    grid.appendChild(card);
  });
}


/* B2. RENDER AI CARDS ─────────────────────────────────────────────*/
function renderAICards() {
  const grid = document.getElementById("aiGrid");
  if (!grid) return;

  AI_CARDS.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = `ai-card${c.flagship ? " ai-flagship" : ""}`;
    card.setAttribute("data-reveal", "");
    card.style.transitionDelay = `${i * 0.1}s`;

    const modelHTML = c.model
      ? `<div class="ai-model-chip">⚙ ${c.model}</div>`
      : "";

    const detailsHTML = c.details && c.details.length
      ? `<div class="ai-details-grid">${c.details.map(d => `
          <div class="ai-detail">
            <div class="ai-detail-label">${d.label}</div>
            <div class="ai-detail-val">${d.val}</div>
          </div>`).join("")}</div>`
      : "";

    if (c.flagship) {
      card.innerHTML = `
        <div class="card-spotlight"></div>
        <div class="ai-card-inner">
          <div>
            <div class="ai-card-icon">${c.icon}</div>
            ${modelHTML}
            <div class="ai-card-title">${c.title}</div>
            <div class="ai-card-desc">${c.desc}</div>
          </div>
          <div>${detailsHTML}</div>
        </div>`;
    } else {
      card.innerHTML = `
        <div class="card-spotlight"></div>
        <div class="ai-card-icon">${c.icon}</div>
        ${modelHTML}
        <div class="ai-card-title">${c.title}</div>
        <div class="ai-card-desc">${c.desc}</div>`;
    }

    grid.appendChild(card);
  });
}


/* B2b. RENDER EDUCATION & BEYOND ──────────────────────────────────*/
function renderEducation() {
  const grid = document.getElementById("educationGrid");
  if (!grid) return;

  EDUCATION.forEach((c, i) => {
    const card = document.createElement("div");
    card.className = `ai-card${c.flagship ? " ai-flagship" : ""}`;
    card.setAttribute("data-reveal", "");
    card.style.transitionDelay = `${i * 0.1}s`;

    const detailsHTML = c.details && c.details.length
      ? `<div class="ai-details-grid">${c.details.map(d => `
          <div class="ai-detail">
            <div class="ai-detail-label">${d.label}</div>
            <div class="ai-detail-val">${d.val}</div>
          </div>`).join("")}</div>`
      : "";

    if (c.flagship) {
      card.innerHTML = `
        <div class="card-spotlight"></div>
        <div class="ai-card-inner">
          <div>
            <div class="ai-card-icon">${c.icon}</div>
            <div class="ai-card-title">${c.title}</div>
            <div class="ai-card-desc">${c.desc}</div>
          </div>
          <div>${detailsHTML}</div>
        </div>`;
    } else {
      card.innerHTML = `
        <div class="card-spotlight"></div>
        <div class="ai-card-icon">${c.icon}</div>
        <div class="ai-card-title">${c.title}</div>
        <div class="ai-card-desc">${c.desc}</div>`;
    }

    grid.appendChild(card);
  });
}


/* B3. RENDER SKILLS ───────────────────────────────────────────────*/
function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container) return;

  Object.entries(SKILLS).forEach(([category, skills], ci) => {
    const wrap = document.createElement("div");
    wrap.className = "skills-category";
    wrap.setAttribute("data-reveal", "");
    wrap.style.transitionDelay = `${ci * 0.1}s`;

    const skillsHTML = skills.map(s => `
      <div class="skill-card${s.type ? ` ${s.type}` : ""}">
        <span class="skill-icon">${s.icon}</span>
        <span class="skill-name">${s.name}</span>
        ${s.type ? `<span class="skill-core-badge">${s.type === "core" ? "Core" : "Core"}</span>` : ""}
      </div>`).join("");

    wrap.innerHTML = `
      <div class="skills-cat-header">
        <span class="skills-cat-label">${category}</span>
        <span class="skills-cat-line"></span>
      </div>
      <div class="skills-grid">${skillsHTML}</div>`;

    container.appendChild(wrap);
  });
}


/* B4. RENDER LEARNING ─────────────────────────────────────────────*/
function renderLearning() {
  const grid = document.getElementById("learningGrid");
  if (!grid) return;

  LEARNING.forEach((l, i) => {
    const card = document.createElement("div");
    card.className = `learn-card${l.stateClass ? ` ${l.stateClass}` : ""}`;
    card.setAttribute("data-reveal", "");
    card.style.transitionDelay = `${i * 0.1}s`;

    card.innerHTML = `
      <div class="card-spotlight"></div>
      <div class="learn-status ${l.statusCls}">
        <span class="status-dot"></span>
        ${l.status}
      </div>
      <div class="learn-title">${l.title}</div>
      <div class="learn-desc">${l.desc}</div>
      <div class="learn-progress">
        <div class="progress-meta">
          <span>Progress</span>
          <span>${l.progress}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill ${l.progressCls}" data-progress="${l.progress}" style="width:0%"></div>
        </div>
      </div>`;

    grid.appendChild(card);
  });
}



/* ═══════════════════════════════════════════════════════════════════
   SECTION C — ANIMATIONS & INTERACTIONS
═══════════════════════════════════════════════════════════════════ */

/* C1. HERO CANVAS — Particle & Grid System ─────────────────────────*/
function initHeroCanvas() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let W, H, animId;
  const MOUSE = { x: -9999, y: -9999 };

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();

  window.addEventListener("resize", () => {
    resize();
    buildParticles();
  });

  window.addEventListener("mousemove", e => {
    MOUSE.x = e.clientX;
    MOUSE.y = e.clientY;
  });

  // — Particles
  const PARTICLE_COUNT = window.innerWidth < 640 ? 60 : 130;
  let particles = [];

  class Particle {
    constructor() { this.init(); }
    init() {
      this.ox = Math.random() * W;
      this.oy = Math.random() * H;
      this.x  = this.ox;
      this.y  = this.oy;
      this.size    = Math.random() * 1.6 + 0.3;
      this.speed   = Math.random() * 0.35 + 0.08;
      this.angle   = Math.random() * Math.PI * 2;
      this.drift   = (Math.random() - 0.5) * 0.005;
      this.radius  = Math.random() * 25 + 5;
      this.opacity = Math.random() * 0.55 + 0.08;
      this.color   = Math.random() > 0.45 ? "0,212,255" : "139,92,246";
    }
    update() {
      this.angle += this.drift + this.speed * 0.008;
      this.x = this.ox + Math.sin(this.angle) * this.radius;
      this.y = this.oy + Math.cos(this.angle * 0.7) * this.radius;

      // Mouse repulsion
      const dx   = this.x - MOUSE.x;
      const dy   = this.y - MOUSE.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 110) {
        const force = (110 - dist) / 110;
        this.x += dx * force * 0.07;
        this.y += dy * force * 0.07;
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
      ctx.fill();
    }
  }

  function buildParticles() {
    particles = Array.from({ length: PARTICLE_COUNT }, () => new Particle());
  }
  buildParticles();

  // — Draw grid
  function drawGrid() {
    const GRID = 64;
    ctx.strokeStyle = "rgba(255,255,255,0.022)";
    ctx.lineWidth   = 0.5;
    for (let x = 0; x < W; x += GRID) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += GRID) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  // — Draw connection lines between nearby particles
  function drawConnections() {
    const MAX_DIST = 110;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < MAX_DIST) {
          const alpha = (1 - dist / MAX_DIST) * 0.09;
          ctx.strokeStyle = `rgba(0,212,255,${alpha})`;
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  // — Animated loop
  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawGrid();
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    animId = requestAnimationFrame(animate);
  }
  animate();
}


/* C2. SCROLL REVEAL ───────────────────────────────────────────────*/
function initScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;

          setTimeout(() => {
            el.classList.add("is-visible");

            // Trigger progress bars inside revealed element
            el.querySelectorAll(".progress-fill[data-progress]").forEach(bar => {
              setTimeout(() => {
                bar.style.width = bar.dataset.progress + "%";
              }, 300);
            });

            // One-shot glitch-in flourish for section titles
            const title = el.classList.contains("section-title") ? el : el.querySelector(".section-title");
            if (title) title.classList.add("glitch-in");
          }, delay);

          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  document.querySelectorAll("[data-reveal]").forEach(el => observer.observe(el));
}


/* C3. NAVBAR — Scroll effect + active link tracking ──────────────*/
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("section[id]");

  // Scroll class
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // Active link tracking
    let current = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }, { passive: true });

  // Smooth scroll for nav links
  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}


/* C4. MOBILE NAV TOGGLE ───────────────────────────────────────────*/
function initMobileNav() {
  const hamburger   = document.getElementById("hamburger");
  const drawer      = document.getElementById("mobileDrawer");
  const mobileLinks = document.querySelectorAll(".mob-link");

  if (!hamburger || !drawer) return;

  hamburger.addEventListener("click", () => {
    const isOpen = drawer.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
  });

  // Close drawer on link click
  mobileLinks.forEach(link => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      hamburger.classList.remove("open");
    });
  });

  // Close on outside click
  document.addEventListener("click", e => {
    if (!hamburger.contains(e.target) && !drawer.contains(e.target)) {
      drawer.classList.remove("open");
      hamburger.classList.remove("open");
    }
  });
}


/* C5. 3D CARD TILT ────────────────────────────────────────────────*/
function initCardTilt() {
  // Only on desktop
  if (window.innerWidth < 900) return;

  const cards = document.querySelectorAll(".project-card");

  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect   = card.getBoundingClientRect();
      const cx     = rect.left + rect.width  / 2;
      const cy     = rect.top  + rect.height / 2;
      const dx     = (e.clientX - cx) / (rect.width  / 2);
      const dy     = (e.clientY - cy) / (rect.height / 2);
      const tiltX  = -dy * 6;
      const tiltY  =  dx * 6;

      card.style.transform    = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
      card.style.transition   = "transform 0.1s ease";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform  = "";
      card.style.transition = "transform 0.55s cubic-bezier(0.23,1,0.32,1)";
    });
  });
}


/* C6. CUSTOM CURSOR — ambient glow + lagging ring + instant dot ───*/
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  const ring = document.getElementById("cursorRing");
  const dot  = document.getElementById("cursorDot");
  if (!glow || window.innerWidth < 900) {
    if (glow) glow.style.display = "none";
    if (ring) ring.style.display = "none";
    if (dot)  dot.style.display  = "none";
    return;
  }

  let mouseX = 0, mouseY = 0;
  let glowX  = 0, glowY  = 0;
  let ringX  = 0, ringY  = 0;

  window.addEventListener("mousemove", e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) { dot.style.left = mouseX + "px"; dot.style.top = mouseY + "px"; }
  }, { passive: true });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + "px";
    glow.style.top  = glowY + "px";

    if (ring) {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = ringX + "px";
      ring.style.top  = ringY + "px";
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Scale the ring up over anything interactive
  if (ring) {
    const HOVER_SELECTOR = "a, button, .project-card, .ai-card, .learn-card, .skill-card, input, textarea";
    document.addEventListener("mouseover", e => {
      if (e.target.closest(HOVER_SELECTOR)) ring.classList.add("hovering");
    });
    document.addEventListener("mouseout", e => {
      if (e.target.closest(HOVER_SELECTOR)) ring.classList.remove("hovering");
    });
  }
}


/* C6b. BOOT PRELOADER — terminal-style intro sequence ─────────────*/
function initPreloader(onComplete) {
  const preloader = document.getElementById("preloader");
  const log       = document.getElementById("preloaderLog");
  const bar       = document.getElementById("preloaderBar");
  const pct       = document.getElementById("preloaderPct");

  if (!preloader || !log || !bar || !pct) {
    onComplete && onComplete();
    return;
  }

  const LINES = [
    "> booting portfolio.sys ...",
    "> loading react runtime ...",
    "> connecting to KAI agent ...",
    "> render pipeline ready",
  ];

  let lineIndex = 0;
  let count = 0;
  const DURATION = 1400;
  const start = performance.now();

  function typeNextLine() {
    if (lineIndex >= LINES.length) return;
    const p = document.createElement("div");
    p.className = "pl-line";
    p.textContent = LINES[lineIndex];
    log.appendChild(p);
    lineIndex++;
    setTimeout(typeNextLine, DURATION / LINES.length);
  }
  typeNextLine();

  function tick(now) {
    const elapsed = now - start;
    count = Math.min(100, Math.floor((elapsed / DURATION) * 100));
    bar.style.width = count + "%";
    pct.textContent = String(count).padStart(2, "0") + "%";

    if (elapsed < DURATION) {
      requestAnimationFrame(tick);
    } else {
      bar.style.width = "100%";
      pct.textContent = "100%";
      setTimeout(finish, 250);
    }
  }
  requestAnimationFrame(tick);

  function finish() {
    preloader.classList.add("done");
    document.documentElement.classList.remove("is-booting");
    document.body.classList.remove("is-booting");
    onComplete && onComplete();
    setTimeout(() => preloader.remove(), 700);
  }
}


/* C6d. SCROLL PROGRESS BAR + HUD ───────────────────────────────────*/
function initScrollProgress() {
  const bar = document.getElementById("scrollProgress");
  const hudPct = document.getElementById("hudScrollPct");
  const hudWidget = document.getElementById("hudWidget");
  const footer = document.getElementById("footer");

  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
    if (bar) bar.style.width = pct + "%";
    if (hudPct) hudPct.textContent = pct;

    // Fade the HUD out before it overlaps the footer logo
    if (hudWidget && footer) {
      const footerTop = footer.getBoundingClientRect().top;
      const nearFooter = footerTop < window.innerHeight - 40;
      hudWidget.style.opacity = nearFooter ? "0" : "";
      hudWidget.style.pointerEvents = nearFooter ? "none" : "";
    }
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}


/* C6e. HUD CLOCK + REVEAL ──────────────────────────────────────────*/
function initHud() {
  const widget = document.getElementById("hudWidget");
  const clock  = document.getElementById("hudClock");
  if (!widget) return;

  setTimeout(() => widget.classList.add("is-visible"), 1800);

  function tick() {
    if (clock) clock.textContent = new Date().toLocaleTimeString("en-GB");
  }
  tick();
  setInterval(tick, 1000);
}


/* C6f. CARD SPOTLIGHT — cursor-follow glow on hoverable cards ─────*/
function initCardSpotlight() {
  if (window.innerWidth < 900) return;
  const cards = document.querySelectorAll(".project-card, .ai-card, .learn-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", e => {
      const rect = card.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", mx + "%");
      card.style.setProperty("--my", my + "%");
    });
  });
}


/* C6g. MAGNETIC BUTTONS — subtle cursor-pull on primary CTAs ──────*/
function initMagneticButtons() {
  if (window.innerWidth < 900) return;
  document.querySelectorAll(".btn-primary, .btn-ghost, .btn-nav").forEach(btn => {
    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.18}px, ${y * 0.35}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}


/* C6h. STAT COUNT-UP — animates hero stat numbers once on load ────*/
function initStatCountUp() {
  document.querySelectorAll(".hstat-num").forEach(el => {
    const raw = el.textContent.trim();
    const match = raw.match(/\d+/);
    if (!match) return; // leaves non-numeric values (e.g. "∞") untouched

    const target = parseInt(match[0], 10);
    const prefix = raw.slice(0, match.index);
    const suffix = raw.slice(match.index + match[0].length);
    const duration = 1200;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = prefix + Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
      else el.textContent = raw;
    }
    requestAnimationFrame(frame);
  });
}


/* C7. PROGRESS BARS (fallback for direct viewport entry) ──────────*/
function initProgressBars() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll(".progress-fill[data-progress]").forEach(bar => {
          setTimeout(() => {
            bar.style.width = bar.dataset.progress + "%";
          }, 400);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll(".learn-card").forEach(card => observer.observe(card));
}


/* C8. CONTACT FORM ────────────────────────────────────────────────*/
function handleFormSubmit(e) {
  e.preventDefault();
  const form    = document.getElementById("contactForm");
  const success = document.getElementById("formSuccess");
  const btn     = form.querySelector('button[type="submit"]');

  // Animate button
  btn.textContent = "Sending...";
  btn.style.opacity = "0.7";
  btn.disabled = true;

  // Simulate send (replace with real API call, e.g. EmailJS / Formspree)
  setTimeout(() => {
    form.reset();
    btn.textContent = "Send Message";
    btn.style.opacity = "1";
    btn.disabled = false;
    success.classList.add("visible");

    setTimeout(() => success.classList.remove("visible"), 5000);
  }, 1500);

  /*
  ── HOW TO WIRE UP A REAL FORM ──────────────────────────────────
  Option 1: Formspree (easiest)
    1. Go to formspree.io, create a form
    2. Replace the setTimeout with:
         fetch('https://formspree.io/f/YOUR_FORM_ID', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(Object.fromEntries(new FormData(form)))
         });

  Option 2: EmailJS
    1. Install emailjs: <script src="https://cdn.emailjs.com/dist/email.min.js">
    2. Use emailjs.sendForm('SERVICE_ID', 'TEMPLATE_ID', form)
  ─────────────────────────────────────────────────────────────── */
}

// Expose to global for the inline onsubmit
window.handleFormSubmit = handleFormSubmit;



/* ═══════════════════════════════════════════════════════════════════
   SECTION D — INIT
   Runs everything once the DOM is ready
═══════════════════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  // 1. Render data-driven content
  renderProjects();
  renderAICards();
  renderSkills();
  renderLearning();
  renderEducation();

  // 2. Scroll reveal (must run AFTER render so [data-reveal] elements exist)
  initScrollReveal();

  // 3. UI interactions
  initNavbar();
  initMobileNav();
  initCursorGlow();
  initProgressBars();
  initScrollProgress();
  initHud();
  initCardSpotlight();
  initMagneticButtons();

  // 4. Canvas (hero animation)
  initHeroCanvas();

  // 5. Card tilt (slight delay so cards are rendered)
  setTimeout(initCardTilt, 300);

  // 6. Immediately reveal nav (already visible on load)
  document.querySelector("#navbar")?.classList.add("is-visible");

  // 7. Boot sequence — stat count-up fires once it completes
  initPreloader(() => {
    initStatCountUp();
  });
});