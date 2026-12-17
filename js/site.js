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

  // Objednávka spuštění na klíč (ceník, EET 2.0): odešle se do SuperKasa Cloud, dodavatel dostane e-mail a zavolá.
  // Nic se neplatí ani neukládá v prohlížeči. Chyby serveru jsou česky – na vi/en se ukáže přeložená hláška s telefonem.
  document.querySelectorAll("form[data-setup-form]").forEach(function (sf) {
    if (!window.fetch) return;
    var sbtn = sf.querySelector("button[type=submit]");
    var slabel = sbtn.textContent;
    var status = sf.querySelector(".klic-status");
    var lang = (document.documentElement.lang || "cs").slice(0, 2);
    var show = function (text, ok) {
      status.textContent = text;
      status.className = "klic-status " + (ok ? "ok" : "err");
      status.hidden = false;
    };
    sf.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!sf.elements.name.value.trim()) { sf.elements.name.focus(); return show(sf.getAttribute("data-error"), false); }
      if (sf.elements.phone.value.replace(/\D/g, "").length < 9) { sf.elements.phone.focus(); return show(sf.getAttribute("data-error"), false); }
      var picked = sf.querySelector("input[name=variant]:checked");
      sbtn.disabled = true;
      sbtn.textContent = sf.getAttribute("data-sending");
      status.hidden = true;
      fetch(sf.getAttribute("data-api") + "/api/cloud/setup-request", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-app": "1" },
        body: JSON.stringify({ variant: picked ? picked.value : "remote", name: sf.elements.name.value, phone: sf.elements.phone.value, ico: sf.elements.ico.value, email: sf.elements.email.value, note: sf.elements.note.value, website: sf.elements.website.value, lang: lang })
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (d) {
            if (!r.ok) throw new Error(lang === "cs" && d.error ? d.error : sf.getAttribute("data-error"));
            sf.reset();
            show(sf.getAttribute("data-done"), true);
          });
        }, function () { throw new Error(sf.getAttribute("data-error")); })
        .catch(function (err) { show(err.message, false); })
        .then(function () { sbtn.disabled = false; sbtn.textContent = slabel; });
    });
  });

  // Cookie lišta a měření Google Ads. Bez souhlasu se z Googlu nic nenačítá a neukládá se žádná cookie;
  // volba („ano“/„ne“) zůstává jen v localStorage prohlížeče. Konverze = klik na registraci (odkaz na app.superkasa.cz).
  var AW = "AW-10874307754";
  var SEND_TO = AW + "/jfZ3CNzQm84dEKqJo8Eo";
  var KEY = "sk-souhlas-cookies";
  var bar = document.getElementById("cookie-bar");
  var read = function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  var store = function (v) { try { localStorage.setItem(KEY, v); } catch (e) {} };
  var loaded = false;
  var startAds = function () {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { ad_storage: "granted", ad_user_data: "granted", ad_personalization: "denied", analytics_storage: "denied" });
    window.gtag("js", new Date());
    window.gtag("config", AW);
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + AW;
    document.head.appendChild(s);
  };
  var dropCookies = function () {
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (!/^_g/.test(name)) return;
      ["", "; domain=superkasa.cz", "; domain=.superkasa.cz"].forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  };
  if (bar) {
    var choice = read();
    if (choice === "ano") startAds();
    else if (choice !== "ne") bar.hidden = false;
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]");
      if (!b) return;
      var v = b.getAttribute("data-consent");
      var was = read();
      store(v);
      bar.hidden = true;
      if (v === "ano") startAds();
      else if (was === "ano") { dropCookies(); location.reload(); }
    });
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-cookies]")) { bar.hidden = false; var y = bar.querySelector("[data-consent=ano]"); if (y) y.focus(); return; }
      var a = e.target.closest("a[href^='https://app.superkasa.cz']");
      if (a && loaded && window.gtag) window.gtag("event", "conversion", { send_to: SEND_TO, transport_type: "beacon" });
    });
  }
})();
