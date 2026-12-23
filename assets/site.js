// VivekApp Studio — Shared UI Helpers (Theme Toggle, Mobile Nav, Path & HTML Utilities)
(function () {
  window.VivekAppUI = {
    escapeHtml(value) {
      return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    // Resolves a root-relative path (e.g. "assets/images/a.jpg") from any page depth
    resolveUrl(path, basePrefix) {
      if (!path) return "";
      if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
      const prefix = basePrefix || "./";
      return prefix + path.replace(/^\.?\//, "");
    },

    initThemeToggle() {
      const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
      const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

      function getStoredScheme() {
        try {
          const val = localStorage.getItem("color-scheme");
          return val === "light" || val === "dark" ? val : null;
        } catch (_) {
          return null;
        }
      }

      function applyColorScheme(stored) {
        const effective = stored || (systemDarkQuery.matches ? "dark" : "light");
        if (colorSchemeMeta) colorSchemeMeta.content = stored || "light dark";
        document.documentElement.classList.toggle("dark", effective === "dark");
      }

      const toggleBtn = document.getElementById("theme-toggle");
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          const currentEffective = document.documentElement.classList.contains("dark") ? "dark" : "light";
          const target = currentEffective === "dark" ? "light" : "dark";
          const systemScheme = systemDarkQuery.matches ? "dark" : "light";
          const nextStored = target === systemScheme ? null : target;
          try {
            if (nextStored) {
              localStorage.setItem("color-scheme", nextStored);
            } else {
              localStorage.removeItem("color-scheme");
            }
          } catch (_) {}
          applyColorScheme(nextStored);
        });
      }

      systemDarkQuery.addEventListener("change", () => {
        if (!getStoredScheme()) applyColorScheme(null);
      });

      window.addEventListener("storage", (e) => {
        if (e.key === "color-scheme") applyColorScheme(getStoredScheme());
      });

      applyColorScheme(getStoredScheme());
    },

    initMobileNav() {
      const menuToggle = document.getElementById("menu-toggle-mobile");
      const menuIcon = document.getElementById("menu-icon-mobile");
      const mobileNav = document.getElementById("mobile-nav");
      if (!menuToggle || !mobileNav) return;

      function setOpen(open) {
        mobileNav.hidden = !open;
        menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        if (menuIcon) menuIcon.textContent = open ? "close" : "menu";
      }

      menuToggle.addEventListener("click", () => setOpen(mobileNav.hidden));
      mobileNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setOpen(false));
      });
    },

    init() {
      this.initThemeToggle();
      this.initMobileNav();
    }
  };
})();
