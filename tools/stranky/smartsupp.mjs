const allowed = new Set(["index.html", "obory.html", "cenik.html", "funkce.html", "navody.html", "jak-zacit.html"]);
export const liveChat = file => allowed.has(file);
export const chatPrivacy = `<li>Živý chat na vybraných veřejných stránkách poskytuje Smartsupp.com, s.r.o. Spustí se jen po vaší volbě. Smartsupp při provozu chatu zpracovává technické údaje (například IP adresu, prohlížeč, navštívenou stránku a identifikátor chatu) a zprávu a údaje, které mu sami předáte. Po povolení lze vidět vaši přítomnost na webu i před odesláním zprávy. Smartsupp může uložit údaje pro zachování chatu. Volbu na SuperKase můžete zrušit v <a href="index.html#nastaveni-chatu">nastavení živého chatu</a>. Podrobnosti viz <a href="https://help.smartsupp.com/cs/articles/12647741-ochrana-dat-gdpr">ochrana dat Smartsupp</a>.</li>`;
const text = {
  cs: ["Živý chat", "Po zapnutí uvidíme vaši přítomnost na webu a můžete nám napsat přes Smartsupp. Bez povolení je dostupná rychlá poradna.", "Povolit a otevřít chat", "Vypnout živý chat", "Chat se nepodařilo načíst. Využijte poradnu nebo kontakt.", "O ochraně údajů"],
  vi: ["Trò chuyện trực tiếp", "Khi bật, chúng tôi có thể thấy bạn đang truy cập và bạn có thể nhắn qua Smartsupp. Bạn vẫn dùng được mục trợ giúp khi không bật.", "Cho phép và mở chat", "Tắt trò chuyện trực tiếp", "Không mở được chat. Bạn có thể dùng mục trợ giúp hoặc liên hệ với chúng tôi.", "Quyền riêng tư"],
  en: ["Live chat", "When enabled, we can see that you are on the site and you can message us via Smartsupp. Quick help works without enabling it.", "Allow and open chat", "Turn off live chat", "Chat could not load. Use quick help or contact us instead.", "Privacy notice"]
};
export function chatSettings(lang) {
  const [title, intro, open, off, error, privacy] = text[lang];
  return `<section class="section u-pt-24" id="nastaveni-chatu"><div class="wrap"><fieldset class="sk-umami" data-sk-live-chat data-error="${error}"><legend>${title}</legend><p>${intro} <a href="ochrana-osobnich-udaju.html">${privacy}</a></p><div class="actions"><button type="button" class="btn btn-ghost" data-sk-live-chat-on>${open}</button><button type="button" class="btn btn-ghost" data-sk-live-chat-off hidden>${off}</button></div><p role="status" data-sk-live-chat-status></p></fieldset></div></section>`;
}
