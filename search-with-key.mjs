#!/usr/bin/env node
// Example 2 — call a product API (AI search with sources) using the same key.
// The key's per-product subscription tier (subs.search) gates the daily quota;
// absent tier = free tier. Usage:
//   node search-with-key.mjs sk-YOURKEY "why is the sky blue"

const key = process.argv[2];
const query = process.argv[3] || "latest cloudflare workers pricing";
if (!key || key.indexOf("sk-") !== 0) { console.error("Usage: node search-with-key.mjs sk-KEY \"your question\""); process.exit(1); }

const r = await fetch("https://freem.ai/api/search", {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
  body: JSON.stringify({ query, model: "auto" }),
});
const d = await r.json().catch(() => ({}));
if (!r.ok) { console.error("Error", r.status, JSON.stringify(d).slice(0, 300)); process.exit(1); }
console.log("--- answer ---");
console.log(String(d.text || d.summary || "").slice(0, 1200));
console.log("--- sources (" + ((d.sources || []).length) + ") ---");
for (const s of (d.sources || []).slice(0, 5)) console.log("-", s.title || s.url, "→", s.url);
