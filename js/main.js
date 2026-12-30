/* Mr Wright Insures — Sierra interactions (client-side only, accessible) */
(function () {
  "use strict";

  // 1. Sticky header transition on hero-overlay pages
  const header = document.querySelector(".site-header");
  if (header && document.body.classList.contains("has-hero-overlay")) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 2. Mobile navigation drawer
  const toggleBtn = document.querySelector("[data-nav-open]");
  const closeBtn = document.querySelector("[data-nav-close]");
  const drawer = document.querySelector("[data-mobile-drawer]");
  if (toggleBtn && drawer) {
    const setDrawer = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggleBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
      if (open && closeBtn) closeBtn.focus();
      if (!open) toggleBtn.focus();
    };
    toggleBtn.addEventListener("click", () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawer(false);
    });
    drawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawer(false));
    });
  }

  // 3. Accessible Audience Switcher (Home)
  const switcher = document.querySelector("[data-audience-switcher]");
  if (switcher) {
    const tabs = Array.from(switcher.querySelectorAll('[role="tab"]'));
    const panels = Array.from(switcher.querySelectorAll('[role="tabpanel"]'));
    const photoSource = switcher.querySelector("[data-switcher-webp]");
    const photoImg = switcher.querySelector("[data-switcher-img]");

    const activate = (tab, moveFocus) => {
      tabs.forEach((t) => {
        const selected = t === tab;
        t.setAttribute("aria-selected", String(selected));
        t.tabIndex = selected ? 0 : -1;
      });
      const targetId = tab.getAttribute("aria-controls");
      panels.forEach((p) => {
        p.hidden = p.id !== targetId;
      });
      if (photoImg && tab.dataset.imgSrc) {
        photoImg.style.opacity = "0.25";
        setTimeout(() => {
          if (photoSource && tab.dataset.imgWebp) {
            photoSource.srcset = tab.dataset.imgWebp;
          }
          photoImg.src = tab.dataset.imgSrc;
          photoImg.alt = tab.dataset.imgAlt || "";
          photoImg.style.opacity = "1";
        }, 120);
      }
      if (moveFocus) tab.focus();
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener("click", () => activate(tab, false));
      tab.addEventListener("keydown", (e) => {
        let next = null;
        if (e.key === "ArrowRight") next = tabs[(idx + 1) % tabs.length];
        if (e.key === "ArrowLeft") next = tabs[(idx - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") next = tabs[0];
        if (e.key === "End") next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          activate(next, true);
        }
      });
    });
  }

  // 4. Preview-mode form interceptor (never submits)
  document.querySelectorAll("[data-preview-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = form.querySelector("[data-form-status]");
      if (status) {
        status.hidden = false;
        status.textContent =
          "Preview mode: this form is not live yet and nothing was sent. To reach Mischa directly, book a 15-minute intro via Calendly or email Mischa@MrWrightInsures.com.";
      }
    });
  });

  // 5. Subtle reveal on scroll (progressive enhancement)
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  }
})();
