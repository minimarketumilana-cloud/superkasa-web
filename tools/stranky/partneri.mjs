// Stránka „Partnerský program“ – doporučení SuperKasy (účetní, komunity, prodejci hardwaru) za podíl z plateb.
// Návrh příjmů 7. 12. 2026 (marketing/PRIJMY-SUPERKASA.md v ai-eshop-manager). Odkaz partnera využívá sledování
// zdroje registrace, které kasa už má: app.superkasa.cz/?zdroj=… se uloží k obchodu a admin.superkasa.cz ho ukazuje
// ve sloupci Zdroj (public/js/cloud.js signupSource, src/services/cloud.ts signupSource). Výplaty vede majitel ručně.
import { CONTACT_EMAIL, card, faqLd, faqSection } from "./parts.mjs";

export const PARTNERI_FILE = "partneri.html";
const LINK = "https://app.superkasa.cz/?zdroj=partner-";

export const PARTNERI = {
  cs: {
    nav: "Partnerský program",
    title: "Partnerský program SuperKasa – 20 % z plateb obchodů",
    desc: "Doporučte SuperKasu obchodům, které znáte, a dostávejte 20 % z jejich plateb za pronájem a doplňky po 12 měsíců. Pro účetní, komunity a prodejce.",
    h1: "Partnerský program",
    lead: "Znáte obchody, bistra nebo salony, které před EET 2.0 hledají pokladnu? Doporučte jim SuperKasu a z jejich plateb dostanete 20 % po celý první rok.",
    cards: [
      ["report", "Účetní a daňové kanceláře", "Klienti se vás ptají, jakou pokladnu si vzít. SuperKasa umí export tržeb pro Pohodu a Money S3, takže práce s jejich doklady je jednodušší."],
      ["users", "Komunity a spolky", "Spravujete skupinu podnikatelů, třeba vietnamských obchodníků? Kasa i podpora jsou česky i vietnamsky."],
      ["printer", "Prodejci a servisy hardwaru", "K tiskárnám, tabletům a pokladnám nabídněte program, který běží v prohlížeči a nic se neinstaluje."],
    ],
    stepsTitle: "Jak to funguje",
    steps: [
      ["Ozvěte se nám", " – dostanete vlastní odkaz na registraci, například <code>app.superkasa.cz/?zdroj=partner-novak</code>."],
      ["Obchod se přes odkaz zaregistruje", " – má 10 dní zdarma a záruku vrácení peněz do 30 dnů od první platby, stejně jako ostatní."],
      ["Dostáváte 20 %", " z každé jeho platby za pronájem a doplňky (bez DPH) po dobu 12 měsíců od první platby. Vyúčtování posíláme jednou za čtvrtletí."],
    ],
    noteTitle: "Podmínky",
    note: "Podíl je z plateb za pronájem SuperKasy a placené doplňky, ne z hardwaru a služeb. Vrácené platby se nepočítají. Slibujte jen to, co kasa opravdu umí, a neposílejte hromadné nevyžádané zprávy. Podrobnosti domluvíme individuálně.",
    faqTitle: "Časté otázky",
    faq: [
      ["Kolik můžu vydělat?", "Obchod s ročním pronájmem za 990 Kč (818 Kč bez DPH) vám přinese 163 Kč. S doplňky Komplet (1 990 Kč ročně) je to 329 Kč. Deset doporučených obchodů s Kompletem tedy zhruba 3 290 Kč za rok."],
      ["Co když obchod přijde bez odkazu?", "Napište nám název obchodu a IČO do 30 dnů od registrace, přiřadíme ho k vám ručně."],
      ["Musím obchodu pomáhat s nastavením?", "Nemusíte. Podporu dělá SuperKasa, česky i vietnamsky. Když chcete, můžete obchodu nabídnout naše placené Spuštění na klíč."],
      ["Platí program i pro platební terminál?", "Ne. Terminál Teya zařizujeme sami, partnerský podíl je jen z plateb za SuperKasu."],
    ],
    ctaTitle: "Chcete se stát partnerem?",
    ctaText: "Napište nám, kdo jste a komu chcete SuperKasu doporučit. Pošleme odkaz a podmínky.",
    mail: "Napsat e-mail",
    mailSubject: "Partnerský program SuperKasa",
    call: "Zavolat",
  },
  vi: {
    nav: "Chương trình đối tác",
    title: "Chương trình đối tác SuperKasa – nhận 20 %",
    desc: "Giới thiệu SuperKasa cho cửa hàng bạn quen và nhận 20 % tiền thuê và tiện ích họ trả trong 12 tháng. Cho kế toán, cộng đồng và người bán thiết bị.",
    h1: "Chương trình đối tác",
    lead: "Bạn quen các cửa hàng, quán ăn hay tiệm làm đẹp đang tìm máy tính tiền trước EET 2.0? Giới thiệu SuperKasa và nhận 20 % từ các khoản họ thanh toán trong cả năm đầu.",
    cards: [
      ["report", "Kế toán và văn phòng thuế", "Khách hàng hỏi bạn nên dùng máy tính tiền nào. SuperKasa xuất doanh thu cho Pohoda và Money S3, việc xử lý chứng từ dễ hơn."],
      ["users", "Cộng đồng và hội nhóm", "Bạn quản lý nhóm doanh nhân, ví dụ người Việt kinh doanh? Máy tính tiền và hỗ trợ có tiếng Việt và tiếng Séc."],
      ["printer", "Người bán và sửa chữa thiết bị", "Kèm máy in, máy tính bảng và máy tính tiền, hãy giới thiệu phần mềm chạy trên trình duyệt, không cần cài đặt."],
    ],
    stepsTitle: "Cách hoạt động",
    steps: [
      ["Liên hệ với chúng tôi", " – bạn nhận đường dẫn đăng ký riêng, ví dụ <code>app.superkasa.cz/?zdroj=partner-nguyen</code>."],
      ["Cửa hàng đăng ký qua đường dẫn", " – được dùng thử 10 ngày miễn phí và bảo đảm hoàn tiền trong 30 ngày kể từ lần trả đầu tiên, như mọi người."],
      ["Bạn nhận 20 %", " từ mỗi khoản cửa hàng trả tiền thuê và tiện ích (chưa gồm VAT) trong 12 tháng kể từ lần trả đầu tiên. Chúng tôi gửi bảng thanh toán mỗi quý một lần."],
    ],
    noteTitle: "Điều kiện",
    note: "Phần chia là từ tiền thuê SuperKasa và tiện ích trả phí, không tính thiết bị và dịch vụ. Khoản đã hoàn lại không được tính. Chỉ hứa những gì máy tính tiền thực sự làm được và không gửi tin nhắn hàng loạt. Chi tiết thỏa thuận riêng.",
    faqTitle: "Câu hỏi thường gặp",
    faq: [
      ["Tôi có thể kiếm được bao nhiêu?", "Một cửa hàng thuê năm 990 Kč (818 Kč chưa VAT) mang lại cho bạn 163 Kč. Có gói tiện ích Trọn gói (1 990 Kč mỗi năm) là 329 Kč. Mười cửa hàng có Trọn gói khoảng 3 290 Kč mỗi năm."],
      ["Nếu cửa hàng đăng ký không qua đường dẫn thì sao?", "Gửi cho chúng tôi tên cửa hàng và IČO trong 30 ngày kể từ khi đăng ký, chúng tôi sẽ gán cho bạn."],
      ["Tôi có phải giúp cửa hàng cài đặt không?", "Không cần. SuperKasa hỗ trợ bằng tiếng Việt và tiếng Séc. Nếu muốn, bạn có thể giới thiệu dịch vụ Cài đặt trọn gói có trả phí của chúng tôi."],
      ["Chương trình có áp dụng cho máy quẹt thẻ không?", "Không. Máy quẹt thẻ Teya do chúng tôi tự lo, phần chia đối tác chỉ từ các khoản trả cho SuperKasa."],
    ],
    ctaTitle: "Bạn muốn trở thành đối tác?",
    ctaText: "Hãy viết cho chúng tôi bạn là ai và muốn giới thiệu SuperKasa cho ai. Chúng tôi sẽ gửi đường dẫn và điều kiện.",
    mail: "Gửi e-mail",
    mailSubject: "Chương trình đối tác SuperKasa",
    call: "Gọi điện",
  },
  en: {
    nav: "Partner programme",
    title: "SuperKasa partner programme – 20 % of referred payments",
    desc: "Recommend SuperKasa to shops you know and get 20 % of their rental and add-on payments for 12 months. For accountants, communities and hardware sellers.",
    h1: "Partner programme",
    lead: "Know shops, bistros or salons looking for a till before EET 2.0? Recommend SuperKasa and get 20 % of their payments for the whole first year.",
    cards: [
      ["report", "Accountants and tax offices", "Clients ask you which till to choose. SuperKasa exports sales for Pohoda and Money S3, which makes working with their records easier."],
      ["users", "Communities and associations", "Do you run a group of business owners, for example Vietnamese shopkeepers? The till and support are in Czech and Vietnamese."],
      ["printer", "Hardware sellers and service shops", "Alongside printers, tablets and tills, offer software that runs in the browser with nothing to install."],
    ],
    stepsTitle: "How it works",
    steps: [
      ["Get in touch", " – you get your own sign-up link, for example <code>app.superkasa.cz/?zdroj=partner-smith</code>."],
      ["A shop signs up through your link", " – it gets 10 days free and a money-back guarantee within 30 days of the first payment, like everyone else."],
      ["You get 20 %", " of each of its rental and add-on payments (excluding VAT) for 12 months from the first payment. We send a statement once a quarter."],
    ],
    noteTitle: "Terms",
    note: "The share comes from SuperKasa rental and paid add-ons, not from hardware or services. Refunded payments do not count. Only promise what the till really does and do not send bulk unsolicited messages. Details are agreed individually.",
    faqTitle: "Frequently asked questions",
    faq: [
      ["How much can I earn?", "A shop on the CZK 990 yearly plan (CZK 818 excl. VAT) brings you CZK 163. With the Complete add-ons (CZK 1,990 a year) it is CZK 329. Ten referred shops with Complete make roughly CZK 3,290 a year."],
      ["What if a shop signs up without the link?", "Send us the shop name and company ID within 30 days of sign-up and we assign it to you manually."],
      ["Do I have to help the shop with setup?", "No. SuperKasa provides support in Czech and Vietnamese. If you like, you can offer the shop our paid Turnkey setup."],
      ["Does the programme cover the card terminal?", "No. We arrange Teya terminals ourselves; the partner share is only from payments for SuperKasa."],
    ],
    ctaTitle: "Want to become a partner?",
    ctaText: "Tell us who you are and who you want to recommend SuperKasa to. We will send your link and the terms.",
    mail: "Send an email",
    mailSubject: "SuperKasa partner programme",
    call: "Call",
  },
};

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
