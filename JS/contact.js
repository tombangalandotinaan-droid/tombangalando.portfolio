/* ============================================================================
   contact.js · Form Handling with Direct Email Integration
   Sends data & opens user's email client directly to Tom's Gmail
   ========================================================================== */

(function () {
  "use strict";

  var form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var name = document.getElementById("name").value.trim();
      var email = document.getElementById("email").value.trim();
      var subject = document.getElementById("subject").value.trim();
      var message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in your name, email, and message.");
        return;
      }

      // Format email body
      var body = "Hi Tom,\n\n" + message + "\n\n---\nSender Details:\nName: " + name + "\nEmail: " + email;
      var mailtoUrl = "mailto:tom.bangalando@foundationu.com?cc=tomtinaan@gmail.com&subject=" + 
                      encodeURIComponent(subject || ("Portfolio Inquiry from " + name)) + 
                      "&body=" + encodeURIComponent(body);

      // Open email client
      window.location.href = mailtoUrl;

      // Show Thank You Modal
      var modal = document.getElementById("thankYouModal");
      if (modal) {
        modal.classList.add("is-open");
      }

      form.reset();
    });
  }

  // Modal close handlers
  var modal = document.getElementById("thankYouModal");
  window.closeModal = function () {
    if (modal) {
      modal.classList.remove("is-open");
    }
  };

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) window.closeModal();
    });
  }
})();
