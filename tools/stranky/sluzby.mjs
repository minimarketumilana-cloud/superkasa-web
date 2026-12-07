// Stránka „Spuštění na klíč“ – placené nastavení kasy za zákazníka. Texty a nabídka jsou v sluzby-texty.mjs,
// karty a objednávka e-mailem stejné jako na Příslušenství (periferie.mjs, js/prislusenstvi.js) s vlastním košíkem.
import { faqLd, faqSection } from "./parts.mjs";
import { PERIFERIE } from "./periferie-texty.mjs";
import { itemCard, poptavkaEnd, poptavkaSection } from "./periferie.mjs";
import { SLUZBY, SLUZBY_FILE, SLUZBY_POLOZKY } from "./sluzby-texty.mjs";

const KEY = "sk-sluzby-v1";

export const sluzby = (c) => {
  // Texty formuláře (jméno, e-mail, chyby…) jsou společné s Příslušenstvím, stránka přepíše jen svoje.
  const t = { ...PERIFERIE[c.lang], ...SLUZBY[c.lang] };
  return {
    file: SLUZBY_FILE,
    current: SLUZBY_FILE,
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

<section class="section u-pt-32" aria-labelledby="pp-grid-title">
  <div class="wrap">
    <div class="section-head">
      <h2 id="pp-grid-title">${t.gridTitle}</h2>
      <p>${t.gridLead}</p>
    </div>
    <div class="pp-grid">
      ${SLUZBY_POLOZKY.map((p) => itemCard(c, t, p)).join("\n      ")}
    </div>
  </div>
</section>
${poptavkaSection(t, KEY, `<strong>${t.freeTitle}</strong> ${t.free}`)}
${faqSection(t.faqTitle, t.faq)}
${poptavkaEnd(t, KEY)}`,
  };
};
