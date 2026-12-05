// Menu na mobilu a filtr oborů. Všechno se ovládá dotykem nebo klávesnicí, nic jen najetím myší.
// Bez JavaScriptu je menu vidět celé a obory jsou rozdělené nadpisy.
(function () {
  // Stránka se nesmí zobrazit v cizím rámu (GitHub Pages neumí hlavičku X-Frame-Options ani frame-ancestors).
  if (window.self !== window.top) {
    document.documentElement.style.visibility = "hidden";
    try { window.top.location = window.location.href; } catch (e) {}
    return;
  }
  var btn = document.querySelector(".menu-btn");
  var nav = document.getElementById("nav");
  if (btn && nav) {
    var set = function (open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    };
    btn.addEventListener("click", function () { set(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    // Klepnutí mimo menu ho zavře (pointerdown: Safari na iPhonu neposílá click z neinteraktivní plochy).
    document.addEventListener("pointerdown", function (e) { if (nav.classList.contains("open") && !nav.contains(e.target) && !btn.contains(e.target)) set(false); });
  }

  // Přihlášení do pokladny: e-mail a heslo → SuperKasa Cloud najde obchod a pošle prohlížeč do jeho pokladny.
  var form = document.getElementById("login-form");
  if (form && window.fetch) {
    var api = form.getAttribute("data-api");
    var note = document.getElementById("login-note");
    var err = form.querySelector(".login-err");
    var shops = form.querySelector(".login-shops");
    var btn = form.querySelector("button[type=submit]");
    var label = btn.textContent;
    var offline = function () { note.textContent = form.getAttribute("data-offline"); note.hidden = false; };
    // Běží cloud? Upozornění je ve výchozím stavu skryté (formulář je hned použitelný); ukáže se až po skutečném
    // selhání spojení, nebo když server 6 s neodpovídá. Když pak přece odpoví, zase zmizí.
    var slow = setTimeout(offline, 6000);
    fetch(api + "/api/cloud/health", { mode: "no-cors", cache: "no-store" })
      .then(function () { clearTimeout(slow); note.hidden = true; }, function () { clearTimeout(slow); offline(); });
    var send = function (slug) {
      err.hidden = true;
      btn.disabled = true;
      btn.textContent = form.getAttribute("data-busy");
      fetch(form.getAttribute("data-api") + "/api/cloud/login", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-app": "1" },
        body: JSON.stringify({ email: form.email.value, password: form.password.value, slug: slug || undefined })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) {
            if (!r.ok) throw new Error(d.error || form.getAttribute("data-error"));
            if (d.shops) {
              while (shops.firstChild) shops.removeChild(shops.firstChild);
              var p = document.createElement("p");
              p.textContent = form.getAttribute("data-choose");
              shops.appendChild(p);
              d.shops.forEach(function (s) {
                var b = document.createElement("button");
                b.type = "button";
                b.className = "btn btn-ghost";
                b.textContent = s.name;
                b.addEventListener("click", function () { send(s.slug); });
                shops.appendChild(b);
              });
              shops.hidden = false;
              return;
            }
            location.href = d.url;
          });
        }, function () {
          offline();
          throw new Error(form.getAttribute("data-offline"));
        })
        .catch(function (e) { err.textContent = e.message; err.hidden = false; })
        .then(function () { btn.disabled = false; btn.textContent = label; });
    };
    form.addEventListener("submit", function (e) { e.preventDefault(); send(); });
    // Přihlášení přes Google: tlačítko jen pro poskytovatele, které cloud opravdu nabízí (bez klíčů žádné).
    var oauth = form.querySelector(".login-oauth");
    if (oauth) {
      fetch(api + "/api/cloud/oauth/providers", { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : { providers: [] }; })
        .then(function (d) {
          var list = (d && d.providers) || [];
          var any = false;
          oauth.querySelectorAll("[data-p]").forEach(function (a) { a.hidden = list.indexOf(a.getAttribute("data-p")) < 0; if (!a.hidden) any = true; });
          oauth.hidden = !any;
        })
        .catch(function () { oauth.hidden = true; });
    }
  }

  // Registrace přes Google (úvod, přihlášení): tlačítko se ukáže, jen když ho SuperKasa Cloud nabízí.
  var signup = document.querySelectorAll("a[data-oauth]");
  if (signup.length && window.fetch) {
    fetch("https://app.superkasa.cz/api/cloud/oauth/providers", { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : { providers: [] }; })
      .then(function (d) {
        var list = (d && d.providers) || [];
        signup.forEach(function (a) { a.hidden = list.indexOf(a.getAttribute("data-oauth")) < 0; });
      })
      .catch(function () {});
  }

  var seg = document.querySelector(".picker .seg");
  if (seg) {
    var kinds = document.querySelectorAll(".picker .obor-kind");
    seg.hidden = false;
    seg.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var f = b.getAttribute("data-f");
      seg.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      kinds.forEach(function (k) { k.hidden = f !== "all" && k.getAttribute("data-kind") !== f; });
    });
  }
})();

// Poradna pouze na prezentačním webu. Na stránce s přihlášením ji nepřidáváme.
(function () {
  var entry = document.currentScript;
  if (!entry || window.self !== window.top || document.getElementById("login-form")) return;
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("../css/pomoc-chat.css", entry.src).href;
  css.addEventListener("load", function () {
    var widget = document.createElement("script");
    widget.src = new URL("pomoc-chat.js", entry.src).href;
    document.head.append(widget);
  }, { once: true });
  document.head.append(css);
})();
