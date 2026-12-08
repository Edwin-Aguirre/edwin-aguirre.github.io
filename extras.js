/* ==========================================================
   Extra features: light/dark toggle, "Back to top" link, and
   cards fading in as you scroll.
   Icons: Font Awesome Free 7.3.1 by @fontawesome, CC BY 4.0.
   ========================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "theme";
  var dark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Light/dark toggle (remembers the choice on this device) ----- */
  function load() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(value) { try { localStorage.setItem(KEY, value); } catch (e) {} }
  function isDark() {
    var chosen = root.getAttribute("data-theme");
    if (chosen) { return chosen === "dark"; }
    return !!(dark && dark.matches);
  }

  var saved = load();
  if (saved === "light" || saved === "dark") { root.setAttribute("data-theme", saved); }

  var SUN = '<span class="icon i-sun" aria-hidden="true"></span>';
  var MOON = '<span class="icon i-moon" aria-hidden="true"></span>';
  var toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "theme-toggle";

  function refresh() {
    var label = isDark() ? "Switch to light mode" : "Switch to dark mode";
    toggle.innerHTML = isDark() ? SUN : MOON;
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }
  toggle.addEventListener("click", function () {
    var next = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", next);
    save(next);
    refresh();
  });
  if (dark && dark.addEventListener) { dark.addEventListener("change", refresh); }
  refresh();
  document.body.appendChild(toggle);

  /* ----- Back to top link in the footer ----- */
  var footerWrap = document.querySelector(".site-footer .wrap");
  if (footerWrap) {
    var p = document.createElement("p");
    var link = document.createElement("a");
    link.className = "to-top";
    link.href = "#top";
    link.textContent = "Back to top";
    p.appendChild(link);
    footerWrap.appendChild(p);
  }

  /* ----- Cards fade in as they scroll into view ----- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    Array.prototype.forEach.call(document.querySelectorAll(".card"), function (card) {
      card.classList.add("reveal");
      observer.observe(card);
    });
  }
})();