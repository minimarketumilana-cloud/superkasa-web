/* Stránka chat/okno.html: jen chat Smartsupp, vložený do okna na stránkách superkasa.cz (js/chat-superkasa.js).
 * Tahle jediná stránka povoluje Smartsupp a jeho vložené styly (bez nich se okno na iPhonu nevykreslí); zbytek webu
 * zůstává s přísnou CSP. Stránka nic jiného neobsahuje a funguje jen v rámu stránky ze stejné adresy. */
(() => {
  "use strict";
  const rodic = (location.ancestorOrigins && location.ancestorOrigins[0]) || (document.referrer ? new URL(document.referrer).origin : "");
  if (window.top === window.self || rodic !== location.origin) return;
  const q = new URLSearchParams(location.search);
  const lang = ["cs", "en"].includes(q.get("lang")) ? q.get("lang") : "cs";
  const posli = (typ) => parent.postMessage({ skChat: typ }, location.origin);
  window._smartsupp = { key: "3f9af5514dbbc4a5fbe932bd4b997c218fcabc9b" };
  const smartsupp = (window.smartsupp = function () {
    smartsupp._.push(arguments);
  });
  smartsupp._ = [];
  smartsupp("language", lang);
  // Šipka „minimalizovat“ v okně Smartsupp → okno na stránce se schová, zákazník je zpět na webu.
  smartsupp("on", "messenger_close", () => posli("close"));
  // Odpověď obsluhy nebo automatická zpráva, když je okno schované → tečka na bublině (zvuk přehraje Smartsupp).
  smartsupp("on", "message_received", () => posli("message"));
  // Načtení na pozadí (?bg=1, chat už dřív otevřený): okno se otevře, až zákazník klepne na bublinu.
  if (q.get("bg") !== "1") smartsupp("chat:open");
  window.addEventListener("message", (e) => {
    if (e.origin !== location.origin || !e.data || e.data.skChatCmd !== "open") return;
    smartsupp("chat:open");
  });
  const s = document.createElement("script");
  s.src = "https://www.smartsuppchat.com/loader.js";
  s.async = true;
  s.onload = () => posli("loaded");
  s.onerror = () => posli("error");
  document.head.append(s);
})();
