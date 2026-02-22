// Script umum untuk seluruh halaman

document.addEventListener("DOMContentLoaded", function () {
  // Set tahun otomatis di footer
  const yearEls = document.querySelectorAll("#year");
  const year = new Date().getFullYear();
  yearEls.forEach(function (el) {
    el.textContent = String(year);
  });

  // Hamburger navbar (mobile)
  const hamburger = document.querySelector(".nav-hamburger");
  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".nav");

  if (hamburger && header && nav) {
    function openMenu() {
      header.classList.add("nav-open");
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Tutup menu");
      nav.setAttribute("aria-hidden", "false");
    }

    function closeMenu() {
      header.classList.remove("nav-open");
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Buka menu");
      nav.setAttribute("aria-hidden", "true");
    }

    hamburger.addEventListener("click", function () {
      if (header.classList.contains("nav-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    // Tutup menu saat klik link (navigasi)
    nav.querySelectorAll(".nav-link").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    // Tutup menu saat klik di luar
    document.addEventListener("click", function (e) {
      if (header.classList.contains("nav-open") && !header.contains(e.target)) {
        closeMenu();
      }
    });
  }

  // --- Homepage: update hero stats and active nav link if present ---
  try {
    // Update hero stats from quiz data when available
    if (
      window.location.pathname.endsWith("index.html") ||
      window.location.pathname === "/"
    ) {
      const statEls = document.querySelectorAll(".hero-stat-number");
      if (window.quizData && statEls && statEls.length >= 2) {
        const keys = Object.keys(window.quizData).filter((k) =>
          Array.isArray(window.quizData[k]),
        );
        const subMateriCount = keys.length;
        let totalQuestions = 0;
        keys.forEach(function (k) {
          totalQuestions += (window.quizData[k] || []).length;
        });
        statEls[0].textContent = String(subMateriCount);
        statEls[1].textContent = String(totalQuestions);
      }

      // mark active nav link based on current path
      const navLinks = document.querySelectorAll(".nav-link");
      navLinks.forEach(function (a) {
        try {
          const linkPath = new URL(
            a.href,
            window.location.href,
          ).pathname.replace(/\/index.html$/, "/");
          const current = window.location.pathname.replace(
            /\/index.html$/,
            "/",
          );
          a.classList.toggle("active", linkPath === current);
        } catch (e) {}
      });
    }
  } catch (e) {
    // fail silently if homepage elements not present
  }
});
