/* Smartsupp is a contact channel. Never load it from a visit or analytics consent. */
(() => {
  "use strict";
  if (location.origin !== "https://superkasa.cz" || window.top !== window.self ||
      location.search || document.getElementById("login-form")) return;
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const contact = home + "kontakt.html";
  let failed = false, opened = false, observer, timeout;
  const loading = {cs: "Otevírám chat…", en: "Opening chat…", vi: "Đang mở chat…"}[lang];
  const fallback = {cs: "Chat se nepřipojil · Kontakt", en: "Chat unavailable · Contact", vi: "Không mở được chat · Liên hệ"}[lang];
  const update = () => {
    const launcher = document.querySelector("[data-sk-chat-launch]");
    const visible = id => {
      const frame = document.getElementById(id);
      const box = frame?.getBoundingClientRect();
      return box && box.width > 0 && box.height > 0 && getComputedStyle(frame).visibility !== "hidden";
    };
    if (["widgetMessengerFrame", "messenger-application-iframe"].some(visible)) {
      opened = true;
      clearTimeout(timeout);
    }
    if (!launcher) return;
    if (failed && !opened) {
      if (launcher.textContent !== fallback) launcher.textContent = fallback;
      launcher.dataset.skChatFallback = "1";
      launcher.removeAttribute("aria-busy");
    } else if (opened) {
      const hide = ["widgetMessengerFrame", "messenger-application-iframe", "widgetButtonFrame", "button-application-iframe"].some(visible);
      if (launcher.hidden !== hide) launcher.hidden = hide;
      if (!hide && launcher.dataset.skChatLabel && launcher.textContent !== launcher.dataset.skChatLabel) launcher.textContent = launcher.dataset.skChatLabel;
      launcher.removeAttribute("aria-busy");
    } else if (window.smartsupp) {
      if (launcher.textContent !== loading) launcher.textContent = loading;
      launcher.setAttribute("aria-busy", "true");
    }
  };
  window.skOpenChat = () => {
    if (failed && !opened) { location.assign(contact); return; }
    if (window.smartsupp) { if (opened) window.smartsupp("chat:open"); return; }
    const queue = function () { queue._.push(arguments); };
    queue._ = [];
    window._smartsupp = { key: "4080a04cbc6942a425522120153d56673462c62e" };
    window.smartsupp = queue;
    queue("language", "cs");
    queue("analyticsConsent", false);
    queue("marketingConsent", false);
    queue("chat:open");

    update();
    observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"]
    });
    const handleError = () => {
      update();
      if (opened || failed) return;
      failed = true;
      observer.disconnect();
      update();
    };
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.smartsuppchat.com/loader.js";
    script.addEventListener("error", handleError);
    document.head.append(script);
    timeout = setTimeout(handleError, 10000);
  };
  // Only an explicit click on another public page can request this one-time open.
  try {
    const key = "sk-chat-open-once";
    const requested = Number(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    const age = Date.now() - requested;
    if (requested > 0 && age >= 0 && age < 30000) window.skOpenChat();
  } catch { /* The same-page button works without browser storage. */ }
})();
