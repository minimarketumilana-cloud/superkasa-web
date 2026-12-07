// Příslušenství k pokladně: poptávkový košík a odeslání poptávky e-mailem (mailto). Nic se neposílá na server.
// Obsah poptávky (položky a počty, ne kontaktní údaje) si pamatuje jen tento prohlížeč (localStorage), aby se při
// přechodu mezi stránkami neztratil. Bez localStorage (soukromé okno, blokovaná data) vše funguje, jen se nepamatuje.
(function () {
  var data = document.getElementById("pp-i18n");
  var cartBox = document.querySelector(".pp-cart");
  if (!data || !cartBox) return;
  var T = JSON.parse(data.textContent);
  // Každá poptávková stránka (Příslušenství, Spuštění na klíč) má vlastní košík, ať se položky navzájem nemažou.
  var KEY = T.key || "sk-poptavka-v1";
  var MAX = 99;

  var items = {};
  [].forEach.call(document.querySelectorAll(".pp-item"), function (el) {
    items[el.getAttribute("data-id")] = { el: el, name: el.getAttribute("data-name") };
  });

  var cart = {};
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    Object.keys(saved).forEach(function (id) {
      var n = Math.floor(Number(saved[id]));
      if (items[id] && n > 0) cart[id] = Math.min(n, MAX);
    });
  } catch (e) {}
  var save = function () {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) {}
  };

  var lines = cartBox.querySelector(".pp-lines");
  var empty = cartBox.querySelector(".pp-empty");
  var pill = document.querySelector(".pp-pill");
  var form = cartBox.querySelector(".pp-form");
  var err = form.querySelector(".pp-err");
  var status = form.querySelector(".pp-status");

  var total = function () {
    return Object.keys(cart).reduce(function (s, id) { return s + cart[id]; }, 0);
  };
  var setQty = function (id, n) {
    if (n > 0) cart[id] = Math.min(n, MAX);
    else delete cart[id];
    save();
    render();
  };

  var el = function (tag, cls, text) {
    var x = document.createElement(tag);
    if (cls) x.className = cls;
    if (text != null) x.textContent = text;
    return x;
  };

  function render() {
    Object.keys(items).forEach(function (id) {
      var card = items[id].el;
      var n = cart[id] || 0;
      card.querySelector(".pp-add").hidden = n > 0;
      card.querySelector(".pp-qty").hidden = n === 0;
      card.querySelector(".pp-qty output").textContent = n;
      card.classList.toggle("pp-on", n > 0);
    });
    lines.textContent = "";
    Object.keys(items).forEach(function (id) {
      if (!cart[id]) return;
      var li = el("li");
      li.appendChild(el("span", "pp-line-name", items[id].name));
      li.appendChild(el("span", "pp-line-qty", cart[id] + " " + T.pcs));
      var rm = el("button", "pp-line-rm", T.remove);
      rm.type = "button";
      rm.addEventListener("click", function () { setQty(id, 0); });
      li.appendChild(rm);
      lines.appendChild(li);
    });
    var n = total();
    empty.hidden = n > 0;
    if (pill) {
      pill.querySelector("b").textContent = n;
      pill.hidden = n === 0;
    }
  }

  Object.keys(items).forEach(function (id) {
    var card = items[id].el;
    var add = card.querySelector(".pp-add");
    add.hidden = false;
    add.addEventListener("click", function () {
      setQty(id, 1);
      card.querySelector(".pp-more").focus();
    });
    card.querySelector(".pp-more").addEventListener("click", function () { setQty(id, (cart[id] || 0) + 1); });
    card.querySelector(".pp-less").addEventListener("click", function () {
      var n = (cart[id] || 0) - 1;
      setQty(id, n);
      if (n <= 0) add.focus();
    });
  });

  // Plovoucí odkaz na poptávku schovat, když je poptávka na obrazovce (nepřekrývá formulář).
  if (pill && "IntersectionObserver" in window) {
    new IntersectionObserver(function (en) {
      pill.classList.toggle("pp-pill-off", en[0].isIntersecting);
    }).observe(document.getElementById("poptavka"));
  }

  var val = function (name) { return (form.elements[name].value || "").trim(); };
  var text = function () {
    var out = [T.intro, ""];
    Object.keys(items).forEach(function (id) {
      if (cart[id]) out.push("- " + items[id].name + ": " + cart[id] + " " + T.pcs);
    });
    if (val("note")) out.push("", T.fNote + ":", val("note"));
    out.push("", T.contact + ":");
    [["name", T.fName], ["email", T.fEmail], ["phone", T.fPhone], ["company", T.fCompany], ["city", T.fCity], ["device", T.fDevice]].forEach(function (f) {
      if (val(f[0])) out.push(f[1] + ": " + val(f[0]));
    });
    return out.join("\n");
  };
  var check = function () {
    var msg = "";
    if (!total() && !val("note")) msg = T.errEmpty;
    else if (!val("name") || !val("email")) msg = T.errRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) msg = T.errEmail;
    err.textContent = msg;
    err.hidden = !msg;
    return !msg;
  };
  var say = function (msg) {
    status.textContent = msg;
    status.hidden = false;
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.hidden = true;
    if (!check()) return;
    location.href = "mailto:" + T.email + "?subject=" + encodeURIComponent(T.subject) + "&body=" + encodeURIComponent(text());
    say(T.sent);
  });
  form.querySelector(".pp-copy").addEventListener("click", function () {
    status.hidden = true;
    if (!check()) return;
    var t = text();
    var done = function () { say(T.copied); };
    var fallback = function () {
      var ta = el("textarea");
      ta.value = t;
      ta.setAttribute("readonly", "");
      ta.className = "pp-copybox";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (x) {}
      document.body.removeChild(ta);
      done();
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, fallback);
    else fallback();
  });

  cartBox.hidden = false;
  render();
})();
