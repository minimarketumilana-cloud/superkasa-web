// Ceník, EET 2.0, Jak začít, Přihlášení a Kontakt. Texty jsou ve slovníku c.T.<stránka> (tools/stranky/texty/<jazyk>.mjs).
import { CONTACT_EMAIL, DEMO_URL, LOGIN_LIVE, ORG, ORG_ID, PROVIDER, REGISTER_URL, SITE, card, googleSignupBtn, cta, faqLd, faqSection, icon, plain, software } from "./parts.mjs";
import { pageUrl } from "./i18n.mjs";
import { FEATURE_ORDER } from "./obory.mjs";
import { teyaBox } from "./terminal-texty.mjs";
import { PERIFERIE } from "./periferie-texty.mjs";
import { ZVEREJNIT_PRISLUSENSTVI } from "./zverejneni.mjs";

/** Počet ikon musí sedět s počtem karet v textech – jinak by se karta potichu nevykreslila. */
const cards = (icons, texts) => {
  if (icons.length !== texts.length) throw new Error(`cards: ${icons.length} ikon, ale ${texts.length} karet (${texts.map((x) => x[0]).join(" | ")})`);
  return icons.map((ic, i) => card(ic, texts[i][0], texts[i][1])).join("\n      ");
};
const PLAN_KEYS = ["obchod", "gastro", "sluzby"];

/**
 * Spuštění na klíč do EET 2.0 (majitel 7. 12. 2026; na dálku zdarma od 10. 12. 2026), osobně 1 990 Kč. Nabídka
 * a krátký objednávkový formulář – odešle se do SuperKasa Cloud (/api/cloud/setup-request, js/site.js), dodavatel
 * dostane e-mail a zavolá. Stejná sekce je na ceníku i na stránce EET 2.0 (id „na-klic“).
 */
export const klicSection = (c, cls = "section") => {
  const k = c.T.common.klic;
  const f = k.form;
  const variants = ["remote", "onsite"];
  return `
<section class="${cls} klic" id="na-klic">
  <div class="wrap">
    <div class="klic-grid">
      <div class="klic-info">
        <span class="klic-eyebrow">${k.eyebrow}</span>
        <h2>${k.title}</h2>
        <p class="klic-lead">${k.lead}</p>
        <ul class="checks">
          ${k.items.map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
        <div class="klic-options">
          ${k.options.map(([name, price, note], i) => `<div class="klic-opt"><h3>${name}</h3><div class="klic-price">${price}</div><p class="klic-per">${i === 0 && k.perFree ? k.perFree : k.per}</p><p class="small">${note}</p></div>`).join("\n          ")}
        </div>
        <p class="small">${k.when}</p>
        <p class="small">${k.free}</p>
      </div>
      <form class="card klic-form" data-setup-form data-api="https://app.superkasa.cz" data-done="${f.done}" data-error="${f.error}" data-sending="${f.sending}" novalidate>
        <h3>${f.title}</h3>
        <fieldset class="klic-variant">
          <legend>${f.variant}</legend>
          ${variants.map((v, i) => `<label class="klic-radio"><input type="radio" name="variant" value="${v}"${i === 0 ? " checked" : ""}><span>${k.options[i][0]} · ${k.options[i][1]}</span></label>`).join("\n          ")}
        </fieldset>
        <label>${f.name}<input name="name" required maxlength="120" autocomplete="organization"></label>
        <div class="klic-row">
          <label>${f.phone}<input name="phone" type="tel" required maxlength="40" autocomplete="tel" inputmode="tel"></label>
          <label>${f.ico}<input name="ico" maxlength="12" inputmode="numeric"></label>
        </div>
        <label>${f.email}<input name="email" type="email" maxlength="120" autocomplete="email"></label>
        <label>${f.note}<textarea name="note" rows="3" maxlength="800" placeholder="${f.notePh}"></textarea></label>
        <input class="hp-field" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn btn-gold" type="submit">${f.submit}</button>
        <p class="klic-status" role="status" hidden></p>
        <p class="small muted">${f.pay}</p>
        <p class="small muted">${f.privacy}</p>
        <p class="small">${k.inTill}</p>
      </form>
    </div>
  </div>
</section>`;
};

