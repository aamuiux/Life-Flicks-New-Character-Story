---
name: minimal-credits
description: "Spend the fewest tokens/credits for the best result — e.g. one ElevenLabs generation, not 3 takes"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 4b8d7941-4dbb-47e5-8958-476a58d2c6b0
  modified: 2026-12-10T21:20:09.912Z
---

On 2026-12-11 the user objected that I generated 3 ElevenLabs takes via the MCP (~127 credits) when one was enough: "সবসময় মনে রাখবা, কম টোকেন খরচে সবচেয়ে বেস্ট আউটপুটটা দেওয়ার চেষ্টা করবা।"

**Why:** the user pays for every credit and token, and does not want to spend more than the job needs.

**How to apply:**
- In ElevenLabs `creative_generate_speech`, always pass `generations_count: 1`. Generate another take only if the first is clearly broken.
- Generally, pick the cheapest path that gives the best output: no extra variations, no redundant renders or tool calls.

Related: [[bondhu-video]].
