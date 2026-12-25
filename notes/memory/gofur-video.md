---
name: gofur-video
description: "গফুর মিয়ার অদ্ভুত এক টাকা reel — all-new characters, voices, files; v3 rendered 2026-12-23 (1:35), awaiting feedback"
metadata:
  node_type: memory
  type: project
  originSessionId: 444147dd-e71b-48f9-b47b-2b9c6c0e58f5
  modified: 2026-12-23T15:55:29.691Z
---

Funny-mystery story with no নুরু মামা; the user approved the script and then asked for the character designs and the voices (2026-12-23).

**Voices** (eleven_v4, one take each, about 579 credits in total):

| Role | Voice | voice_id | Flow |
|---|---|---|---|
| পলাশ (narrator) | Rahat | 2jEx4hVYePE2ZcBrZfqj | TSX7jszvWdEf7SCpZipc |
| গফুর মিয়া | Nayeem | EkVSmDPJZfKHtNIhLIkI | kSloz9kEH10aHE8Dven1 |
| হারু মাস্টার | Tanvir (Calm and Knowledgeable) | AQwO9VJtoBgYu6lkncCV | X8DxJLcIkCqTqi8eD3yt |

Nayeem and Tanvir were my picks; the user has not confirmed them yet.

**Files:** `story/gofur_ek_taka/` (SCRIPT.md, design.tsx, vo/, assemble_vo.py, lines.json, vo_full.mp3) and `src/videos/gofur/chars.tsx`.

**Video v1:** `src/videos/gofur/{set,Video}.tsx`, `story/gofur_ek_taka/build.py` (timing, SFX, mix; run after assemble_vo.py), `stills.mjs` (env OUT). Output `out/gofur/গফুর মিয়ার অদ্ভুত এক টাকা.mp4`. Thumbnail `src/videos/gofur/Thumb.tsx` (GofurThumb) and `out/gofur/SEO.md` made 2026-12-23.
Coin count: 3 stolen, the 4th dropped in the flour by the door, so the grave really has "ঠিক তিনটা".

**v2:** user disliked v1's opening; suspense hits come before the voice (PRE, HITS in build.py). See [[first-3s-hook]].

**v3:** user added "ডিগ্রি ছাড়া বিজ্ঞানী (হাসি)" to Haru Master's entrance; P5 re-recorded (vo/palash_digri.mp3, 45 credits), laugh lengthened in assemble_vo.py; user approved the laugh.

**Gotcha:** local Whisper medium is slow and garbles Bengali. Word times come free from `creative_get_flow_run_status` on the flows above.

Related: [[script-test-rules]], [[story-writer-style]], [[minimal-credits]].

Renamed 2026-12-25 to "গফুর মিয়ার এক টাকা" (user: drop "অদ্ভুত", clean the thumbnail; opening title, files, title tag and SEO matched). Cover: Gofur in the middle holding his head, the untouched 500s and the hand with the coin as two round pictures. Video v4 (gofur_v4.mp4): only the opening title changed.

Thumbnail redone 2026-12-25 from the user's own concept: only bare footprints in the flour and one coin, the single text "চোর কে?"; no people, round pictures, ribbon or title. Then, on the user's yes, video v5 (gofur_v5.mp4) opens and loops on that picture: footprints land towards the coin on the three hits, "চোর কে?" stays until the hand takes the coin (`FlourFloor`, `Question` in Thumb.tsx). Voice, sound and the rest unchanged.