export const cenik = (c) => {
  const t = c.T.cenik;
  const b = c.T.common.bundle;
  const { ADDONS, FEATURES, KINDS, OBORY, TARIFFS } = c.D;
  const kindNames = Object.fromEntries(KINDS);
  const k = t.komplet;
  // SuperKasa Komplet (majitel 7. 12. 2026): pronájem se všemi 5 doplňky za 199 Kč – srovnání s cenou doplňků jednotlivě.
  // Komplet zrušen 11. 12. 2026 (všechny funkce v ceně tarifu): bez textů komplet se karta nevykreslí.
  const kompletCard = !k ? "" : `
    <article class="komplet" id="komplet">
      <span class="pay-badge">${k.badge}</span>
      <div class="komplet-main">
        <h3>${k.name}</h3>
        <div class="pay-price">${k.price}<small>${k.per}</small></div>
        <p class="komplet-year">${k.year}</p>
        <p class="komplet-lead">${k.lead}</p>
        ${LOGIN_LIVE ? `<a class="btn btn-gold pay-btn" href="${REGISTER_URL}">${k.cta}</a>` : ""}
        <p class="komplet-note">${k.note}</p>
      </div>
      <div class="komplet-compare">
        <table>
          <tbody>
            ${ADDONS.map((a) => `<tr><th scope="row">${a.name}</th><td>${t.addonPrice(a.priceMonth).replace(/<small>.*<\/small>/, "")}</td></tr>`).join("\n            ")}
          </tbody>
          <tfoot>
            <tr class="komplet-single"><th scope="row">${k.single}</th><td><s>${k.singleSum}</s> ${k.perMonth}</td></tr>
            <tr class="komplet-in"><th scope="row">${k.inKomplet}</th><td><strong>${k.kompletSum}</strong> ${k.perMonth}</td></tr>
          </tfoot>
        </table>
      </div>
    </article>`;

  const addonCard = (a) => `
      <article class="card plan">
        ${icon(a.icon, a.key === "loyalty" || a.key === "recipes" ? "gold" : "")}
        <h3>${a.name}</h3>
        <p class="who">${a.desc}</p>
        <div class="p">${t.addonPrice(a.priceMonth)}</div>
        <div class="py">${t.addonYear(a.priceYear)}</div>
        <p class="plan-obory">${t.addonKinds} ${a.kinds.map((k) => kindNames[k]).join(", ")}</p>
      </article>`;

  const plan = (key) => {
    const tar = TARIFFS[key];
    const all = tar.features.length === FEATURE_ORDER.length;
    const obory = OBORY.filter((o) => o.tariff === key);
    return `
      <article class="card plan${all ? " feat" : ""}">
        ${all ? `<span class="badge">${t.planAllBadge}</span>` : ""}
        <h3>${tar.name}</h3>
        <p class="who">${t.planText[key]}</p>
        <div class="p">${t.planPrice}</div>
        <div class="py">${t.planYear}</div>
        ${LOGIN_LIVE ? `<a class="btn ${all ? "btn-gold" : "btn-ghost"} plan-btn" href="${REGISTER_URL}">${c.T.common.registerBtn}</a>` : ""}
        <ul class="checks">
          ${[...t.planBase, ...tar.features.map((f) => FEATURES[f][0]), ...(key === "gastro" ? [t.planExtraGastro] : [])].map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
        <p class="plan-obory">${t.planObory} ${obory.map((o) => `<a href="${o.file}">${o.card}</a>`).join(", ")}</p>
      </article>`;
  };

  const yes = `<td class="y">✓<span class="sr"> ${t.yes}</span></td>`;
  const no = `<td class="n">–<span class="sr"> ${t.no}</span></td>`;
  const table = `
<div class="table-wrap">
  <table>
    <caption class="small">${t.tableCaption}</caption>
    <thead><tr><th scope="col">${t.tableFeature}</th>${PLAN_KEYS.map((k) => `<th scope="col">${TARIFFS[k].name}</th>`).join("")}</tr></thead>
    <tbody>
      <tr><th scope="row">${t.tableBase}</th>${PLAN_KEYS.map(() => yes).join("")}</tr>
      ${FEATURE_ORDER.map((f) => `<tr><th scope="row">${FEATURES[f][0]}</th>${PLAN_KEYS.map((k) => (TARIFFS[k].features.includes(f) ? yes : no)).join("")}</tr>`).join("\n      ")}
    </tbody>
  </table>
</div>`;

  return {
    file: "cenik.html",
    current: "cenik.html",
    title: t.title,
    desc: t.desc,
    jsonld: {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: plain(q), acceptedAnswer: { "@type": "Answer", text: plain(a) } })) },
        software(c),
      ],
    },
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <h2 class="pay-title">${t.pay.title}</h2>
    <p class="pay-lead">${t.pay.lead}</p>
    <div class="pay-grid">
      ${t.pay.cards.map((p, i) => `
      <article class="pay-card${i === 1 ? " pay-best" : ""}">
        ${p.badge ? `<span class="pay-badge">${p.badge}</span>` : ""}
        <h3>${p.name}</h3>
        <div class="pay-price">${p.price}<small>${p.per}</small></div>
        <p class="pay-note">${p.note}</p>
        ${LOGIN_LIVE ? `<a class="btn ${i === 1 ? "btn-gold" : "btn-ghost"} pay-btn" href="${REGISTER_URL}">${p.cta}</a>` : ""}
        <ul class="checks">
          ${p.items.map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
      </article>`).join("")}
    </div>
    ${kompletCard}
    <p class="pay-foot">${t.pay.foot}${LOGIN_LIVE ? ` <a href="${DEMO_URL}">${c.T.common.demoBtn}</a>` : ""}</p>
    ${teyaBox(c.lang, "teya-wide")}

    <div class="card pay-every">
      <h2>${t.everyTitle}</h2>
      <ul class="checks">
        ${t.every.map((x) => `<li>${x}</li>`).join("\n        ")}
      </ul>
    </div>

    <h2>${t.tariffsTitle}</h2>
    <div class="grid grid-3">
      ${PLAN_KEYS.map(plan).join("")}
    </div>
    <div class="card plan-unsure">
      <div><h3>${t.unsure[0]}</h3><p>${t.unsure[1]}</p></div>
      <a class="btn btn-ghost" href="tel:+420608886882">+420&nbsp;608&nbsp;886&nbsp;882</a>
    </div>
  </div>
