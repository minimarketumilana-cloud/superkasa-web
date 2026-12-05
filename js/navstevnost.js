/* Načte se výhradně z povolených veřejných stránek po zapnutí ve zdrojích webu. */
(() => {
  "use strict";
  const token = document.currentScript?.dataset.siteToken;
  // Neměříme lokální náhledy, URL s parametry ani URL s fragmentem.
  if (!token || !["superkasa.cz", "www.superkasa.cz"].includes(location.hostname) ||
      location.protocol !== "https:" || location.search || location.hash ||
      navigator.globalPrivacyControl === true || navigator.doNotTrack === "1") return;
  const beacon = document.createElement("script");
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.referrerPolicy = "no-referrer";
  beacon.dataset.cfBeacon = JSON.stringify({ token, spa: false });
  document.head.append(beacon);
})();
