/* Načte se výhradně při zapnuté konfiguraci; do Matomo se neposílá nic před souhlasem. */
(() => {
  "use strict";
  const config = document.currentScript?.dataset;
  const panel = document.querySelector("[data-analytics-panel]");
  if (!config || !panel || !["superkasa.cz", "www.superkasa.cz"].includes(location.hostname) ||
      location.protocol !== "https:" || navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") {
    if (panel) panel.hidden = true;
    return;
  }
  const key = "sk-measurement-v1";
  const maxAge = 90 * 86400000;
  const yes = panel.querySelector("[data-analytics-yes]");
  const no = panel.querySelector("[data-analytics-no]");
  const status = panel.querySelector("[data-analytics-status]");
  let sent = false;
  function track() {
    if (sent || panel.dataset.measure !== "true" || location.hash) return;
    sent = true;
    const fields = new URLSearchParams({
      idsite: config.siteId, rec: "1", send_image: "0", cookie: "0", apiv: "1",
      url: location.origin + location.pathname,
    });
    try {
      const ref = new URL(document.referrer);
      if (/^https?:$/.test(ref.protocol) && ref.hostname !== location.hostname) fields.set("urlref", ref.origin);
    } catch { /* Přímá návštěva nemá zdroj. */ }
    fetch(config.endpoint, {method: "POST", body: fields, credentials: "omit",
      mode: "no-cors", referrerPolicy: "no-referrer", keepalive: true}).catch(() => {});
  }
  function apply(value) {
    yes.setAttribute("aria-pressed", String(value === "yes"));
    no.setAttribute("aria-pressed", String(value === "no"));
    status.textContent = value === "yes" ? panel.dataset.on : value === "no" ? panel.dataset.off : "";
    if (value === "yes") track();
  }
  function save(value) {
    try { localStorage.setItem(key, JSON.stringify({value, until: Date.now() + maxAge})); } catch {}
    apply(value);
  }
  yes.addEventListener("click", () => save("yes"));
  no.addEventListener("click", () => save("no"));
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key) || "null");
      if (record?.until > Date.now() && ["yes", "no"].includes(record.value)) return record.value;
    } catch {}
    return "";
  }
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) apply(read());
  });
  apply(read());
})();
