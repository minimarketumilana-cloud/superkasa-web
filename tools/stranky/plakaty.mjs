// Stránky „Plakáty pro obchod“ (plakaty.html) a „Výzva #mojekasa“ (mojekasa.html). Texty ve všech jazycích jsou tady,
// aby se nemusely měnit společné slovníky. Plakáty vyrábí marketing/socialni-site/kampane/plakaty/nastroje/plakaty.cjs
// v repozitáři ai-eshop-manager (A4 PDF + PNG 150 dpi, česky a vietnamsky); sem se kopírují do /plakaty/ a náhledy do /img/plakaty/.
// Výzva #mojekasa nic nerozdává (majitel 9. 12. 2026: SuperKasu nedávat jako výhru ani odměnu) – odměnou je jen představení obchodu.
import { CONTACT_EMAIL } from "./parts.mjs";

export const PLAKATY_FILE = "plakaty.html";
export const MOJEKASA_FILE = "mojekasa.html";
const POSTERS = ["eet", "karta", "doba", "email"];

const P = {
  cs: {
    title: "Plakáty pro obchod zdarma ke stažení – SuperKasa",
    desc: "Plakáty A4 zdarma ke stažení: Připraveno na EET 2.0, platba kartou i mobilem, otevírací doba a účtenka e-mailem. PDF i PNG, česky a vietnamsky.",
    h1: "Plakáty pro váš obchod",
    lead: "Vytiskněte si je na dveře, k pokladně nebo do výlohy. Zdarma, bez registrace, česky i vietnamsky. Hodí se k jakékoli pokladně.",
    names: { eet: "Připraveno na EET 2.0", karta: "Platíte kartou i mobilem", doba: "Otevírací doba", email: "Účtenku vám pošleme e-mailem" },
    hints: { eet: "Na dveře nebo k pokladně.", karta: "Pro obchody s platebním terminálem.", doba: "PDF má políčka – časy vyplníte v počítači, nebo po vytištění perem.", email: "Pro obchody, které posílají účtenku e-mailem (v SuperKase z Historie dokladů)." },
    cs: "česky", vi: "vietnamsky",
    howTitle: "Jak tisknout",
    how: [
      "Plakáty A4 na výšku, stojánek A6 nebo A5. Tisk „skutečná velikost“ (100 %).",
      "Stačí běžná kancelářská tiskárna, barevně i černobíle.",
      "PNG se hodí i na Facebook nebo do okna u výdeje.",
      "Na každém plakátu je malé logo SuperKasa a QR kód na náš web.",
    ],
    noteTitle: "Upozornění",
    note: "Plakát „Připraveno na EET 2.0“ si vyvěste, až máte evidenci tržeb opravdu nastavenou. Co přesně musíte evidovat, ověřte u účetní nebo na <a href=\"https://eet.gov.cz/\" rel=\"noopener\">eet.gov.cz</a>.",
    alt: "Náhled plakátu",
    stTitle: "Stojánek s QR kódem: Pokladna SuperKasa – 10 dní zdarma",
    stLead: "Pro obchodníky, kteří se ptají, na čem prodáváte. Dejte stojánek na pult, QR kód vede rovnou na vyzkoušení SuperKasy.",
    st: { a6: ["Stojánek A6", "Do běžného akrylového stojánku A6 na pult."], a5: ["Plakátek A5", "Na pult, na dveře nebo do výlohy."] },
  },
  vi: {
    title: "Áp phích miễn phí cho cửa hàng – SuperKasa",
    desc: "Tải miễn phí áp phích A4: Sẵn sàng cho EET 2.0, trả bằng thẻ và điện thoại, giờ mở cửa, hóa đơn qua e-mail. PDF và PNG, tiếng Việt và tiếng Séc.",
    h1: "Áp phích cho cửa hàng của bạn",
    lead: "In ra để dán ở cửa, quầy thu ngân hoặc mặt tiền. Miễn phí, không cần đăng ký, tiếng Việt và tiếng Séc. Dùng được với mọi máy tính tiền.",
    names: { eet: "Sẵn sàng cho EET 2.0", karta: "Trả bằng thẻ và điện thoại", doba: "Giờ mở cửa", email: "Hóa đơn gửi qua e-mail" },
    hints: { eet: "Dán ở cửa hoặc quầy thu ngân.", karta: "Cho cửa hàng có máy thanh toán thẻ.", doba: "Tệp PDF có ô để điền giờ trên máy tính, hoặc viết tay sau khi in.", email: "Cho cửa hàng gửi hóa đơn qua e-mail (trong SuperKasa ở Lịch sử hóa đơn)." },
    cs: "tiếng Séc", vi: "tiếng Việt",
    howTitle: "Cách in",
    how: [
      "Áp phích khổ A4 dọc, bảng để bàn A6 hoặc A5. In „kích thước thực“ (100 %).",
      "Máy in văn phòng bình thường là đủ, in màu hay đen trắng đều được.",
      "Tệp PNG cũng dùng được để đăng Facebook.",
      "Mỗi áp phích có logo SuperKasa nhỏ và mã QR dẫn đến trang web của chúng tôi.",
    ],
    noteTitle: "Lưu ý",
    note: "Chỉ dán áp phích „Sẵn sàng cho EET 2.0“ khi cửa hàng đã thật sự cài đặt ghi nhận doanh thu. Phải ghi nhận những gì, hãy hỏi kế toán hoặc xem <a href=\"https://eet.gov.cz/\" rel=\"noopener\">eet.gov.cz</a>.",
    alt: "Xem trước áp phích",
    stTitle: "Bảng QR để bàn: Máy tính tiền SuperKasa – dùng thử miễn phí 10 ngày",
    stLead: "Cho các chủ cửa hàng hỏi anh chị dùng máy tính tiền gì. Đặt bảng ở quầy, mã QR dẫn thẳng đến trang dùng thử SuperKasa.",
    st: { a6: ["Bảng để bàn A6", "Vừa kệ mica A6 thông thường để trên quầy."], a5: ["Áp phích nhỏ A5", "Đặt ở quầy, dán cửa hoặc mặt tiền."] },
  },
  en: {
    title: "Free posters for your shop – SuperKasa",
    desc: "Free A4 posters to download: Ready for EET 2.0, pay by card and phone, opening hours and receipt by e-mail. PDF and PNG in Czech and Vietnamese.",
    h1: "Posters for your shop",
    lead: "Print them for the door, the till or the shop window. Free, no sign-up, in Czech and Vietnamese. They work with any till.",
    names: { eet: "Ready for EET 2.0", karta: "Pay by card and phone", doba: "Opening hours", email: "Receipt by e-mail" },
    hints: { eet: "For the door or the till.", karta: "For shops with a card terminal.", doba: "The PDF has fields – type the hours on a computer or write them by hand after printing.", email: "For shops that e-mail receipts (in SuperKasa from the receipt history)." },
    cs: "Czech", vi: "Vietnamese",
    howTitle: "How to print",
    how: [
      "Posters A4 portrait, stand A6 or A5. Print at “actual size” (100%).",
      "Any office printer will do, colour or black and white.",
      "The PNG also works for Facebook.",
      "Each poster has a small SuperKasa logo and a QR code to our website.",
    ],
    noteTitle: "Note",
    note: "Put up the “Ready for EET 2.0” poster only once your sales recording is really set up. Check with your accountant or on <a href=\"https://eet.gov.cz/\" rel=\"noopener\">eet.gov.cz</a> what exactly you must record.",
    alt: "Poster preview",
    stTitle: "QR stand: SuperKasa till – 10 days free",
    stLead: "For shop owners who ask what till you use. Put the stand on the counter – the QR code leads straight to the SuperKasa free trial.",
    st: { a6: ["A6 stand", "Fits a standard A6 acrylic counter stand."], a5: ["A5 mini poster", "For the counter, the door or the shop window."] },
  },
};

