const portfolioData = {
  brand: {
    mark: "DK",
    name: "Dharanisri K"
  },
  role: "Software Developer",
  status: "Available for opportunities",
  email: "kanagarajdharani495@gmail.com",
  phone: "+91 93425 13992",
  location: "Coimbatore, India",
  heroHeadline: "Software Developer — building practical, reliable software.",
  summary:
    "Software Developer with strong coding abilities and solid technical knowledge in software development. Capable of writing code, solving problems, and developing reliable software solutions. Passionate about learning new technologies and improving programming skills.",
  typingRoles: [
    "a Software Developer",
    "a Java & Python learner",
    "a problem solver",
    "building practical projects"
  ],
  actions: [
    { label: "View Projects", href: "#projects", variant: "primary" },
    { label: "Download Resume", href: "resume.pdf", variant: "ghost", icon: "⬇" }
  ],
  links: [
    {
      label: "GitHub",
      value: "Dharanisri-02",
      href: "https://github.com/Dharanisri-02"
    },
    {
      label: "LinkedIn",
      value: "Dharanisri Kanagaraj",
      href: "https://www.linkedin.com/in/dharanisri-kanagaraj-885b8632a"
    },
    {
      label: "LeetCode",
      value: "dharanisri02",
      href: "https://leetcode.com/u/dharanisri02/"
    },
    {
      label: "Email",
      value: "kanagarajdharani495@gmail.com",
      href: "mailto:kanagarajdharani495@gmail.com"
    },
    {
      label: "Phone",
      value: "+91 93425 13992",
      href: "tel:+919342513992"
    }
  ],
  metrics: [
    { label: "Projects", value: "3" },
    { label: "Languages", value: "2" }
  ],
  achievements: [
    {
      title: "AI Driven Food Redistribution",
      description:
        "Built an AI-based platform that predicts surplus food and connects it with organizations in need; implemented data collection and logistics optimization for efficient real-time distribution."
    },
    {
      title: "Safe Tag — IoT Safety System",
      description:
        "Developed Safe Tag using RFID/GPS for school ID tracking and integrated mobile alerting to improve student safety and incident response."
    },
    {
      title: "Bachelor of Engineering — Computer Science",
      description:
        "Graduated from KPR Institute of Engineering and Technology. CGPA: 8.59/10."
    }
  ],
  certifications: [
    { title: "Business Intelligence & Analytics (Elite)", issuer: "NPTEL", year: "" },
    { title: "Privacy and Security in Online Social Media (Elite+Silver)", issuer: "NPTEL", year: "" },
    { title: "Industry 4.0 & Industrial IoT (Elite+Silver - Top 5%)", issuer: "NPTEL", year: "" },
    { title: "AWS Cloud Practitioner Essentials", issuer: "AWS", year: "" },
    { title: "Java Programming", issuer: "CodeTantra", year: "" },
    { title: "MATLAB Onramp", issuer: "MathWorks", year: "" }
  ],
  skills: [
    {
      category: "Languages",
      description: "Programming languages used for problem solving and software development.",
      items: ["Python", "Java"],
      note: "Focused on writing clear, reliable, and understandable code."
    },
    {
      category: "Development",
      description: "Web technologies used to build clean and responsive interfaces.",
      items: ["HTML", "CSS", "JavaScript"],
      note: "Used for creating structured, styled, and interactive web pages."
    },
    {
      category: "Tools",
      description: "Tools used for coding, analysis, presentation, and productivity.",
      items: ["Visual Studio Code", "Jupyter Notebook", "Power BI", "Canva"],
      note: "Comfortable with practical tools for development and data-related work."
    }
  ],
  projects: [
    {
      title: "EmployeeHub – Secure Employee Management System",
      category: "Full Stack",
      date: "07/2026",
      status: "Completed",
      description:
        "Developed a MERN admin dashboard with Recharts analytics, server-side search/filter/sort/pagination, CSV export, light/dark themes, and an audit log.",
      points: [
        "Hardened backend security using HTTP-only JWT session cookies, bcryptjs, Helmet, rate limiting, strict CORS, and Mongoose schema validation.",
        "Technologies: MongoDB, Express.js, React, Node.js, Mongoose, Recharts, JWT, Helmet, REST APIs"
      ]
    },
    {
      title: "Secure Digital Banking Platform",
      category: "Full Stack",
      date: "10/2026",
      status: "Completed",
      description:
        "A secure and scalable digital banking platform developed during the Infosys Springboard Internship to simplify banking operations and financial management.",
      points: [
        "Implemented customer account management and transaction processing.",
        "Integrated microservices using REST APIs for seamless communication.",
        "Utilized Java, Spring Boot, and PostgreSQL for efficient backend operations and secure data management."
      ]
    },
    {
      title: "Client Dashboard – Business Management",
      category: "Full Stack",
      date: "07/2026",
      status: "Completed",
      description:
        "Built a full-stack client portal using React (Vite), React Router, and Axios for overview analytics, project timelines, payments, and client profiles.",
      points: [
        "Engineered a layered Express.js REST API (v2) with MySQL, JWT auth, bcrypt hashing, request validation, and CRUD endpoints for payments and milestones.",
        "Technologies: React, Vite, Node.js, Express.js, MySQL, JWT, bcrypt, Axios, REST APIs"
      ]
    },
    {
      title: "Safe Tag",
      category: "IoT",
      date: "02/2026",
      status: "Completed",
      description:
        "An IoT-based safety system using RFID and GPS to track school IDs and detect unusual activity.",
      cardPoints: [
        "Enabled real-time location monitoring to enhance student safety and support emergency response.",
        "Designed an automated safety mechanism to improve communication between students, parents, and school authorities."
      ],
      points: [
        "Used RFID and GPS concepts for school ID tracking.",
        "Designed to detect unusual activity and improve safety response.",
        "Integrated mobile alert features for real-time reporting and notifications."
      ]
    }
  ]
};

