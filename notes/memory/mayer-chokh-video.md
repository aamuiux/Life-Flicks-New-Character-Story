---
name: mayer-chokh-video
description: "\"মায়ের অদ্ভুত চোখের ভাষা\": real-life family comedy, video v2 (2:13, মিতু instead of টুটুল) 2026-12-24, awaiting feedback"
metadata:
  type: project
---

Script at `story/mayer_chokh/SCRIPT.md`. All-new characters: টুটুল (narrator, 10), মা, বাবা, রনির আম্মু (guest).

**Why:** after [[baba-ma-video]] the user asked for another story "erokom reality diye": everyday family life, not the absurd-engine type of [[story-writer-style]].

**How to apply:** the wrong tea translation (cushion rustle) is the hidden clue, so keep it when revising. Design, voices and video only on the user's word.

**Design (2026-12-24, awaiting approval):** the user said "ডিজাইন শুরু করো" on script v1, so the script counts as accepted. Code `src/videos/chokh/{chars,Sheet}.tsx`, render with `node story/mayer_chokh/sheets.mjs`, output `out/chokh/`. Both mothers need `TalkingEyes` in `front` (gx/gy = gaze, soft = the night look); বাবা needs LungiPeek, টুটুল needs TutulKit and a smaller scale (~0.8 of the adults).

**Voices (2026-12-24, eleven_v4, one take each, 837 credits; "ভয়েস তৈরি করো" counts as approval of the designs; voices accepted when the user said "ভিডিও শুরু করো"):**

| Role | Voice | voice_id | Flow |
|---|---|---|---|
| টুটুল (narrator) | Rimjhim (Natural, Relatable Friend), pitched up 2 semitones in assemble_vo.py | 8e81Dm4CldjBZSlArGoT | Mac8XdE8HR23eMSEX0C4 |
| মা | Farzana | 4udwfiaoVe3bALBpYCxX | jPeP2fuzkwQudNhpimw0 |
| বাবা | Sabbir (Lively and Upbeat) | TLwE1OYUyTSnmOedYDK5 | z9I8lf41Ai7BOCH3DM25 |
| রনির আম্মু | Shirin (Bold and Assured) | LfOfAMiRitn3E5dOWmra | YKapddMcgI4KA3shzOXg |

ElevenLabs has no Bengali child voice, hence the raised female voice. Files: story/mayer_chokh/{vo/, assemble_vo.py, lines.json, vo_full.mp3} (2:04 with gaps left for the sounds).


**Video v1 (2:14, 2026-12-24):** `src/videos/chokh/{Video,set}.tsx`, sound and timing `story/mayer_chokh/build.py`, stills `node story/mayer_chokh/stills.mjs <seconds>`, final file in `out/chokh/`. Keep the 13/100 mark unseen until রনির আম্মু pulls the paper out. Thumbnail + SEO only when asked.

**Video v2 (2026-12-24), the user's 13 fixes on v1:** the boy টুটুল is replaced by মিতু from [[baba-ma-video]] (same look, same voice Niharika, vo/mitu.mp3; বাবা's "মিতু, তোর মা..." is vo/baba_mitu.mp3; 527 credits). The user also gave big on-screen texts for 11 shots (NOTES in build.py) and "?" marks above and below the eyes on the blackboard. The tables above describe v1. Parts of this file that mention টুটুল are superseded.

**Why:** the user wants মিতু as the child of the family stories. **How to apply:** in the next family story start with মিতু, and give punchy solo shots a short big text of the spoken joke.

Thumbnail (`src/videos/chokh/Thumb.tsx`, label = the user's line "হাত দিয়েই দেখ?") + `out/chokh/SEO.md` delivered 2026-12-24 when the user asked for them after v2.

Renamed 2026-12-25 to "মায়ের চোখের ভাষা" (user: drop "অদ্ভুত" from cover and video, cleaner cover; files, title tag and SEO matched). Cover: Ma centre with her eyes, মিতু and the snack plate as round portraits. Video v3 (chokh_v3.mp4): same eye close-up opening, new title, teal background like the cover.

Thumbnail redone 2026-12-25 from the user's own concept: the reel's first frame (Ma's two huge eyes filling the picture), মিতু's hand reaching for the biscuits, only text "হাত দিয়েই দেখ?"; no title, round pictures or ribbon. Video unchanged.

That first eyes cover was rejected ("valo hoi nai, shundor kore banaw"): it was the small character enlarged, so lines were thick and the hand and biscuits crude. v2 (same concept, drawn from scratch in `Thumb.tsx`: glossy eyes, gold-bordered anchal, real fingers, scalloped biscuits, teal table) sent 2026-12-25, awaiting verdict.
