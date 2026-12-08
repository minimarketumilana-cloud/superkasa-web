// Stránka „Příslušenství k pokladně“ – nabídka vybavení, které SuperKasa podporuje, a nezávazná poptávka e-mailem.
// Texty a nabídka jsou v periferie-texty.mjs. Košík a sestavení e-mailu obsluhuje js/prislusenstvi.js (bez serveru:
// poptávka se pošle z e-mailu zákazníka přes mailto, web nic neukládá kromě obsahu poptávky v tomto prohlížeči).
// Bez JavaScriptu jsou vidět karty, odkaz na e-mail a telefon; tlačítka košíku a formulář jsou skryté (hidden).
// Spuštění na klíč (placená služba) je v ceníku a na stránce EET 2.0 (pages2.mjs klicSection), ne v tomto košíku.
import { CONTACT_EMAIL, faqLd, faqSection, icon } from "./parts.mjs";
import { PERIFERIE, PERIFERIE_FILE, PRODUKTY, SESTAVY } from "./periferie-texty.mjs";
import { teyaBox } from "./terminal-texty.mjs";

export const PHONE = "+420608886882";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
export const withEmail = (s) => s.replace(/\{email\}/g, `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`);

/** Cena: číslo v Kč včetně DPH (cs/vi „3 490 Kč“, en „CZK 3,490“), null = na dotaz. `t.priceFrom` = „od“ před cenou. */
const priceText = (lang, t, price, from = false) => {
  if (price == null) return `<span class="pp-price pp-ask">${t.askPrice}</span>`;
  const n = new Intl.NumberFormat(lang === "en" ? "en-GB" : "cs-CZ").format(price).replace(/\s/g, "&nbsp;");
  return `<span class="pp-price">${from && t.priceFrom ? `${t.priceFrom} ` : ""}<b>${lang === "en" ? `CZK&nbsp;${n}` : `${n}&nbsp;Kč`}</b> <small>${t.priceNote}</small></span>`;
};

/** Karta položky s tlačítkem do poptávky. `p.text[lang]` = { name, sub, points, fit }, volitelně `p.from` (cena „od“). */
export const itemCard = (c, t, p) => {
  const x = p.text[c.lang];
  const label = p.model ? `${x.name} – ${p.model}` : x.name;
  const media = p.img
    ? `<div class="pp-media pp-photo"><img src="${c.up}${p.img}" alt="${esc(label)}" width="320" height="240" loading="lazy"></div>`
    : `<div class="pp-media">${icon(p.icon)}</div>`;
  return `<article class="pp-item" id="p-${p.id}" data-id="${p.id}" data-name="${esc(label)}">
        ${media}
        <h3>${x.name}</h3>${p.model ? `
        <p class="pp-model">${t.modelLabel}: <b>${p.model}</b></p>` : ""}
        <p class="pp-sub">${x.sub}</p>
        <ul class="checks pp-points">
          ${x.points.map((s) => `<li>${s}</li>`).join("\n          ")}
        </ul>
        <p class="pp-fit"><span>${t.fitLabel}</span> ${x.fit}</p>
        <div class="pp-foot">
          ${priceText(c.lang, t, p.price, p.from)}
          <button class="btn btn-primary pp-add" type="button" hidden>${t.add}</button>
          <div class="pp-qty" role="group" aria-label="${esc(t.inCart + ": " + x.name)}" hidden>
            <button type="button" class="pp-less" aria-label="${esc(t.qtyLess)}">−</button>
            <output aria-live="polite">1</output>
            <button type="button" class="pp-more" aria-label="${esc(t.qtyMore)}">+</button>
          </div>
        </div>
      </article>`;
};

/** Řetězce pro skript (JSON blok se nespouští, CSP ho proto nepotřebuje povolit). `key` = vlastní košík stránky. */
const scriptStrings = (t, key) =>
  JSON.stringify({
    key, email: CONTACT_EMAIL, pcs: t.pcs, remove: t.remove, empty: t.cartEmpty, subject: t.mailSubject, intro: t.mailIntro,
    contact: t.mailContact, fName: t.fName, fEmail: t.fEmail, fPhone: t.fPhone, fCompany: t.fCompany.replace(/\s*\(.*\)$/, ""),
    fCity: t.fCity.replace(/\s*\(.*\)$/, ""), fDevice: t.fDevice, fNote: t.fNote.replace(/\s*\(.*\)$/, ""),
    copied: t.copied.replace(/\{email\}/g, CONTACT_EMAIL), sent: t.sent.replace(/\{email\}/g, CONTACT_EMAIL),
    errRequired: t.errRequired, errEmail: t.errEmail, errEmpty: t.errEmpty,
  }).replace(/</g, "\\u003c");

