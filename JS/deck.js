/* ============================================================================
   deck.js · Spotlight deck behaviour.

   The deck is fanned with CSS. This script adds a light pointer effect so the
   cards tilt toward the cursor, and lets the group fan apart on tap for touch
   devices where hover does not exist. Everything degrades to a static deck.
   ========================================================================== */

(function () {
  "use strict";

  var deck = document.querySelector("[data-deck]");
  if (!deck) return;

  var cards = Array.prototype.slice.call(
    deck.querySelectorAll(".ds-deck__card")
  );
  if (!cards.length) return;

  var reduce = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
  var fine = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
    : false;

  /* ---- cursor tilt ---- */
  if (fine && !reduce) {
    var maxTilt = 5;

    cards.forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        var px = (event.clientX - rect.left) / rect.width - 0.5;
        var py = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--tilt-x", (py * -maxTilt).toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", (px * maxTilt).toFixed(2) + "deg");
        card.classList.add("is-tilting");
      });

      card.addEventListener("pointerleave", function () {
        card.classList.remove("is-tilting");
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
      });
    });
  }

  /* ---- tap to fan the deck (touch) ---- */
  deck.addEventListener("click", function (event) {
    if (fine) return;
    var link = event.target.closest("a");
    if (!link) {
      deck.classList.toggle("is-flipped");
      return;
    }
    if (!deck.classList.contains("is-flipped")) {
      event.preventDefault();
      deck.classList.add("is-flipped");
    }
  });
})();
