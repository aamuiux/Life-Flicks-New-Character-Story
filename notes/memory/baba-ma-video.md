---
name: baba-ma-video
description: "\"বাবা-মায়ের অদ্ভুত ঝগড়া\": family comedy from the user's own idea; video (2:40) sent 2026-12-24, awaiting feedback"
metadata:
  type: project
---

Script at `story/baba_ma_jhogra/SCRIPT.md`, 2026-12-24. The premise, the order of events and many lines are the user's own (পারিবারিক শিক্ষার অভাব, বিরিয়ানির এলাচ, নবাবজাদি, বলির পাঁঠা). I added: the daughter মিতু caused all three morning fights (clues only in the picture), the three-step কিল gag, the ginger clue, the loop ending.

**Why:** the user wanted a story from real life, not the absurd-engine type of [[story-writer-style]].

The user then sent 18 line fixes (v2), including the নীল/সবুজ ঢাকনা scene, which replaced my "চা খাবে?" gag.

**How to apply:** keep the user's lines when revising. Next steps (design, voices, video) only on their word. [[hatem-video]] is still unanswered.

**Design (2026-12-24, awaiting approval):** `src/videos/babama/{chars,Sheet}.tsx` (stills BabaMaSheet1/2, output `out/babama/`, render both with `node story/baba_ma_jhogra/sheets.mjs`). Each character needs its `front` kit: MituKit, NoseGlasses (+ OfficeKit), MaKit. New shared face "glare" in dorji/chars.tsx. The user said "ডিজাইন শুরু করো" on script v2, so the script counts as accepted; "হারামজাদি" stays unless they say otherwise. Keep the final video under 3:00.

**Voices (2026-12-24, eleven_v4, one take each, 1108 credits; the user approved the designs by saying "ভয়েস তৈরি করো"; voices not yet confirmed):**

| Role | Voice | voice_id | Flow |
|---|---|---|---|
| মিতু (narrator) | Liza | pDooiQ9wKIe8k6NdwYPz | GfsCEHQEu4692I6eWWmK |
| মা | Shapla (Teasing and Dramatic) | 17xaa7Tct3jRPmp2KQ4S | jGMXmbbIBmCgI2Xggx7x |
| বাবা | Imran (Clear and Measured) | 1gJHvMP90IkZlbDryGoh | jtfNOU0169lqrGYxZ3PY |

Files: story/baba_ma_jhogra/{vo/, assemble_vo.py, lines.json, vo_full.mp3} (2:35 with gaps for the ঠাস/উদুম sounds, which belong to the video mix). faster_whisper cannot open files here (av version); feed it ffmpeg-decoded float arrays.

**Voice round 2 (2026-12-24):** the user did not like Liza as মিতু at all and wanted an "আহ্লাদি" (cute, pampered) girl. New মিতু = Niharika (Sweet, Fun & Friendly) vWju0yMKPn1ekbYm8GIc, vo/mitu2.mp3, flow gjDKVwXct1VeBzcsf0YW; awaiting verdict. Last two lines re-worded by the user: বাবা "সন্দেশের শেষটা কে খেলো?" (vo/baba_end.mp3), মা, angry, "এটাও কি গুনে রেখেছো?!" (vo/ma_end.mp3). Total now 2:40; +449 credits.

**Voice round 3 (2026-12-24):** the user liked Niharika's sweet, আহ্লাদি tone but said the natural feel was lost. **Why:** acting tags on every line plus stretched spellings (মাআ, আমিইই). Same voice re-recorded with few, light tags ("casual, chatting with a friend") and normal spelling: vo/mitu3.mp3, 2:34 total, +340 credits, awaiting verdict. **How to apply:** for ElevenLabs lines use light tags and plain spelling; do not stack "cute/whiny/pouty".

**Video (2026-12-24):** the user accepted voice round 3 by saying "ভিডিও শুরু করো". Final `out/babama/বাবা-মায়ের অদ্ভুত ঝগড়া.mp4` (2:40, from babama_v2.mp4); code `src/videos/babama/{Video,set,chars}.tsx`, sound `story/baba_ma_jhogra/build.py`, stills `story/baba_ma_jhogra/stills.mjs`. Awaiting feedback; thumbnail + SEO only when asked.

**Video v3 (2026-12-24), the user's 5 fixes:** no nose ring on মা, no spoon in বাবা's hand, two loud breaths before "এত জোরে নিঃশ্বাস নিস কেন", "সমাপ্ত" small with a big "?", and no goat ears or horns on মিতু on any screen (garland dropped too). 2:41, babama_v3.mp4. **How to apply:** also keep these out of the thumbnail. A sound that a line talks about must really be heard.

Thumbnail (`src/videos/babama/Thumb.tsx`, label changed by the user from "মাঝখানে আমি!" to "সব দোষ আমার!!!") + `out/babama/SEO.md` delivered 2026-12-24, after the user said yes to them on v3.

Thumbnail rounds: the user wanted মা red and angry, then rejected a solid-red face with thick brows and bared teeth as "বিদঘুটে". Accepted direction: red linear gradient (red forehead to normal skin at the chin), normal angry brows, closed frown. **How to apply:** anger = natural expression + soft red gradient, never teeth or a monster face.

Video v4 (2026-12-24): big "বিজয়!" over the trophy shot, and a separate screen "মায়ের পছন্দের সন্দেশ আর গরম পরোটা" (text only, in বাবা's hands) before "তোর মা সারাদিন...". 2:44.
On the cover মিতু wears closed pink shoes (the sandal toes looked weird to the user at that size); the video keeps the sandals.


Thumbnail redone 2026-12-25 on the user's word: "বাবা-মায়ের মামলা!" (no "অদ্ভুত", "মামলা" instead of "ঝগড়া"), "সব দোষ আমার!!!" kept, parents only as round portraits "for clean thumb", মিতু full in the middle with a neat bun. Video name and SEO title unchanged.

Video v5 (2026-12-25): the opening now matches that cover ("same way te video er starting o change hobe, odvut bad jabe"); loop frame at the end matches too. Only frames 0-342 and 9623-9835 were re-rendered and joined at keyframes without re-encoding (`ffmpeg -f segment -segment_frames`, then concat, old audio copied): much faster than a full render for small changes. File name and SEO title still "বাবা-মায়ের অদ্ভুত ঝগড়া".

Renamed 2026-12-25 with the user's yes: file names, embedded title and SEO title are now "বাবা-মায়ের মামলা" (no "অদ্ভুত"). Search tags still include "ঝগড়া".