</section>

<section class="section alt" id="doplnky">
  <div class="wrap">
    <div class="section-head">
      <h2>${t.addonsTitle}</h2>
      <p>${t.addonsLead}</p>
    </div>
    <div class="grid grid-3">
      ${ADDONS.map(addonCard).join("")}
      <article class="card plan u-bg-cream">
        ${icon("clock")}
        <h3>${t.trialAddons[0]}</h3>
        <p class="who">${t.trialAddons[1]}</p>
        <p class="plan-obory">${t.trialAddons[2]}</p>
      </article>
    </div>
    <p class="small mt-1">${t.addonsNote}</p>
    <p class="small">${(ZVEREJNIT_PRISLUSENSTVI ? t.services : t.services.slice(1)).join(" ")}</p>
  </div>
</section>
${klicSection(c)}

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>${t.compareTitle}</h2>
      <p>${t.compareLead}</p>
    </div>
    ${table}
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>${t.rentTitle}</h2></div>
    <div class="grid grid-2">
      <article class="card">
        ${icon("calendar")}
        <h3>${t.rent[0]}</h3>
        <p>${t.rent[1]}</p>
      </article>
      <article class="card">
        ${icon("shield", "gold")}
        <h3>${t.purchase[0]}</h3>
        <p>${t.purchase[1]}</p>
        <p class="small">${t.purchase[2]}</p>
      </article>
      <article class="card">
        ${icon("clock")}
        <h3>${t.renew[0]}</h3>
        <p>${t.renew[1]}</p>
      </article>
      <article class="card">
        ${icon("shield")}
        <h3>${t.buy[0]}</h3>
        <p>${t.buy[1]}</p>
      </article>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head">
      <h2>${b.title}</h2>
      <p>${b.lead}</p>
    </div>
    <div class="grid grid-2">
      ${cards(["bag", "wallet"], b.cards)}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="grid grid-3">
      <article class="card">
        ${icon("clock")}
        <h3>${t.trial[0]}</h3>
        <p>${t.trial[1]}</p>
        <p>${t.trial[2]}</p>
        <div class="actions u-mt-8">${LOGIN_LIVE ? `<a class="btn btn-gold" href="${REGISTER_URL}">${c.T.common.registerBtn}</a>` : ""}<a class="btn btn-ghost" href="jak-zacit.html">${c.T.login.pcBtn}</a></div>
      </article>
      <article class="card" id="zaruka">
        ${icon("undo")}
        <h3>${t.guarantee[0]}</h3>
        <p>${t.guarantee[1]}</p>
        <p class="small">${t.guarantee[2]}</p>
      </article>
      <article class="card">
        ${icon("shield")}
        <h3>${t.ends[0]}</h3>
        <p>${t.ends[1]}</p>
      </article>
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap faq">
    <div class="section-head"><h2>${t.faqTitle}</h2></div>
    ${t.faq.map(([q, a]) => `<details>
      <summary>${q}</summary>
      <div><p>${a}</p></div>
    </details>`).join("\n    ")}
  </div>
