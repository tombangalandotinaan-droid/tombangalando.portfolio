/* ============================================================================
   common.js · Behaviour shared by every page.

   · mobile menu (open, close, Escape, scroll lock)
   · scroll-to-top button
   · scroll-triggered reveals
   · copy-to-clipboard for email addresses
   · footer year
   ========================================================================== */

(function () {
  "use strict";

  /* -------------------------------------------------------------------------
     MOBILE MENU
     ------------------------------------------------------------------------- */
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.getElementById("mobileNav");

  function setMenu(open) {
    if (!mobileNav || !menuToggle) return;
    mobileNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      setMenu(!mobileNav.classList.contains("is-open"));
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("is-open")) {
        setMenu(false);
      }
    });

    /* The menu is a full-screen panel; if the viewport grows past the
       breakpoint it must not stay pinned over the desktop layout. */
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setMenu(false);
    });
  }

  /* Close the legacy mobile drawer after its in-page section links are used. */
  if (mobileNav) {
    mobileNav.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("is-open");
      });
    });
  }

  /* -------------------------------------------------------------------------
     SCROLL TO TOP
     ------------------------------------------------------------------------- */
  var toTop = document.querySelector("[data-to-top]");

  if (toTop) {
    var toggle = function () {
      var shown = window.scrollY > 320;
      toTop.style.opacity = shown ? "1" : "0";
      toTop.style.pointerEvents = shown ? "auto" : "none";
      toTop.setAttribute("aria-hidden", shown ? "false" : "true");
      toTop.tabIndex = shown ? 0 : -1;
    };

    toTop.style.opacity = "0";
    toTop.style.pointerEvents = "none";
    toTop.tabIndex = -1;
    window.addEventListener("scroll", toggle, { passive: true });
    toggle();

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------------------------------------------------------------
     SCROLL-TRIGGERED REVEALS
     ------------------------------------------------------------------------- */
  var revealables = document.querySelectorAll("[data-reveal]");

  if (revealables.length) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
      );

      revealables.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      revealables.forEach(function (el) {
        el.classList.add("is-in");
      });
    }
  }

  /* -------------------------------------------------------------------------
     COPY EMAIL
     ------------------------------------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      var value = btn.getAttribute("data-copy");
      var original = btn.querySelector("[data-copy-label]");
      if (!original) original = btn;

      var done = function (ok) {
        original.textContent = ok ? "Copied" : "Press ⌘C";
        setTimeout(function () {
          original.textContent = btn.getAttribute("data-copy-label") || value;
        }, 1500);
      };

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(
          function () {
            done(true);
          },
          function () {
            done(false);
          }
        );
      } else {
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        var ok = false;
        try {
          ok = document.execCommand("copy");
        } catch (e) {
          ok = false;
        }
        document.body.removeChild(ta);
        done(ok);
      }
    });
  });

  /* -------------------------------------------------------------------------
     FOOTER YEAR
     ------------------------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Keep the in-page navigation marker aligned with the section in view. */
  var sectionLinks = Array.from(document.querySelectorAll('.ds-nav__link[href^="#"], .ds-mobile-nav a[href^="#"]'));
  var observedSections = sectionLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && observedSections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach(function (link) {
          var active = link.getAttribute("href") === "#" + entry.target.id;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -60% 0px" });

    observedSections.forEach(function (section) { sectionObserver.observe(section); });
  }
})();
