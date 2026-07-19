#!/usr/bin/env node
// Example 1 — check a key's balance & per-product subscriptions.
// Usage:  node check-balance.mjs sk-YOURKEY
//         node check-balance.mjs            (no arg: mints a fresh anonymous key first)
// Zero dependencies (Node 18+).

const KEY_SERVICE = "https://api.clssai.com/key";
const ME = "https://freem.ai/api/agent/me";

let key = process.argv[2] || "";
if (!key) {
  // Anonymous key: GET the key console once; the issued key is embedded in the page.
  const html = await (await fetch(KEY_SERVICE)).text();
  key = (html.match(/sk-[A-Za-z0-9_-]{40,}/) || [""])[0];
  if (!key) { console.error("Could not mint an anonymous key — pass one explicitly."); process.exit(1); }
  console.log("Minted anonymous key (save it!):", key);
}

const r = await fetch(ME, { headers: { Authorization: "Bearer " + key } });
const d = await r.json();
if (!r.ok) { console.error("Error", r.status, d); process.exit(1); }
console.log("key        :", d.key);
console.log("balance    :", d.balance, "USD (recharge", d.recharge, "+ credit", d.credit, "- consumed", d.consumption + ")");
console.log("subs       :", JSON.stringify(d.subs || {}));
console.log("account    :", (d.account && d.account.user_id) || "(unbound key)");
