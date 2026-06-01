/* ============================================================
   FIT PARK — script.js
   ============================================================ */

"use strict";

/* ── DOM Ready ── */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initNavbar();
  initHamburger();
  initSmoothScroll();
  initScrollReveal();
  initCounters();
  initTestimonialCarousel();
  initBMICalculator();
  initGallery();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initActiveNavOnScroll();
});

/* ──────────────────────────────────────────
   LOADER
────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById("loader");
  if (!loader) return;
  document.body.classList.add("loading");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
      document.body.classList.remove("loading");
    }, 1400);
  });
}

/* ──────────────────────────────────────────
   NAVBAR — scroll effect
────────────────────────────────────────── */
function initNavbar() {
  const header = document.getElementById("header");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 50);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ──────────────────────────────────────────
   HAMBURGER MENU
────────────────────────────────────────── */
function initHamburger() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (!hamburger || !navLinks) return;

  const toggle = (force) => {
    const isOpen = typeof force === "boolean" ? force : !hamburger.classList.contains("active");
    hamburger.classList.toggle("active", isOpen);
    navLinks.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  hamburger.addEventListener("click", () => toggle());

  // Close on nav link click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggle(false));
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      toggle(false);
    }
  });
}

/* ──────────────────────────────────────────
   SMOOTH SCROLL
────────────────────────────────────────── */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });
}

/* ──────────────────────────────────────────
   SCROLL REVEAL
────────────────────────────────────────── */
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right");
  if (!els.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  els.forEach((el) => observer.observe(el));
}

/* ──────────────────────────────────────────
   ANIMATED COUNTERS
────────────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll(".stat-num[data-target]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const step = 16;
    const increment = target / (duration / step);
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(current).toLocaleString();
      }
    }, step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
}

/* ──────────────────────────────────────────
   TESTIMONIAL CAROUSEL
────────────────────────────────────────── */
function initTestimonialCarousel() {
  const track = document.getElementById("testimonialTrack");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("carouselDots");
  if (!track) return;

  const slides = track.querySelectorAll(".testimonial-slide");
  const total = slides.length;
  let current = 0;
  let autoTimer;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.classList.add("carousel-dot");
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".carousel-dot");

  const goTo = (index) => {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle("active", i === current));
  };

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  nextBtn && nextBtn.addEventListener("click", () => { next(); resetAuto(); });
  prevBtn && prevBtn.addEventListener("click", () => { prev(); resetAuto(); });

  const startAuto = () => { autoTimer = setInterval(next, 5000); };
  const resetAuto = () => { clearInterval(autoTimer); startAuto(); };

  startAuto();

  // Touch / swipe support
  let startX = 0;
  track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener("touchend", (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); resetAuto(); }
  });
}

/* ──────────────────────────────────────────
   BMI CALCULATOR
────────────────────────────────────────── */
function initBMICalculator() {
  const calcBtn = document.getElementById("calcBmi");
  if (!calcBtn) return;

  const weightInput = document.getElementById("bmiWeight");
  const heightInput = document.getElementById("bmiHeight");
  const bmiScoreText = document.getElementById("bmiScoreText");
  const bmiCategory = document.getElementById("bmiCategory");
  const gaugeArc = document.getElementById("gaugeArc");

  const categories = [
    { max: 18.5, label: "Underweight", color: "#3b82f6" },
    { max: 25, label: "Normal Weight", color: "#22c55e" },
    { max: 30, label: "Overweight", color: "#f59e0b" },
    { max: Infinity, label: "Obese", color: "#e50914" },
  ];

  // Gauge arc total length ≈ 251.2 (half-circle)
  const ARC_LENGTH = 251.2;

  const getBMIPercent = (bmi) => {
    // Map BMI 10–40 to 0–100%
    const clamped = Math.min(Math.max(bmi, 10), 40);
    return (clamped - 10) / 30;
  };

  calcBtn.addEventListener("click", () => {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    if (!weight || weight <= 0 || !height || height <= 0) {
      bmiCategory.textContent = "Please enter valid values";
      bmiCategory.style.color = "#e50914";
      return;
    }

    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);
    const rounded = Math.round(bmi * 10) / 10;

    // Find category
    const cat = categories.find((c) => bmi < c.max);

    // Update score text
    bmiScoreText.textContent = rounded.toFixed(1);

    // Update category
    bmiCategory.textContent = cat.label;
    bmiCategory.style.color = cat.color;

    // Animate gauge
    const percent = getBMIPercent(bmi);
    const dashOffset = ARC_LENGTH * (1 - percent);
    gaugeArc.style.stroke = cat.color;
    gaugeArc.style.strokeDashoffset = dashOffset;

    // Scroll result into view on mobile
    document.getElementById("bmiResult").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  // Allow Enter key
  [weightInput, heightInput].forEach((inp) => {
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter") calcBtn.click(); });
  });
}

/* ──────────────────────────────────────────
   GALLERY LIGHTBOX
────────────────────────────────────────── */
function initGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  if (!lightbox) return;

  const openLightbox = (src, alt) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "Gallery image";
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
    lightboxImg.src = "";
  };

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (img) openLightbox(img.src, img.alt);
    });
  });

  lightboxClose && lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
}

