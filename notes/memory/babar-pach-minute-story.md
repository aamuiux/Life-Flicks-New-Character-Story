---
name: babar-pach-minute-story
description: "\"বাবার অদ্ভুত পাঁচ মিনিট\": মিতু family story, video v2 (2:58, slower) 2026-12-25, pace approved; thumbnail + SEO delivered"
metadata:
  node_type: memory
  type: project
  originSessionId: 444147dd-e71b-48f9-b47b-2b9c6c0e58f5
  modified: 2026-12-24T16:10:54.124Z
---

Script at `story/babar_pach_minute/SCRIPT.md`, written when the user asked for another new মিতু story (2026-12-24). The always-late family arrives three hours early because all three secretly moved the wall clock; the soft payoff is the ludo game বাবা kept postponing.

**Why:** ordinary home life as asked after [[mayer-humki-story]]; the hidden clues (clock wiping, old battery, no hunger at lunch, sun at eight) carry the mystery.

**How to apply:** keep মা's battery clue in the picture only, and keep the groom's last shot identical to the hook (loop). Design, voices, video only on the user's word. New cast: decorator, bride, bride's father, groom.

**Feedback on v1 (2026-12-24):** too short; the user wanted more funny real-life context. v2 adds familiar habits (doorstep goodbyes, pajama string, re-gifted cup set, "gas off?"), v1 kept as SCRIPT_v1.md. **How to apply:** give মিতু scripts about 2:45-2:55 of material from the start, each joke tied to the plot.

**Design (2026-12-24, accepted by "ভয়েস তৈরি করো"):** the user said "ডিজাইন শুরু করো" on script v2, so the script counts as accepted. Code `src/videos/minute/{chars,Sheet}.tsx` (MINUTE looks, Foam + EarPhone kit shared by বাবা and the groom), render with `node story/babar_pach_minute/sheets.mjs`, output `out/minute/MinuteSheet1-2.png`. New voices needed: decorator, bride's father, groom.

**Voices (2026-12-24, one eleven_v4 take each, 915 credits, joined audio 2:17; the user kept মিতু's voice as is, "এটাই থাকুক"):** মিতু = Snigdha +3.73 semitones, মা = Farzana, বাবা = Sabbir, decorator = Nayeem, bride's father = Habib, groom = Huzaifa with phone EQ. Takes in `story/babar_pach_minute/vo/`; `assemble_vo.py` writes vo_full + lines.json (line times for the video).

**Video v1 (2026-12-25, 2:33):** the user said "ভিডিও শুরু করো" on the voices. Code `src/videos/minute/{set,Video}.tsx`; timing and sound `story/babar_pach_minute/build.py`; test frames `stills.mjs`, contact sheets `sheet.py`. Output `out/minute/বাবার অদ্ভুত পাঁচ মিনিট.mp4`. No sunburst on the empty hall and ludo scenes (soft part). Thumbnail + SEO only on the user's word.

**Video v2 (2026-12-25, 2:58), after the user's feedback on v1:** too fast, plots changing before they land (see [[slow-steady-pace]]); the melting clock hand of the opening felt pointless. Now a clock keeps five minutes marked and on "এক ঘণ্টা" the hand runs round to a full hour (their idea, `MarkedClock`). Dropped to make room: saree hill (M4), pajama string (B4, T8), "তালা দিছি তো?" (M7); takes still in `vo/`, old scenes in git commit 8629a7c. The confession clocks now go 5→6→7→8.

**Thumbnail + SEO (2026-12-25, delivered):** `src/videos/minute/Thumb.tsx` (MinuteThumb; বাবা in shampoo foam on the phone, flat-faced মিতু, marked clock, label "এই তো, রাস্তায় আছি!"), `out/minute/SEO.md`. Awaiting feedback.

Cover + opening redone 2026-12-25 on the user's word: "বাবার পাঁচ মিনিট!" without "অদ্ভুত", cleaner cover (Baba alone in the middle, মিতু and the marked clock as round pictures, no loose bubbles). Video v3 (raw_v4.mp4): opening on the same blue with the same words, marked clock gag kept, Baba in foam not shown there because he is the next shot's surprise. File names, embedded title and SEO title renamed to "বাবার পাঁচ মিনিট" with the user's yes.
