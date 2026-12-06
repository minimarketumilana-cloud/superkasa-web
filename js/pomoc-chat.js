/* A visible local launcher, not a notification or an analytics opt-in. */
(() => {
  "use strict";
  if (location.origin !== "https://superkasa.cz" || window.top !== window.self ||
      document.getElementById("login-form") || document.querySelector("[data-sk-chat-launch]")) return;
  const lang = /^\/(en|vi)\//.exec(location.pathname)?.[1] || "cs";
  const label = {cs: "Otevřít chat", en: "Open chat", vi: "Mở chat"}[lang];
  const home = lang === "cs" ? "/" : "/" + lang + "/";
  const chatPages = new Set(["", "index.html", "obory.html", "cenik.html", "funkce.html", "navody.html", "jak-zacit.html"]);
  const onChatPage = chatPages.has(location.pathname.replace(/^\/(?:en\/|vi\/)?/, ""));
  const launcher = document.createElement("a");
  launcher.dataset.skChatLaunch = "";
  launcher.className = "sk-help-launch";
  launcher.setAttribute("aria-label", label);
  launcher.title = label;
  launcher.dataset.skChatLabel = label;
  launcher.setAttribute("aria-live", "polite");
  launcher.href = home + "kontakt.html";
  document.body.append(launcher);
  if (typeof window.skSyncChatLauncher === "function") window.skSyncChatLauncher();
  launcher.addEventListener("click", event => {
    if (!event.isTrusted || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (launcher.dataset.skChatFallback === "1") return;
    if (onChatPage && !location.search && typeof window.skOpenChat === "function") {
      event.preventDefault();
      window.skOpenChat();
      return;
    }
    try {
      sessionStorage.setItem("sk-chat-open-once", String(Date.now()));
      event.preventDefault();
      location.assign(home);
    } catch { /* Standard contact link remains available. */ }
  });
})();