/* ──────────────────────────────────────────
   CONTACT FORM VALIDATION
────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("contactName");
  const emailInput = document.getElementById("contactEmail");
  const messageInput = document.getElementById("contactMessage");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formSuccess = document.getElementById("formSuccess");

  const setError = (input, errorEl, msg) => {
    errorEl.textContent = msg;
    input.classList.toggle("error", !!msg);
  };

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const clearErrors = () => {
    [nameError, emailError, messageError].forEach((e) => { e.textContent = ""; });
    [nameInput, emailInput, messageInput].forEach((i) => i.classList.remove("error"));
    formSuccess.classList.remove("show");
  };

  // Live validation
  nameInput.addEventListener("blur", () => {
    if (!nameInput.value.trim()) setError(nameInput, nameError, "Name is required.");
    else if (nameInput.value.trim().length < 2) setError(nameInput, nameError, "Name must be at least 2 characters.");
    else setError(nameInput, nameError, "");
  });

  emailInput.addEventListener("blur", () => {
    if (!emailInput.value.trim()) setError(emailInput, emailError, "Email is required.");
    else if (!validateEmail(emailInput.value.trim())) setError(emailInput, emailError, "Please enter a valid email.");
    else setError(emailInput, emailError, "");
  });

  messageInput.addEventListener("blur", () => {
    if (!messageInput.value.trim()) setError(messageInput, messageError, "Message is required.");
    else if (messageInput.value.trim().length < 10) setError(messageInput, messageError, "Message must be at least 10 characters.");
    else setError(messageInput, messageError, "");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let valid = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      setError(nameInput, nameError, "Please enter your full name (min 2 characters).");
      valid = false;
    }
    if (!emailInput.value.trim() || !validateEmail(emailInput.value.trim())) {
      setError(emailInput, emailError, "Please enter a valid email address.");
      valid = false;
    }
    if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
      setError(messageInput, messageError, "Please enter a message (min 10 characters).");
      valid = false;
    }

    if (!valid) return;

    // Simulate submission
    const btnText = form.querySelector(".btn-text");
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    if (btnText) btnText.textContent = "Sending…";

    setTimeout(() => {
      form.reset();
      formSuccess.classList.add("show");
      submitBtn.disabled = false;
      if (btnText) btnText.textContent = "Send Message";
      setTimeout(() => formSuccess.classList.remove("show"), 6000);
    }, 1500);
  });
}

/* ──────────────────────────────────────────
   BACK TO TOP
────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById("backToTop");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 500);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ──────────────────────────────────────────
   FOOTER YEAR
────────────────────────────────────────── */
function initFooterYear() {
  const el = document.getElementById("footerYear");
  if (el) el.textContent = new Date().getFullYear();
}

/* ──────────────────────────────────────────
   ACTIVE NAV ON SCROLL
────────────────────────────────────────── */
function initActiveNavOnScroll() {
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { threshold: 0.4, rootMargin: "-80px 0px -50% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
}
