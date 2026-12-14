/* ===================================
   CONTACT FORM VALIDATION (JavaScript Only)
   =================================== */

// Email validation
const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

// Toggle error display
const toggleError = (inputId, errorId, show) => {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  input.classList.toggle("invalid", show);
  error.classList.toggle("show", show);
};

// Validation rules
const validators = {
  name: (val) => val.trim() !== "",
  email: (val) => validateEmail(val.trim()),
  subject: (val) => val.trim() !== "",
  message: (val) => val.trim() !== "",
};

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  // Real-time validation
  Object.keys(validators).forEach((field) => {
    document.getElementById(field).addEventListener("input", function () {
      if (validators[field](this.value)) {
        toggleError(field, `${field}Error`, false);
      }
    });
  });

  // Form submission
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    let isValid = true;

    // Validate all fields
    Object.keys(validators).forEach((field) => {
      const value = document.getElementById(field).value;
      const valid = validators[field](value);
      toggleError(field, `${field}Error`, !valid);
      if (!valid) isValid = false;
    });

    // Submit if valid
    if (isValid) {
      document.getElementById("thankYouModal").classList.add("active");
      contactForm.reset();
      document.querySelectorAll(".invalid, .error.show").forEach((el) => {
        el.classList.remove("invalid", "show");
      });
    }
  });
}

// Close modal
const closeModal = () =>
  document.getElementById("thankYouModal").classList.remove("active");