export const plakaty = (c) => {
  const t = P[c.lang];
  const order = c.lang === "vi" ? ["vi", "cs"] : ["cs", "vi"];
  const link = (k, l, ext) => `<a class="btn ${ext === "pdf" ? "btn-primary" : "btn-ghost"}" href="${c.up}plakaty/superkasa-plakat-${k}-${l}.${ext}" download>${ext.toUpperCase()} ${t[l]}</a>`;
  return {
    file: PLAKATY_FILE,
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
    <div class="grid grid-2 poster-grid">
      ${POSTERS.map((k) => `<article class="card poster">
        <img src="${c.up}img/plakaty/superkasa-plakat-${k}-${order[0]}.jpg" width="480" height="679" loading="lazy" alt="${t.alt}: ${t.names[k]}">
        <h2>${t.names[k]}</h2>
        <p>${t.hints[k]}</p>
        <div class="actions poster-dl">
          ${order.map((l) => `${link(k, l, "pdf")}\n          ${link(k, l, "png")}`).join("\n          ")}
        </div>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section u-pt-32">
  <div class="wrap">
    <div class="section-head"><h2>${t.stTitle}</h2><p>${t.stLead}</p></div>
    <div class="grid grid-2 poster-grid">
      ${["a6", "a5"].map((k) => `<article class="card poster">
        <img src="${c.up}img/plakaty/superkasa-stojanek-${k}-${order[0]}.jpg" width="480" height="${k === "a6" ? 676 : 682}" loading="lazy" alt="${t.alt}: ${t.st[k][0]}">
        <h2>${t.st[k][0]}</h2>
        <p>${t.st[k][1]}</p>
        <div class="actions poster-dl">
          ${order.map((l) => `<a class="btn btn-primary" href="${c.up}plakaty/superkasa-stojanek-${k}-${l}.pdf" download>PDF ${t[l]}</a>
          <a class="btn btn-ghost" href="${c.up}plakaty/superkasa-stojanek-${k}-${l}.png" download>PNG ${t[l]}</a>`).join("\n          ")}
        </div>
      </article>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>${t.howTitle}</h2></div>
    <ul class="checks">
      ${t.how.map((x) => `<li>${x}</li>`).join("\n      ")}
    </ul>
    <div class="note">
      <p><strong>${t.noteTitle}.</strong> ${t.note}</p>
    </div>
  </div>
</section>`,
  };
};

const M = {
  cs: {
    title: "Výzva #mojekasa: ukažte svůj obchod – SuperKasa",
    desc: "Natočte svůj pult nebo obchod, přidejte #mojekasa a označte @superkasa.cz. Nejzajímavější obchody představíme na našich profilech. Nic se nelosuje.",
    h1: "Výzva #mojekasa",
    lead: "Ukažte nám svůj pult. Nejzajímavější obchody představíme na profilech SuperKasy. Nic se nelosuje ani nevyhrává – jde o to, aby malé obchody bylo vidět.",
    stepsTitle: "Jak se zapojit",
    steps: [
      ["Natočte 10–30 vteřin", "svého pultu, kasy, regálů nebo výlohy. Telefon na výšku."],
      ["Zveřejněte s #mojekasa", "na TikToku, Instagramu nebo Facebooku a označte @superkasa.cz. Nebo nám video pošlete zprávou na Facebook, či e-mailem."],
      ["Napište název a město", "obchodu, případně odkaz na váš web nebo profil."],
    ],
    rulesTitle: "Pravidla",
    rules: [
      "<strong>Kdo:</strong> jakákoli provozovna v Česku – večerka, potraviny, trafika, bistro, kavárna, studio, služby. Pokladna může být jakákoli.",
      "<strong>Co natočit:</strong> video na výšku (10–60 s) nebo 1–5 fotek. Ukazujte obchod, ne lidi. Natáčí majitel nebo ten, kdo má jeho svolení.",
      "<strong>Co ve videu nesmí být:</strong> tváře zákazníků bez jejich souhlasu, obrazovka se skutečnými tržbami, jmény nebo hesly, platební karty, PINy, doklady, SPZ, cizí hudba vložená do souboru, cokoli nezákonného.",
      "<strong>Souhlas:</strong> zasláním nebo označením souhlasíte, že video či fotky smíme zveřejnit na profilech SuperKasy (Facebook, Instagram, Threads, TikTok, YouTube) s názvem a městem obchodu, oříznout je a doplnit titulky a malé logo. Souhlas můžete kdykoli odvolat zprávou – příspěvek do 3 pracovních dnů smažeme.",
      "<strong>Co za to:</strong> představení obchodu v příspěvku „Představujeme obchod“ na našich profilech. Nic dalšího – žádné peníze, licence, slevy ani dárky.",
      "<strong>Výběr:</strong> obchody vybíráme podle toho, jak video ukazuje skutečný provoz. Představujeme jeden až dva týdně. Na každé zaslání odpovíme do 24 hodin.",
      "<strong>Termín:</strong> do 28. 2. 2027 (případné prodloužení oznámíme na profilech).",
      "<strong>Nejde o soutěž ani loterii.</strong> Výzvu pořádá SuperKasa. Není sponzorovaná, podporovaná ani spravovaná Facebookem, Instagramem, Threads, TikTokem ani YouTube.",
      "<strong>Osobní údaje:</strong> použijeme jen název obchodu, město, jméno profilu a kontakt, ze kterého jste psali – jen kvůli představení a odpovědi.",
    ],
    contactTitle: "Poslat video",
    mail: "Poslat e-mailem",
    mailSubject: "mojekasa",
    postersLink: "Plakáty pro obchod zdarma",
  },
  vi: {
    title: "Thử thách #mojekasa: khoe cửa hàng của bạn – SuperKasa",
    desc: "Quay quầy hoặc cửa hàng của bạn, thêm #mojekasa và gắn thẻ @superkasa.cz. Những cửa hàng thú vị nhất sẽ được giới thiệu trên trang của chúng tôi.",
    h1: "Thử thách #mojekasa",
    lead: "Khoe quầy thu ngân của bạn. Những cửa hàng thú vị nhất sẽ được giới thiệu trên các trang của SuperKasa. Không bốc thăm, không giải thưởng – chỉ để mọi người biết đến các cửa hàng nhỏ.",
    stepsTitle: "Cách tham gia",
    steps: [
      ["Quay 10–30 giây", "quầy, máy tính tiền, kệ hàng hoặc mặt tiền. Quay dọc."],
      ["Đăng kèm #mojekasa", "trên TikTok, Instagram hoặc Facebook và gắn thẻ @superkasa.cz. Hoặc nhắn tin video cho trang Facebook SuperKasa VN, hay gửi e-mail."],
      ["Ghi tên và thành phố", "của cửa hàng, nếu có thì kèm đường dẫn web hoặc trang của bạn."],
    ],
    rulesTitle: "Thể lệ",
    rules: [
      "<strong>Ai:</strong> mọi cửa hàng tại Séc – tạp hóa, potraviny, trafika, quán ăn, cà phê, tiệm nail, dịch vụ. Dùng máy tính tiền nào cũng được.",
      "<strong>Quay gì:</strong> video quay dọc (10–60 giây) hoặc 1–5 ảnh. Quay cửa hàng, không quay người. Chủ cửa hàng hoặc người được chủ cho phép mới được quay.",
      "<strong>Không được có:</strong> mặt khách hàng khi chưa đồng ý, màn hình có doanh thu thật, tên hay mật khẩu, thẻ thanh toán, mã PIN, giấy tờ, biển số xe, nhạc của người khác chèn vào tệp, nội dung trái pháp luật.",
      "<strong>Đồng ý:</strong> khi gửi hoặc gắn thẻ, bạn đồng ý cho SuperKasa đăng video/ảnh trên các trang của mình (Facebook, Instagram, Threads, TikTok, YouTube) kèm tên và thành phố cửa hàng, được cắt, thêm phụ đề và logo nhỏ. Bạn có thể rút lại bất cứ lúc nào bằng tin nhắn – chúng tôi xóa bài trong vòng 3 ngày làm việc.",
      "<strong>Bạn nhận được:</strong> cửa hàng được giới thiệu trong bài „Giới thiệu cửa hàng“ trên trang của chúng tôi. Không có gì khác – không tiền, không bản quyền phần mềm, không giảm giá, không quà.",
      "<strong>Chọn cửa hàng:</strong> theo việc video cho thấy cửa hàng thật đang hoạt động. Mỗi tuần một đến hai cửa hàng. Chúng tôi trả lời trong vòng 24 giờ.",
      "<strong>Thời gian:</strong> đến 28/2/2027 (nếu kéo dài sẽ thông báo trên trang).",
      "<strong>Đây không phải cuộc thi hay xổ số.</strong> Người tổ chức: SuperKasa. Thử thách không được Facebook, Instagram, Threads, TikTok hay YouTube tài trợ, ủng hộ hoặc quản lý.",
      "<strong>Dữ liệu cá nhân:</strong> chỉ dùng tên cửa hàng, thành phố, tên trang và liên hệ bạn đã nhắn – chỉ để giới thiệu và trả lời.",
    ],
    contactTitle: "Gửi video",
    mail: "Gửi qua e-mail",
    mailSubject: "mojekasa",
    postersLink: "Áp phích miễn phí cho cửa hàng",
  },
  en: {
    title: "The #mojekasa challenge: show us your shop – SuperKasa",
    desc: "Film your counter or shop, add #mojekasa and tag @superkasa.cz. We feature the most interesting shops on our profiles. No prize draw, nothing to win.",
    h1: "The #mojekasa challenge",
    lead: "Show us your counter. We feature the most interesting shops on the SuperKasa profiles. No prize draw, nothing to win – the point is to make small shops visible.",
    stepsTitle: "How to take part",
    steps: [
      ["Film 10–30 seconds", "of your counter, till, shelves or shop window. Phone held upright."],
      ["Post it with #mojekasa", "on TikTok, Instagram or Facebook and tag @superkasa.cz. Or send us the video in a Facebook message or by e-mail."],
      ["Add the shop name and town", "and a link to your website or profile if you like."],
    ],
    rulesTitle: "Rules",
    rules: [
      "<strong>Who:</strong> any shop or business in Czechia. Any till will do.",
      "<strong>What to film:</strong> an upright video (10–60 s) or 1–5 photos. Show the shop, not people. Filmed by the owner or with the owner's permission.",
      "<strong>Not allowed:</strong> customers' faces without their consent, screens with real takings, names or passwords, payment cards, PINs, documents, number plates, someone else's music added to the file, anything illegal.",
      "<strong>Consent:</strong> by sending or tagging you agree that SuperKasa may publish the video or photos on its profiles (Facebook, Instagram, Threads, TikTok, YouTube) with the shop name and town, crop them and add captions and a small logo. You can withdraw consent at any time by message – we delete the post within 3 working days.",
      "<strong>What you get:</strong> your shop featured in a “Shop of the week” post on our profiles. Nothing else – no money, licences, discounts or gifts.",
      "<strong>Selection:</strong> based on how well the video shows a real shop at work. One or two shops a week. We reply to every submission within 24 hours.",
      "<strong>Until:</strong> 28 February 2027 (any extension will be announced on our profiles).",
      "<strong>This is not a contest or lottery.</strong> Organised by SuperKasa. Not sponsored, endorsed or administered by Facebook, Instagram, Threads, TikTok or YouTube.",
      "<strong>Personal data:</strong> we only use the shop name, town, profile name and the contact you wrote from – only to feature the shop and reply.",
    ],
    contactTitle: "Send a video",
    mail: "Send by e-mail",
    mailSubject: "mojekasa",
    postersLink: "Free posters for your shop",
  },
};

export const mojekasa = (c) => {
  const t = M[c.lang];
  return {
    file: MOJEKASA_FILE,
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
    <div class="section-head"><h2>${t.stepsTitle}</h2></div>
    <ol class="steps">
      ${t.steps.map(([title, text]) => `<li><strong>${title}</strong>${text}</li>`).join("\n      ")}
    </ol>${CONTACT_EMAIL ? `
    <div class="actions u-mt-8">
      <a class="btn btn-primary" href="mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(t.mailSubject)}">${t.mail}</a>
      <a class="btn btn-ghost" href="${PLAKATY_FILE}">${t.postersLink}</a>
    </div>` : ""}
  </div>
</section>

<section class="section alt">
  <div class="wrap">
    <div class="section-head"><h2>${t.rulesTitle}</h2></div>
    <ul class="checks">
      ${t.rules.map((x) => `<li>${x}</li>`).join("\n      ")}
    </ul>
  </div>
</section>`,
  };
};
