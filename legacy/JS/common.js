/* ===================================
   MOBILE MENU TOGGLE
   =================================== */

const menuToggle = document.getElementById("menuToggle"); // Get hamburger menu button
const navLinks = document.getElementById("navLinks"); // Get navigation menu

if (menuToggle && navLinks) {
  // Toggle menu open/close when hamburger is clicked
  menuToggle.addEventListener("click", () =>
    navLinks.classList.toggle("active")
  );

  // Close menu when any nav link is clicked
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
  });
}

/* ===================================
   SCROLL TO TOP BUTTON
   =================================== */

const scrollBtn = document.getElementById("scrollTopBtn"); // Get scroll to top button

if (scrollBtn) {
  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    scrollBtn.style.display =
      document.documentElement.scrollTop > 300 ? "block" : "none"; // Show if scrolled more than 300px
  });

  // Scroll to top smoothly when button is clicked
  scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
}
