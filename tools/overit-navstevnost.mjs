import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const payload = readFileSync(new URL("../js/navstevnost.js", import.meta.url), "utf8");
const decide = (url, token = "1".repeat(32), navigator = {}) => {
  const script = { dataset: {} };
  const injected = [];
  runInNewContext(payload, {
    document: {
      currentScript: { dataset: { siteToken: token } },
      createElement: (tag) => { assert.equal(tag, "script"); return script; },
      head: { append: (value) => injected.push(value) },
    },
    location: new URL(url),
    navigator,
  });
  return injected;
};
const mainUrl = "https://superkasa.cz/";
const [script] = decide(mainUrl);
assert.equal(script.src, "https://static.cloudflareinsights.com/beacon.min.js");
assert.equal(script.referrerPolicy, "no-referrer");
assert.deepEqual(JSON.parse(script.dataset.cfBeacon), { token: "1".repeat(32), spa: false });
for (const [url, token, navigator] of [
  ["http://superkasa.cz/"], ["http://127.0.0.1/"], ["https://app.superkasa.cz/"],
  [mainUrl + "?ref=campaign"], [mainUrl + "#registrace"], [mainUrl, ""],
  [mainUrl, undefined, { globalPrivacyControl: true }], [mainUrl, undefined, { doNotTrack: "1" }],
]) assert.equal(decide(url, token, navigator).length, 0, url);

const page = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const enabled = Boolean(process.env.SK_ANALYTICS_SITE_TOKEN);
const files = ["index", "obory", "funkce", "cenik", "navody", "jak-zacit", "prihlaseni", "kontakt", "ochrana-osobnich-udaju", "404"];
for (const dir of ["", "vi/", "en/"]) {
  for (const [i, name] of files.entries()) {
    const html = page(dir + name + ".html");
    const expected = enabled && i < 6;
    assert.equal(html.includes("js/navstevnost.js"), expected, dir + name);
    assert.equal(html.includes("https://static.cloudflareinsights.com/beacon.min.js"), expected, dir + name);
  }
  assert.equal(page(dir + "index.html").includes("data-site-token="), enabled);
}
assert.equal(page("ochrana-osobnich-udaju.html").includes("Cloudflare Web Analytics"), enabled);
console.log("Měření: 30 stránek ve 3 jazycích, pravidla spuštění a zásady ověřeny.");
