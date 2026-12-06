/* Chat SuperKasy: vlastní bublina; chat samotný je stránka chatu Smartsupp na jejich vlastní adrese.
 *
 * Příčina dřívějšího „bílého okna bez stylů“ na iPhonu (6. 12. 2026): skript Smartsupp vložený do našich stránek
 * kreslí okno do rámců bez vlastní adresy. Ty dědí naši Content-Security-Policy (style-src 'self'), a na WebKitu
 * (Safari i Chrome na iPhonu) se jeho proměnlivé vložené styly zablokovaly. Povolit je by znamenalo oslabit ochranu
 * celého webu. Vložit stránku chatu do rámce na našem webu také nejde: Smartsupp v ní čte adresu nadřazené stránky
 * a v cizím rámci se nevykreslí (ověřeno v Chromiu i WebKitu).
 *
 * Proto: bublina otevře stránku chatu https://widget-page.smartsupp.com/widget/<klíč> jako samostatné okno – na
 * počítači malé okno vpravo dole, na mobilu přes celou obrazovku (nová karta). Běží pod adresou Smartsupp a jejich
 * pravidly: hlavička, zavření, pole pro zprávu, zvuk upozornění i Inbox fungují; v náš web se žádný cizí skript ani
 * styl nedostane a CSP zůstává beze změny.
 * - Nic se nenačítá, dokud návštěvník neklepne (žádné cookies ani sledování; na měření nezávisí).
 * - Vietnamská verze: Smartsupp vietnamštinu nemá, proto nejdřív krátké vietnamské okno s uvítáním a vysvětlením.
 * - Když okno nejde otevřít (blokované okno, offline), ukáže se náhradní okno s odkazem na chat a Kontakt.
 */
