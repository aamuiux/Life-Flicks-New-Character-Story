---
name: babar-jor-story
description: "\"বাবার একশো তিন জ্বর\": family story with the new girl তুলি (first drawn as a boy, বিল্টু); script v2, design, voices, video v1 2026-12-30"
metadata:
  type: project
---

Script at `story/babar_jor/SCRIPT.md`, written when the user asked "new ekta golpo lekho" (2026-12-30). বাবা sneezes once, reads 103 and dictates his will; at dusk the bolster also reads 103, because an unshaken glass thermometer keeps the last person's reading. The fever is মা's. 32 lines, existing voices for বাবা, মা, রনির আম্মু; the narrator is a new child.

**Why:** ordinary home life as in [[mayer-humki-story]], paced for [[slow-steady-pace]], level of [[story-writer-style]].

**How to apply:** মা's shawl, untouched tea and covered plate are clues for the picture only; nobody mentions them. মা not scolding is the symptom, so her scolding next morning is the happy news. Design, voices, video only on the user's word.

**Boy instead of মিতু (2026-12-30):** after "ডিজাইন শুরু করো" (which accepts the script) the user said "মিতু er jaiga te chele character ano". Named বিল্টু: round glasses, spiky tuft, orange striped T-shirt, blue shorts, plaster on the knee. **No pencil behind the ear** (the user's word, same day); he holds one only while writing the will. This is for this story; মিতু was not dropped from the others.

**Design (2026-12-30):** `src/videos/jor/{chars,Sheet}.tsx` (BiltuKit, SickKit, Shawl, Thermo, Bolster, Will, HoleUmbrella, CashShoe, PeelPlate, Kathas); JorSheet2 holds four full 1080x1920 key frames to reuse. Sheets: `node story/babar_jor/sheets.mjs [1 2 3]` -> `out/jor/`. Voices only on the user's word.

**Voices (2026-12-30, "ভয়েস তৈরি করো" accepts the design; one eleven_v4 take each, 671 credits, awaiting verdict):** বিল্টু = Rimjhim 8e81Dm4CldjBZSlArGoT raised 1 semitone (at +2 he was as high as মিতু; ElevenLabs has no Bengali child voice), বাবা = Sabbir, মা = Farzana, রনির আম্মু = Shirin. Flows: kYjhU9CI9Odpn01mNY5F, CjEYZtKb7l1O6yw0IB3s, NOhxd8q58bHmr8EwqlJx, TPyizOpAzSfkwilWY81E (word times come from their run status). `story/babar_jor/assemble_vo.py` lays out 32 lines (T1-T11, B1-B14, M1-M5, R1-R2) in 2:44 with scene gaps, room for opening hits and outro. The 5 s gap after T7 is for the silent flashback. Whisper is no use for checking Bengali here: slow and wrong.

**তুলি instead of বিল্টু (2026-12-30):** the user rejected বিল্টু's voice (a raised female voice "sounds like a girl"), picked a girl's voice from their own ElevenLabs account and said to put in another girl, not মিতু, with a different dress. তুলি: two ponytails with yellow bows, straight fringe, teal dotted frock, white collar, yellow sash (`LOOK.tuli`, TuliKit). One eleven_v4 take, 245 credits, no pitch change. **Why:** voice and face must match. **How to apply:** never make a boy from a woman's voice. The voice is a private one: do not write in the public repo whose it is, its name or its id; the raw take `story/babar_jor/vo/tuli.mp3` is git-ignored, so a new PC has only the joined `vo_full.wav`.

**Video (2026-12-30):** 42 shots, 2:55, `src/videos/jor/Video.tsx`, `story/babar_jor/build.py`. A new T take needs STARTS and BREAK in assemble_vo.py and the ("T..", second) marks in build.py redone.

**v2 (2026-12-30), from the user's six screenshots:** the pointing finger looked weird (now one drawn hand, `PointHand`), introduce the visitor (name tag "রনির আম্মু / রোগী দেখতে এসেছেন"), no white flour spots on any face, big text "গরুর হাট!" on মা's line instead of the ruti on the wall. **How to apply:** in every story, no loose white marks on faces, name a new person when they first appear, and put a punchy spoken phrase on screen on solo shots. The voice and look of তুলি drew no complaint.

**Thumbnail + SEO (2026-12-30), after the user accepted v2:** `src/videos/jor/Thumb.tsx` (JorThumb), Baba's face close up with the thermometer in his mouth (the user had the raised hand and finger removed: keep close-up covers to the face), text "আমি উইল লিখব!"; `out/jor/SEO.md`. Awaiting the verdict on the cover.
