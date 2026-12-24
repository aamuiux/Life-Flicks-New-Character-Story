---
name: muri-video
description: জব্বার মামার অদ্ভুত ভাঙা মুড়ি reel (golpo11) — voices, pipeline files, status
metadata:
  type: project
---

The script is `C:\Users\NSC\Downloads\golpo11_jabbar_mamar_bhanga_muri_script.md`. Built 2026-12-11.

**Voices:** eleven_v4, one take per character, all of that character's lines in a single generation.

| Role | Voice | voice_id |
|---|---|---|
| Narrator | Rahat | 2jEx4hVYePE2ZcBrZfqj |
| Mama | Kupjoler Manush | pQGRPxzOWSYYd5hldquE |
| Headsir | Rakib | VizHiwkPO7hXc967v4tE |
| Big brother | Huzaifa | weckp3he1bDk1N4Oy6I0 |
| Girl | Niharika | vWju0yMKPn1ekbYm8GIc |
| Kids | Liza | pDooiQ9wKIe8k6NdwYPz |
| Young Sajib | Swati young | q4yUdydpWxqfmkQH7gK7 |
| Seller | Nayeem | EkVSmDPJZfKHtNIhLIkI |
| Adult Sajib | Mehedi | DILxRymqpFvk807E7A8C |

Total cost was about 1045 credits.

**Files:**
- `muri/vo/*.mp3`
- `muri/build.py`: the SEQ cut list gives the timeline, then big words, SFX and the mix.
- `src/videos/muri/{set,Video,Thumb}.tsx`
- `muri/stills.mjs` (env COMP/OUT)
- Output: `out/muri/muri_v1_loud.mp4` (~2:49) and `out/muri/MuriThumb.png` (B style).

**Pipeline gotcha:** W(key, prefix) matches the first word that *starts with* the prefix. Pick unique prefixes, e.g. "স্কুল" matched "স্কুলের" early.

Related: [[bondhu-video]], [[visual-rules]], [[first-3s-hook]], [[minimal-credits]], [[self-audit]].
