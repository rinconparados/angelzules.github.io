/**
 * =========================================================
 * ANGEL ZULES PORTFOLIO — INTERACTIVE LOGIC
 * Incluye: Partículas, Typewriter, ES/EN, Modal, Terminal & Toast
 * =========================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  // Año automático en el footer
  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------
     1. MENÚ MÓVIL
     --------------------------------------------------------- */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------------------------------------------------------
     2. TRADUCCIÓN ES / EN
     --------------------------------------------------------- */
  let currentLang = "es";

  const translations = {
    es: {
      nav_about: "Sobre mí",
      nav_projects: "Proyectos",
      nav_terminal: "Terminal",
      nav_contact: "Contacto",
      hero_badge: "Disponible para nuevos proyectos",
      hero_greeting: "Hola, soy",
      hero_desc:
        "Estudiante de Ingeniería de Sistemas y desarrollador enfocado en crear experiencias web rápidas, limpias y con un diseño moderno que resalta.",
      hero_btn_projects: "Ver proyectos",
      hero_btn_copy: "Copiar correo",
      about_title: "Sobre mí",
      about_p1:
        "Soy <strong>Angel Zules</strong>, Técnico en Sistemas y estudiante de Ingeniería de Sistemas. Me apasiona transformar ideas en aplicaciones web interactivas, cuidando tanto la arquitectura del código como la experiencia visual del usuario.",
      about_p2:
        "Mi enfoque combina disciplina, lógica de programación y diseño moderno en tonos oscuros y acentos eléctricos para entregar soluciones funcionales y memorables.",
      skills_title: "Tecnologías y Herramientas",
      projects_title: "Proyectos Destacados",
      projects_subtitle:
        "Una muestra seleccionada de mi trabajo actual. Pronto agregaré nuevos desarrollos.",
      filter_all: "Todos",
      filter_web: "Web App",
      proj1_desc:
        "Aplicación web interactiva diseñada para parejas, que incluye un mapa compartido para planificar salidas y minijuegos 1 vs 1 en tiempo real.",
      btn_live: "Visitar sitio ↗",
      btn_details: "Detalles",
      btn_close: "Cerrar",
      proj_soon_title: "Próximo proyecto",
      proj_soon_desc:
        "Actualmente en fase de diseño y desarrollo. Muy pronto disponible aquí y en GitHub.",
      term_title: "Mini Terminal",
      term_subtitle: "Escribe <code>help</code> para ver los comandos disponibles.",
      term_welcome: 'Escribe <span class="cmd-highlight">help</span> y presiona Enter para explorar.',
      contact_title: "¿Tienes una idea o proyecto?",
      contact_desc:
        "Estoy disponible para colaborar en proyectos web, freelance o intercambiar ideas tech. Escríbeme directamente a mi correo.",
      btn_copy_email: "Copiar correo",
      btn_send_mail: "Enviar mensaje",
      footer_rights: "Hecho con código limpio y ☕",
      toast_copied: "Correo copiado: Zulesangel@gmail.com",
    },
    en: {
      nav_about: "About",
      nav_projects: "Projects",
      nav_terminal: "Terminal",
      nav_contact: "Contact",
      hero_badge: "Available for new projects",
      hero_greeting: "Hi, I'm",
      hero_desc:
        "Systems Engineering student and developer focused on building fast, clean, and modern web experiences that stand out.",
      hero_btn_projects: "View projects",
      hero_btn_copy: "Copy email",
      about_title: "About Me",
      about_p1:
        "I'm <strong>Angel Zules</strong>, a Systems Technician and Systems Engineering student. I enjoy turning ideas into interactive web applications, focusing on both clean code architecture and sharp visual design.",
      about_p2:
        "My approach combines discipline, programming logic, and dark electric aesthetics to deliver functional and memorable digital products.",
      skills_title: "Tech & Tools",
      projects_title: "Featured Projects",
      projects_subtitle:
        "A curated showcase of my current work. More projects coming soon.",
      filter_all: "All",
      filter_web: "Web App",
      proj1_desc:
        "Interactive web app designed for couples, featuring a shared map for planning outings and real-time 1v1 mini-games.",
      btn_live: "Live demo ↗",
      btn_details: "Details",
      btn_close: "Close",
      proj_soon_title: "Upcoming Project",
      proj_soon_desc:
        "Currently in design and development. Coming soon here and on GitHub.",
      term_title: "Mini Terminal",
      term_subtitle: "Type <code>help</code> to see available commands.",
      term_welcome: 'Type <span class="cmd-highlight">help</span> and press Enter to explore.',
      contact_title: "Have an idea or project?",
      contact_desc:
        "I'm open to web collaborations, freelance work, or tech chats. Reach out directly via email.",
      btn_copy_email: "Copy email",
      btn_send_mail: "Send message",
      footer_rights: "Built with clean code & ☕",
      toast_copied: "Email copied: Zulesangel@gmail.com",
    },
  };

  const langToggle = document.getElementById("lang-toggle");
  langToggle.addEventListener("click", () => {
    currentLang = currentLang === "es" ? "en" : "es";
    langToggle.textContent = currentLang === "es" ? "EN" : "ES";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[currentLang][key]) {
        el.innerHTML = translations[currentLang][key];
      }
    });
  });

  /* ---------------------------------------------------------
     3. EFECTO TYPEWRITER
     --------------------------------------------------------- */
  const typewriterEl = document.getElementById("typewriter");
  const phrases = [
    "Frontend & Web Developer",
    "Systems Engineering Student",
    "HTML • CSS • JavaScript",
    "Building angelzules.github.io",
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;

  function typeLoop() {
    const current = phrases[phraseIdx];
    typewriterEl.textContent = current.substring(0, charIdx);

    if (!isDeleting && charIdx < current.length) {
      charIdx++;
      setTimeout(typeLoop, 65);
    } else if (isDeleting && charIdx > 0) {
      charIdx--;
      setTimeout(typeLoop, 35);
    } else {
      isDeleting = !isDeleting;
      if (!isDeleting) phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(typeLoop, isDeleting ? 1300 : 400);
    }
  }
  typeLoop();

  /* ---------------------------------------------------------
     4. COPIAR CORREO + TOAST
     --------------------------------------------------------- */
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.dataset.email || "Zulesangel@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast(translations[currentLang].toast_copied);
      } catch {
        showToast(email);
      }
    });
  });

  /* ---------------------------------------------------------
     5. FILTROS Y MODAL DE PROYECTOS
     --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;

      projectCards.forEach((card) => {
        const show = filter === "all" || card.dataset.category === filter;
        card.style.display = show ? "flex" : "none";
      });
    });
  });

  const projectDetails = {
    rincon: {
      tag: "WEB APP • GITHUB PAGES",
      title: "Rincón para dos (Rinconparados.github.io)",
      desc_es:
        "Plataforma web interactiva creada para parejas que centraliza planes de salidas en un mapa compartido y ofrece entretenimiento rápido mediante minijuegos 1 vs 1.",
      desc_en:
        "Interactive web platform built for couples featuring a shared map for outing plans and quick 1v1 mini-games.",
      features_es: [
        "Mapa interactivo compartido para guardar lugares y planes.",
        "Minijuegos 1 vs 1 integrados directamente en el navegador.",
        "Interfaz responsiva alojada en GitHub Pages.",
      ],
      features_en: [
        "Shared interactive map to save places and outing plans.",
        "Built-in 1v1 mini-games running smoothly in the browser.",
        "Responsive UI hosted on GitHub Pages.",
      ],
      url: "https://rinconparados.github.io",
    },
  };

  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalTag = document.getElementById("modal-tag");
  const modalDesc = document.getElementById("modal-desc");
  const modalFeatures = document.getElementById("modal-features");
  const modalLiveLink = document.getElementById("modal-live-link");

  function openModal(key) {
    const data = projectDetails[key];
    if (!data) return;

    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalDesc.textContent = currentLang === "es" ? data.desc_es : data.desc_en;
    const features = currentLang === "es" ? data.features_es : data.features_en;
    modalFeatures.innerHTML = features.map((f) => `<li>${f}</li>`).join("");
    modalLiveLink.href = data.url;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.querySelectorAll(".open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.project));
  });

  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-cancel").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  /* ---------------------------------------------------------
     6. MINI TERMINAL INTERACTIVA
     --------------------------------------------------------- */
  const termForm = document.getElementById("terminal-form");
  const termInput = document.getElementById("terminal-input");
  const termOutput = document.getElementById("terminal-output");

  function printLine(html, className = "") {
    const p = document.createElement("p");
    p.className = `term-line ${className}`.trim();
    p.innerHTML = html;
    termOutput.appendChild(p);
    termOutput.scrollTop = termOutput.scrollHeight;
  }

  termForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = termInput.value.trim();
    if (!raw) return;

    const cmd = raw.toLowerCase();
    printLine(`<span class="cmd-highlight">guest@zules:~$</span> ${raw}`);
    termInput.value = "";

    switch (cmd) {
      case "help":
        printLine("Comandos disponibles: help, about, projects, contact, clear", "info");
        break;
      case "about":
        printLine("Angel Zules — Estudiante de Ingeniería de Sistemas & Desarrollador Web.");
        break;
      case "projects":
        printLine('1. <a href="https://rinconparados.github.io" target="_blank" style="color:#00e5ff">Rinconparados.github.io</a> (Mapa compartido & minijuegos 1v1)');
        break;
      case "contact":
        printLine("Email: Zulesangel@gmail.com | GitHub: angelzules.github.io", "info");
        break;
      case "clear":
        termOutput.innerHTML = "";
        break;
      default:
        printLine(`Comando no encontrado: "${raw}". Escribe "help".`, "error");
    }
  });

  /* ---------------------------------------------------------
     7. ANIMACIÓN REVEAL ON SCROLL
     --------------------------------------------------------- */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

  /* ---------------------------------------------------------
     8. CANVAS DE PARTÍCULAS INTERACTIVO
     --------------------------------------------------------- */
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];
  const particleCount = 55;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initParticles() {
    particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 1,
    }));
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(0, 229, 255, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${0.14 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animateParticles);
  }

  resizeCanvas();
  initParticles();
  animateParticles();
  window.addEventListener("resize", () => {
    resizeCanvas();
    initParticles();
  });
});
