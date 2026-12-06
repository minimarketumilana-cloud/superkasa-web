// Texty stránky „Platební terminál“ (platebni-terminal.html) ve všech jazycích. Bez importů – čte je i patička.
// Terminál zprostředkujeme i obchodům, které SuperKasu nemají. Platební služby neposkytuje SuperKasa:
// smlouvu uzavírá obchodník přímo s poskytovatelem (ACQUIRER). Přesná cena je v nabídce podle obratu.
// 6. 12. 2026 majitel: jmenovat Teyu, uvádět „od 0,7 %“ a přímé napojení kasy na terminál (blok TEYA níže na úvodu,
// v ceníku a v článku pro vietnamské obchody). Sazbu a použití jména udržovat v souladu s partnerskou smlouvou.

/** Jméno poskytovatele platebních služeb. Prázdné = stránka ho nejmenuje („licencovaný poskytovatel“). */
export const ACQUIRER = "Teya";

/** Klikací blok o terminálu Teya (vede na platebni-terminal.html v jazyce stránky). */
export const TEYA = {
  cs: { rateLabel: "platby kartou od", rate: "0,7&nbsp;%", tag: "Platební terminál Teya", items: ["Přímé napojení na Teya", "Terminál vám zařídíme, žádost podáme za vás", "Částka jde do terminálu sama, bez přepisování", "Spolupracujeme s Teyou"], more: "Vše o platebním terminálu", note: "Přesný poplatek dostanete v nabídce podle obratu." },
  vi: { rateLabel: "thanh toán thẻ từ", rate: "0,7&nbsp;%", tag: "Máy quẹt thẻ Teya", items: ["Kết nối trực tiếp với Teya", "Chúng tôi lo máy quẹt thẻ cho bạn, nộp hồ sơ thay bạn", "Số tiền tự chuyển sang máy quẹt thẻ, không cần gõ lại", "Chúng tôi hợp tác với Teya"], more: "Xem chi tiết về máy quẹt thẻ", note: "Phí chính xác có trong báo giá theo doanh thu của bạn." },
  en: { rateLabel: "card payments from", rate: "0.7%", tag: "Teya card terminal", items: ["Direct connection to Teya", "We arrange the terminal and file the application for you", "The amount goes to the terminal by itself – no retyping", "We work with Teya"], more: "All about the card terminal", note: "You get the exact fee in an offer based on your turnover." },
};
export const teyaBox = (lang, cls = "") => {
  const t = TEYA[lang];
  return `<a class="teya-box${cls ? " " + cls : ""}" href="platebni-terminal.html">
  <span class="teya-rate"><small>${t.rateLabel}</small>${t.rate}</span>
  <span class="teya-body">
    <span class="teya-tag">${t.tag}</span>
    <span class="teya-list">${t.items.map((x) => `<span>${x}</span>`).join("")}</span>
    <span class="teya-more">${t.more}</span>
    <span class="teya-note">${t.note}</span>
  </span>
</a>`;
};

const who = (named, generic) => (ACQUIRER ? named(ACQUIRER) : generic);

