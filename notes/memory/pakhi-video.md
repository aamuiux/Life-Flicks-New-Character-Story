---
name: pakhi-video
description: "Caged-bird love/control reel (flat 2D, 9:16 1080p 60fps) — full video out/pakhi/pakhi_full.mp4 (95.3 s) sent 2026-12-09, awaiting feedback"
metadata:
  node_type: memory
  type: project
  originSessionId: 4b8d7941-4dbb-47e5-8958-476a58d2c6b0
  modified: 2026-12-08T23:56:38.017Z
---

"ভালোবাসা আর যত্নের অদ্ভুত এক পরাধীনতা": reel in the same flat 2D style as [[dorji-mama-video]] (reference "বাবা, টাকা দাও" in Downloads). Code `src/videos/pakhi/` (composition PakhiVideo, reuses `dorji/chars.tsx` characters; added "long" and "bun" hair styles there), audio/timing `pakhi/build.py`, word times from per-pause whisper chunks `pakhi/chunks.json` (whole-file whisper skips stretches of this voice).

The ElevenLabs voiceover differs from the storyboard script: it adds "কারণ প্রতিটি নিয়ন্ত্রণের পেছনে একটা সুন্দর অজুহাত থাকে" plus three excuse lines, and says "এখানে কেউই দুর্বল ছিল না… তাদেরকে…". Captions follow the audio. One heard word is uncertain: "তোমাকে হারানোর ভয়েই শাসন করি" (শাসন guessed).

User rule for this session: if no feedback within 30 min of the demo, build the full video without waiting.
