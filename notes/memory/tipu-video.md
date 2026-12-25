---
name: tipu-video
description: "টিপুর অদ্ভুত রিচার্জ reel (golpo 5, my revised script) — voices, files, reference-video style notes"
metadata:
  node_type: memory
  type: project
  originSessionId: 4b8d7941-4dbb-47e5-8958-476a58d2c6b0
  modified: 2026-12-12T09:08:36.842Z
---

Built 2026-12-12 from my revised version of the user's "টিপুর ফ্লেক্সিলোড" script. The old man was renamed রশিদ চাচা so the name doesn't clash with জব্বার মামা.

**Reference videos.** The user gave three references from the same channel (পাশের বাসার ছেলে, মুদি দোকানদার মামা, লোকাল বিমান). Their style:
- flat round-head characters
- the camera is fixed and shows full bodies
- the shot changes about every 5 s
- yellow labels sit at the top
- small white bubbles for dialogue
- sunburst backgrounds for punch beats

Their running bottom captions were NOT copied, because of [[low-text-load]]. The user asked that no character design be reused from the references.

**Voices.** eleven_v4, one take each, about 943 credits in total.

| Role | Voice |
|---|---|
| Narrator | Rahat |
| Tipu | Mahtab Sayem `43eZeUNnv7baPqgMdKGX` |
| Chacha | Habib `vK5SRcN4hEqPNzagajAj`, with old-man tags |
| Helal | Nayeem |
| Roni | Huzaifa |
| Son | Sabbir `7PQ3ZU3VrV7ztRHM5ME7`, with a phone EQ |

**Files.**
- `tipu/vo/`
- `tipu/build.py`: cut points come from the ElevenLabs word timings.
- `src/videos/tipu/{set,Video,Thumb}.tsx`
- Output: `out/tipu/tipu_v1_loud.mp4` (about 2:21) and `out/tipu/TipuThumb.png`.

**Lesson.** Big words over the busy shop sign lost contrast. Fixed with a dark radial halo behind the big words, plus camera framings that keep the sign out of frame on big-word beats.

Related: [[muri-video]], [[visual-rules]], [[self-audit]], [[minimal-credits]].

**v1 feedback (2026-12-12).**
- Tipu must have NO headphone or earbud, anywhere.
- The chacha story was too long after he sees his son. Cut the calf chase, the running with the phone and the later episodes.
- Add more short, relatable counter incidents instead, e.g. a lover at night asking how Tipu knows their girlfriend's number.

**Why:** the single emotional thread stretched the video. **How to apply:** for this kind of shop story, use several quick comic customers and one short emotional beat, then end.

Renamed 2026-12-25 to "টিপুর রিচার্জ" (user: drop "অদ্ভুত", clean the thumbnail; the upload title keeps its second half "নম্বর বলার আগেই রিচার্জ শেষ"). Cover: chacha with his question in the middle, Tipu and the son as round portraits, orange rays. Video v3 (tipu_v3.mp4): opening on the same rays, and "অদ্ভুত" also cut out of the narrator's spoken title in tipu/build.py (no new voice take). Final files in out/tipu/upload/ come from tipu/upload.py.
