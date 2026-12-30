---
name: babar-jor-story
description: "\"বাবার একশো তিন জ্বর\": family story with the new boy বিল্টু instead of মিতু; script v2 + design sheets 2026-12-30, awaiting the design verdict"
metadata:
  type: project
---

Script at `story/babar_jor/SCRIPT.md`, written when the user asked "new ekta golpo lekho" (2026-12-30). বাবা sneezes once, reads 103 and dictates his will; at dusk the bolster also reads 103, because an unshaken glass thermometer keeps the last person's reading. The fever is মা's. 32 lines, existing voices for বাবা, মা, রনির আম্মু; বিল্টু needs a new boy voice.

**Why:** ordinary home life as in [[mayer-humki-story]], paced for [[slow-steady-pace]], level of [[story-writer-style]].

**How to apply:** মা's shawl, untouched tea and covered plate are clues for the picture only; nobody mentions them. মা not scolding is the symptom, so her scolding next morning is the happy news. Design, voices, video only on the user's word.

**Boy instead of মিতু (2026-12-30):** after "ডিজাইন শুরু করো" (which accepts the script) the user said "মিতু er jaiga te chele character ano". Named বিল্টু: round glasses, spiky tuft, orange striped T-shirt, blue shorts, plaster on the knee. **No pencil behind the ear** (the user's word, same day); he holds one only while writing the will. This is for this story; মিতু was not dropped from the others.

**Design (2026-12-30):** `src/videos/jor/{chars,Sheet}.tsx` (BiltuKit, SickKit, Shawl, Thermo, Bolster, Will, HoleUmbrella, CashShoe, PeelPlate, Kathas); JorSheet2 holds four full 1080x1920 key frames to reuse. Sheets: `node story/babar_jor/sheets.mjs [1 2 3]` -> `out/jor/`. Voices only on the user's word.
