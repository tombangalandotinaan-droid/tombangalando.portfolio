/* Portfolio welcome animation, smooth pointer follower and optional hover sounds. */
(function () {
  "use strict";

  var finePointer = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)").matches
    : false;
  var reducedMotion = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
    : false;
  var hoverTargets = "a, button, input, textarea, select, [role='button']";
  var soundKey = "portfolio_interface_sound";
  var soundEnabled = false;
  var audioContext = null;

  try {
    soundEnabled = localStorage.getItem(soundKey) === "true";
  } catch (error) {}

  function speakerIcon(muted) {
    return muted
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m17 9 5 6m0-6-5 6"></path></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"></path></svg>';
  }

  function syncSoundButtons() {
    var buttons = document.querySelectorAll("[data-sound-toggle]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", soundEnabled ? "true" : "false");
      buttons[i].setAttribute("aria-label", soundEnabled ? "Turn sounds off" : "Turn sounds on");
      buttons[i].title = soundEnabled ? "Interface sounds on" : "Interface sounds off";
      buttons[i].classList.toggle("is-sound-on", soundEnabled);
      buttons[i].innerHTML = speakerIcon(!soundEnabled);
      var group = buttons[i].parentElement;
      if (group && group.hasAttribute("aria-label")) {
        group.setAttribute("aria-label", "Theme and sound controls");
      }
    }
  }

  function getAudioContext() {
    if (!audioContext) {
      var AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) audioContext = new AudioContextClass();
    }
    return audioContext;
  }

  function playHoverSound() {
    if (!soundEnabled) return;
    var context = getAudioContext();
    if (!context) return;

    if (context.state === "suspended") context.resume();
    var now = context.currentTime;

    // A tiny, rounded two-part tick gives hover targets tactile feedback.
    var bodyTone = context.createOscillator();
    var bodyGain = context.createGain();
    bodyTone.type = "triangle";
    bodyTone.frequency.setValueAtTime(620, now);
    bodyTone.frequency.exponentialRampToValueAtTime(390, now + 0.075);
    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.035, now + 0.006);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    bodyTone.connect(bodyGain);
    bodyGain.connect(context.destination);
    bodyTone.start(now);
    bodyTone.stop(now + 0.09);

    var clickTone = context.createOscillator();
    var clickGain = context.createGain();
    clickTone.type = "sine";
    clickTone.frequency.setValueAtTime(1320, now);
    clickTone.frequency.exponentialRampToValueAtTime(860, now + 0.025);
    clickGain.gain.setValueAtTime(0.0001, now);
    clickGain.gain.exponentialRampToValueAtTime(0.009, now + 0.003);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
    clickTone.connect(clickGain);
    clickGain.connect(context.destination);
    clickTone.start(now);
    clickTone.stop(now + 0.04);
  }

  function addSoundControls() {
    var groups = document.querySelectorAll(
      ".ds-sidebar__footer .ds-theme-switch, .ds-mobile-nav .ds-theme-switch"
    );

    for (var i = 0; i < groups.length; i++) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "ds-theme-opt ds-sound-toggle";
      button.setAttribute("data-sound-toggle", "");
      groups[i].appendChild(button);
    }

    document.addEventListener("click", function (event) {
      var button = event.target.closest("[data-sound-toggle]");
      if (!button) return;

      soundEnabled = !soundEnabled;
      try {
        localStorage.setItem(soundKey, soundEnabled ? "true" : "false");
      } catch (error) {}

      if (soundEnabled) {
        var context = getAudioContext();
        if (context && context.state === "suspended") context.resume();
      }
      syncSoundButtons();
    });

    syncSoundButtons();
  }

  function addPointerFollower() {
    if (!finePointer || reducedMotion) return;
    document.addEventListener("pointerover", function (event) {
      if (event.pointerType && event.pointerType !== "mouse") return;
      var target = event.target.closest(hoverTargets);
      if (!target) return;
      if (!(event.relatedTarget && target.contains(event.relatedTarget))) playHoverSound();
    });
  }

  function addWelcomeAnimation() {
    if (reducedMotion || !document.querySelector(".hero-layout")) return;

    try {
      if (sessionStorage.getItem("portfolio_welcome_seen") === "true") return;
      sessionStorage.setItem("portfolio_welcome_seen", "true");
    } catch (error) {}

    var welcome = document.createElement("div");
    welcome.className = "portfolio-welcome";
    welcome.setAttribute("aria-hidden", "true");
    welcome.innerHTML =
      '<svg class="portfolio-welcome__pointer" viewBox="0 0 24 30" fill="currentColor"><path d="M2.3 1.7c-.8-.8-2.2 0-1.8 1.1l8 23.4c.4 1.1 2 .9 2.2-.2l2-8.1 7.8-2.7c1.1-.4 1.2-1.9.1-2.3L2.3 1.7Z" stroke="white" stroke-width="1.2" stroke-linejoin="round"/></svg>' +
      '<div class="portfolio-welcome__bubble"><span class="portfolio-welcome__name">Tom</span>Hi! I’m Tom, welcome to my portfolio! <span class="portfolio-welcome__wave">👋</span></div>';
    document.body.appendChild(welcome);

    var hero = document.querySelector(".hero-section");
    var heading = hero && hero.querySelector("h1");
    var rect = (heading || hero).getBoundingClientRect();
    var bubbleWidth = Math.min(304, window.innerWidth - 48);
    var endX = Math.min(window.innerWidth - bubbleWidth - 28, Math.max(24, rect.left + rect.width * 0.42));
    var endY = Math.max(24, rect.top + 20);
    var startX = Math.max(30, window.innerWidth * 0.07);
    var startY = Math.min(window.innerHeight - 70, window.innerHeight * 0.72);

    var animation = welcome.animate(
      [
        { transform: "translate(" + startX + "px, " + startY + "px)", opacity: 0, offset: 0 },
        { transform: "translate(" + startX + "px, " + startY + "px)", opacity: 1, offset: 0.1 },
        { transform: "translate(" + endX + "px, " + endY + "px)", opacity: 1, offset: 0.48 },
        { transform: "translate(" + endX + "px, " + endY + "px)", opacity: 1, offset: 0.88 },
        { transform: "translate(" + endX + "px, " + endY + "px)", opacity: 0, offset: 1 }
      ],
      { duration: 6800, delay: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" }
    );
    animation.onfinish = function () { welcome.remove(); };
  }

  addSoundControls();
  addPointerFollower();
  addWelcomeAnimation();
})();
