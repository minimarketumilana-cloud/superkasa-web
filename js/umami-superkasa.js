(() => {
  "use strict";
  const config = document.currentScript?.dataset;
  const panel = document.querySelector("[data-sk-umami]");
  const endpoint = "https://gateway.umami.is/api/send";
  const domain = "superkasa.cz";
  const legacyPreference = "sk-umami-consent-v1";
  const liveConsent = panel?.dataset.skLiveConsent === "v2";
  const preference = liveConsent ? "sk-umami-consent-v2" : legacyPreference;
  const campaignKey = "sk-umami-campaign-v1";
  const lifetime = 90 * 86400000;
  const campaignLifetime = 30 * 60000;
  const validId = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
  if (!panel || !validId.test(config?.siteId || "") || location.origin !== "https://" + domain) return;
  const file = location.pathname.replace(/^\/(?:vi\/|en\/)?/, "");
  const tracked = ["", "index.html", "obory.html", "cenik.html", "funkce.html", "navody.html", "jak-zacit.html"].includes(file);
  if (!tracked && file !== "ochrana-osobnich-udaju.html") return;
  const buttons = ["yes", "no"].map(choice => panel.querySelector("[data-sk-umami-" + choice + "]"));
  const status = panel.querySelector("[data-sk-umami-status]");
  if (buttons.some(button => !button) || !status) return;
  const privacySignal = () => navigator.globalPrivacyControl === true ||
    [navigator.doNotTrack, window.doNotTrack, navigator.msDoNotTrack].some(value => value === "1" || value === "yes");
  const clearCampaign = () => { try { sessionStorage.removeItem(campaignKey); } catch {} };
  let deniedHere = false;
  let decidedHere = false;
  const currentChoice = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(preference));
      const old = liveConsent && !saved ? JSON.parse(localStorage.getItem(legacyPreference)) : null;
      const choice = saved || (old?.mode === "deny" ? old : null);
      const age = Date.now() - choice?.time;
      return age >= 0 && age < lifetime && ["allow", "deny"].includes(choice.mode) ? choice.mode : null;
    } catch { return null; }
  };
  const allowed = () => !deniedHere && !privacySignal() && currentChoice() === "allow";
  const header = tracked ? document.querySelector(".site-header") : null;
  let banner;
  function updateBannerSpace() {
    const height = banner && !banner.hidden ? Math.ceil(banner.getBoundingClientRect().height) : 0;
    if (height) document.documentElement.style.setProperty("--sk-umami-space", height + "px");
    else document.documentElement.style.removeProperty("--sk-umami-space");
  }
  function showBanner(show) {
    if (!header) return;
    if (show && !banner) {
      const titleText = panel.querySelector("legend")?.textContent;
      const intro = panel.querySelector("p");
      if (!titleText || !intro) return;
      banner = document.createElement("section");
      banner.className = "sk-umami-banner";
      banner.setAttribute("aria-label", titleText);
      const inner = document.createElement("div");
      inner.className = "wrap sk-umami-banner-inner";
      const copy = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = titleText;
      copy.append(title, intro.cloneNode(true));
      const actions = document.createElement("div");
      actions.className = "sk-umami-banner-actions";
      for (const [i, mode] of ["allow", "deny"].entries()) {
        const button = document.createElement("button");
        button.className = "btn btn-ghost";
        button.type = "button";
        button.textContent = buttons[i].textContent;
        button.addEventListener("click", event => { if (event.isTrusted) save(mode); });
        actions.append(button);
      }
      inner.append(copy, actions);
      banner.append(inner);
      header.before(banner);
      // Space for the bottom bar also keeps the mobile menu and chatbot above it.
      if ("ResizeObserver" in window) new ResizeObserver(updateBannerSpace).observe(banner);
      else window.addEventListener("resize", updateBannerSpace);
    }
    if (!banner) return;
    const restoreFocus = !show && !banner.hidden && banner.contains(document.activeElement);
    banner.hidden = !show;
    updateBannerSpace();
    if (restoreFocus) header.querySelector(".brand")?.focus({ preventScroll: true });
  }
  const isCampaign = ({ source, medium, campaign } = {}) =>
    ["facebook", "instagram", "meta"].includes(source) &&
    ["paid_social", "cpc"].includes(medium) &&
    ["superkasa-vecerky", "test-superkasa"].includes(campaign);
  function campaignParams() {
    const input = new URLSearchParams(location.search);
    const read = key => input.getAll(key).length === 1 ? input.get(key) : null;
    const campaign = { source: read("utm_source"), medium: read("utm_medium"), campaign: read("utm_campaign") };
    if (isCampaign(campaign)) {
      try { sessionStorage.setItem(campaignKey, JSON.stringify({ ...campaign, time: Date.now() })); } catch {}
      return campaign;
    }
    // A new campaign with missing/unknown/duplicate values is never
    // attributed to a previous campaign. Other parameters are never read.
    if (["utm_source", "utm_medium", "utm_campaign"].some(key => input.has(key))) {
      clearCampaign();
      return null;
    }
    try {
      const last = JSON.parse(sessionStorage.getItem(campaignKey));
      const age = Date.now() - last?.time;
      if (last && isCampaign(last) && age >= 0 && age < campaignLifetime) return last;
    } catch {}
    clearCampaign();
    return null;
  }
  function report(name) {
    if (!tracked || !allowed()) return;
    const path = location.pathname.replace(/\/index\.html$/, "/");
    const campaign = campaignParams();
    const search = campaign ? new URLSearchParams({
      utm_source: campaign.source, utm_medium: campaign.medium, utm_campaign: campaign.campaign
    }) : "";
    const payload = {
      hostname: domain, website: config.siteId, url: path + (search ? "?" + search : "")
    };
    if (name) payload.name = name;
    void fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" },
      credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", cache: "no-store",
      keepalive: true, body: JSON.stringify({ type: "event", payload })
    }).catch(() => {});
  }
  let viewed = false;
  function refresh() {
    const blocked = privacySignal();
    const active = allowed();
    if (!active) clearCampaign();
    buttons[0].disabled = blocked;
    showBanner(!blocked && !decidedHere && !currentChoice());
    status.textContent = panel.dataset[blocked ? "blocked" : active ? "active" : "inactive"];
    if (active && !viewed && tracked) {
      viewed = true;
      report();
    }
    if (liveConsent && tracked) {
      // A stale page that did not disclose Smartsupp cannot enable it.
      window.skLivePresenceAllowed = active;
      window.dispatchEvent(new Event("sk-live-presence-choice"));
    }
  }
  function save(mode) {
    if (mode === "allow" && privacySignal()) return;
    decidedHere = true;
    deniedHere = mode === "deny";
    try {
      const record = JSON.stringify({ mode, time: Date.now() });
      localStorage.setItem(preference, record);
      if (liveConsent && mode === "deny") localStorage.setItem(legacyPreference, record);
    }
    catch {
      deniedHere = true;
      try { localStorage.removeItem(preference); } catch {}
    }
    refresh();
  }
  buttons[0].addEventListener("click", event => { if (event.isTrusted) save("allow"); });
  buttons[1].addEventListener("click", event => { if (event.isTrusted) save("deny"); });
  window.addEventListener("storage", event => { if (event.key === preference || event.key === legacyPreference || event.key === null) refresh(); });
  window.addEventListener("pageshow", refresh);
  document.addEventListener("click", event => {
    if (!event.isTrusted || event.defaultPrevented || file && file !== "index.html") return;
    const link = event.target?.closest?.("a[data-sk-umami-trial]");
    if (link?.href === "https://app.superkasa.cz/") report("klik-vyzkouset-zdarma");
  });
  refresh();
})();
