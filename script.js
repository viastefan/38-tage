// 38 Tage — sanfte Motion und kleine Interaktionen, ohne Abhängigkeiten.
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Scroll-Reveal: nur Fade + Translate, Inhalte bleiben ohne JS sichtbar genug
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Agenten-Schalter
  document.querySelectorAll(".switch").forEach(function (sw) {
    sw.addEventListener("click", function () {
      var on = sw.classList.toggle("is-on");
      sw.setAttribute("aria-pressed", on ? "true" : "false");
    });
  });

  // Freigabe-Regeln
  var ruleTexts = {
    erlaubt: "Läuft ohne Rückfrage. Protokolliert.",
    fragen: "Agent fragt dich vorher. Du gibst frei oder lehnst ab.",
    verboten: "Geht nie. Der Agent kann es nicht einmal versuchen."
  };
  var ruleText = document.getElementById("ruleText");
  document.querySelectorAll(".segmented button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".segmented button").forEach(function (b) {
        b.classList.remove("is-active");
      });
      btn.classList.add("is-active");
      if (ruleText) ruleText.textContent = ruleTexts[btn.dataset.rule] || "";
    });
  });

  // Not-Aus
  var stopBtn = document.getElementById("stopBtn");
  var stopText = document.getElementById("stopText");
  var consoleState = document.getElementById("consoleState");
  if (stopBtn) {
    stopBtn.addEventListener("click", function () {
      var stopped = stopBtn.classList.toggle("is-stopped");
      stopBtn.textContent = stopped ? "Gestoppt — wieder starten" : "Not-Aus";
      if (stopText) {
        stopText.textContent = stopped
          ? "Alle Agenten gestoppt. Nichts läuft mehr."
          : "Alle Agenten laufen unter Kontrolle.";
      }
      if (consoleState) {
        consoleState.textContent = stopped ? "Gestoppt" : "Läuft";
        consoleState.classList.toggle("is-stopped", stopped);
      }
    });
  }

  // Nachricht kopieren
  var copyBtn = document.getElementById("copyBtn");
  var copyText = document.getElementById("copyText");
  var copyState = document.getElementById("copyState");
  if (copyBtn && copyText) {
    copyBtn.addEventListener("click", function () {
      var text = copyText.textContent.trim();
      function done() {
        if (copyState) copyState.textContent = "Kopiert. Einfach einfügen und senden.";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () {
          if (copyState) copyState.textContent = "Kopieren ging nicht — Text einfach markieren.";
        });
      } else {
        var range = document.createRange();
        range.selectNodeContents(copyText);
        var sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        try { document.execCommand("copy"); done(); } catch (e) {
          if (copyState) copyState.textContent = "Text ist markiert — jetzt kopieren.";
        }
      }
    });
  }
})();
