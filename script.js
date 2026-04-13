(() => {
  const els = {
    header: document.getElementById("site-header"),
    navToggle: document.getElementById("nav-toggle"),
    nav: document.getElementById("primary-nav"),
    navLinks: document.querySelectorAll(".primary-nav a"),
    sections: document.querySelectorAll("main section[id]"),
    revealItems: document.querySelectorAll(".reveal"),
    heroTyped: document.getElementById("hero-typed"),
    readMoreBtn: document.getElementById("read-more-btn"),
    bioExtra: document.getElementById("bio-extra"),
    form: document.getElementById("contact-form"),
    formFeedback: document.getElementById("form-feedback"),
  };

  // Sticky header state.
  const setupHeader = () => {
    const onScroll = () => {
      els.header?.classList.toggle("scrolled", window.scrollY > 10);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  };

  // Mobile menu toggle behavior.
  const setupMobileNav = () => {
    if (!els.navToggle || !els.nav) return;

    els.navToggle.addEventListener("click", () => {
      const expanded = els.navToggle.getAttribute("aria-expanded") === "true";
      els.navToggle.setAttribute("aria-expanded", String(!expanded));
      els.nav.classList.toggle("open");
    });

    els.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        els.nav.classList.remove("open");
        els.navToggle.setAttribute("aria-expanded", "false");
      });
    });
  };

  // Active nav highlighting from section intersections.
  const setupActiveNav = () => {
    const navMap = new Map();

    els.navLinks.forEach((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      if (id) navMap.set(id, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute("id");
          if (!id || !entry.isIntersecting) return;

          els.navLinks.forEach((link) => link.classList.remove("active"));
          navMap.get(id)?.classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.12 }
    );

    els.sections.forEach((section) => observer.observe(section));
  };

  // Fade-in on scroll.
  const setupReveal = () => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    els.revealItems.forEach((item) => observer.observe(item));
  };

  // Project tabs filtering.
  const setupProjectTabs = () => {
    const tabButtons = document.querySelectorAll(".project-tab");
    const projectCards = document.querySelectorAll(".project-card[data-category]");

    if (!tabButtons.length || !projectCards.length) return;

    const setActiveTab = (activeTab) => {
      tabButtons.forEach((button) => {
        const selected = button.dataset.tab === activeTab;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-selected", String(selected));
      });

      projectCards.forEach((card) => {
        card.style.display = card.dataset.category === activeTab ? "" : "none";
      });
    };

    tabButtons.forEach((button) => {
      button.addEventListener("click", () => setActiveTab(button.dataset.tab));
    });

    setActiveTab("personal");
  };

  // Hero typing effect.
  const setupHeroTyping = () => {
    if (!els.heroTyped) return;

    const phrases = [
      "Brenda Moyo",
      "Frontend Developer",
      "Backend Developer",
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const tick = () => {
      const current = phrases[phraseIndex];
      const text = deleting
        ? current.slice(0, charIndex - 1)
        : current.slice(0, charIndex + 1);

      els.heroTyped.textContent = text;
      charIndex = text.length;

      let delay = deleting ? 65 : 105;

      if (!deleting && text === current) {
        deleting = true;
        delay = 1200;
      } else if (deleting && text.length === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 300;
      }

      window.setTimeout(tick, delay);
    };

    tick();
  };

  // About read-more toggle.
  const setupReadMore = () => {
    if (!els.readMoreBtn || !els.bioExtra) return;

    els.readMoreBtn.addEventListener("click", () => {
      const expanded = els.readMoreBtn.getAttribute("aria-expanded") === "true";
      els.readMoreBtn.setAttribute("aria-expanded", String(!expanded));

      if (expanded) {
        els.bioExtra.classList.remove("expanded");
        window.setTimeout(() => {
          if (!els.bioExtra.classList.contains("expanded")) els.bioExtra.hidden = true;
        }, 380);
        els.readMoreBtn.textContent = "Read More";
      } else {
        els.bioExtra.hidden = false;
        window.requestAnimationFrame(() => {
          els.bioExtra.classList.add("expanded");
        });
        els.readMoreBtn.textContent = "Show Less";
      }
    });
  };

  // Form validation feedback (allows submit to FormSubmit when valid).
  const setupForm = () => {
    if (!els.form || !els.formFeedback) return;

    els.form.addEventListener("submit", (event) => {
      const name = document.getElementById("name")?.value.trim();
      const email = document.getElementById("email")?.value.trim();
      const message = document.getElementById("message")?.value.trim();

      if (!name || !email || !message) {
        event.preventDefault();
        els.formFeedback.textContent = "Please complete all form fields.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        event.preventDefault();
        els.formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      els.formFeedback.textContent = "Sending message...";
    });
  };

  const init = () => {
    setupHeader();
    setupMobileNav();
    setupActiveNav();
    setupReveal();
    setupHeroTyping();
    setupProjectTabs();
    setupReadMore();
    setupForm();
  };

  init();
})();
