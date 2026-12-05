/* SuperKasa: lokální rozcestník častých otázek. Bez požadavků, cookies a úložiště. */
(() => {
  "use strict";
  if (!document.body || document.getElementById("sk-help-dialog")) return;

  const copy = {
    cs: {
      launcher: "Rychlá poradna", title: "Jak vám můžeme pomoct?", close: "Zavřít poradnu",
      intro: "Vyberte téma nebo napište krátkou otázku. Odpovědi vyhledáme jen tady v prohlížeči.",
      label: "Vaše otázka", placeholder: "Např. Jak se zaregistruji?", send: "Najít odpověď",
      noMatch: "Na tuhle otázku nemáme připravenou odpověď. Zkuste jiné téma, nebo napište přímo nám.",
      contact: "Kontaktovat SuperKasu", topics: "Časté dotazy",
      items: {
        price: ["Cena a tarify", "Aktuální cenu, způsoby platby a podmínky zkoušky najdete v našem ceníku.", "Otevřít ceník", "cenik.html", "cena|cenik|kolik|tarif|predplatne|zdarma|mesicne|zkouska|naklad"],
        start: ["Registrace", "Vlastní pokladnu si založíte registrací. Na registrační stránce můžete použít e-mail nebo nabídnutou registraci přes Google.", "Založit vlastní pokladnu", "@app", "registrace|zaregistrovat|zaregistruji|google|zalozit|ucet|prihlasit|prihlaseni|zacit|start"],
        hardware: ["Tiskárna a vybavení", "Pokladna běží v prohlížeči na počítači, tabletu i mobilu. Postup a vhodné vybavení najdete v návodu.", "Otevřít návod", "jak-zacit.html", "tiskarna|tisknout|tisk|ctecka|zasuvka|hardware|vybaveni|tablet|mobil|pocitac|skener"],
        terminal: ["Platební terminál", "Poptávku fyzického terminálu pro platby na provozovně vyřešíte přímo se SuperKasou. Nejde o platební bránu pro e-shop.", "Poptat platební terminál", "platebni-terminal.html#poptavka", "terminal|platba kartou|platby kartou|karta|kartou|teya|platebni terminal"],
        online: ["Platby v e-shopu", "Platební brána pro platby na webu není totéž co terminál na provozovně. Aktuální možnosti e-shopu jsou na stránce E-shop super.", "Prohlédnout E-shop super", "https://eshopsuper.cz/", "platebni brana|brana|online platba|online platby|online karty|kartou online|platby v eshopu|e-shop|eshop"],
        language: ["Jazyky obsluhy", "Každý člen obsluhy si může vybrat češtinu, vietnamštinu nebo angličtinu. Funkce pokladny najdete v přehledu.", "Prohlédnout funkce", "funkce.html", "jazyk|cestina|cesky|vietnamsky|vietnamstina|anglicky|anglictina|obsluha"],
        support: ["Kontakt a pomoc", "Potřebujete poradit? Otevřete naše kontakty a vyberte si telefon nebo e-mail. Nic neodesíláme automaticky.", "Otevřít kontakt", "kontakt.html", "kontakt|podpora|pomoc|zavolat|telefon|email|e-mail|napsat|clovek"],
      },
    },
    vi: {
      launcher: "Trợ giúp nhanh", title: "Bạn cần hỗ trợ gì?", close: "Đóng trợ giúp",
      intro: "Chọn một chủ đề hoặc nhập câu hỏi ngắn. Câu trả lời được tìm ngay trong trình duyệt này.",
      label: "Câu hỏi của bạn", placeholder: "Ví dụ: Tôi đăng ký như thế nào?", send: "Tìm câu trả lời",
      noMatch: "Chưa có câu trả lời cho câu hỏi này. Bạn hãy chọn chủ đề khác hoặc liên hệ trực tiếp với chúng tôi.",
      contact: "Liên hệ SuperKasa", topics: "Câu hỏi thường gặp",
      items: {
        price: ["Giá và các gói", "Xem bảng giá để biết giá hiện tại, cách thanh toán và điều kiện dùng thử.", "Mở bảng giá", "cenik.html", "gia|bang gia|bao nhieu|chi phi|goi|mien phi|thang|dung thu"],
        start: ["Đăng ký", "Bạn cần đăng ký để tạo máy tính tiền riêng. Trên trang đăng ký, hãy dùng email hoặc chọn Google nếu có tùy chọn này.", "Tạo máy tính tiền", "@app", "dang ky|tai khoan|google|bat dau|dang nhap|tao may"],
        hardware: ["Máy in và thiết bị", "SuperKasa chạy trong trình duyệt trên máy tính, máy tính bảng và điện thoại. Bạn có thể xem cách cài đặt và thiết bị phù hợp trong hướng dẫn.", "Mở hướng dẫn", "jak-zacit.html", "may in|in hoa don|thiet bi|may quet|ma vach|dien thoai|may tinh bang|ket tien"],
        terminal: ["Máy quẹt thẻ", "Hãy liên hệ trực tiếp với SuperKasa để hỏi về máy quẹt thẻ dùng tại cửa hàng. Thiết bị này không phải cổng thanh toán cho website.", "Hỏi giá máy quẹt thẻ", "platebni-terminal.html#poptavka", "may quet the|may thanh toan the|may thanh toan|terminal|teya|thanh toan the tai cua hang|quet the"],
        online: ["Thanh toán trên website", "Cổng thanh toán trên website khác với máy quẹt thẻ tại cửa hàng. Xem các tùy chọn hiện tại tại E-shop super.", "Xem E-shop super", "https://eshopsuper.cz/", "cong thanh toan|thanh toan online|thanh toan tren website|e-shop|eshop|website"],
        language: ["Ngôn ngữ cho nhân viên", "Mỗi nhân viên có thể tự chọn tiếng Séc, tiếng Việt hoặc tiếng Anh. Xem thêm các chức năng của máy tính tiền.", "Xem chức năng", "funkce.html", "ngon ngu|tieng viet|tieng sec|tieng anh|nhan vien"],
        support: ["Liên hệ và hỗ trợ", "Bạn có thể chọn gọi điện hoặc gửi email trên trang liên hệ. Chúng tôi không tự gửi bất kỳ nội dung nào.", "Mở trang liên hệ", "kontakt.html", "lien he|ho tro|giup|goi dien|email|tu van|dien thoai"],
      },
    },
    en: {
      launcher: "Quick help", title: "How can we help?", close: "Close help",
      intro: "Choose a topic or type a short question. Answers are found here in your browser.",
      label: "Your question", placeholder: "For example: How do I sign up?", send: "Find an answer",
      noMatch: "There’s no prepared answer for that question. Try another topic or contact us directly.",
      contact: "Contact SuperKasa", topics: "Popular questions",
      items: {
        price: ["Pricing and plans", "See our price list for current prices, payment options and trial terms.", "Open pricing", "cenik.html", "price|pricing|cost|how much|plan|subscription|free|monthly|trial"],
        start: ["Registration", "Sign up to create your own till. On the registration page, use email or choose Google if it is offered.", "Create your own POS", "@app", "register|registration|sign up|signin|sign in|google|account|login|get started|start"],
        hardware: ["Printers and equipment", "The till runs in a browser on a computer, tablet or phone. The getting-started guide explains setup and equipment.", "Open the setup guide", "jak-zacit.html", "printer|printing|receipt|barcode|scanner|drawer|hardware|equipment|tablet|phone|computer"],
        terminal: ["Card terminal", "Contact SuperKasa directly to ask about a physical card terminal for in-person payments. It is not an online checkout gateway.", "Request a card terminal", "platebni-terminal.html#poptavka", "terminal|card reader|in person|card payment|card payments|teya"],
        online: ["Online shop payments", "An online checkout gateway is different from an in-person terminal. See current online shop options on E-shop super.", "View E-shop super", "https://eshopsuper.cz/", "gateway|online payment|online payments|online cards|web payment|online shop|e-shop|eshop"],
        language: ["Languages for staff", "Each member of staff can choose Czech, Vietnamese or English. Explore the other POS features on our site.", "View features", "funkce.html", "language|vietnamese|czech|english|staff"],
        support: ["Contact and support", "Visit our contact page to choose phone or email. Nothing is sent automatically.", "Open contact details", "kontakt.html", "contact|help|support|call|phone|email|e-mail|person"],
      },
    },
  };
  const pageLang = (document.documentElement.lang || "cs").toLowerCase().split("-")[0];
  const lang = Object.hasOwn(copy, pageLang) ? pageLang : "cs";
  const t = copy[lang];
  const href = (dest) => dest === "@app" ? "https://app.superkasa.cz/" + (lang === "cs" ? "" : "?lang=" + lang) : dest;
  const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim();

  const match = (text) => {
    const query = normalize(text);
    if (!query) return null;
    let best = null, bestScore = 0;
    for (const [key, item] of Object.entries(t.items)) {
      let score = 0;
      for (const phrase of item[4].split("|").map(normalize)) {
        if (!phrase) continue;
        const phraseWords = phrase.split(" ");
        const isPhrase = phraseWords.length > 1;
        if ((" " + query + " ").includes(" " + phrase + " ")) score = Math.max(score, isPhrase ? 20 + phraseWords.length + phrase.length / 100 : 8 + phrase.length / 100);
        else if (!isPhrase && phrase.length >= 5 && query.split(" ").some((token) => token.startsWith(phrase))) score = Math.max(score, 4 + phrase.length / 100);
      }
      if (score > bestScore) { best = key; bestScore = score; }
    }
    return best;
  };

  function element(tag, attributes = {}, text = "") {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    if (text) node.textContent = text;
    return node;
  }

  const dialog = element("dialog", { id: "sk-help-dialog", class: "sk-help-dialog", "aria-labelledby": "sk-help-title" });
  if (typeof dialog.showModal !== "function") return;
  const settings = document.querySelector("[data-sk-live-chat]");
  const launcher = settings ? ({cs: "Poradna a chat", vi: "Trợ giúp và chat", en: "Help and chat"})[lang] : t.launcher;
  const launch = element("button", { class: "sk-help-launch", type: "button", "aria-controls": dialog.id, "aria-haspopup": "dialog" }, launcher);
  const title = element("h2", { id: "sk-help-title", tabindex: "-1" }, t.title);
  const close = element("button", { class: "sk-help-close", type: "button", "aria-label": t.close }, "×");
  const head = element("div", { class: "sk-help-head" });
  head.append(title, close);
  const intro = element("p", { class: "sk-help-intro" }, t.intro);
  const group = element("div", { class: "sk-help-topics", role: "group", "aria-label": t.topics });
  const buttons = new Map();
  const result = element("div", { class: "sk-help-result", "aria-live": "polite", "aria-atomic": "true" });
  function show(key) {
    for (const [id, button] of buttons) button.setAttribute("aria-pressed", String(key === id));
    const item = key ? t.items[key] : null;
    // Keep the live region in the DOM before replacing its content; no typed text is stored or echoed.
    result.replaceChildren(element("p", {}, item ? item[1] : t.noMatch), element("a", { href: item ? href(item[3]) : "kontakt.html" }, item ? item[2] : t.contact));
  }
  for (const [key, item] of Object.entries(t.items)) {
    const button = element("button", { type: "button", "aria-pressed": "false" }, item[0]);
    button.addEventListener("click", () => show(key));
    buttons.set(key, button);
    group.append(button);
  }

  const form = element("form", { class: "sk-help-form" });
  const label = element("label", { for: "sk-help-question" }, t.label);
  const input = element("input", { id: "sk-help-question", type: "search", placeholder: t.placeholder, maxlength: "180", autocomplete: "off", spellcheck: "false", required: "" });
  const submit = element("button", { type: "submit" }, t.send);
  const tools = element("div", { class: "sk-help-form-row" });
  tools.append(input, submit);
  form.append(label, tools);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    show(match(input.value.trim()));
    input.value = "";
  });

  dialog.append(head, intro, group, form, result);
  if (settings) {
    const live = element("a", { href: "#nastaveni-chatu" }, settings.querySelector("legend").textContent);
    live.addEventListener("click", () => dialog.close());
    dialog.append(live);
  }
  document.body.append(launch, dialog);
  launch.addEventListener("click", () => {
    if (dialog.open) return;
    dialog.showModal();
    title.focus();
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    input.value = "";
    launch.focus();
  });
})();
