---
name: bondhu-video
description: "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি" (was দুই বন্ধুর অদ্ভুত বিশ্বাস) friendship reel — v4 rendered 2026-12-11 after the user's frame-by-frame review
metadata:
  type: project
---

Hospital uncle + childhood friend reel. Both men are 55–60 ("হাফপ্যান্ট পরার বয়স থেকে বন্ধু"). The story includes intercession on Judgment Day.

**Script files:** bondhu/STORY.md, VOICEOVER.md, STORYBOARD.md, plus vo_studio.txt and vo_script.csv (ElevenLabs paste/import versions).

**Title:** "দুই বন্ধুর অদ্ভুত বিশ্বাস!". The user then wanted অদ্ভুত in every title; dropped 2026-12-25, see [[visual-rules]].

**Thumbnail** (out/bondhu/BondhuThumb.png):
- small "দুই বন্ধুর" with a red "অদ্ভুত" sticker
- huge yellow "বিশ্বাস!"
- bubble "তিন রাত বাড়ি যাননি… অথচ উনি ভাইও না!"

**Hook:** cliché answer cards get crossed out, then a big "?".

**Built 2026-12-10** from the user's single ElevenLabs file (bondhu/voiceover.mp3, 145 s).
- Code: `src/videos/bondhu/` (BondhuVideo, BondhuThumb).
- Mix and timing: `bondhu/build.py`.
- Word times: `bondhu/chunks.json`, made by `bondhu/stt_chunks.py` (≈45 min on CPU).
- The build adds silences: 2.6 s after the prayer line (the hands moment) and 1.6 s after "কতজন?".

**The recording differs from the script:**
- It adds the hook line "আমি এমন একটা উত্তর শুনেছি... যেটা আজও ভুলতে পারিনি".
- It leaves out "এই লাইনটা শুনে যার চেহারা মনে পড়ল... দূরে থাকুন".
- The video follows the audio.

**Why:** The user records VO themselves in Eleven v3 (Bengali needs v3). So VO scripts must be paste-ready: numbers in words, English loanwords in Bengali script.

**How to apply:**
- Don't rewrite the user's approved lines.
- Bengali text uses [[font-hind-siliguri]].
- Characters reuse dorji/chars.tsx, which gained beard/cap/streaks/shorts.

**v2 (2026-12-11):** the user re-recorded the whole VO with the re-toned tags (bondhu/voiceover2.mp3, timings in chunks2.json).
- **Text placement:** all text sits in the eye-focus safe zone. Big words are mid-screen (y≈500). Captions sit at y≈1290, above the app UI. The tag pill is at y≈300.
- **Hook:** three-line question that pulses with a heartbeat, plus an impact sound on frame 0.
- **Ending:** follow/subscribe buttons.
- **Audio fixes:** a duplicated "আংকেল বললেন" was cut via REMOVE in build.py.
- **User direction:** text must sit where the scrolling eye rests. The hook must be impossible to skip. The VO must sound like talking to viewers, not reading a staged story. Avoid the [softly]/[warmly] tags.

**v4 (2026-12-11).**
- **Title** changed by the user to "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি". Thumbnail: "বন্ধুকে দেওয়া এক" / red "অদ্ভুত" sticker / yellow "স্বীকৃতি!".
- **Review fixes** (rules now in [[visual-rules]]): memory orbs around the hands, round friend avatars with threads and a heart, রনি's face in the chat, an empty dashed silhouette with a "?" for "কতজন?", and an avatar outro.


**v5 (2026-12-11):** the opening VO now says the title itself: "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি... যেটা আমি আজও ভুলতে পারিনি।" It is an ElevenLabs take in the narrator voice **Rahat - Narrator (voice_id 2jEx4hVYePE2ZcBrZfqj, eleven_v4)**; a Mehedi take was used by mistake in v5 and the user caught the voice mismatch, so always use Rahat for the Bondhu narrator, spliced in by bondhu/make_vo3.py, giving voiceover3.mp3 and chunks3.json. That replaced the old question and answer lines (−3.68 s). On screen, HookTitle shows the title from frame 0. See [[first-3s-hook]].

**Thumbnail v3 (2026-12-25), current:** the user asked for "the empty chair beside the hospital bed, text ৩ রাত" (no title on the cover). File: out/bondhu/বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি.png, code src/videos/bondhu/Thumb.tsx. The old BondhuThumb.png is kept.
