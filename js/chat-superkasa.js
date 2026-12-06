/* Chat SuperKasy: vlastní bublina a okno přímo na stránce, uvnitř chat Smartsupp (stránka chat/okno.html).
 *
 * Příčina dřívějšího „bílého okna bez stylů“ na iPhonu (6. 12. 2026): skript Smartsupp vložený přímo do našich stránek
 * kreslí okno do vnořených rámců, které přebírají Content-Security-Policy stránky (style-src 'self'); na WebKitu
 * (Safari i Chrome na iPhonu) se jeho proměnlivé vložené styly zablokovaly. Samostatnou stránku chatu Smartsupp do
 * rámce vložit nejde (čte adresu nadřazené stránky a v cizím rámci se nevykreslí).
 *
 * Řešení: Smartsupp běží v samostatné stránce chat/okno.html na stejné adrese, vložené do okna na stránce. Volnější
 * pravidla (Smartsupp a jeho vložené styly) má jen tato jedna stránka bez dalšího obsahu; všechny ostatní stránky webu
 * zůstávají s přísnou CSP beze změny (rámec ze stejné adresy povoluje už default-src 'self').
 * - Web zůstává vidět v pozadí (na počítači okno vpravo dole), šipka „minimalizovat“ ve Smartsuppu okno schová.
 * - Nic se nenačítá, dokud zákazník neklepne (bez cookies a sledování; na měření nezávisí).
 * - Nová zpráva při schovaném okně = tečka na bublině; zvuk přehraje Smartsupp.
 * - Když se chat nenačte (výpadek, blokování, offline), okno nabídne Kontakt; web zůstává použitelný.
 */
