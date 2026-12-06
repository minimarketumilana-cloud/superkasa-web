/* Chat is available on request; passive presence requires the new measurement choice. */
(() => {
  "use strict";
  if (location.origin !== "https://superkasa.cz" || window.top !== window.self ||
      document.getElementById("login-form")) return;
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const contact = home + "kontakt.html";
  const root = document.documentElement;
  root?.classList.add("sk-managed-chat");
  const frameIds = ["widgetMessengerFrame", "messenger-application-iframe"];
  let failed = false, opened = false, requested = false, presence = false, observer, timeout, styleProbe;
  const loading = {cs: "Otevírám chat…", en: "Opening chat…", vi: "Đang mở chat…"}[lang];
  const fallback = {cs: "Chat se nepřipojil · Kontakt", en: "Chat unavailable · Contact", vi: "Không mở được chat · Liên hệ"}[lang];
  function messenger() {
    return frameIds.map(id => document.getElementById(id)).find(frame => {
      const box = frame?.getBoundingClientRect();
      return box && box.width > 0 && box.height > 0 && getComputedStyle(frame).visibility !== "hidden";
    });
  }
  function hasStyles(frame) {
    try {
      const doc = frame.contentDocument;
      if (doc) return !!(doc.styleSheets.length || doc.adoptedStyleSheets?.length);
      // A genuine external vendor document cannot inherit this page's inline-style restrictions.
      const url = new URL(frame.src);
      return url.protocol === "https:" && /^(?:[a-z0-9-]+\.)+smartsuppcdn\.com$/i.test(url.hostname);
    } catch { return false; }
  }
  function update() {
    const launcher = document.querySelector("[data-sk-chat-launch]");
    const frame = !failed && messenger();
    const ready = requested && !!frame && hasStyles(frame);
    root?.classList.toggle("sk-chat-ready", ready);
    if (ready) {
      opened = true;
      clearTimeout(timeout);
    } else if (frame && requested && !styleProbe) {
      styleProbe = setTimeout(() => {
        styleProbe = undefined;
        const current = messenger();
        if (current && !hasStyles(current)) handleError(true);
        else update();
      }, 2400);
    }
    if (!launcher) return;
    const label = text => {
      if (!launcher.getAttribute || launcher.getAttribute("aria-label") !== text) {
        launcher.setAttribute("aria-label", text);
        launcher.title = text;
      }
    };
    if (launcher.hidden !== ready) launcher.hidden = ready;
    if (failed) {
      label(fallback);
      launcher.dataset.skChatFallback = "1";
      launcher.removeAttribute("aria-busy");
    } else if (requested && !opened) {
      label(loading);
      launcher.setAttribute("aria-busy", "true");
    } else {
      if (launcher.dataset.skChatLabel) label(launcher.dataset.skChatLabel);
      launcher.removeAttribute("aria-busy");
    }
  }
  window.skSyncChatLauncher = update;
  const knownCampaign = () => {
    const query = new URLSearchParams(location.search);
    if (!["meta", "facebook", "instagram"].includes(query.get("utm_source")) ||
        !["paid_social", "cpc"].includes(query.get("utm_medium")) ||
        !["superkasa-vecerky", "test-superkasa"].includes(query.get("utm_campaign"))) return false;
    const keys = [...query.keys()];
    if (new Set(keys).size !== keys.length ||
        keys.some(key => !["utm_source", "utm_medium", "utm_campaign", "fbclid"].includes(key))) return false;
    // Umami already captured the permitted campaign before this event.
    // Do not hand over the click identifier or URL parameters to the widget.
    try { history.replaceState(history.state, "", location.pathname); } catch { return false; }
    return !location.search;
  };
  const clean = () => !location.hash || /^#[a-z][a-z0-9-]{0,40}$/i.test(location.hash);
  function openRequested() {
    requested = true;
    if (window.smartsupp) window.smartsupp("chat:open");
    update();
    clearTimeout(timeout);
    if (!opened) timeout = setTimeout(handleError, 22000);
  }
  window.skOpenChat = () => {
    if (failed) { location.assign(contact); return; }
    if (!clean() || location.search) { location.assign(contact); return; }
    if (requested && !opened) return;
    if (window.smartsupp) { openRequested(); return; }
    load(false);
  };
  function handleError(force = false) {
    if (failed || (!force && opened)) return;
    failed = true;
    root?.classList.remove("sk-chat-ready");
    root?.classList.add("sk-chat-unavailable");
    root?.classList.remove("smartsupp-mobile-messenger-active");
    if (force && typeof window.smartsupp === "function") window.smartsupp("chat:close");
    clearTimeout(timeout);
    clearTimeout(styleProbe);
    observer?.disconnect();
    update();
  }
  function load(passive) {
    presence = passive;
    const queue = function () { queue._.push(arguments); };
    queue._ = [];
    window._smartsupp = { key: "4080a04cbc6942a425522120153d56673462c62e" };
    // Na telefonu nad spodní lištou webu (64 px + okraj).
    if (window.matchMedia("(max-width: 767px)").matches) window._smartsupp.offsetY = 80;
    window.smartsupp = queue;
    queue("language", "cs");
    queue("analyticsConsent", false);
    queue("marketingConsent", false);
    if (!passive) openRequested();
    else update();
    observer = new MutationObserver(update);
    observer.observe(document.body, {
      childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"]
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.smartsuppchat.com/loader.js";
    script.addEventListener("error", () => handleError());
    document.head.append(script);
  }
  function syncPresence() {
    if (window.skLivePresenceAllowed !== true) {
      // Removing script tags does not stop running third-party JavaScript.
      // Reload after withdrawal, with the revoked choice already persisted.
      if (presence) location.reload();
      return;
    }
    if (window.smartsupp || failed || !clean()) return;
    if (location.search && !knownCampaign()) return;
    load(true);
  }
  window.addEventListener("sk-live-presence-choice", syncPresence);
  // Only an explicit click on another public page can request this one-time open.
  try {
    const key = "sk-chat-open-once";
    const requested = Number(sessionStorage.getItem(key));
    sessionStorage.removeItem(key);
    const age = Date.now() - requested;
    if (requested > 0 && age >= 0 && age < 30000) window.skOpenChat();
  } catch { /* The same-page button works without browser storage. */ }
  syncPresence();
})();
