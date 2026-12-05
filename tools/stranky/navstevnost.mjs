// Ve výchozím stavu se na web nepřidává měření ani výjimka v CSP.
export const analyticsToken = process.env.SK_ANALYTICS_SITE_TOKEN || "";
if (analyticsToken && !/^[a-f0-9]{32}$/i.test(analyticsToken)) {
  throw new Error("SK_ANALYTICS_SITE_TOKEN musí být veřejný token webu (32 hex znaků), ne přístupový klíč k účtu.");
}

export const analyticsFiles = new Set(["index.html", "obory.html", "funkce.html", "cenik.html", "navody.html", "jak-zacit.html"]);
export const analyticsScript = "https://static.cloudflareinsights.com/beacon.min.js";
export const analyticsConnect = "https://cloudflareinsights.com/cdn-cgi/rum";
export const analyticsFooter = {
  cs: 'Web nepoužívá reklamní cookies. Na vybraných stránkách měří souhrnnou návštěvnost bez cookies.',
  vi: 'Trang web không dùng cookie quảng cáo. Một số trang đo lưu lượng truy cập tổng hợp mà không dùng cookie.',
  en: 'This site uses no advertising cookies. Selected pages measure aggregate traffic without cookies.',
};
