// Default build contains no analytics script, endpoints or controls.
const enabled = process.env.SK_UMAMI_ENABLE === "1";
const siteId = process.env.SK_UMAMI_SITE_ID;
if (enabled && !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(siteId || "")) {
  throw new Error("Pro Umami zadejte veřejné ID webu (UUID), ne API klíč.");
}
export const umamiEnabled = enabled;
export const umamiConnect = enabled ? " https://gateway.umami.is/api/send" : "";
const tracked = new Set(["index.html", "obory.html", "cenik.html", "funkce.html", "navody.html", "jak-zacit.html"]);
export const umamiPage = file => enabled && (tracked.has(file) || file === "ochrana-osobnich-udaju.html");
export const umamiScript = up => `<script src="${up}js/umami-superkasa.js?v=4" data-site-id="${siteId}" defer></script>\n`;
const copy = {
  cs: {
    title: "Měření návštěvnosti", intro: "S vaším souhlasem měříme návštěvnost v Umami a ve Smartsuppu vidíme, které stránky si právě prohlížíte. Web i chat fungují bez měření.",
    yes: "Povolit měření", no: "Nepovolit měření", active: "Měření je povolené. Volbu můžete kdykoli změnit.",
    inactive: "Měření je vypnuté.", blocked: "Měření blokuje nastavení soukromí vašeho prohlížeče.",
    privacy: "Ochrana osobních údajů", summary: "Na vybraných stránkách je volitelné měření návštěvnosti."
  },
  vi: {
    title: "Thống kê lượt truy cập", intro: "Nếu bạn đồng ý, Umami ghi nhận lượt truy cập và Smartsupp hiển thị những trang bạn đang xem. Trang web và chat vẫn hoạt động nếu bạn không đồng ý.",
    yes: "Cho phép thống kê", no: "Không cho phép thống kê", active: "Đã bật thống kê. Bạn có thể thay đổi lựa chọn bất kỳ lúc nào.",
    inactive: "Đã tắt thống kê.", blocked: "Cài đặt quyền riêng tư của trình duyệt đang chặn thống kê.",
    privacy: "Quyền riêng tư", summary: "Một số trang có thống kê lượt truy cập tùy chọn."
  },
  en: {
    title: "Website analytics", intro: "With your permission, Umami measures visits and Smartsupp shows us which pages you are viewing live. The website and chat work without analytics.",
    yes: "Allow analytics", no: "Do not allow analytics", active: "Analytics are enabled. You can change this at any time.",
    inactive: "Analytics are off.", blocked: "Your browser privacy settings block analytics.",
    privacy: "Privacy notice", summary: "Optional analytics are available on selected pages."
  }
};
export const umamiPanel = (lang, file) => {
  const t = copy[lang];
  return `<section class="section u-pt-24" id="mereni"><div class="wrap"><fieldset class="sk-umami" data-sk-umami data-sk-live-consent="v2" data-active="${t.active}" data-inactive="${t.inactive}" data-blocked="${t.blocked}"><legend>${t.title}</legend><p>${t.intro}${file === "ochrana-osobnich-udaju.html" ? "" : ` <a href="ochrana-osobnich-udaju.html#mereni">${t.privacy}</a>`}</p><div class="actions"><button type="button" class="btn btn-ghost" data-sk-umami-yes>${t.yes}</button><button type="button" class="btn btn-ghost" data-sk-umami-no>${t.no}</button></div><p role="status" data-sk-umami-status>${t.inactive}</p></fieldset></div></section>`;
};
export const umamiFooterLink = lang => `<li><a href="ochrana-osobnich-udaju.html#mereni">${copy[lang].title}</a></li>`;
const oldFoot = {
  cs: "Tento web nepoužívá cookies ani sledovací nástroje.",
  vi: "Trang web này không dùng cookie hay công cụ theo dõi.",
  en: "This website uses no cookies or tracking tools."
};
export const umamiFooter = (lang, text) => enabled ? text.replace(oldFoot[lang], copy[lang].summary) : text;
export const umamiPrivacySummary = (lang, items) => enabled ? [copy[lang].summary, ...items.slice(1)] : items;
export const umamiPrivacy = `<li>Pokud měření povolíte, Umami zaznamená zobrazení vybraných veřejných stránek, kliknutí na tlačítko Vyzkoušet zdarma na úvodu a povolené kódy kampaní. Kliknutí není dokončená registrace. Neposíláme jména, kontakty, text z chatu, jedinečná reklamní ID ani jiné parametry adresy. Účelem je zjistit, co lidé na webu používají. Právním základem je souhlas (čl. 6 odst. 1 písm. a) GDPR).</li>
      <li>Volbu ukládáme do úložiště prohlížeče na 90 dní. Jen při povoleném měření si pro tento panel prohlížeče uchováme kód kampaně nejdéle 30 minut. Umami pro měření nepoužívá cookies. Smartsupp může pro živý přehled uložit identifikátor návštěvy v prohlížeči. Souhlas můžete kdykoli odvolat v <a href="#mereni">nastavení měření</a>. Odvolání nemění zákonnost předchozího měření.</li>
      <li>Měření zpracovává služba Umami Cloud. Analytická data v tarifu Hobby jsou uložena v regionu EU a uchovávají se běžně 6 měsíců. Při doručení požadavku Umami technicky zpracuje IP adresu a údaje prohlížeče; IP může použít pro odhad polohy a odvození identifikátoru relace, ale neukládá ji jako pole standardních analytických záznamů. Součástí provozních či bezpečnostních záznamů být může. Uložení analytiky v EU nevylučuje provozní zpracování mimo EU. Podrobnosti viz <a href="https://umami.is/privacy">ochrana soukromí Umami</a> a <a href="https://umami.is/dpa">podmínky zpracování údajů</a>.</li>`;