(() => {
  "use strict";
  if (window.top !== window.self || document.getElementById("login-form")) return;
  const KEY = "3f9af5514dbbc4a5fbe932bd4b997c218fcabc9b";
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  // Jazyk okna podle verze webu (stránka chatu ho bere z ?language=). Vietnamštinu Smartsupp nemá: okno pak anglicky,
  // vietnamské uvítání a vysvětlení ukáže naše okno předem.
  const CHAT = "https://widget-page.smartsupp.com/widget/" + KEY + "?language=" + (lang === "cs" ? "cs" : "en");
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const T = {
    cs: {
      open: "Napište nám do chatu",
      title: "Chat se SuperKasou",
      who: "Odpovídají lidé z týmu SuperKasa, ne umělá inteligence.",
      helloTag: "Předem napsané uvítání",
      hello: "Dobrý den! Napište, s čím poradit – pokladna, EET 2.0, terminál nebo ceník.",
      note: "",
      start: "Otevřít chat",
      blocked: "Okno chatu se neotevřelo. Klepněte na tlačítko níže, nebo nám zavolejte či napište.",
      offline: "Jste offline. Chat půjde otevřít po připojení k internetu.",
      close: "Zavřít",
      contact: "Kontakt – telefon a e-mail",
    },
    vi: {
      open: "Nhắn tin cho chúng tôi",
      title: "Chat với SuperKasa",
      who: "Người của đội SuperKasa trả lời, không phải trí tuệ nhân tạo.",
      helloTag: "Lời chào soạn sẵn",
      hello: "Xin chào! Bạn cần hỗ trợ gì – máy bán hàng, EET 2.0, máy POS hay bảng giá? Bạn cứ viết bằng tiếng Việt.",
      note: "Cửa sổ chat mở ra chưa có giao diện tiếng Việt, nhưng chúng tôi đọc và trả lời bằng tiếng Việt.",
      start: "Mở chat",
      blocked: "Không mở được cửa sổ chat. Hãy bấm nút bên dưới, hoặc gọi điện hay viết cho chúng tôi.",
      offline: "Bạn đang offline. Chat sẽ mở được khi có kết nối internet.",
      close: "Đóng",
      contact: "Liên hệ – điện thoại và e-mail",
    },
    en: {
      open: "Chat with us",
      title: "Chat with SuperKasa",
      who: "Real people from the SuperKasa team reply, not AI.",
      helloTag: "Pre-written greeting",
      hello: "Hello! How can we help – the till, EET 2.0, card terminal or pricing?",
      note: "",
      start: "Open chat",
      blocked: "The chat window did not open. Tap the button below, or call or e-mail us.",
      offline: "You are offline. The chat can be opened once you are back online.",
      close: "Close",
      contact: "Contact – phone and e-mail",
    },
  }[lang];

  const el = (tag, props = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") n.className = v;
      else if (v === true) n.setAttribute(k, "");
      else if (v !== false && v != null) n.setAttribute(k, v);
    }
    n.append(...kids.filter(Boolean));
    return n;
  };
  const ICON =
    '<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/></svg>';
  const X =
    '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';

  const bubble = el("button", { type: "button", class: "skc-bubble", "aria-label": T.open, title: T.open, "aria-haspopup": "dialog" });
  bubble.innerHTML = ICON;
  const closeBtn = el("button", { type: "button", class: "skc-close", "aria-label": T.close, title: T.close });
  closeBtn.innerHTML = X;
  const msg = el("p", { class: "skc-msg", role: "status", hidden: true });
  // Skutečný odkaz (ne jen skript): funguje i tam, kde prohlížeč okno otevřené skriptem zablokuje.
  const startLink = el("a", { class: "btn skc-start", href: CHAT, target: "skc-chat", rel: "noopener" }, T.start);
  const panel = el(
    "section",
    { id: "skc-panel", class: "skc-panel", role: "dialog", "aria-labelledby": "skc-title", hidden: true },
    el("header", { class: "skc-head" }, el("div", { class: "skc-head-text" }, el("h2", { id: "skc-title" }, T.title), el("p", {}, T.who)), closeBtn),
    el(
      "div",
      { class: "skc-hello" },
      el("span", { class: "skc-tag" }, T.helloTag),
      el("p", {}, T.hello),
      T.note ? el("p", { class: "skc-note" }, T.note) : null,
    ),
    el("div", { class: "skc-actions" }, msg, startLink, el("a", { class: "skc-contact", href: home + "kontakt.html" }, T.contact)),
  );

  const mobile = () => matchMedia("(max-width: 767px)").matches;
  let win = null;
  // Otevře stránku chatu: na počítači malé okno vpravo dole, na mobilu nová karta. Vrací, zda se okno otevřelo.
  const openChat = () => {
    if (navigator.onLine === false) return false;
    if (win && !win.closed) {
      win.focus();
      return true;
    }
    let features = "";
    if (!mobile()) {
      const w = 400, h = Math.min(660, screen.availHeight - 80);
      const left = (screen.availLeft || 0) + screen.availWidth - w - 24;
      const top = (screen.availTop || 0) + screen.availHeight - h - 48;
      features = `popup,width=${w},height=${h},left=${left},top=${top}`;
    }
    try {
      win = window.open(CHAT, "skc-chat", features);
    } catch {
      win = null;
    }
    // „noopener“ nejde u okna, které chceme znovu zaměřit; stránka chatu ale na náš web nesahá (jiná adresa).
    return !!win;
  };
  const showPanel = (problem) => {
    msg.hidden = !problem;
    msg.textContent = problem || "";
    panel.hidden = false;
    document.documentElement.classList.add("skc-open");
    closeBtn.focus({ preventScroll: true });
  };
  const close = () => {
    panel.hidden = true;
    document.documentElement.classList.remove("skc-open");
    bubble.focus({ preventScroll: true });
  };
  const launch = () => {
    // Vietnamsky nejdřív vlastní okno s uvítáním a vysvětlením (okno Smartsupp vietnamštinu nemá).
    if (T.note && panel.hidden) return showPanel("");
    if (navigator.onLine === false) return showPanel(T.offline);
    if (!openChat()) showPanel(T.blocked);
    else close();
  };
  bubble.addEventListener("click", () => (panel.hidden ? launch() : close()));
  closeBtn.addEventListener("click", close);
  startLink.addEventListener("click", (e) => {
    if (navigator.onLine === false) {
      e.preventDefault();
      return showPanel(T.offline);
    }
    if (openChat()) {
      e.preventDefault();
      close();
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) close();
  });
  // Odkazy na webu „otevřít chat“ (data-sk-chat-open) dělají totéž co bublina.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-sk-chat-open]");
    if (!a) return;
    e.preventDefault();
    launch();
  });
  document.body.append(panel, bubble);
})();
