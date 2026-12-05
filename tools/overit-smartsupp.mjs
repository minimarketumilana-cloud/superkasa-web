import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const code = readFileSync(new URL("../js/smartsupp-superkasa.js", import.meta.url), "utf8");
const mk = () => ({ callbacks: {}, hidden: true, addEventListener(name, fn) { this.callbacks[name] = fn; } });
function fixture({ origin = "https://superkasa.cz", search = "", stored = false, panel = true } = {}) {
  const values = new Map(stored ? [["sk-live-chat-session-v1", "1"]] : []);
  const sessionStorage = { getItem: k => values.get(k), setItem: (k,v) => values.set(k,v), removeItem: k => values.delete(k) };
  const events = [], scripts = [];
  const nodes = { on: mk(), off: mk(), status: mk() };
  const element = { dataset: { error: "Chat se nepodařilo načíst." }, querySelector: s => nodes[s.match(/chat-(.+)\]/)[1]] };
  const location = { origin, search, hash: "", pathname: "/cenik.html", replace: url => events.push(url), reload: () => events.push("reload") };
  const window = {}; window.top = window.self = window;
  const document = { body: {}, querySelector: s => s === "[data-sk-live-chat]" && panel ? element : null, getElementById: () => null, createElement: mk, head: { append: s => scripts.push(s) } };
  vm.runInNewContext(code, { window, document, location, sessionStorage, MutationObserver: class { observe(){} } });
  return { window, scripts, events, nodes, values, allow: (trusted = true) => nodes.on.callbacks.click({ isTrusted: trusted }), revoke: () => nodes.off.callbacks.click({ isTrusted: true }) };
}
test("before permission, and with an untrusted click, no vendor loads", () => { const f = fixture(); f.allow(false); assert.equal(f.scripts.length, 0); });
test("action loads one Czech widget with optional analytics and marketing denied", () => {
  const f = fixture(); f.allow(); f.allow(); assert.equal(f.scripts.length, 1);
  assert.equal(f.scripts[0].src, "https://www.smartsuppchat.com/loader.js");
  assert.equal(f.scripts[0].referrerPolicy, "no-referrer");
  assert.deepEqual(Array.from(f.window.smartsupp._, x => Array.from(x)).slice(0, 4), [["language","cs"],["analyticsConsent",false],["marketingConsent",false],["chat:open"]]);
});
test("local session preference opens presence on the next clean page; withdrawal removes it", () => {
  const f = fixture({ stored: true }); assert.equal(f.scripts.length, 1);
  f.revoke(); assert.equal(f.values.size, 0); assert.deepEqual(f.events, ["reload"]);
});
test("a page with a query only loads after explicit clean navigation", () => {
  const f = fixture({ search: "?token=ignored", stored: true }); assert.equal(f.scripts.length, 0);
  assert.equal(f.nodes.off.hidden,false); f.allow(); assert.deepEqual(f.events, ["/cenik.html"]); assert.equal(f.scripts.length, 0);
});
test("nothing on other origins or pages without a panel", () => {
  for (const options of [{origin:"https://app.superkasa.cz"},{panel:false}]) assert.equal(fixture({stored:true,...options}).scripts.length,0);
});
test("a blocked provider shows a Czech fallback status", () => {
  const f=fixture();f.allow();f.scripts[0].callbacks.error();
  assert.equal(f.nodes.status.textContent,"Chat se nepodařilo načíst.");
});