const root = document.documentElement;
const year = document.getElementById("year");
const siteHeader = document.getElementById("siteHeader");
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const themeBtn = document.getElementById("themeBtn");
const cursorGlow = document.getElementById("cursorGlow");
const typingText = document.getElementById("typingText");
const heroTitleElement = document.getElementById("heroTitle");
const heroDescription = document.getElementById("heroDescription");
const heroActions = document.getElementById("heroActions");
const brandName = document.getElementById("brandName");
const brandMark = document.getElementById("brandMark");
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const quickLinks = document.getElementById("quickLinks");
const metrics = document.getElementById("metrics");
const skillTabs = document.getElementById("skillTabs");
const skillDisplay = document.getElementById("skillDisplay");
const projectFilters = document.getElementById("projectFilters");
const projectsGrid = document.getElementById("projectsGrid");
const certificatePanel = document.getElementById("certificatePanel");
const contactList = document.getElementById("contactList");
const projectModal = document.getElementById("projectModal");

year.textContent = new Date().getFullYear();
brandName.textContent = portfolioData.brand.name;
brandMark.textContent = portfolioData.brand.mark;
profileName.textContent = portfolioData.brand.name;
profileRole.textContent = portfolioData.role;
heroTitleElement.textContent = portfolioData.heroHeadline;
heroDescription.textContent = portfolioData.summary;

function renderHeroActions() {
  heroActions.innerHTML = portfolioData.actions
    .map(
      (action) => `
        <a href="${action.href}" class="btn btn-${action.variant}" ${action.href.startsWith("http") || action.href.endsWith(".pdf") ? 'target="_blank" rel="noopener"' : ""}>
          ${action.icon ? `<span class="btn-icon">${action.icon}</span>` : ""}
          <span>${action.label}</span>
        </a>
      `
    )
    .join("");
}

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("portfolio-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☾" : "☀";
}

setTheme(localStorage.getItem("portfolio-theme") || "dark");

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  setTheme(next);
});

navToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("show");
  navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("show");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
});

window.addEventListener("mousemove", (event) => {
  cursorGlow.style.opacity = "1";
  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

function renderQuickLinks() {
  quickLinks.innerHTML = portfolioData.links
    .slice(0, 4)
    .map(
      (link) =>
        `<a href="${link.href}" target="_blank" rel="noopener">${link.label}</a>`
    )
    .join("");
}

function renderMetrics() {
  metrics.innerHTML = portfolioData.metrics
    .map(
      (item) => `
      <div class="metric-card">
        <span>${item.label}</span>
        <strong>${item.value}</strong>
      </div>
    `
    )
    .join("");
}

let activeSkillIndex = 0;

function renderSkillTabs() {
  skillTabs.innerHTML = portfolioData.skills
    .map(
      (skill, index) => `
      <button class="skill-tab ${index === activeSkillIndex ? "active" : ""}" type="button" data-skill="${index}">
        <h3>${skill.category}</h3>
        <p>${skill.items.length} skills</p>
      </button>
    `
    )
    .join("");

  document.querySelectorAll(".skill-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      activeSkillIndex = Number(tab.dataset.skill);
      renderSkills();
    });
  });
}