</section>
${cta(c, t.cta[0], t.cta[1], { pricing: false })}`,
  };
};

export const eet = (c) => {
  const t = c.T.eet;
  return {
    file: "eet.html",
    current: "eet.html",
    title: t.title,
    desc: t.desc,
    jsonld: { "@context": "https://schema.org", "@graph": [faqLd(t.faq)] },
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <div class="note warn">
      <p>${t.warn}</p>
    </div>
  </div>
</section>

<section class="section u-pt-0">
  <div class="wrap">
    <div class="section-head">
      <h2>${t.datesTitle}</h2>
      <p>${t.datesLead}</p>
    </div>
    <!-- Termíny z harmonogramu Finanční správy: datum, stav (hotovo / plánováno), co se děje a co s tím udělat. -->
    <div class="grid grid-3">
      ${t.dates.map(([date, status, title, text]) => `<article class="card"><span class="badge">${status}</span><h3>${date}</h3><p><strong>${title}</strong></p><p>${text}</p></article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section alt" id="moje-eet">
  <div class="wrap">
    <div class="section-head">
      <h2>${t.vsTitle}</h2>
      <p>${t.vsLead}</p>
    </div>
    <div class="grid grid-2">
      ${[t.vsFree, t.vsPos].map(([title, items]) => `<article class="card"><h3>${title}</h3><ul class="checks">${items.map((x) => `<li>${x}</li>`).join("")}</ul></article>`).join("\n      ")}
    </div>
    <p class="small mt-1">${t.vsNote}</p>
  </div>
</section>

