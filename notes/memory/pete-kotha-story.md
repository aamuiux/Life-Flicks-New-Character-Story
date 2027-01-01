---
name: pete-kotha-story
description: "\"পেটে কে কথা বলে\": owl swollen by swallowed words, one night in a doctor's room, no narrator; script v1 accepted, design accepted, voices used without complaint; video v1 (2:28) accepted, thumbnail + SEO delivered 2027-01-02"
metadata:
  type: project
---

Script v1 (2027-01-01): `story/pete_kotha/SCRIPT.md`, 31 lines, about 2:56. The user picked the owl idea to be rewritten in a new structure ("হ্যাঁ, পেঁচারটা লেখো") after setting [[no-repeated-pattern]]; it replaces `story/kichu_bolbo_na/`.

Dialogue only, one room, one night. Rule: spoken words go to the air, swallowed words go to the belly. Silent clues that must be visible from the first scene and never mentioned: the stethoscope is not in the doctor's ears, his coat buttons are tight, the frog shouts everything and his throat keeps swelling. The biggest stuck word is "ডাক্তার সাহেব, আপনি কানে শোনেন না!"; last jab: the frog's unpaid three months' salary, the doctor "cannot hear" it. His deafness itself is never the joke after the reveal.

**Why:** first story under the new rule. **How to apply:** design only on the user's word; title has no question mark (Windows file name).

**Design v1 (2027-01-01):** `src/videos/pete/` (`chars.tsx`: Owl with `fat` 0..1, `knocks`, `words`, `big`; Heron with `hold`, `pop`; Frog with `gola`, `bucket`; Parrot, SareeHen with `tag`, Word, LeafCone; `set.tsx`: Clinic, Round, Bed, Poster, Board, Village, Desert). Sheets `out/pete/PeteSheet1-3.png` by `node story/pete_kotha/sheets.mjs [n]`. The cone goes narrow end to the doctor's ear, wide end at the owl's beak; the doctor then faces away (`flip`).

**Voices (2027-01-01, "ভয়েস তৈরি করো" accepts the design; one eleven_v4 take each, about 1,260 credits, awaiting verdict):**

| Who | Voice | voice_id | Flow |
|---|---|---|---|
| পেঁচা | Ahasan, pitch 1.05 | vk91MhJE73Z3oZlv7LCD | eTJq5za9CURliqtiFsH0 |
| পেট | the owl's own take, muffled (lowpass, pitch 0.92) | same | same |
| ডাক্তার বক | Rakib (deep), tempo 0.86 | VizHiwkPO7hXc967v4tE | rtyZJHpA6YrajI8eCYVQ |
| ব্যাঙ | Sabbir (lively), pitch 1.05 | TLwE1OYUyTSnmOedYDK5 | MFPbFmaFQWmyRtoXmcQV |
| মুরগি | Shapla | 17xaa7Tct3jRPmp2KQ4S | 4upOGc01ivKerFhDRd44 |
| কচ্ছপ | Tanvir, pitch 0.84, tempo 0.78 | AQwO9VJtoBgYu6lkncCV | RXVoOMiFiHZDsAcGxCDf |
| তোতা | Huzaifa, pitch 1.16 | weckp3he1bDk1N4Oy6I0 | 7c9QcqndFRleHf0HAnkK |

`story/pete_kotha/assemble_vo.py` lays the 31 lines out in 2:22 (opening hit and end card add about 9 s). Long gaps are left for knocks, burps, the slap and the silent jokes; those sounds belong to the video step, they are not in `vo_full`. Word times: `vo/words.json`.

**Video v1 (2027-01-01, "ভিডিও শুরু করো"):** `out/pete/পেটে কে কথা বলে.mp4`, 2:28, composition `PeteVideo` in `src/videos/pete/Video.tsx`, sound `story/pete_kotha/build.py` (belly knocks, burps, slap, tea, floating). Flying words show a small picture of what they are about (price tag, arrow, leaf, salt, coin, crossed ear), not text. Pronunciation was never machine-checked. Accepted ("হ্যাঁ, শুরু করো").

**Thumbnail + SEO (2027-01-02, awaiting verdict):** `src/videos/pete/Thumb.tsx` (`PeteThumb`) → `out/pete/পেটে কে কথা বলে.png`: text "পেটে কে?". v1 (small stacked owl, crude screaming frog, dull green background) was rejected ("iss ki thumb banaicho eta?"); v2 is one subject only: the owl filling the frame, layered feathers, big detailed eyes rolled down, night-to-orange glow, a dark face with yellow eyes grinning up from the belly. v3: the user disliked the text "পেটে কে?", then also "কিচ্ছু খাইনি!" (a side joke about food): they asked for text from the story itself. v4: "কথা গিলেছি!", the story's core idea, from the frog's line "উনি কথা গিলেছেন!". v5 ("kotha ektu boro banaw"): longer and bigger, two rows, "কথা গিলে / ফেলেছি!"; owl a little smaller and lower. The thing inside is deliberately NOT a speech bubble, that would give away the answer. SEO: `out/pete/SEO.md`; no joking about the doctor's hearing in replies.

**Cover choices (2027-01-02, "আরেকটু বদলাও"):** three offered, waiting for the pick: 1 "এটা বলা যাবে না!" (red, beak shut), 2 "গেলা কথা পেটে যায়!" (green, three faces in the belly), 3 "পেটে কথা জমে গেছে!" (dusk, three faces, beak shut). `LOOKS` in `Thumb.tsx`; render with `node story/pete_kotha/thumbs.mjs <folder> main 1 2 3`. When picked: copy that look into `main`, re-render `PeteThumb`, copy to the title-named png.
