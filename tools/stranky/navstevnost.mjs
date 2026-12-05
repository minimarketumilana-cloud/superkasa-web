// Nezapíná se bez obou veřejných hodnot. API klíč nesmí do sestavení ani do repozitáře.
const host = process.env.SK_MATOMO_HOST || "";
export const analyticsSiteId = process.env.SK_MATOMO_SITE_ID || "";
if ((host || analyticsSiteId) && (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.matomo\.cloud$/.test(host)
  || !/^[1-9]\d{0,8}$/.test(analyticsSiteId))) throw new Error("Zadejte host účtu Matomo Cloud a číselné ID webu.");
export const analyticsConnect = host ? `https://${host}/matomo.php` : "";
export const analyticsFiles = new Set(["index.html", "obory.html", "funkce.html", "cenik.html", "navody.html", "jak-zacit.html"]);
const copy = {
  cs: ["Nastavení měření návštěvnosti", "Se souhlasem měříme čas návštěvy, navštívené stránky a zdroj příchodu. Zůstává bez analytických cookies.", "Povolit měření", "Nepovolit měření", "Měření je povolené.", "Měření je vypnuté.", "Ochrana osobních údajů", "Na vybraných stránkách je měření návštěvnosti volitelné."],
  vi: ["Cài đặt đo lưu lượng", "Nếu bạn đồng ý, chúng tôi ghi nhận thời điểm truy cập, trang đã xem và nguồn truy cập. Không dùng cookie phân tích.", "Cho phép đo", "Không cho phép đo", "Đã cho phép đo.", "Đã tắt đo.", "Quyền riêng tư", "Bạn có thể chọn có đo lưu lượng trên một số trang hay không."],
  en: ["Traffic measurement settings", "With your consent, we measure visit times, pages viewed, and referral sources. No analytics cookies are used.", "Allow measurement", "Decline measurement", "Measurement is on.", "Measurement is off.", "Privacy notice", "Traffic measurement is optional on selected pages."],
};
export const analyticsFooter = (lang) => copy[lang][7];
export const analyticsPanel = (lang, measure) => {
  const [title, intro, allow, decline, on, off, privacy] = copy[lang];
  return `<section class="section u-pt-24"><div class="wrap"><fieldset class="sk-analytics" data-analytics-panel data-measure="${measure}" data-on="${on}" data-off="${off}"><legend>${title}</legend><p>${intro} <a href="ochrana-osobnich-udaju.html">${privacy}</a></p><div class="actions"><button type="button" class="btn btn-ghost" data-analytics-no aria-pressed="false">${decline}</button><button type="button" class="btn btn-ghost" data-analytics-yes aria-pressed="false">${allow}</button></div><p data-analytics-status role="status"></p></fieldset></div></section>`;
};
