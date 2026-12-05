/* SuperKasa website chat. Independent from website analytics. */
(() => {
  "use strict";
  const panel = document.querySelector("[data-sk-live-chat]");
  if (!panel || location.origin !== "https://superkasa.cz" || window.top !== window.self) return;
  const on = panel.querySelector("[data-sk-live-chat-on]");
  const off = panel.querySelector("[data-sk-live-chat-off]");
  const status = panel.querySelector("[data-sk-live-chat-status]");
  const key = "sk-live-chat-session-v1";
  // A reload after withdrawal stops the vendor code and its open connections.
  // Never load it on URLs with arbitrary query parameters or fragments.
  function enable(open) {
    off.hidden = false;
    if (location.search || (location.hash && location.hash !== "#nastaveni-chatu")) {
      if (open) location.replace(location.pathname);
      return;
    }
    if (window.smartsupp) {
      if (open) window.smartsupp("chat:open");
      return;
    }
    const queue = function () { queue._.push(arguments); };
    queue._ = [];
    window._smartsupp = { key: "4080a04cbc6942a425522120153d56673462c62e" };
    window.smartsupp = queue;
    queue("language", "cs");
    queue("analyticsConsent", false);
    queue("marketingConsent", false);
    if (takeOpeningRequest() || open) queue("chat:open");
    // Preserve local help when Smartsupp is blocked. Hide the extra launcher only
    // when the vendor has actually mounted its own launcher.
    const update = () => {
      const launcher = document.querySelector(".sk-help-launch");
      const button = document.getElementById("widgetButtonFrame") ||
        document.getElementById("button-application-iframe");
      if (launcher) launcher.hidden = Boolean(button && button.getClientRects().length);
    };
    new MutationObserver(update).observe(document.body, { childList: true, subtree: true });
    update();
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.smartsuppchat.com/loader.js";
    script.addEventListener("error", () => { status.textContent = panel.dataset.error; });
    document.head.append(script);
  }
  function takeOpeningRequest() {
    try {
      const requested = sessionStorage.getItem(key + "-open") === "1";
      sessionStorage.removeItem(key + "-open");
      return requested;
    } catch { return false; }
  }
  on.addEventListener("click", event => {
    if (!event.isTrusted) return;
    try {
      sessionStorage.setItem(key, "1");
      if (location.search || (location.hash && location.hash !== "#nastaveni-chatu")) {
        sessionStorage.setItem(key + "-open", "1");
      }
    } catch {
      if (location.search || (location.hash && location.hash !== "#nastaveni-chatu")) {
        status.textContent = panel.dataset.error;
        return;
      }
    }
    enable(true);
  });
  off.addEventListener("click", event => {
    if (!event.isTrusted) return;
    try {
      sessionStorage.removeItem(key);
      sessionStorage.removeItem(key + "-open");
    } catch {}
    location.reload();
  });
  try { if (sessionStorage.getItem(key) === "1") enable(false); } catch {}
})();
