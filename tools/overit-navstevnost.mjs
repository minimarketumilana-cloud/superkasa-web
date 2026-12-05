import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const payload = readFileSync(new URL("../js/navstevnost.js", import.meta.url), "utf8");
const endpoint = "https://superkasa-test.matomo.cloud/matomo.php";
function scenario({ url = "https://superkasa.cz/cenik.html?dont-send=private", saved = null, measure = true, navigator = {} } = {}) {
  const handlers = {}, calls = [];
  const controls = Array.from({length: 3}, (_, i) => ({
    setAttribute() {},
    addEventListener(name, cb) { handlers[i + name] = cb; },
  }));
  const panel = {
    dataset: {measure: String(measure), on: "Ano", off: "Ne"},
    querySelector(selector) { return controls[["[data-analytics-yes]", "[data-analytics-no]", "[data-analytics-status]"].indexOf(selector)]; },
  };
  runInNewContext(payload, {
    document: {
      currentScript: {dataset: {siteId: "1", endpoint}},
      querySelector() { return panel; },
      referrer: "https://www.google.com/search?q=private",
    },
    location: new URL(url),
    navigator,
    window: { addEventListener() {} },
    localStorage: { getItem() { return saved; }, setItem(k, v) { saved = v; } },
    URL, URLSearchParams, fetch(...args) { calls.push(args); return Promise.resolve(); },
  });
  return {calls, yes: handlers["0click"], no: handlers["1click"], panel, getSaved: () => saved};
}
const s = scenario();
assert.equal(s.calls.length, 0);
s.no(); assert.equal(s.calls.length, 0);
s.yes(); assert.equal(s.calls.length, 1);
s.yes(); assert.equal(s.calls.length, 1);
const [url, options] = s.calls[0];
assert.equal(url, endpoint);
assert.equal(options.credentials, "omit");
assert.equal(options.referrerPolicy, "no-referrer");
assert.deepEqual(Object.fromEntries(options.body), {
  idsite:"1", rec:"1", send_image:"0", cookie:"0", apiv:"1",
  url:"https://superkasa.cz/cenik.html", urlref:"https://www.google.com",
});
s.no(); assert.equal(scenario({saved:s.getSaved()}).calls.length, 0);
const accepted = JSON.stringify({value:"yes", until: Date.now()+60000});
assert.equal(scenario({saved:accepted}).calls.length, 1);
assert.equal(scenario({measure:false,saved:accepted}).calls.length, 0);
assert.equal(scenario({navigator:{globalPrivacyControl:true},saved:accepted}).calls.length, 0);
assert.equal(scenario({navigator:{doNotTrack:"1"},saved:accepted}).calls.length, 0);
assert.equal(scenario({url:"https://app.superkasa.cz/",saved:accepted}).calls.length, 0);
assert.equal(scenario({url:"https://superkasa.cz/#token",saved:accepted}).calls.length, 0);
assert.equal(scenario({saved:JSON.stringify({value:"yes",until:1})}).calls.length, 0);

const page = file => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const enabled = Boolean(process.env.SK_MATOMO_HOST);
const files = ["index", "obory", "funkce", "cenik", "navody", "jak-zacit", "prihlaseni", "kontakt", "ochrana-osobnich-udaju", "404"];
for (const dir of ["", "vi/", "en/"]) for (const [i, name] of files.entries()) {
  const html = page(dir + name + ".html");
  assert.equal(html.includes("js/navstevnost.js"), enabled && (i < 6 || i === 8), dir + name);
  assert.equal(html.includes('data-measure="true"'), enabled && i < 6, dir + name);
}
assert.equal(page("ochrana-osobnich-udaju.html").includes("Matomo Cloud"), enabled);
console.log("Měření: 30 stránek ve 3 jazycích, kontrola souhlasu, odmítnutí a omezeného datového požadavku.");