export const TERMINAL = {
  cs: {
    nav: "Platební terminál",
    bnav: "Terminál",
    title: "Platební terminál i bez pokladny SuperKasa",
    desc: "Zařídíme vám platební terminál na karty. Funguje samostatně nebo s jakoukoli pokladnou, SuperKasu mít nemusíte. Platby kartou od 0,7 %, přesný poplatek v nabídce podle obratu.",
    h1: "Platební terminál, i když nemáte SuperKasu",
    lead: "Chcete přijímat karty? Pomůžeme vám zařídit platební terminál. Funguje samostatně i vedle pokladny, kterou už máte. SuperKasu k němu mít nemusíte.",
    cards: [
      ["wallet", "Bez SuperKasy", "Terminál funguje sám. Částku zadáte na terminálu, zákazník přiloží kartu nebo telefon a je zaplaceno. Pokladnu si můžete nechat tu, kterou máte."],
      ["monitor", "Se SuperKasou", "Kasa pošle částku na terminál sama. Nic nepřepisujete, takže se nespletete, a platba se hned zapíše k účtence."],
      ["chat", "Zařídíme to za vás", "Řeknete nám obor a přibližné tržby kartou. Připravíme nabídku a žádost u Teya podáme za vás. Česky i vietnamsky."],
    ],
    stepsTitle: "Jak to probíhá",
    steps: [
      ["Ozvete se nám", "Zavoláte, napíšete, nebo při registraci SuperKasy zaškrtnete „Chci platební terminál Teya“. Zeptáme se na obor, adresu provozovny a přibližné měsíční tržby kartou."],
      ["Dostanete nabídku", "Uvidíte poplatek z plateb kartou a cenu terminálu. Nic nepodepisujete, dokud s nabídkou nesouhlasíte."],
      ["Smlouvu uzavřete s poskytovatelem", who((n) => `Žádost u společnosti ${n} podáme za vás. Podmínky vám pak přijdou e-mailem přímo od ní. Ověření totožnosti a bankovního účtu uděláte sami, nikdo to za vás vyplnit nesmí.`, "Podmínky vám přijdou e-mailem od poskytovatele platebních služeb. Ověření totožnosti a bankovního účtu uděláte sami, nikdo to za vás vyplnit nesmí.")],
      ["Terminál přijde kurýrem", "Zapnete ho, připojíte k internetu a můžete přijímat karty. Když máte SuperKasu, propojíme ho s ní."],
    ],
    noteTitle: "Kdo platební služby poskytuje",
    note: who(
      (n) => `Platební služby neposkytuje SuperKasa. Poskytuje je společnost ${n} a smlouvu o přijímání karet uzavíráte přímo s ní. SuperKasa je její obchodní partner: zprostředkuje nabídku a pomůže s nastavením. Za zprostředkování dostáváme od poskytovatele odměnu, vám se tím cena nezvyšuje nad nabídku, kterou odsouhlasíte.`,
      "Platební služby neposkytuje SuperKasa. Poskytuje je licencovaný poskytovatel platebních služeb a smlouvu o přijímání karet uzavíráte přímo s ním. SuperKasa je jeho obchodní partner: zprostředkuje nabídku a pomůže s nastavením. Za zprostředkování dostáváme od poskytovatele odměnu, vám se tím cena nezvyšuje nad nabídku, kterou odsouhlasíte.",
    ),
    faqTitle: "Časté otázky",
    faq: [
      ["Musím mít pokladnu SuperKasa?", "Ne. Terminál funguje samostatně i vedle jiné pokladny. Propojení, při kterém se částka pošle na terminál sama, je jen se SuperKasou."],
      ["Kolik to stojí?", "Platby kartou stojí od 0,7 % z částky. Přesný poplatek závisí hlavně na tržbách kartou, proto ho dostanete v nabídce. Nabídka je zdarma a k ničemu vás nezavazuje."],
      ["Jak dlouho to trvá?", "Nabídku máte obvykle do druhého pracovního dne. Pak záleží na ověření totožnosti u poskytovatele a na doručení terminálu."],
      ["S kým budu mít smlouvu?", "S poskytovatelem platebních služeb. Peníze z plateb kartou vám posílá on, přímo na váš účet. SuperKasa k nim nemá přístup."],
      ["Potřebuji k terminálu internet?", "Ano. Terminál se připojuje přes Wi-Fi nebo mobilní data."],
    ],
    ctaTitle: "Chcete nabídku na terminál?",
    ctaText: "Zavolejte nebo napište. Stačí obor, město a přibližné měsíční tržby kartou.",
    mail: "Napsat e-mail",
    chat: "Napsat do chatu",
    reach: "Terminál i platební bránu Teya vám zařídíme. Ozvěte se na info@superkasa.cz, na telefon +420&nbsp;608&nbsp;886&nbsp;882, nebo nám nechte zprávu v chatu vpravo dole.",
    mailSubject: "Platební terminál – žádost o nabídku",
  },
  vi: {
    nav: "Máy quẹt thẻ",
    bnav: "Máy quẹt thẻ",
    title: "Máy quẹt thẻ, không cần máy tính tiền SuperKasa",
    desc: "Chúng tôi giúp bạn có máy quẹt thẻ. Máy chạy riêng hoặc cùng bất kỳ máy tính tiền nào, không cần SuperKasa. Thanh toán thẻ từ 0,7 %, phí chính xác trong báo giá theo doanh thu.",
    h1: "Máy quẹt thẻ, kể cả khi bạn không dùng SuperKasa",
    lead: "Bạn muốn nhận thanh toán bằng thẻ? Chúng tôi giúp bạn có máy quẹt thẻ. Máy chạy riêng hoặc bên cạnh máy tính tiền bạn đang có. Không cần SuperKasa.",
    cards: [
      ["wallet", "Không cần SuperKasa", "Máy quẹt thẻ chạy riêng. Bạn nhập số tiền trên máy, khách chạm thẻ hoặc điện thoại là xong. Máy tính tiền cũ vẫn dùng được."],
      ["monitor", "Dùng cùng SuperKasa", "Máy tính tiền tự gửi số tiền sang máy quẹt thẻ. Không phải gõ lại nên không nhầm, và thanh toán được ghi ngay vào hóa đơn."],
      ["chat", "Chúng tôi lo giúp bạn", "Bạn cho biết ngành hàng và doanh thu thẻ ước tính. Chúng tôi chuẩn bị báo giá và nộp hồ sơ ở Teya thay bạn. Bằng tiếng Việt hoặc tiếng Séc."],
    ],
    stepsTitle: "Các bước",
    steps: [
      ["Bạn liên hệ", "Gọi điện, viết e-mail, hoặc khi đăng ký SuperKasa đánh dấu „Tôi muốn có máy quẹt thẻ Teya“. Chúng tôi hỏi ngành hàng, địa chỉ cửa hàng và doanh thu thẻ ước tính mỗi tháng."],
      ["Bạn nhận báo giá", "Bạn thấy phí trên thanh toán thẻ và giá máy. Chưa đồng ý thì chưa ký gì."],
      ["Bạn ký hợp đồng với nhà cung cấp", who((n) => `Chúng tôi nộp hồ sơ ở công ty ${n} thay bạn. Sau đó điều khoản được gửi qua e-mail trực tiếp từ họ. Bạn tự xác minh danh tính và tài khoản ngân hàng, không ai được làm thay.`, "Điều khoản được gửi qua e-mail từ nhà cung cấp dịch vụ thanh toán. Bạn tự xác minh danh tính và tài khoản ngân hàng, không ai được làm thay.")],
      ["Máy được giao tận nơi", "Bật máy, nối internet là nhận thẻ được. Nếu bạn dùng SuperKasa, chúng tôi nối máy với máy tính tiền."],
    ],
    noteTitle: "Ai cung cấp dịch vụ thanh toán",
    note: who(
      (n) => `SuperKasa không cung cấp dịch vụ thanh toán. Dịch vụ do công ty ${n} cung cấp và bạn ký hợp đồng nhận thẻ trực tiếp với họ. SuperKasa là đối tác kinh doanh của họ: giới thiệu báo giá và giúp cài đặt. Chúng tôi nhận hoa hồng từ nhà cung cấp, giá của bạn không cao hơn báo giá bạn đã đồng ý.`,
      "SuperKasa không cung cấp dịch vụ thanh toán. Dịch vụ do một nhà cung cấp dịch vụ thanh toán có giấy phép cung cấp và bạn ký hợp đồng nhận thẻ trực tiếp với họ. SuperKasa là đối tác kinh doanh của họ: giới thiệu báo giá và giúp cài đặt. Chúng tôi nhận hoa hồng từ nhà cung cấp, giá của bạn không cao hơn báo giá bạn đã đồng ý.",
    ),
    faqTitle: "Câu hỏi thường gặp",
    faq: [
      ["Tôi có phải dùng máy tính tiền SuperKasa không?", "Không. Máy quẹt thẻ chạy riêng hoặc bên cạnh máy tính tiền khác. Chỉ SuperKasa mới tự gửi số tiền sang máy quẹt thẻ."],
      ["Chi phí bao nhiêu?", "Thanh toán thẻ từ 0,7 % số tiền. Phí chính xác phụ thuộc chủ yếu vào doanh thu thẻ, nên bạn nhận nó trong báo giá. Báo giá miễn phí và không ràng buộc."],
      ["Mất bao lâu?", "Báo giá thường có trong ngày làm việc tiếp theo. Sau đó tùy vào việc xác minh danh tính ở nhà cung cấp và thời gian giao máy."],
      ["Tôi ký hợp đồng với ai?", "Với nhà cung cấp dịch vụ thanh toán. Họ chuyển tiền thanh toán thẻ thẳng vào tài khoản của bạn. SuperKasa không chạm vào số tiền đó."],
      ["Máy quẹt thẻ có cần internet không?", "Có. Máy kết nối qua Wi-Fi hoặc dữ liệu di động."],
    ],
    ctaTitle: "Bạn muốn nhận báo giá máy quẹt thẻ?",
    ctaText: "Hãy gọi điện hoặc viết e-mail. Chỉ cần ngành hàng, thành phố và doanh thu thẻ ước tính mỗi tháng.",
    mail: "Viết e-mail",
    chat: "Nhắn tin qua chat",
    reach: "Chúng tôi lo cả máy quẹt thẻ lẫn cổng thanh toán Teya cho bạn. Liên hệ info@superkasa.cz, điện thoại +420&nbsp;608&nbsp;886&nbsp;882, hoặc để lại tin nhắn trong chat ở góc dưới bên phải.",
    mailSubject: "Máy quẹt thẻ – xin báo giá",
  },
  en: {
    nav: "Card terminal",
    bnav: "Terminal",
    title: "A card terminal, with or without SuperKasa",
    desc: "We help you get a card payment terminal. It works on its own or next to any POS, so you do not need SuperKasa. Card payments from 0.7%, the exact fee in a quote based on your turnover.",
    h1: "A card terminal, even if you do not use SuperKasa",
    lead: "Want to accept cards? We help you get a payment terminal. It works on its own or next to the POS you already have. You do not need SuperKasa.",
    cards: [
      ["wallet", "Without SuperKasa", "The terminal works on its own. You key in the amount, the customer taps a card or phone and the payment is done. You can keep the POS you have."],
      ["monitor", "With SuperKasa", "The POS sends the amount to the terminal itself. Nothing is retyped, so there are no mistakes, and the payment is recorded on the receipt straight away."],
      ["chat", "We arrange it for you", "Tell us your line of business and rough card turnover. We prepare a quote and file the application with Teya for you. In Czech or Vietnamese."],
    ],
    stepsTitle: "How it works",
    steps: [
      ["You get in touch", "Call, write, or tick “I want a Teya card terminal” when you sign up for SuperKasa. We ask about your line of business, the shop address and rough monthly card turnover."],
      ["You get a quote", "You see the fee on card payments and the terminal price. You sign nothing until you agree with the quote."],
      ["You sign with the provider", who((n) => `We file the application with ${n} for you. The terms then arrive by e-mail directly from them. You verify your identity and bank account yourself. Nobody may do that for you.`, "The terms arrive by e-mail from the payment service provider. You verify your identity and bank account yourself. Nobody may do that for you.")],
      ["The terminal arrives by courier", "Switch it on, connect it to the internet and you can accept cards. If you use SuperKasa, we connect the two."],
    ],
    noteTitle: "Who provides the payment services",
    note: who(
      (n) => `SuperKasa does not provide payment services. They are provided by ${n}, and you sign the card acceptance contract directly with them. SuperKasa is their business partner: we arrange the quote and help with the setup. We receive a commission from the provider. Your price does not rise above the quote you agree to.`,
      "SuperKasa does not provide payment services. They are provided by a licensed payment service provider, and you sign the card acceptance contract directly with them. SuperKasa is their business partner: we arrange the quote and help with the setup. We receive a commission from the provider. Your price does not rise above the quote you agree to.",
    ),
    faqTitle: "Frequent questions",
    faq: [
      ["Do I need the SuperKasa POS?", "No. The terminal works on its own or next to another POS. Only SuperKasa sends the amount to the terminal by itself."],
      ["How much does it cost?", "Card payments cost from 0.7% of the amount. The exact fee depends mostly on your card turnover, so you get it in a quote. The quote is free and does not bind you."],
      ["How long does it take?", "You usually have the quote by the next working day. After that it depends on the identity check at the provider and on delivery of the terminal."],
      ["Who is my contract with?", "With the payment service provider. They pay the money from card payments straight to your account. SuperKasa has no access to it."],
      ["Does the terminal need internet?", "Yes. It connects over Wi-Fi or mobile data."],
    ],
    ctaTitle: "Want a quote for a terminal?",
    ctaText: "Call or write. Your line of business, town and rough monthly card turnover are enough.",
    mail: "Write an e-mail",
    chat: "Message us in the chat",
    reach: "We arrange both the Teya terminal and the Teya payment gateway for you. Write to info@superkasa.cz, call +420&nbsp;608&nbsp;886&nbsp;882, or leave us a message in the chat at the bottom right.",
    mailSubject: "Card terminal – request for a quote",
  },
};
