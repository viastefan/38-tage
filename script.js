// 38 Tage — sanfte Motion und echte kleine Interaktionen, ohne Abhängigkeiten.
(function () {
  "use strict";

  var reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Scroll-Reveal mit Stagger pro Gruppe ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  function showAll() {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }
  if (reducedQuery.matches || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    // Stagger: Geschwister in derselben Gruppe leicht versetzt
    var groups = {};
    revealEls.forEach(function (el) {
      var parent = el.parentElement;
      var key = parent ? parent.className + "|" + (parent.id || "") : "root";
      groups[key] = (groups[key] || 0) + 1;
      el.style.transitionDelay = ((groups[key] - 1) % 4) * 70 + "ms";
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    // Anker-Sprung: alles oberhalb des Ziels sofort zeigen
    if (window.location.hash) {
      var target = document.querySelector(window.location.hash);
      if (target) {
        revealEls.forEach(function (el) {
          if (el.getBoundingClientRect().top < target.getBoundingClientRect().top) {
            el.classList.add("is-visible");
          }
        });
      }
    }
  }
  if (reducedQuery.addEventListener) {
    reducedQuery.addEventListener("change", function (e) { if (e.matches) showAll(); });
  }

  /* ---------- Mobile Menü ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var menuOverlay = document.getElementById("menuOverlay");
  function setMenu(open) {
    if (!menuBtn || !menuOverlay) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
    menuOverlay.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    if (open) {
      var first = menuOverlay.querySelector("a");
      if (first) first.focus();
    } else {
      menuBtn.focus();
    }
  }
  if (menuBtn && menuOverlay) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    menuOverlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") setMenu(false);
    });
  }

  /* ---------- Scrollspy ---------- */
  var spyLinks = document.querySelectorAll("[data-spy]");
  if ("IntersectionObserver" in window && spyLinks.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          spyLinks.forEach(function (a) {
            if (a.dataset.spy === entry.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    spyLinks.forEach(function (a) {
      var sec = document.getElementById(a.dataset.spy);
      if (sec) spy.observe(sec);
    });
  }

  /* ---------- Protokoll-Helfer ---------- */
  var consoleLog = document.getElementById("consoleLog");
  function nowTime() {
    var d = new Date();
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    return pad(d.getHours()) + ":" + pad(d.getMinutes());
  }
  function addLog(text) {
    if (!consoleLog) return;
    var li = document.createElement("li");
    var t = document.createElement("time");
    t.dateTime = nowTime();
    t.textContent = nowTime();
    var s = document.createElement("span");
    s.textContent = text;
    li.appendChild(t);
    li.appendChild(s);
    consoleLog.insertBefore(li, consoleLog.firstChild);
    while (consoleLog.children.length > 4) consoleLog.removeChild(consoleLog.lastChild);
  }

  /* ---------- Freigabe in der Console ---------- */
  var approveBtn = document.getElementById("approveBtn");
  var rejectBtn = document.getElementById("rejectBtn");
  var approvalState = document.getElementById("approvalState");
  var approvalDone = false;
  function decide(approved) {
    if (approvalDone) return;
    approvalDone = true;
    if (approveBtn) approveBtn.disabled = true;
    if (rejectBtn) rejectBtn.disabled = true;
    if (approvalState) {
      approvalState.textContent = approved
        ? "Freigegeben um " + nowTime() + " Uhr. Protokolliert."
        : "Abgelehnt um " + nowTime() + " Uhr. Protokolliert.";
    }
    addLog(approved ? "Angebot freigegeben" : "Angebot abgelehnt");
  }
  if (approveBtn) approveBtn.addEventListener("click", function () { decide(true); });
  if (rejectBtn) rejectBtn.addEventListener("click", function () { decide(false); });

  /* ---------- Agenten-Schalter, synchron mit Console ---------- */
  var stopped = false;
  document.querySelectorAll("[data-agent-switch]").forEach(function (sw) {
    sw.addEventListener("click", function () {
      if (stopped) return;
      var on = sw.classList.toggle("is-on");
      sw.setAttribute("aria-checked", on ? "true" : "false");
      var name = sw.dataset.agentSwitch;
      var state = document.querySelector('[data-agent-state="' + name + '"]');
      if (state) state.textContent = on ? "Aktiv" : "Aus";
      var pill = document.querySelector('[data-agent-pill="' + name + '"]');
      if (pill) {
        pill.textContent = on ? "Aktiv" : "Aus";
        pill.className = "pill " + (on ? "pill-on" : "pill-ask");
        var dot = pill.parentElement.querySelector(".status-dot");
        if (dot) dot.className = "status-dot " + (on ? "is-on" : "is-ask");
      }
      addLog("Agent " + (name === "posteingang" ? "Posteingang" : "Dokumente") + (on ? " aktiviert" : " deaktiviert"));
    });
  });

  /* ---------- Freigabe-Regeln als Radiogruppe ---------- */
  var ruleTexts = {
    erlaubt: "Läuft ohne Rückfrage. Protokolliert.",
    fragen: "Der Agent fragt Sie vorher. Sie geben frei oder lehnen ab.",
    verboten: "Geht nie. Der Agent kann es nicht einmal versuchen."
  };
  var ruleText = document.getElementById("ruleText");
  var ruleBtns = Array.prototype.slice.call(document.querySelectorAll(".segmented button"));
  function selectRule(btn, focus) {
    ruleBtns.forEach(function (b) {
      var active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-checked", active ? "true" : "false");
      b.tabIndex = active ? 0 : -1;
    });
    if (ruleText) ruleText.textContent = ruleTexts[btn.dataset.rule] || "";
    if (focus) btn.focus();
  }
  ruleBtns.forEach(function (btn, i) {
    btn.addEventListener("click", function () { selectRule(btn, false); });
    btn.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = ruleBtns[(i + 1) % ruleBtns.length];
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = ruleBtns[(i - 1 + ruleBtns.length) % ruleBtns.length];
      if (next) { e.preventDefault(); selectRule(next, true); }
    });
  });

  /* ---------- Not-Aus mit getrenntem Neustart ---------- */
  var stopBtn = document.getElementById("stopBtn");
  var restartBtn = document.getElementById("restartBtn");
  var stopText = document.getElementById("stopText");
  var consoleState = document.getElementById("consoleState");
  var savedPills = null;
  function setStopped(value) {
    stopped = value;
    if (stopBtn) {
      stopBtn.hidden = value;
      stopBtn.setAttribute("aria-pressed", value ? "true" : "false");
    }
    if (restartBtn) restartBtn.hidden = !value;
    if (stopText) {
      stopText.textContent = value
        ? "Alle Agenten gestoppt. Nichts läuft mehr."
        : "Ein Klick. Alle Agenten stoppen sofort.";
    }
    if (consoleState) {
      consoleState.textContent = value ? "Gestoppt" : "Läuft";
      consoleState.classList.toggle("is-stopped", value);
    }
    document.querySelectorAll("[data-agent-switch]").forEach(function (sw) {
      sw.disabled = value;
    });
    var pills = document.querySelectorAll("[data-agent-pill]");
    if (value) {
      savedPills = [];
      pills.forEach(function (pill) {
        savedPills.push({ el: pill, text: pill.textContent, cls: pill.className });
        pill.textContent = "Gestoppt";
        pill.className = "pill pill-stopped";
      });
      addLog("Not-Aus ausgelöst");
    } else if (savedPills) {
      savedPills.forEach(function (saved) {
        saved.el.textContent = saved.text;
        saved.el.className = saved.cls;
      });
      savedPills = null;
      addLog("Agenten wieder gestartet");
    }
  }
  if (stopBtn) stopBtn.addEventListener("click", function () { setStopped(true); });
  if (restartBtn) restartBtn.addEventListener("click", function () { setStopped(false); });

  /* ---------- Kontaktformular: öffnet das Mailprogramm ---------- */
  // Empfängeradresse hier ändern, falls Stefan eine andere Adresse nutzen will.
  var CONTACT_EMAIL = "dirnbergerstefan8@gmail.com";
  var contactForm = document.getElementById("contactForm");
  var copyBtn = document.getElementById("copyBtn");
  var copyState = document.getElementById("copyState");
  var copyTimer = null;

  function fieldValue(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }
  function composedMessage() {
    var lines = [fieldValue("contactMessage"), "", "Name: " + fieldValue("contactName")];
    var company = fieldValue("contactCompany");
    if (company) lines.push("Firma: " + company);
    lines.push("E-Mail: " + fieldValue("contactEmail"));
    return lines.join("\n");
  }
  function markInvalid(id, invalid) {
    var el = document.getElementById(id);
    if (!el) return null;
    if (invalid) el.setAttribute("aria-invalid", "true");
    else el.removeAttribute("aria-invalid");
    return invalid ? el : null;
  }
  function validateForm() {
    var email = fieldValue("contactEmail");
    var firstInvalid =
      markInvalid("contactName", !fieldValue("contactName")) ||
      markInvalid("contactEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) ||
      markInvalid("contactMessage", !fieldValue("contactMessage"));
    // Alle Felder markieren, nicht nur das erste
    markInvalid("contactName", !fieldValue("contactName"));
    markInvalid("contactEmail", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email));
    markInvalid("contactMessage", !fieldValue("contactMessage"));
    return firstInvalid;
  }
  if (contactForm) {
    contactForm.addEventListener("input", function (e) {
      if (e.target && e.target.removeAttribute) e.target.removeAttribute("aria-invalid");
      if (copyState) copyState.textContent = "";
    });
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var invalid = validateForm();
      if (invalid) {
        if (copyState) copyState.textContent = "Bitte Name, gültige E-Mail und Nachricht ausfüllen.";
        invalid.focus();
        return;
      }
      var subject = encodeURIComponent("38 Audit anfragen");
      var body = encodeURIComponent(composedMessage());
      if (copyState) copyState.textContent = "Ihr Mailprogramm öffnet sich mit der fertigen Nachricht.";
      window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
    });
  }

  /* ---------- Nachricht kopieren als Fallback ---------- */
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var text = composedMessage();
      function done() {
        copyBtn.textContent = "Kopiert ✓";
        if (copyState) copyState.textContent = "Kopiert. Jetzt in Mail oder LinkedIn einfügen und senden.";
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () { copyBtn.textContent = "Oder Nachricht kopieren"; }, 2500);
      }
      function fail() {
        if (copyState) copyState.textContent = "Kopieren ging nicht — Nachricht markieren und Strg+C drücken.";
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fail);
      } else {
        var area = document.createElement("textarea");
        area.value = text;
        area.setAttribute("readonly", "");
        area.style.position = "absolute";
        area.style.left = "-9999px";
        document.body.appendChild(area);
        area.select();
        try {
          if (document.execCommand("copy")) done(); else fail();
        } catch (err) { fail(); }
        document.body.removeChild(area);
      }
    });
  }
})();
