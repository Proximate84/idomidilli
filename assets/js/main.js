(function () {
  /**
   * 1. PARTIAL YÜKLEME MANTIĞI
   */
  async function loadPartial(target) {
    var partialPath = target.getAttribute("data-include");
    if (!partialPath) return;

    try {
      var response = await fetch(partialPath, { cache: "no-cache" });
      if (!response.ok) {
        throw new Error("Partial yuklenemedi: " + partialPath + " (" + response.status + ")");
      }
      var html = await response.text();
      target.innerHTML = html;
    } catch (error) {
      target.innerHTML = "";
      console.error(error);
    }
  }

  async function loadAllPartials() {
    var includeTargets = Array.prototype.slice.call(document.querySelectorAll("[data-include]"));
    await Promise.all(includeTargets.map(loadPartial));
    // Parçalar yüklendikten sonra diğer özellikleri başlatmak için event fırlatıyoruz
    document.dispatchEvent(new CustomEvent("partials:loaded"));
  }

  /**
   * 2. ETKİLEŞİMLİ ÖZELLİKLER (FAQ, Fade-in, Scroll)
   */
  function toggleFaq(btn) {
    var item = btn.closest(".faq-item");
    if (!item) return;

    var isOpen = item.classList.contains("open");

    document.querySelectorAll(".faq-item.open").forEach(function (el) {
      el.classList.remove("open");
      var question = el.querySelector(".faq-question");
      if (question) question.setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  }

  function toggleCheck(el) {
    var isChecked = el.classList.toggle("checked");
    el.setAttribute("aria-checked", isChecked ? "true" : "false");
  }

  function initFadeIn() {
    if (!window.IntersectionObserver) return;

    var targets = document.querySelectorAll(".fade-in:not(.visible)");
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function initSmoothScrollDelegation() {
    if (document.documentElement.dataset.smoothScrollReady === "true") return;

    document.addEventListener("click", function (event) {
      var link = event.target.closest('a[href^="#"]');
      if (!link) return;

      var href = link.getAttribute("href");
      if (!href || href === "#") return;

      var target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    document.documentElement.dataset.smoothScrollReady = "true";
  }
  function initMobileMenu() {
    var toggleBtn = document.querySelector(".navbar__toggle");
    var navMenu = document.querySelector(".navbar__nav");
    var navLinks = document.querySelectorAll(".navbar__nav a");
    var backdrop = document.querySelector(".navbar__backdrop");

    if (!toggleBtn || !navMenu) return;

    function closeMenu() {
      navMenu.classList.remove("active");
      toggleBtn.classList.remove("active");
      if (backdrop) backdrop.classList.remove("active");
      document.body.classList.remove("menu-open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }

    function openMenu() {
      navMenu.classList.add("active");
      toggleBtn.classList.add("active");
      if (backdrop) backdrop.classList.add("active");
      document.body.classList.add("menu-open");
      toggleBtn.setAttribute("aria-expanded", "true");
    }

    toggleBtn.addEventListener("click", function () {
      var isOpen = navMenu.classList.contains("active");
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    if (backdrop) {
      backdrop.addEventListener("click", closeMenu);
    }

    navLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        closeMenu();
      }
    });
  }

  // Tüm özellikleri başlatan ana fonksiyon
  function initInteractiveFeatures() {
    initFadeIn();
    initSmoothScrollDelegation();
    initMobileMenu();
  }

  /**
   * 3. GLOBAL ERİŞİM VE EVENT LİSTENERS
   */
  // HTML içindeki onclick="toggleFaq(this)" gibi çağrılar için global'e açıyoruz
  window.toggleFaq = toggleFaq;
  window.toggleCheck = toggleCheck;

  // Parçalar yüklendiğinde etkileşimi başlat
  document.addEventListener("partials:loaded", initInteractiveFeatures);

  // Sayfa ilk açıldığında partial yükleme sürecini başlat
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAllPartials);
  } else {
    loadAllPartials();
  }
})();