<section class="section">
  <div class="wrap">
    <div class="section-head"><h2>${t.doesTitle}</h2></div>
    <div class="grid grid-2">
      ${cards(["eet", "refresh", "monitor", "qr", "shield", "calendar"], t.does)}
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="grid grid-2">
      <div>
        <h2>${t.modesTitle}</h2>
        <ul class="checks">
          ${t.modes.map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
      </div>
      <div>
        <h2>${t.youTitle}</h2>
        <ol class="steps">
          ${t.you.map(([s, txt]) => `<li><strong>${s}</strong>${txt}</li>`).join("\n          ")}
        </ol>
        <p class="small mt-1">${t.youNote}</p>
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap prose">
    <h2 class="mt-0">${t.limitsTitle}</h2>
    ${t.limits.map((x) => `<p>${x}</p>`).join("\n    ")}
  </div>
</section>
${klicSection(c, "section alt")}
${faqSection(c.T.cenik.faqTitle, t.faq, "section")}
${cta(c, t.cta[0], t.cta[1])}`,
  };
};

/** Jak začít (dřív „Ke stažení“ na adrese ke-stazeni.html – ta teď jen přesměrovává sem, viz sestavit.mjs). */
export const stazeni = (c) => {
  const t = c.T.stazeni;
  return {
    file: "jak-zacit.html",
    current: "jak-zacit.html",
    title: t.title,
    desc: t.desc,
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <ol class="steps">
      ${c.T.index.steps.map(([s, txt]) => `<li><strong>${s}</strong>${txt}</li>`).join("\n      ")}
    </ol>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="grid grid-2">
      <article class="card">
        ${icon("monitor")}
        <h2>${t.appTitle}</h2>
        <p>${t.appMeta}</p>
        <div class="actions u-mt-12">
          <a class="btn btn-gold" href="${REGISTER_URL}">${t.download}</a>
          <a class="btn btn-ghost" href="tel:+420608886882">${c.T.common.call}</a>
        </div>
      </article>
      <article class="card">
        ${icon("refresh", "gold")}
        <h2>${t.doesTitle}</h2>
        <ul class="checks">
          ${t.does.map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
      </article>
    </div>
  </div>
</section>

<section class="section" id="vybaveni">
  <div class="wrap">
    <div class="section-head"><h2>${t.needTitle}</h2></div>
    <div class="grid grid-3">
      ${cards(["monitor", "printer", "scan", "eet", "scale", "shield"], t.need)}
    </div>
    ${ZVEREJNIT_PRISLUSENSTVI ? `<div class="actions"><a class="btn btn-ghost" href="prislusenstvi.html">${PERIFERIE[c.lang].fromStart}</a></div>` : ""}
  </div>
</section>
${cta(c, t.cta[0], t.cta[1])}`,
  };
};

/**
 * Přihlášení do pokladny: e-mail a heslo majitele se pošlou na app.superkasa.cz (SuperKasa Cloud), ten najde obchod
 * a pošle prohlížeč do jeho pokladny (zařízení se samo spáruje). Formulář obsluhuje js/site.js; když server
 * neodpovídá (chyba spojení nebo 6 s bez odpovědi), ukáže upozornění (login.offline) – ve výchozím stavu je skryté. Vedle je karta o dalších zařízeních a prodavačích.
 */
