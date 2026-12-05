// Stránka „Platební terminál“ – nabídka terminálu i pro obchody bez SuperKasy. Texty jsou v terminal-texty.mjs.
import { CONTACT_EMAIL, card, faqLd, faqSection, icon } from "./parts.mjs";
import { TERMINAL } from "./terminal-texty.mjs";

export const TERMINAL_FILE = "platebni-terminal.html";
export const TERMINAL_INQUIRY = TERMINAL_FILE + "#poptavka";

/** Nabídka fyzického terminálu: nezaměňovat s platební bránou pro e-shop. */
export const terminalOffer = (c) => {
  const t = TERMINAL[c.lang];
  return `<section class="terminal-offer" aria-label="${t.offerTitle}">
      ${icon("wallet", "gold")}
      <div class="terminal-offer-copy"><h2>${t.offerTitle}</h2><p>${t.offerText}</p></div>
      <a class="btn btn-primary" href="${TERMINAL_INQUIRY}">${t.inquiry}</a>
    </section>`;
};

export const terminal = (c) => {
  const t = TERMINAL[c.lang];
  return {
    file: TERMINAL_FILE,
    current: TERMINAL_FILE,
    title: `${t.title} – SuperKasa`,
    desc: t.desc,
    jsonld: faqLd(t.faq),
    body: `
<section class="page-head">
  <div class="wrap">
    <h1>${t.h1}</h1>
    <p class="lead">${t.lead}</p>
    <div class="actions">
      <a class="btn btn-primary" href="#poptavka">${t.inquiry}</a>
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
<section class="section dark cta terminal-inquiry" id="poptavka" aria-labelledby="terminal-inquiry-title">
  <div class="wrap">
    <h2 id="terminal-inquiry-title">${t.ctaTitle}</h2>
    <p>${t.ctaText}</p>
    <div class="actions">
      ${CONTACT_EMAIL ? `<a class="btn btn-gold" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}">${t.mail} (${CONTACT_EMAIL})</a>` : ""}
      <a class="btn ${CONTACT_EMAIL ? "btn-light" : "btn-gold"}" href="tel:+420608886882">${c.T.common.callPhone}</a>
    </div>
  </div>
</section>`,
  };
};
