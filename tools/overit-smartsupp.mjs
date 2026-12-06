import test from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readFileSync } from "node:fs";
const code = name => readFileSync(new URL("../js/" + name + ".js", import.meta.url), "utf8");
function fixture({ path = "/", search = "", stored, login = false, passive = false, mobile = false } = {}) {
  const values = new Map(stored ? [["sk-chat-open-once", String(stored)]] : []);
  const sessionStorage = { getItem: k => values.get(k), setItem: (k,v) => values.set(k,v), removeItem: k => values.delete(k) };
  const nav = [], scripts = [], launchers = [], listeners = {}, timers = [];
  const classes = new Set(); let frame;
  const location = { origin: "https://superkasa.cz", search, pathname: path, assign: url => nav.push(url), reload: () => nav.push("reload") };
  const window = {matchMedia: () => ({matches: mobile}), skLivePresenceAllowed: passive, addEventListener: (event,fn) => {listeners[event]=fn;} }; window.top = window.self = window;
  const document = { documentElement: {classList:{add:k=>classes.add(k),remove:k=>classes.delete(k),toggle:(k,on)=>on?classes.add(k):classes.delete(k)}}, body: { append: l => launchers.push(l) }, querySelector: () => launchers[0], getElementById: id => id === "login-form" && login ? {} : id === "widgetMessengerFrame" ? frame : null, createElement: () => ({ dataset:{}, setAttribute(k,v){this[k]=v;}, getAttribute(k){return this[k];}, removeAttribute(k){delete this[k];}, addEventListener(name,fn){this[name] = fn;} }), head: { append: s => scripts.push(s) } };
  const ctx=vm.createContext({window,location,document,sessionStorage,URLSearchParams,getComputedStyle:()=>({visibility:"visible"}),history:{replaceState(){location.search="";}},setTimeout(fn,delay){timers.push({fn,delay});},clearTimeout(){},MutationObserver:class {observe(){} disconnect(){}}});
  vm.runInContext(code("smartsupp-superkasa"),ctx);
  vm.runInContext(code("pomoc-chat"),ctx);
  return { window, scripts, nav, launchers, values, classes,
    interval: delay=>timers.filter(t=>t.delay===delay).at(-1)?.fn(),
    showFrame: styled=>{frame={getBoundingClientRect:()=>({width:390,height:660}),contentDocument:{styleSheets:{length:Number(styled)}}};window.skSyncChatLauncher();},
    hideFrame:()=>{frame=null;window.skSyncChatLauncher();}, change(value){window.skLivePresenceAllowed=value; listeners["sk-live-presence-choice"]?.();}, click: (isTrusted=true) => launchers[0].click({isTrusted,button:0,preventDefault(){}}) };
}
test("a visit always shows contact but does not load Smartsupp", () => { const f=fixture();assert.equal(f.launchers[0]["aria-label"],"Otevřít chat");assert.equal(f.scripts.length,0);f.click(false);assert.equal(f.scripts.length,0);});
test("one click opens Czech chat with optional analytics and marketing denied", () => { const f=fixture();f.click();assert.equal(f.scripts.length,1);assert.deepEqual(Array.from(f.window.smartsupp._, x=>Array.from(x)),[["language","cs"],["analyticsConsent",false],["marketingConsent",false],["chat:open"]]);});
test("one-time request is read and forgotten; old request is ignored", () => { const f=fixture({stored:Date.now()});assert.equal(f.scripts.length,1);assert.equal(f.values.size,0);assert.equal(fixture({stored:Date.now()-40000}).scripts.length,0);});
test("query strings and other pages lead to a clean home only after click", () => { for(const f of [fixture({search:"?anything"}),fixture({path:"/kontakt.html"})]) {f.click();assert.equal(f.scripts.length,0);assert.deepEqual(f.nav,["/"]);assert.equal(f.values.size,1);} });
test("login has neither chat launcher nor provider", () => { const f=fixture({login:true});assert.equal(f.launchers.length,0);assert.equal(f.scripts.length,0);});
test("provider failure leaves a visible standard contact link", () => {const f=fixture();f.click();f.scripts[0].error();assert.deepEqual(f.nav,[]);assert.equal(f.launchers[0]["aria-label"],"Chat se nepřipojil · Kontakt");assert.equal(f.launchers[0].href,"/kontakt.html");});

test("new opt-in loads visitor presence once without opening chat; withdrawing reloads", () => {
  const f=fixture();f.change(true);f.change(true);assert.equal(f.scripts.length,1);
  assert.equal(Array.from(f.window.smartsupp._, x=>x[0]).includes("chat:open"),false);
  f.click();assert.equal(Array.from(f.window.smartsupp._, x=>x[0]).includes("chat:open"),true);
  f.change(false);assert.deepEqual(f.nav,["reload"]);
});
test("known campaign is stripped before passive load; unknown data prevents it", () => {
  const search="?utm_source=meta&utm_medium=paid_social&utm_campaign=test-superkasa&fbclid=test";
  assert.equal(fixture({search,passive:true}).scripts.length,1);
  assert.equal(fixture({search:search+"&email=test",passive:true}).scripts.length,0);
  assert.equal(fixture({search,passive:false}).scripts.length,0);
});
test("mobile chat leaves space for the site navigation", () => {
  const f=fixture({mobile:true});
  f.click();
  assert.equal(f.window._smartsupp.offsetY, 80);
});

test("unstyled vendor frame stays invisible and restores a working contact", () => {
  const f=fixture();f.click();f.showFrame(false);
  assert.equal(f.classes.has("sk-chat-ready"),false);
  f.interval(2400);
  assert.equal(f.classes.has("sk-chat-unavailable"),true);
  assert.equal(f.launchers[0].hidden,false);
  assert.equal(f.launchers[0].href,"/kontakt.html");
});
test("styled window appears only after click; minimized state uses our own bubble", () => {
  const f=fixture({passive:true}); f.showFrame(true);
  assert.equal(f.classes.has("sk-chat-ready"),false);
  f.click();assert.equal(f.classes.has("sk-chat-ready"),true);
  assert.equal(f.launchers[0].hidden,true);
  f.hideFrame();assert.equal(f.launchers[0].hidden,false);
});
