import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const code = readFileSync(new URL("../js/umami-superkasa.js", import.meta.url), "utf8");
const id = "11111111-2222-4333-8444-555555555555";
const campaign = "?utm_source=meta&utm_medium=paid_social&utm_campaign=test-superkasa";
const choiceKey = "sk-umami-consent-v1";
const campaignKey = "sk-umami-campaign-v1";
function storage() {
  const values = new Map();
  return { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: key => values.delete(key) };
}
function fixture({ url = "https://superkasa.cz/" + campaign, local = storage(), session = storage(), nav = {}, siteId = id, v2 = false } = {}) {
  const calls = [], events = {}, off = {};
  const button = name => ({ disabled: false, addEventListener: (_, listener) => events[name] = listener });
  const allow = button("yes"), deny = button("no"), status = {};
  const doc = { currentScript: { dataset: { siteId } },
    querySelector: () => ({ dataset: { skLiveConsent: v2 ? "v2" : "", active: "active", inactive: "inactive", blocked: "blocked" },
      querySelector: name => ({ "[data-sk-umami-yes]": allow, "[data-sk-umami-no]": deny, "[data-sk-umami-status]": status })[name] }),
    addEventListener: (_, cb) => events.click = cb };
  const ctx = { URLSearchParams, Event, document: doc, location: new URL(url), navigator: nav,
    fetch: (endpoint, opts) => { calls.push({ endpoint, ...opts, body: JSON.parse(opts.body) }); return Promise.resolve({ ok: true }); },
    window: { dispatchEvent() {}, addEventListener: (name, cb) => off[name] = cb }, localStorage: local, sessionStorage: session };
  runInNewContext(code, ctx);
  const click = (href = "https://app.superkasa.cz/", isTrusted = true) => events.click?.({
    isTrusted, target: { closest: () => ({ href }) }
  });
  return { calls, win: ctx.window, local, session, status, allow, yes: (isTrusted = true) => events.yes?.({isTrusted}), no: () => events.no?.({isTrusted: true}), click, off };
}

test("no pageview or CTA before affirmative, trusted consent; deny stays dark", () => {
  const f = fixture();
  f.yes(false);
  f.click();
  f.no();
  assert.equal(f.calls.length, 0);
  assert.equal(f.session.getItem(campaignKey), null);
  const again = fixture({ local: f.local, session: f.session });
  assert.equal(again.calls.length, 0);
});

test("consented campaign pageview and only real homepage CTA use explicit minimal payload", () => {
  const f = fixture({url: "https://superkasa.cz/" + campaign + "&fbclid=ad-secret&email=mail-secret#other-secret"});
  f.yes();
  f.click("https://app.superkasa.cz/?internal=2");
  f.click(undefined, false);
  f.click();
  assert.equal(f.calls.length, 2);
  assert.equal(f.calls[1].endpoint, "https://gateway.umami.is/api/send");
  assert.equal(f.calls[1].keepalive, true);
  assert.equal(f.calls[1].credentials, "omit");
  assert.equal(f.calls[1].referrerPolicy, "no-referrer");
  assert.deepEqual(f.calls[0].body, { type: "event", payload: { hostname: "superkasa.cz", website: id, url: "/" + campaign }});
  assert.deepEqual(f.calls[1].body.payload, { ...f.calls[0].body.payload, name: "klik-vyzkouset-zdarma" });
});

test("campaign stays in consented tab only, withdrawal stops current and next page", () => {
  const f = fixture(); f.yes();
  const next = fixture({ url: "https://superkasa.cz/vi/cenik.html", local: f.local, session: f.session });
  assert.equal(next.calls[0].body.payload.url, "/vi/cenik.html" + campaign);
  next.click(); assert.equal(next.calls.length, 1);
  next.no(); assert.equal(next.session.getItem(campaignKey), null);
  f.off.storage({ key: choiceKey });
  f.click(); assert.equal(f.calls.length, 1);
  const back = fixture({ local: f.local, session: f.session });
  assert.equal(back.calls.length, 0);
});

test("unapproved, duplicate or incomplete campaign values and unrelated URL data never persist", () => {
  for (const q of [campaign.replace("test-superkasa", "private777"), campaign + "&utm_campaign=test-superkasa", "?utm_source=meta", "?fbclid=private777#private777"]) {
    const f = fixture({url: "https://superkasa.cz/vi/index.html" + q});
    f.yes();
    assert.equal(f.calls[0].body.payload.url, "/vi/");
    assert.equal(f.session.getItem(campaignKey), null);
  }
});

test("browser GPC/DNT, stale consent and storage failures block collection", () => {
  const f = fixture(); f.yes();
  for (const nav of [{ globalPrivacyControl: true }, { doNotTrack: "1" }, { msDoNotTrack: "yes" }]) {
    const x = fixture({ local: f.local, nav });
    assert.equal(x.allow.disabled, true);
    x.yes(); x.click(); assert.equal(x.calls.length, 0);
  }
  f.local.setItem(choiceKey, JSON.stringify({ mode: "allow", time: Date.now() - 91 * 86400000 }));
  assert.equal(fixture({ local: f.local }).calls.length, 0);
  const broken = fixture({ local: { getItem: () => { throw Error("blocked"); }, setItem: () => { throw Error("blocked"); }, removeItem: () => { throw Error("blocked"); } } });
  broken.yes(); broken.click(); assert.equal(broken.calls.length, 0);
});

test("privacy only permits choice; log-in, other hosts and nameless configs never track", () => {
  for (const url of ["https://superkasa.cz/en/ochrana-osobnich-udaju.html", "https://superkasa.cz/prihlaseni.html", "https://app.superkasa.cz/", "http://superkasa.cz/", "https://superkasa.cz/vi/nested/unknown-key.html"]) {
    const f = fixture({ url });
    f.yes(); f.click(); assert.equal(f.calls.length, 0);
  }
  const f = fixture({ siteId: "not-an-id" });
  f.yes(); f.click(); assert.equal(f.calls.length, 0);
});

test("v2 requires a new opt-in; preserves previous refusals and revokes across versions", () => {
  const previous = fixture(); previous.yes();
  const next = fixture({v2:true,local:previous.local});
  assert.equal(next.win.skLivePresenceAllowed,false);
  assert.equal(next.calls.length,0);
  next.yes();
  assert.equal(next.win.skLivePresenceAllowed,true);
  assert.equal(next.calls.length,1);
  next.no(); assert.equal(next.win.skLivePresenceAllowed,false);
  assert.equal(fixture({local:previous.local}).calls.length,0);
});
