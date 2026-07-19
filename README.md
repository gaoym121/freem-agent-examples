# freem agent examples

Two runnable, zero-dependency examples for the freem Agent API (see the live spec at
[freem.ai/agents](https://freem.ai/agents) · [agents.json](https://freem.ai/agents.json) · [llms.txt](https://freem.ai/llms.txt)).

One `sk-` key is the universal credential: a **recharge balance** pays for the LLM gateway
(every fresh key includes a $0.10 trial credit — no card required), and a **per-product
subscription tier** (`subs.search` etc.) gates each product's daily quota.

```bash
# 1) balance + subscriptions (mints an anonymous key if you don't pass one)
node check-balance.mjs
node check-balance.mjs sk-YOURKEY

# 2) product API call — AI search with cited sources
node search-with-key.mjs sk-YOURKEY "why is the sky blue"
```

Requires Node 18+. Code is the documentation — both files are <50 lines.
