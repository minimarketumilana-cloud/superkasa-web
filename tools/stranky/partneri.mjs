// Stránka „Partnerský program“ – doporučení SuperKasy (účetní, komunity, prodejci hardwaru) za podíl z plateb.
// Odkaz partnera využívá sledování zdroje registrace, které kasa už má: app.superkasa.cz/?zdroj=partner-… se uloží
// k obchodu a admin.superkasa.cz ho ukazuje ve sloupci Zdroj (public/js/cloud.js a src/services/cloud.ts signupSource).
// Výplaty vede majitel ručně. Texty jsou v partneri-texty.mjs.
import { CONTACT_EMAIL, card, faqLd, faqSection } from "./parts.mjs";
import { PARTNERI, PARTNERI_FILE } from "./partneri-texty.mjs";

const LINK = "https://app.superkasa.cz/?zdroj=partner-";

export const partneri = (c) => {
  const t = PARTNERI[c.lang];
  const mailBtn = (cls) => (CONTACT_EMAIL ? `
      <a class="btn ${cls}" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}">${t.mail}</a>` : "");
  return {
    file: PARTNERI_FILE,
    current: PARTNERI_FILE,
    title: t.title,
    desc: t.desc,
    jsonld: faqLd(t.faq),
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    <div class="actions">${mailBtn("btn-primary")}
      <a class="btn btn-ghost" href="tel:+420608886882">${t.call}: +420&nbsp;608&nbsp;886&nbsp;882</a>
    </div>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <div class="grid grid-3">
      ${t.cards.map(([ic, title, text], i) => card(ic, title, text, i === 1 ? "gold" : "")).join("\n      ")}
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>${t.stepsTitle}</h2></div>
    <ol class="steps">
      ${t.steps.map(([title, text]) => `<li><strong>${title}</strong>${text}</li>`).join("\n      ")}
    </ol>
    <div class="note">
      <p><strong>${t.noteTitle}.</strong> ${t.note}</p>
    </div>
  </div>
</section>
${faqSection(t.faqTitle, t.faq)}
<section class="section dark cta">
  <div class="wrap">
    <h2>${t.ctaTitle}</h2>
    <p>${t.ctaText}</p>
    <div class="actions">${mailBtn("btn-gold")}
      <a class="btn btn-light" href="tel:+420608886882">${t.call}</a>
    </div>
  </div>
</section>`,
  };
};

/** Pro dokumentaci: tvar odkazu partnera. */
export const partnerLink = (code) => `${LINK}${code}`;
