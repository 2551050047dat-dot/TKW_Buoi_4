(() => {
  // js/nav.js
  function initNav() {
    const toggle = document.querySelector('[aria-controls="nav-mobile"]');
    const menu = document.getElementById("nav-mobile");
    if (!toggle || !menu) return;
    function setOpen(open) {
      menu.classList.toggle("hidden", !open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "\u0110\xF3ng menu" : "M\u1EDF menu");
      document.body.classList.toggle("overflow-hidden", open);
    }
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";
    toggle.addEventListener("click", () => {
      setOpen(!isOpen());
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (e) => {
      if (isOpen() && !e.target.closest("header")) {
        setOpen(false);
      }
    });
    const mql = window.matchMedia("(min-width: 1024px)");
    mql.addEventListener("change", (e) => {
      if (e.matches && isOpen()) {
        setOpen(false);
      }
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (isOpen()) setOpen(false);
      });
    });
  }
  function initHeaderOnScroll() {
    const header = document.querySelector("header");
    const sentinel = document.getElementById("nav-sentinel");
    if (!header || !sentinel) return;
    const observer = new IntersectionObserver(([entry]) => {
      const isScrolled = !entry.isIntersecting;
      header.classList.toggle("shadow-sm", isScrolled);
      header.classList.toggle("is-scrolled", isScrolled);
    });
    observer.observe(sentinel);
  }
  function initToTop() {
    const btn = document.getElementById("nut-len-dau");
    const sentinel = document.getElementById("nav-sentinel");
    if (!btn || !sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        btn.classList.toggle("is-visible", !entry.isIntersecting);
      },
      { rootMargin: "400px 0px 0px 0px" }
    );
    observer.observe(sentinel);
    btn.addEventListener("click", () => {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      const skipLink = document.querySelector('a[href="#main"]');
      if (skipLink && typeof skipLink.focus === "function") {
        skipLink.focus();
      } else {
        window.focus();
      }
    });
  }

  // js/theme.js
  var KEY = "theme";
  function initTheme() {
    const btn = document.getElementById("nut-nen-toi");
    if (!btn) return;
    const root = document.documentElement;
    const isDark = () => root.classList.contains("dark");
    function sync() {
      const dark = isDark();
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Chuy\u1EC3n sang n\u1EC1n s\xE1ng" : "Chuy\u1EC3n sang n\u1EC1n t\u1ED1i");
    }
    sync();
    btn.addEventListener("click", () => {
      root.classList.toggle("dark");
      localStorage.setItem(KEY, isDark() ? "dark" : "light");
      sync();
    });
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    if (media && typeof media.addEventListener === "function") {
      media.addEventListener("change", (e) => {
        if (!localStorage.getItem(KEY)) {
          root.classList.toggle("dark", e.matches);
          sync();
        }
      });
    }
  }

  // js/faq.js
  function initFaq() {
    const root = document.getElementById("cau-hoi");
    if (root) {
      setupFaqContainer(root);
    }
    const pricingFaq = document.querySelector("[aria-labelledby='faq-gia-title']");
    if (pricingFaq && pricingFaq !== root) {
      setupFaqContainer(pricingFaq);
    }
  }
  function setupFaqContainer(root) {
    const triggers = [...root.querySelectorAll("[data-faq-trigger]")];
    if (triggers.length === 0) return;
    function setOpen(trigger, open) {
      trigger.setAttribute("aria-expanded", String(open));
      const panelId = trigger.getAttribute("aria-controls");
      if (!panelId) return;
      const panel = document.getElementById(panelId);
      if (panel) {
        panel.hidden = !open;
      }
    }
    root.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-faq-trigger]");
      if (!trigger || !triggers.includes(trigger)) return;
      const willOpen = trigger.getAttribute("aria-expanded") !== "true";
      triggers.forEach((t) => setOpen(t, false));
      if (willOpen) {
        setOpen(trigger, true);
      }
    });
    root.addEventListener("keydown", (e) => {
      const trigger = e.target.closest("[data-faq-trigger]");
      if (!trigger || !triggers.includes(trigger)) return;
      const idx = triggers.indexOf(trigger);
      if (idx === -1) return;
      let targetIdx = -1;
      if (e.key === "ArrowDown") {
        targetIdx = (idx + 1) % triggers.length;
      } else if (e.key === "ArrowUp") {
        targetIdx = (idx - 1 + triggers.length) % triggers.length;
      } else if (e.key === "Home") {
        targetIdx = 0;
      } else if (e.key === "End") {
        targetIdx = triggers.length - 1;
      }
      if (targetIdx !== -1) {
        e.preventDefault();
        triggers[targetIdx].focus();
      }
    });
    triggers.forEach((t) => setOpen(t, false));
  }

  // js/pricing.js
  var dong = new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    maximumFractionDigits: 0
  });
  function initPricing() {
    const sw = document.getElementById("cong-tac-gia");
    if (!sw) return;
    const prices = [...document.querySelectorAll("[data-price]")];
    const units = [...document.querySelectorAll("[data-price-unit]")];
    if (prices.length === 0) return;
    function render(yearly) {
      sw.setAttribute("aria-checked", String(yearly));
      prices.forEach((el) => {
        const val = yearly ? el.dataset.yearly : el.dataset.monthly;
        if (val !== void 0) {
          el.textContent = dong.format(Number(val));
        }
      });
      units.forEach((el) => {
        el.textContent = yearly ? "/n\u0103m" : "/th\xE1ng";
      });
    }
    render(sw.getAttribute("aria-checked") === "true");
    sw.addEventListener("click", () => {
      const current = sw.getAttribute("aria-checked") === "true";
      render(!current);
    });
    sw.addEventListener("keydown", (e) => {
      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
        e.preventDefault();
        const current = sw.getAttribute("aria-checked") === "true";
        render(!current);
      }
    });
  }

  // js/slider.js
  var TU_CHAY = 6e3;
  function initSlider() {
    const root = document.getElementById("slider-camnhan");
    if (!root) return;
    const track = root.querySelector("[data-slider-track]");
    const slides = [...root.querySelectorAll("[data-slide]")];
    const dotsBox = root.querySelector("[data-slider-dots]");
    const prev = root.querySelector("[data-slider-prev]");
    const next = root.querySelector("[data-slider-next]");
    if (!track || slides.length === 0) return;
    let index = 0;
    let timer = null;
    const dots = [];
    if (dotsBox) {
      dotsBox.innerHTML = "";
      slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "slider-dot";
        dot.setAttribute("aria-label", `Xem c\u1EA3m nh\u1EADn ${i + 1} tr\xEAn ${slides.length}`);
        dot.addEventListener("click", () => {
          go(i);
          restart();
        });
        dotsBox.appendChild(dot);
        dots.push(dot);
      });
    }
    function go(next_) {
      index = (next_ + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((s, i) => {
        const isCurrent = i === index;
        if (isCurrent) {
          s.removeAttribute("inert");
          s.setAttribute("aria-hidden", "false");
        } else {
          s.setAttribute("inert", "");
          s.setAttribute("aria-hidden", "true");
        }
      });
      dots.forEach((dot, i) => {
        dot.setAttribute("aria-current", String(i === index));
      });
    }
    function start() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      stop();
      timer = setInterval(() => go(index + 1), TU_CHAY);
    }
    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }
    function restart() {
      stop();
      start();
    }
    prev?.addEventListener("click", () => {
      go(index - 1);
      restart();
    });
    next?.addEventListener("click", () => {
      go(index + 1);
      restart();
    });
    root.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(index - 1);
        restart();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        go(index + 1);
        restart();
      }
    });
    root.addEventListener("mouseenter", stop);
    root.addEventListener("mouseleave", start);
    root.addEventListener("focusin", stop);
    root.addEventListener("focusout", start);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    });
    go(0);
    start();
  }

  // js/reveal.js
  function initReveal() {
    const items = [...document.querySelectorAll("[data-reveal]")];
    if (items.length === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));
  }

  // js/main.js
  initNav();
  initHeaderOnScroll();
  initToTop();
  initTheme();
  initFaq();
  initPricing();
  initSlider();
  initReveal();
})();