export const prihlaseni = (c) => {
  const t = c.T.login;
  return {
    file: "prihlaseni.html",
    current: "prihlaseni.html",
    title: t.title,
    desc: t.desc,
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <div class="grid grid-2">
      <form class="card login-form" id="login-form" action="https://app.superkasa.cz/#prihlaseni" method="post" novalidate data-api="https://app.superkasa.cz" data-busy="${t.busy}" data-choose="${t.choose}" data-error="${t.error}" data-offline="${t.offline}">
        <h2>${t.h1}</h2>
        <!-- Přihlášení přes Google: skript tlačítko ukáže, jen když ho SuperKasa Cloud nabízí (/api/cloud/oauth/providers). -->
        <div class="login-oauth" hidden>
          <a class="btn btn-oauth" data-p="google" href="https://app.superkasa.cz/api/cloud/oauth/google/start" hidden><img src="${c.up}img/google-g.svg" alt="" width="18" height="18">${t.google}</a>
          <p class="small login-oauth-or">${t.orEmail}</p>
        </div>
        <!-- Upozornění na nedostupný server je ve výchozím stavu skryté: skript ho ukáže až po skutečném selhání. Heslo nikdy v adrese (POST). -->
        <p class="cloud-soon" id="login-note" role="status" hidden></p>
        <noscript><p class="cloud-soon">${t.noscript}</p></noscript>
        <label>${t.email}<input type="email" name="email" autocomplete="username" maxlength="120" required></label>
        <label>${t.password}<input type="password" name="password" autocomplete="current-password" maxlength="200" required></label>
        <p class="login-err" role="alert" hidden></p>
        <button class="btn btn-primary" type="submit">${t.submit}</button>
        <div class="login-shops" hidden></div>
        <p class="small">${t.forgot}</p>
        <a class="btn btn-gold login-register" href="${REGISTER_URL}">${t.register}</a>
        ${googleSignupBtn(c)}
      </form>
      <article class="card">
        ${icon("monitor")}
        <h2>${t.pcTitle}</h2>
        <p>${t.pcText}</p>
        <p>${t.accText}</p>
        <div class="actions u-mt-8"><a class="btn btn-ghost" href="jak-zacit.html">${t.pcBtn}</a></div>
      </article>
    </div>
  </div>
</section>`,
  };
};

export const kontakt = (c) => {
  const t = c.T.kontakt;
  return {
    file: "kontakt.html",
    current: "kontakt.html",
    title: t.title,
    desc: t.desc,
    jsonld: { "@context": "https://schema.org", "@type": "ContactPage", url: pageUrl(c.lang, "kontakt.html"), mainEntity: { "@id": ORG_ID } },
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <div class="grid grid-2">
      <article class="card">
        ${icon("touch")}
        <h2>${t.phone}</h2>
        <p><a class="contact-big" href="tel:+420608886882">+420&nbsp;608&nbsp;886&nbsp;882</a></p>${CONTACT_EMAIL ? `
        <p><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></p>` : ""}
        <div class="actions u-mt-8"><a class="btn btn-primary" href="tel:+420608886882">${c.T.common.call}</a></div>
        <ul class="checks u-mt-22">
          ${t.helpItems.map((x) => `<li>${x}</li>`).join("\n          ")}
        </ul>
        <p class="mt-1"><a href="navod-krok-za-krokem.html">${t.guidesLink}</a> · <a href="jak-zacit.html">${t.startLink}</a></p>
      </article>
      <article class="card">
        ${icon("home", "gold")}
        <h2>${t.makerTitle}</h2>
        <!-- Identifikace podle § 435 občanského zákoníku; e-mail jen když je doplněný (CONTACT_EMAIL v parts.mjs). -->
        <dl class="dl">
          <dt>${t.labels[0]}</dt><dd>${PROVIDER.name}</dd>
          <dt>${t.labels[1]}</dt><dd>${PROVIDER.ico}</dd>
          <dt>${t.labels[2]}</dt><dd>${PROVIDER.street}<br>${PROVIDER.city}</dd>
          <dt>${t.labels[3]}</dt><dd>${t.register}</dd>
          <dt>${t.labels[4]}</dt><dd>${t.vat}</dd>${CONTACT_EMAIL ? `
          <dt>${t.labels[5]}</dt><dd><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></dd>` : ""}
          <dt>${t.labels[6]}</dt><dd>superkasa.cz</dd>
        </dl>
      </article>
    </div>
  </div>
</section>
<section class="section alt">
  <div class="wrap">
    <h2>${t.entityTitle}</h2>
    <p class="lead-sm">${c.T.index.ldDesc}</p>
    <div class="actions">
      <a class="btn btn-ghost" href="funkce.html">${c.T.common.nav[2]}</a>
      <a class="btn btn-ghost" href="cenik.html">${c.T.common.nav[3]}</a>
      <a class="btn btn-ghost" href="navody.html">${c.T.common.nav[5]}</a>
    </div>
  </div>
</section>`,
  };
};
