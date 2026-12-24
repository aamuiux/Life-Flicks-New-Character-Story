---
name: self-audit
description: Before sending any video, audit the whole render myself (contact sheet every 1.5 s) and fix every empty/weak/overlapping screen — the user must not have to give micro feedback
metadata:
  type: feedback
---

The user, 2026-12-11, after many rounds of screenshot feedback on Bondhu: "এত মাইক্রো লেভেলের ফিডব্যাক দেওয়া যায় না… তোমার বুদ্ধিমত্তাকে ব্যবহার করো। আমার এফোর্টটা একটু কমিয়ে দাও।" The trigger was a screen with only a line of text over a blurred, empty background.

**Why:** the user's time is the scarcest resource. Every screen must talk to the viewer, and I should catch problems before they do.

**How to apply:** before sending any render, run this check.

1. Make contact sheets from the mp4. Use `ffmpeg -vf "fps=1/1.5,scale=200:-1,tile=9x2"`; each frame is at t = index × 1.5 s.
2. Look at every frame against [[visual-rules]] and [[first-3s-hook]]:
   - no screen that is only text over empty or blurred space
   - no bubble repeating a big word, and no faded text
   - no overlaps (buttons on avatars, text on faces, text overflowing the edge)
   - no shot whose picture arrives late after the cut
   - every montage has a heading
3. Fix every problem found, re-check the fixed spots with stills, and only then send.
