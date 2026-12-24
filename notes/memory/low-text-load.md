---
name: low-text-load
description: "User's reels must keep on-screen text light — no running bottom captions; voice under effects by ≥10 dB"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 4b8d7941-4dbb-47e5-8958-476a58d2c6b0
  modified: 2026-12-10T19:59:55.955Z
---

On 2026-12-11 the user gave this feedback on the Bondhu video.

- **No running captions.** The running karaoke caption under the narrator added too much visual load. Viewers mostly listen while they watch. Too much text raises cognitive load and kills interest in the picture.
- **Rain was too loud.** The rain drowned the voice.

**Why:** the picture should carry the feeling and the voice the words. Text competes with both.

**How to apply:**
- **Captions:** no running narrator captions.
- **Text that stays:** big key words (only at strong moments) and speech bubbles for quoted dialogue.
- **Place labels:** show only ~2.5 s when the place changes, then fade.
- **Showing, not text:** where a narrator is thinking or remembering, show it with visuals (e.g. a thought bubble with glimpses), not text.
- **Mix check:** while someone speaks, keep the music, ambience and effects at least ~10 dB under the voice. Check this with a per-window bed-vs-voice report before rendering (bondhu/build.py has one).

Related: [[bondhu-video]], [[sunburst-backgrounds]].