(() => {
  "use strict";
  if (window.top !== window.self || document.getElementById("login-form")) return;
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const T = {
    cs: { open: "Napište nám do chatu", close: "Zavřít chat", loading: "Načítám chat…", failed: "Chat se teď nepodařilo načíst.", contact: "Kontakt – telefon a e-mail", frame: "Chat se SuperKasou", note: "", unread: "Nová zpráva v chatu" },
    vi: { open: "Nhắn tin cho chúng tôi", close: "Đóng chat", loading: "Đang mở chat…", failed: "Hiện không mở được chat.", contact: "Liên hệ – điện thoại và e-mail", frame: "Chat với SuperKasa", note: "Bạn cứ viết bằng tiếng Việt – chúng tôi trả lời bằng tiếng Việt.", unread: "Tin nhắn mới trong chat" },
    en: { open: "Chat with us", close: "Close chat", loading: "Opening chat…", failed: "The chat could not be loaded right now.", contact: "Contact – phone and e-mail", frame: "Chat with SuperKasa", note: "", unread: "New chat message" },
  }[lang];
  // Smartsupp vietnamštinu nemá: vietnamská verze dostane okno anglicky a vietnamský proužek nahoře.
  const SRC = "/chat/okno.html?lang=" + (lang === "cs" ? "cs" : "en");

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

  const bubble = el("button", { type: "button", class: "skc-bubble", "aria-label": T.open, title: T.open, "aria-expanded": "false", "aria-controls": "skc-panel" });
  bubble.innerHTML = ICON;
  const status = el("p", { class: "skc-status", role: "status" }, el("span", { class: "skc-spin", "aria-hidden": "true" }), T.loading);
  const closeFail = el("button", { type: "button", class: "skc-x" }, T.close);
  const fallback = el("div", { class: "skc-fallback", hidden: true }, el("p", {}, T.failed), el("a", { class: "skc-btn", href: home + "kontakt.html" }, T.contact), closeFail);
  const panel = el(
    "section",
    { id: "skc-panel", class: "skc-panel", role: "dialog", "aria-label": T.frame, hidden: true },
    T.note ? el("p", { class: "skc-note" }, T.note) : null,
    el("div", { class: "skc-body" }, status, fallback),
  );

  let frame = null, timer = 0, loaded = false;
  const fail = () => {
    if (loaded) return;
    status.hidden = true;
    fallback.hidden = false;
    panel.classList.add("skc-failed");
  };
  // Kdo už chat jednou otevřel, tomu se na dalších stránkách načte sám na pozadí (bez otevření okna): nová zpráva
  // pak zapípá a ukáže číslo na bublině jako u Smartsuppu. Kdo chat nikdy neotevřel, tomu se nic nenačítá.
  const KLIC = "sk-chat-aktivni";
  const zapamatuj = () => { try { localStorage.setItem(KLIC, "1"); } catch { /* bez úložiště jen bez načtení předem */ } };
  const aktivni = () => { try { return localStorage.getItem(KLIC) === "1"; } catch { return false; } };
  // Počet nepřečtených přečká přechod na jinou stránku (sessionStorage, jen v této kartě).
  const POCET = "sk-chat-neprectene";
  let neprectene = 0;
  try { neprectene = Math.min(99, parseInt(sessionStorage.getItem(POCET) || "0", 10) || 0); } catch { /* bez úložiště od nuly */ }
  const odznak = el("span", { class: "skc-count", hidden: true, "aria-hidden": "true" });
  bubble.append(odznak);
  const ukazPocet = () => {
    try { sessionStorage.setItem(POCET, String(neprectene)); } catch { /* bez úložiště */ }
    odznak.hidden = !neprectene;
    odznak.textContent = neprectene > 9 ? "9+" : String(neprectene);
    bubble.classList.toggle("skc-unread", neprectene > 0);
    bubble.setAttribute("aria-label", neprectene ? T.unread + " (" + neprectene + ")" : T.open);
  };
  const load = (naPozadi = false) => {
    if (frame) return naPozadi || frame.contentWindow?.postMessage({ skChatCmd: "open" }, location.origin);
    if (navigator.onLine === false) return naPozadi || fail();
    frame = el("iframe", { class: "skc-frame", title: T.frame, src: SRC + (naPozadi ? "&bg=1" : ""), allow: "autoplay; clipboard-write" });
    panel.querySelector(".skc-body").append(frame);
    timer = setTimeout(fail, 15000);
  };
  const mobile = () => matchMedia("(max-width: 767px)").matches;
  const open = () => {
    panel.hidden = false;
    bubble.setAttribute("aria-expanded", "true");
    neprectene = 0;
    ukazPocet();
    document.documentElement.classList.add("skc-open");
    if (mobile()) document.documentElement.classList.add("skc-lock");
    zapamatuj();
    load();
  };
  const close = () => {
    panel.hidden = true;
    bubble.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("skc-open", "skc-lock");
    bubble.focus({ preventScroll: true });
  };
  bubble.addEventListener("click", () => (panel.hidden ? open() : close()));
  closeFail.addEventListener("click", close);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) close();
  });
  window.addEventListener("message", (e) => {
    // Zprávy jen z vlastní adresy (rám chatu je chat/okno.html); WebKit nemusí e.source spolehlivě porovnat s contentWindow.
    if (e.origin !== location.origin || !frame || !e.data || typeof e.data.skChat !== "string") return;
    const t = e.data.skChat;
    if (t === "loaded") {
      // Smartsupp se ještě chvíli vykresluje; stav „Načítám“ zmizí, jakmile je okno připravené.
      setTimeout(() => {
        loaded = true;
        clearTimeout(timer);
        panel.classList.add("skc-ready");
        status.hidden = true;
      }, 600);
    } else if (t === "error") fail();
    else if (t === "close") close();
    else if (t === "message" && panel.hidden) {
      neprectene++;
      ukazPocet();
    }
  });
  // Odkazy na webu „otevřít chat“ (data-sk-chat-open) otevřou stejné okno.
  document.addEventListener("click", (e) => {
    const a = e.target.closest && e.target.closest("[data-sk-chat-open]");
    if (!a) return;
    e.preventDefault();
    open();
  });
  window.addEventListener("offline", () => !loaded && frame && fail());
  document.body.append(panel, bubble);
  ukazPocet();
  if (aktivni()) load(true);
})();
