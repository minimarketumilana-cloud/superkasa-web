/* Smartsupp is a contact channel. Never load it from a visit or analytics consent. */
(() => {
  "use strict";
  if (location.origin !== "https://superkasa.cz" || window.top !== window.self ||
      location.search || document.getElementById("login-form")) return;
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const contact = home + "kontakt.html";
  let failed = false;
  window.skOpenChat = () => {
    if (failed) { location.assign(contact); return; }
    if (window.smartsupp) { window.smartsupp("chat:open"); return; }
    const queue = function () { queue._.push(arguments); };
    queue._ = [];
    window._smartsupp = { key: "4080a04cbc6942a425522120153d56673462c62e" };
    window.smartsupp = queue;
    queue("language", "cs");
    queue("analyticsConsent", false);
    queue("marketingConsent", false);
    queue("chat:open");

    const update = () => {
      const launcher = document.querySelector("[data-sk-chat-launch]");
      const active = ["widgetButtonFrame","widgetMessengerFrame","button-application-iframe","messenger-application-iframe"].some(id => {
        const frame = document.getElementById(id);
        const box = frame?.getBoundingClientRect();
        return box && box.width > 0 && box.height > 0 && getComputedStyle(frame).visibility !== "hidden";
      });
      if (launcher) launcher.hidden = active;
      return active;
    };
    new MutationObserver(update).observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"]
    });
    const handleError = () => {
      if (update() || failed) return;
      failed = true;
      location.assign(contact);
    };
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.smartsuppchat.com/loader.js";
    script.addEventListener("error", handleError);
    document.head.append(script);
    setTimeout(handleError, 10000);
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