/** Poptávka (košík + formulář) a plovoucí počítadlo. `t` musí mít texty formuláře jako PERIFERIE[lang]. */
export const poptavkaSection = (t, key, own = "") => `
<section class="section alt" id="poptavka" aria-labelledby="pp-cart-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="pp-cart-title">${t.cartTitle}</h2>
      <p>${withEmail(t.cartLead)}</p>
    </div>
    <noscript><p class="note">${withEmail(t.noscript)} <a href="tel:${PHONE}">+420&nbsp;608&nbsp;886&nbsp;882</a></p></noscript>
    <div class="pp-cart" hidden>
      <div class="card pp-list">
        <ul class="pp-lines"></ul>
        <p class="pp-empty">${t.cartEmpty}</p>
      </div>
      <form class="card pp-form" novalidate>
        <label>${t.fName}<input name="name" autocomplete="name" maxlength="120" required></label>
        <label>${t.fEmail}<input type="email" name="email" autocomplete="email" maxlength="120" required></label>
        <label>${t.fPhone}<input type="tel" name="phone" autocomplete="tel" maxlength="40"></label>
        <label>${t.fCompany}<input name="company" autocomplete="organization" maxlength="120"></label>
        <label>${t.fCity}<input name="city" autocomplete="address-level2" maxlength="160"></label>
        <label>${t.fDevice}<select name="device">
          ${t.devices.map((d) => `<option>${d}</option>`).join("\n          ")}
        </select></label>
        <label>${t.fNote}<textarea name="note" rows="4" maxlength="1500"></textarea></label>
        <p class="pp-err" role="alert" hidden></p>
        <button class="btn btn-primary" type="submit">${t.send}</button>
        <button class="btn btn-ghost pp-copy" type="button">${t.copy}</button>
        <p class="pp-status" role="status" hidden></p>
        <p class="small"><a href="tel:${PHONE}">${t.callUs}: +420&nbsp;608&nbsp;886&nbsp;882</a></p>
      </form>
    </div>${own ? `
    <div class="note">
      <p>${own}</p>
    </div>` : ""}
  </div>
</section>`;

/** Konec poptávkové stránky: plovoucí počítadlo a texty pro skript. */
export const poptavkaEnd = (t, key) => `
<a class="pp-pill" href="#poptavka" hidden>${t.pill} <b>0</b></a>
<script type="application/json" id="pp-i18n">${scriptStrings(t, key)}</script>`;

export const periferie = (c) => {
  const t = PERIFERIE[c.lang];
  return {
    file: PERIFERIE_FILE,
    current: PERIFERIE_FILE,
    title: t.title,
    desc: t.desc,
    scripts: ["js/prislusenstvi.js?v=2"],
    jsonld: faqLd(t.faq),
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    <ul class="chips u-mt-22">
      ${t.chips.map((s) => `<li>${s}</li>`).join("\n      ")}
    </ul>
  </div>
</section>

<section class="section u-pt-32" id="sestavy" aria-labelledby="pp-set-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="pp-set-title">${t.setsTitle}</h2>
      <p>${t.setsLead}</p>
    </div>
    <div class="pp-grid">
      ${SESTAVY.map((p) => itemCard(c, t, p)).join("\n      ")}
    </div>
  </div>
</section>

<section class="section u-pt-32" aria-labelledby="pp-grid-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="pp-grid-title">${t.gridTitle}</h2>
      <p>${t.gridLead}</p>
    </div>
    <div class="pp-grid">
      ${PRODUKTY.map((p) => itemCard(c, t, p)).join("\n      ")}
    </div>
    <div class="pp-teya">
      <h3>${t.teyaTitle}</h3>
      <p>${t.teyaText}</p>
      ${teyaBox(c.lang, "teya-wide")}
    </div>
  </div>
</section>
${poptavkaSection(t, "sk-poptavka-v1", `<strong>${t.ownTitle}</strong> ${t.own}`)}
${faqSection(t.faqTitle, t.faq)}
${poptavkaEnd(t, "sk-poptavka-v1")}`,
  };
};
