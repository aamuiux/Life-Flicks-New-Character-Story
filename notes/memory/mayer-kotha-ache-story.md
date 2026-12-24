---
name: mayer-kotha-ache-story
description: "\"মায়ের ভয়ংকর একটা কথা আছে\": fifth মিতু story from the user's own idea (কথা আছে তোর সাথে = slide show of the day's deeds); script v3 (shortened) 2026-12-25 accepted, design accepted, voices accepted, video v1 (2:49) kept as is, thumbnail + SEO delivered"
metadata:
  type: project
---

Script at `story/mayer_kotha_ache/SCRIPT.md`. The user rejected [[mayer-kichu-na-story]] and gave this idea: when মা says "তোর সাথে কথা আছে", the slide show of everything done that day starts in the head; or real events from a mother's life.

**Why:** they want instantly recognisable moments of real family life.

**How to apply:** keep the slide projector gag for all three (মিতু, বাবা, last মা). Hidden clues: the stained uniform and the glued cup vanish because মা already washed / uses them; the shiny pressure cooker behind মা was bought with মিতু's Eid salami. 30 lines, existing voices; estimate 2:45-2:50.

**v3 (2026-12-25):** the user asked to shorten it; dropped the "suddenly studying / phone's fault" scene and Baba's vest rag. Do not bring them back.

**Feedback on v1 (2026-12-25):** "আরও মজা যোগ করো", same story, more funny events from a mother's real life, design later. v2 adds: full name when angry, bags inside bags, everything is the phone's fault, foreheads on video call, Baba's vest as a floor rag, every dinner answer refused, "ঘুমাই নাই, শুনতেছি!". v1 kept as SCRIPT_v1.md.

 Design, voices, video only on the user's word.

**Design (2026-12-25, accepted by "ভয়েস তৈরি করো"):** "ডিজাইন শুরু করো" on script v3 counts as accepting it. Code `src/videos/kotha/{chars,Sheet}.tsx`: LampEyes (projector eyes), Beam, Slide, Ribbon (Baba's film), WrongCup, BagNest, ForeheadCall, Cooker, EggFeast. KothaSheet2 holds four full 1080x1920 key frames (Hook, Evening, NightTalk, Morning) to reuse in the video. The shared rig got a `lift` prop (one leg held up). Sheets: `node story/mayer_kotha_ache/sheets.mjs`. Voices only on the user's word.

**Voices (2026-12-25, one eleven_v4 take each, 667 credits, accepted by "ভিডিও শুরু করো"):** মিতু = Snigdha +3.73 semitones, মা = Farzana, বাবা = Sabbir, tempo 0.91. ElevenLabs flow 0N4hZ1hwF7KDIxuBEBJb. `assemble_vo.py` lays out the 30 lines (T1-T14, M1-M13, B1-B3) with scene gaps: 2:43, leaving room for the opening hits and the outro under 3:00.

**Video v1 (2026-12-25, 2:49, no changes asked):** `KothaVideo`, code `src/videos/kotha/Video.tsx`, timing and sound `story/mayer_kotha_ache/build.py`. Added beyond the script: "আম্মা কোর্ট" courtroom, countdown before the slides, eggs on the shelves next morning, closing joke text "জমা আছে কই?!".

**Thumbnail + SEO (2026-12-25, delivered):** `src/videos/kotha/Thumb.tsx` (KothaThumb; v2 after the user asked to fix the eyes: মিতু with big normal frightened eyes instead of projector lamps, crow slide as her thought, মা with wide glaring eyes; label "ভালো নামে ডাকছে!" because "কথা" is already in the title), `out/kotha/SEO.md`. Do not reveal the salami twist in captions.

**Title changed (2026-12-25):** was "মায়ের অদ্ভুত একটা কথা". The user asked for "... কথা আছে", then said they do not want the word "অদ্ভুত" here and to use something else; I chose "ভয়ংকর" (accepted 2026-12-25: title, video, thumbnail and SEO are final). This is an exception for this video only; other titles keep "অদ্ভুত". Video v2 has the new opening title, eggs kept on the shelf in maShow, and a smaller "জমা আছে কই?!".

**Thumbnail v3 (2026-12-25, the user's request):** big text is Ma's own line "তোর সাথে কথা আছে!" instead of the title, because repeating the title was weak and roundabout; label "ভালো নামে ডাকছে!" stays. Title, file names, video and SEO title unchanged.

**Thumbnail v4 (2026-12-25, the user's request):** the three stray hairs on মিতু's bun removed (`<MituKit neat />`). Use `neat` in later মিতু thumbnails too.

**Video v3 (2026-12-25, the user asked to change the video's start the same way as the thumbnail):** opening text is "তোর সাথে / কথা / আছে!" on the three hits instead of the title, and মিতু's stray hairs are gone in the whole video. The title is now only in the file name, the metadata and the SEO. 2:49, same voices and sound.
