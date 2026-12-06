import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const code = name => readFileSync(new URL("../js/" + name + ".js", import.meta.url), "utf8");
function fixture({ path = "/", search = "", stored, login = false } = {}) {
  const values = new Map(stored ? [["sk-chat-open-once", String(stored)]] : []);
  const sessionStorage = { getItem: k => values.get(k), setItem: (k,v) => values.set(k,v), removeItem: k => values.delete(k) };
  const nav = [], scripts = [], launchers = [];
  const location = { origin: "https://superkasa.cz", search, pathname: path, assign: url => nav.push(url) };
  const window = {}; window.top = window.self = window;
  const document = { body: { append: l => launchers.push(l) }, querySelector: () => launchers[0], getElementById: id => id === "login-form" && login ? {} : null, createElement: () => ({ dataset:{}, setAttribute(){}, removeAttribute(){}, addEventListener(name,fn){this[name] = fn;} }), head: { append: s => scripts.push(s) } };
  const ctx=vm.createContext({window,location,document,sessionStorage,setTimeout(){},MutationObserver:class {observe(){} disconnect(){}}});
  vm.runInContext(code("smartsupp-superkasa"),ctx);
  vm.runInContext(code("pomoc-chat"),ctx);
  return { window, scripts, nav, launchers, values, click: (isTrusted=true) => launchers[0].click({isTrusted,button:0,preventDefault(){}}) };
}
test("a visit always shows contact but does not load Smartsupp", () => { const f=fixture();assert.equal(f.launchers[0].textContent,"Otevřít chat");assert.equal(f.scripts.length,0);f.click(false);assert.equal(f.scripts.length,0);});
test("one click opens Czech chat with optional analytics and marketing denied", () => { const f=fixture();f.click();assert.equal(f.scripts.length,1);assert.deepEqual(Array.from(f.window.smartsupp._, x=>Array.from(x)),[["language","cs"],["analyticsConsent",false],["marketingConsent",false],["chat:open"]]);});
test("one-time request is read and forgotten; old request is ignored", () => { const f=fixture({stored:Date.now()});assert.equal(f.scripts.length,1);assert.equal(f.values.size,0);assert.equal(fixture({stored:Date.now()-40000}).scripts.length,0);});
test("query strings and other pages lead to a clean home only after click", () => { for(const f of [fixture({search:"?anything"}),fixture({path:"/kontakt.html"})]) {f.click();assert.equal(f.scripts.length,0);assert.deepEqual(f.nav,["/"]);assert.equal(f.values.size,1);} });
test("login has neither chat launcher nor provider", () => { const f=fixture({login:true});assert.equal(f.launchers.length,0);assert.equal(f.scripts.length,0);});
test("provider failure leaves a visible standard contact link", () => {const f=fixture();f.click();f.scripts[0].error();assert.deepEqual(f.nav,[]);assert.equal(f.launchers[0].textContent,"Chat se nepřipojil · Kontakt");assert.equal(f.launchers[0].href,"/kontakt.html");});