function renderSkillDisplay() {
  const skill = portfolioData.skills[activeSkillIndex];

  skillDisplay.innerHTML = `
    <h3>${skill.category}</h3>
    <p>${skill.description}</p>
    <div class="skill-chips">
      ${skill.items.map((item) => `<span class="skill-chip">${item}</span>`).join("")}
    </div>
  `;
}

function renderSkills() {
  renderSkillTabs();
  renderSkillDisplay();
}

let activeProjectFilter = "All";

function getProjectCategories() {
  return ["All", ...new Set(portfolioData.projects.map((project) => project.category))];
}

function renderProjectFilters() {
  projectFilters.innerHTML = getProjectCategories()
    .map(
      (category) => `
      <button class="filter-btn ${category === activeProjectFilter ? "active" : ""}" type="button" data-filter="${category}">
        ${category}
      </button>
    `
    )
    .join("");

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.addEventListener("click", () => {
      activeProjectFilter = button.dataset.filter;
      renderProjects();
    });
  });
}

function renderProjects() {
  const visibleProjects =
    activeProjectFilter === "All"
      ? portfolioData.projects
      : portfolioData.projects.filter((project) => project.category === activeProjectFilter);

  renderProjectFilters();

  projectsGrid.innerHTML = visibleProjects
    .map(
      (project, index) => `
      <article class="project-card reveal visible">
        <div class="project-meta">
          <span class="project-tag">${project.category}</span>
          <span>${project.date}</span>
        </div>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="project-points">
          ${(project.cardPoints || project.points.slice(0, 2)).map((point) => `<li>${point}</li>`).join("")}
        </ul>
        <button class="btn btn-ghost" type="button" data-project="${portfolioData.projects.indexOf(project)}">
          View Details
        </button>
      </article>
    `
    )
    .join("");

  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => openProjectModal(Number(button.dataset.project)));
  });
}

function renderAchievements() {
  certificatePanel.innerHTML = `
    <div class="certificate-header">
      <p class="kicker">Certificates</p>
      <h3>Recognized certifications</h3>
      <p>Professional training and credentials that support my technical practice.</p>
    </div>
    <div class="certificate-list">
      ${portfolioData.certifications
        .map(
          (cert) => `
            <article class="certificate-card">
              <div>
                <strong>${cert.title}</strong>
                <p>${cert.issuer}</p>
              </div>
              <span>${cert.year}</span>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function openProjectModal(index) {
  const project = portfolioData.projects[index];

  document.getElementById("modalCategory").textContent = `${project.category} • ${project.status} • ${project.date}`;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalDescription").textContent = project.description;
  document.getElementById("modalPoints").innerHTML = project.points
    .map((point) => `<li>${point}</li>`)
    .join("");

  projectModal.classList.add("show");
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeProjectModal() {
  projectModal.classList.remove("show");
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", closeProjectModal);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeProjectModal();
});

function renderContacts() {
  contactList.innerHTML = portfolioData.links
    .map(
      (link) => `
      <a class="contact-item" href="${link.href}" ${link.href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>
        <div>
          <small>${link.label}</small>
          <strong>${link.value}</strong>
        </div>
        <span>↗</span>
      </a>
    `
    )
    .join("");
}

function animateTyping() {
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = portfolioData.typingRoles[roleIndex];

    if (isDeleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    typingText.textContent = current.slice(0, charIndex);

    let delay = isDeleting ? 45 : 75;

    if (!isDeleting && charIndex === current.length) {
      delay = 1200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % portfolioData.typingRoles.length;
      delay = 350;
    }

    setTimeout(type, delay);
  }

  type();
}

function setupRevealAnimations() {
  // add small stagger delays so elements reveal in a pleasing sequence
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.setProperty('--delay', `${i * 60}ms`);
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function setupActiveNav() {
  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".nav-link")];

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

renderHeroActions();
renderQuickLinks();
renderMetrics();
renderSkills();
renderProjects();
renderAchievements();
renderContacts();
animateTyping();
setupRevealAnimations();
setupActiveNav();
