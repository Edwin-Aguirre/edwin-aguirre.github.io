/* ==========================================================
   Extra features: light/dark toggle, "Back to top" link, and
   cards fading in as you scroll.
   Icons: Font Awesome Free 5.15.4 by @fontawesome, CC BY 4.0.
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

  var SUN = '<svg class="icon" viewBox="0 -448 512 512" aria-hidden="true" focusable="false"><path d="M189 -260Q217 -288 257 -288Q297 -288 325 -260Q353 -232 353 -192Q353 -152 325 -124Q297 -96 257 -96Q217 -96 189 -124Q161 -152 161 -192Q161 -232 189 -260ZM503 -208Q513 -203 513 -192Q513 -181 503 -176L409 -129L442 -29Q445 -19 437.5 -11Q430 -3 420 -7L320 -40L272 54Q268 64 257 64Q246 64 241 54L194 -40L94 -7Q84 -3 76 -10.5Q68 -18 72 -29L105 -129L11 -176Q1 -181 1 -192Q1 -203 11 -208L105 -255L72 -355Q68 -365 75.5 -373Q83 -381 94 -377L194 -344L241 -438Q246 -448 257 -448Q268 -448 273 -438L320 -344L420 -377Q430 -381 438 -373Q446 -365 442 -355L409 -255ZM257 -64Q310 -64 347.5 -101.5Q385 -139 385 -192Q385 -245 347.5 -282.5Q310 -320 257 -320Q204 -320 166.5 -282.5Q129 -245 129 -192Q129 -139 166.5 -101.5Q204 -64 257 -64Z"/></svg>';
  var MOON = '<svg class="icon" viewBox="0 -448 512 512" aria-hidden="true" focusable="false"><path d="M283 64Q177 64 102 -11Q27 -86 27 -192Q27 -298 102 -373Q177 -448 283 -448Q307 -448 330 -444Q338 -442 339.5 -434Q341 -426 334 -421Q287 -395 259.5 -348Q232 -301 232 -247Q232 -153 305 -92.5Q378 -32 471 -50Q479 -52 483 -44.5Q487 -37 482 -31Q446 14 394 39Q342 64 283 64Z"/></svg>';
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
