// Texty stránky „Platební terminál“ (platebni-terminal.html) ve všech jazycích. Bez importů – čte je i patička.
// Terminál zprostředkujeme i obchodům, které SuperKasu nemají. Platební služby neposkytuje SuperKasa:
// smlouvu uzavírá obchodník přímo s poskytovatelem (ACQUIRER). Veřejná stránka neuvádí sazby ani logo poskytovatele.
// Značku poskytovatele doplňte teprve po písemném schválení marketingových materiálů.

/** Jméno poskytovatele platebních služeb. Prázdné = stránka ho nejmenuje („licencovaný poskytovatel“). */
export const ACQUIRER = "";

const who = (named, generic) => (ACQUIRER ? named(ACQUIRER) : generic);

export const TERMINAL = {
  cs: {
    nav: "Platební terminál",
    title: "Platební terminál přes SuperKasu",
    desc: "Poptávka platebního terminálu přes SuperKasu. Pro platby kartou na provozovně, i s vlastní pokladnou. Nabídka podle obratu, bez závazku.",
    h1: "Platební terminál přes SuperKasu",
    lead: "Chcete přijímat karty na provozovně? Pomůžeme vám s poptávkou platebního terminálu, i když používáte jinou pokladnu. Tato nabídka je na fyzický terminál, ne na platební bránu pro e-shop.",
    offerTitle: "Platební terminál pro vaši provozovnu",
    offerText: "S nezávaznou poptávkou vám pomůžeme přímo my. SuperKasu k terminálu nepotřebujete.",
    inquiry: "Poptat platební terminál",
    cards: [
      ["wallet", "Bez SuperKasy", "Terminál funguje sám. Částku zadáte na terminálu, zákazník přiloží kartu nebo telefon a je zaplaceno. Pokladnu si můžete nechat tu, kterou máte."],
      ["monitor", "Se SuperKasou", "Kasa pošle částku na terminál sama. Nic nepřepisujete, takže se nespletete, a platba se hned zapíše k účtence."],
      ["chat", "Vyřídíme to s vámi", "Řeknete nám obor a přibližné tržby kartou. Připravíme nabídku a provedeme vás objednávkou. Česky i vietnamsky."],
    ],
    stepsTitle: "Jak to probíhá",
    steps: [
      ["Ozvete se nám", "Zavoláte nebo napíšete. Zeptáme se na obor, adresu provozovny a přibližné měsíční tržby kartou."],
      ["Dostanete nabídku", "Uvidíte poplatek z plateb kartou a cenu terminálu. Nic nepodepisujete, dokud s nabídkou nesouhlasíte."],
      ["Smlouvu uzavřete s poskytovatelem", who((n) => `Podmínky vám přijdou e-mailem od společnosti ${n}. Ověření totožnosti a bankovního účtu uděláte sami, nikdo to za vás vyplnit nesmí.`, "Podmínky vám přijdou e-mailem od poskytovatele platebních služeb. Ověření totožnosti a bankovního účtu uděláte sami, nikdo to za vás vyplnit nesmí.")],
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
      ["Kolik to stojí?", "Platíte procento z plateb kartou. Jeho výše závisí hlavně na tržbách kartou, proto ji dostanete v nabídce a ne v ceníku. Nabídka je zdarma a k ničemu vás nezavazuje."],
      ["Jak dlouho to trvá?", "Termín závisí na nabídce, ověření u poskytovatele a doručení terminálu."],
      ["S kým budu mít smlouvu?", "S poskytovatelem platebních služeb. Peníze z plateb kartou vám posílá on, přímo na váš účet. SuperKasa k nim nemá přístup."],
      ["Potřebuji k terminálu internet?", "Ano. Terminál se připojuje přes Wi-Fi nebo mobilní data."],
    ],
    ctaTitle: "Poptávka terminálu přímo u SuperKasy",
    ctaText: "Napište nebo zavolejte přímo nám. Pro nezávaznou nabídku nám stačí obor, město a přibližné měsíční tržby kartou. Smlouvu o přijímání karet uzavíráte přímo s poskytovatelem platebních služeb.",
    mail: "Napsat poptávku",
    mailSubject: "Poptávka: platební terminál",
  },
  vi: {
    nav: "Máy quẹt thẻ",
    title: "Máy quẹt thẻ qua SuperKasa",
    desc: "Đăng ký nhận báo giá máy quẹt thẻ qua SuperKasa. Dành cho thanh toán thẻ tại cửa hàng, kể cả khi dùng máy tính tiền khác.",
    h1: "Máy quẹt thẻ qua SuperKasa",
    lead: "Bạn muốn nhận thanh toán thẻ tại cửa hàng? Chúng tôi giúp bạn hỏi giá máy quẹt thẻ, kể cả khi bạn đang dùng máy tính tiền khác. Đây là thiết bị tại cửa hàng, không phải cổng thanh toán cho website.",
    offerTitle: "Máy quẹt thẻ cho cửa hàng của bạn",
    offerText: "Chúng tôi giúp bạn nhận báo giá không ràng buộc. Bạn không cần phải dùng SuperKasa.",
    inquiry: "Yêu cầu báo giá máy quẹt thẻ",
    cards: [
      ["wallet", "Không cần SuperKasa", "Máy quẹt thẻ chạy riêng. Bạn nhập số tiền trên máy, khách chạm thẻ hoặc điện thoại là xong. Máy tính tiền cũ vẫn dùng được."],
      ["monitor", "Dùng cùng SuperKasa", "Máy tính tiền tự gửi số tiền sang máy quẹt thẻ. Không phải gõ lại nên không nhầm, và thanh toán được ghi ngay vào hóa đơn."],
      ["chat", "Chúng tôi làm cùng bạn", "Bạn cho biết ngành hàng và doanh thu thẻ ước tính. Chúng tôi chuẩn bị báo giá và hướng dẫn đặt máy. Bằng tiếng Việt hoặc tiếng Séc."],
    ],
    stepsTitle: "Các bước",
    steps: [
      ["Bạn liên hệ", "Gọi điện hoặc viết e-mail. Chúng tôi hỏi ngành hàng, địa chỉ cửa hàng và doanh thu thẻ ước tính mỗi tháng."],
      ["Bạn nhận báo giá", "Bạn thấy phí trên thanh toán thẻ và giá máy. Chưa đồng ý thì chưa ký gì."],
      ["Bạn ký hợp đồng với nhà cung cấp", who((n) => `Điều khoản được gửi qua e-mail từ công ty ${n}. Bạn tự xác minh danh tính và tài khoản ngân hàng, không ai được làm thay.`, "Điều khoản được gửi qua e-mail từ nhà cung cấp dịch vụ thanh toán. Bạn tự xác minh danh tính và tài khoản ngân hàng, không ai được làm thay.")],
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
      ["Chi phí bao nhiêu?", "Bạn trả một tỷ lệ phần trăm trên thanh toán thẻ. Mức phí phụ thuộc chủ yếu vào doanh thu thẻ, nên bạn nhận nó trong báo giá chứ không phải trong bảng giá. Báo giá miễn phí và không ràng buộc."],
      ["Mất bao lâu?", "Thời gian phụ thuộc vào báo giá, bước xác minh của nhà cung cấp và việc giao máy."],
      ["Tôi ký hợp đồng với ai?", "Với nhà cung cấp dịch vụ thanh toán. Họ chuyển tiền thanh toán thẻ thẳng vào tài khoản của bạn. SuperKasa không chạm vào số tiền đó."],
      ["Máy quẹt thẻ có cần internet không?", "Có. Máy kết nối qua Wi-Fi hoặc dữ liệu di động."],
    ],
    ctaTitle: "Hỏi giá máy quẹt thẻ trực tiếp qua SuperKasa",
    ctaText: "Hãy gọi hoặc viết email trực tiếp cho chúng tôi. Chỉ cần ngành hàng, thành phố và doanh thu thẻ ước tính mỗi tháng. Bạn ký hợp đồng nhận thanh toán thẻ trực tiếp với đơn vị cung cấp dịch vụ thanh toán.",
    mail: "Gửi yêu cầu báo giá",
    mailSubject: "Yêu cầu báo giá máy quẹt thẻ",
  },
  en: {
    nav: "Card terminal",
    title: "Card terminal through SuperKasa",
    desc: "Request a quote for a card terminal through SuperKasa. For in-person card payments, with or without a SuperKasa till.",
    h1: "Card terminal through SuperKasa",
    lead: "Want to accept cards in person? We can help you request a terminal, whether you use SuperKasa or another till. This is a physical terminal, not an online checkout gateway.",
    offerTitle: "A card terminal for your business",
    offerText: "We'll help you get a quote with no obligation. You don't need a SuperKasa till to request it.",
    inquiry: "Request a card terminal",
    cards: [
      ["wallet", "Without SuperKasa", "The terminal works on its own. You key in the amount, the customer taps a card or phone and the payment is done. You can keep the POS you have."],
      ["monitor", "With SuperKasa", "The POS sends the amount to the terminal itself. Nothing is retyped, so there are no mistakes, and the payment is recorded on the receipt straight away."],
      ["chat", "We do it with you", "Tell us your line of business and rough card turnover. We prepare a quote and walk you through the order. In Czech or Vietnamese."],
    ],
    stepsTitle: "How it works",
    steps: [
      ["You get in touch", "Call or write. We ask about your line of business, the shop address and rough monthly card turnover."],
      ["You get a quote", "You see the fee on card payments and the terminal price. You sign nothing until you agree with the quote."],
      ["You sign with the provider", who((n) => `The terms arrive by e-mail from ${n}. You verify your identity and bank account yourself. Nobody may do that for you.`, "The terms arrive by e-mail from the payment service provider. You verify your identity and bank account yourself. Nobody may do that for you.")],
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
      ["How much does it cost?", "You pay a percentage of card payments. It depends mostly on your card turnover, so you get it in a quote and not in a price list. The quote is free and does not bind you."],
      ["How long does it take?", "Timing depends on the quote, the provider’s verification and terminal delivery."],
      ["Who is my contract with?", "With the payment service provider. They pay the money from card payments straight to your account. SuperKasa has no access to it."],
      ["Does the terminal need internet?", "Yes. It connects over Wi-Fi or mobile data."],
    ],
    ctaTitle: "Get a card terminal quote through SuperKasa",
    ctaText: "Contact us directly by phone or email. Tell us your line of business, town and rough monthly card turnover. Your card acceptance agreement is directly with the payment service provider.",
    mail: "Email your enquiry",
    mailSubject: "Request for a card terminal",
  },
};
