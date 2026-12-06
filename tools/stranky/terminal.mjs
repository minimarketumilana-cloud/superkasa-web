// Stránka „Platební terminál“ – nabídka terminálu i pro obchody bez SuperKasy. Texty jsou v terminal-texty.mjs.
import { CONTACT_EMAIL, card, faqLd, faqSection } from "./parts.mjs";
import { TEYA, TERMINAL } from "./terminal-texty.mjs";

export const TERMINAL_FILE = "platebni-terminal.html";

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
    <p class="terminal-rate"><span class="terminal-rate-num"><small>${TEYA[c.lang].rateLabel}</small> ${TEYA[c.lang].rate}</span><span class="terminal-rate-note">${TEYA[c.lang].note}</span></p>
    <p class="terminal-reach">${t.reach}</p>
    <div class="actions">
      <a class="btn btn-primary" href="tel:+420608886882">${c.T.common.callPhone}</a>${CONTACT_EMAIL ? `
      <a class="btn btn-ghost" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}">${t.mail}</a>` : ""}
      <a class="btn btn-ghost" href="kontakt.html" data-sk-chat-open>${t.chat}</a>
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
    <p class="cta-reach">${t.reach}</p>
    <div class="actions">
      <a class="btn btn-gold" href="tel:+420608886882">${c.T.common.callPhone}</a>${CONTACT_EMAIL ? `
      <a class="btn btn-light" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}">${t.mail}</a>` : ""}
      <a class="btn btn-light" href="kontakt.html" data-sk-chat-open>${t.chat}</a>
    </div>
  </div>
</section>`,
  };
};
