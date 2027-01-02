---
name: kiser-line-story
description: "\"কিসের লাইন\": a 4 km queue nobody knows the reason for, told as a live TV report walking from tail to head; script accepted, design accepted, voices accepted, video v1 (2:44) 2027-01-02, awaiting verdict"
metadata:
  type: project
---

Script v1 (2027-01-02): `story/kiser_line/SCRIPT.md`, 30 lines, about 2:45 (estimated from the pace of [[pete-kotha-story]]). Human characters, all new: reporter রুবিনা, the first man with the torn sandal, a broker selling places, old চাচা behind the shut door, people in the queue.

Engine: people join a queue because others are in it. The first man only stopped because his sandal strap broke, in front of a closed shoe-mender's shop; after three days of standing everyone's sandals are torn, so the queue made its own need. Last jab: the first man, sandal mended, walks to the tail. Hidden clues: the bride's string, the reporter's safety pin, the signboard under cobwebs (readable only after the door opens).

Dropped before writing: a thief robbed by himself while sleepwalking; গফুর and the extra-cup story already use the sleepwalker twist and flour footprints.

Design v1 (2027-01-02): `src/videos/line/{chars,set,Sheet}.tsx`, sheets `out/line/LineSheet1-3.png`. Everyone has bare feet with drawn sandals (`shoes`: ok, torn, string, pin, bare); `point` gives a pointing finger (keep fingertips off other faces); `Queue` + `Dots` draw the line to the horizon; `Legs` is the feet close-up. Price board: মাথা ৫০০, মাঝখান ২০০, লেজ ফ্রি.

**Voices (2027-01-02, "ভয়েস তৈরি করো" accepts the design; one eleven_v4 take each, about 1,442 credits, accepted):**

| Who | Voice | voice_id | Flow |
|---|---|---|---|
| রুবিনা | Liza (energetic host) | pDooiQ9wKIe8k6NdwYPz | HjPDJ7JvDujohvB4VPw2 |
| প্রথম লোক | Shishir (regional), tempo 0.87 | GmBwl1Pxt8ynrROEPhBB | 6ABjl8dBHbhJfHpgsj1r |
| দালাল | Nayeem (gritty) | EkVSmDPJZfKHtNIhLIkI | f7gWkgtlCJL28AIB5hC3 |
| ব্যাগওয়ালা | Imran (clear, measured) | 1gJHvMP90IkZlbDryGoh | 3GBvOixe3F1cq5RHjnFt |
| খালা | Jahanara (old, wry) | DCOSBwCoQcrLth8OVv5v | CwTljksEqp92ozVaRfAB |
| স্যুটকেসওয়ালা | Huzaifa | weckp3he1bDk1N4Oy6I0 | bp1q6M9pcPLcVQ7g0gmF |
| চাচা | Hasan, pitch 0.94, tempo 0.85 | RQuFtJZYjlW2jdXksGqs | vWWy8A2eeEw8BblSXF1J |
| বর | Sabbir (Natural Bengali Narrator, young) | 7PQ3ZU3VrV7ztRHM5ME7 | kwBhcUqNP3AQjrlyoKqn |
| কনে | Niharika | vWju0yMKPn1ekbYm8GIc | nBmtSyEoC7a5HN00i2kH |
| ছোট লাইনের একজন | Mehedi | DILxRymqpFvk807E7A8C | bWg29gg45xrYwmiSI02i |

`assemble_vo.py` lays the 30 lines out in 2:35; long gaps are for the strap snapping (after E1), the creaking door (after F4) and the silent look at the feet (after C2). Pronunciation can be checked on this PC: faster-whisper large-v3 is cached.

**Video v1 (2027-01-02, "ভিডিও শুরু করো" accepts the voices; awaiting verdict):** `out/line/কিসের লাইন.mp4`, 2:44. Code `src/videos/line/Video.tsx` (`LineVideo`), sound `story/kiser_line/build.py`, test frames `story/kiser_line/stills.mjs`. Found in the audit: white clouds and the yellow sun spoil big text (`Country top={false} sun={false}` where text stands), petals falling over faces read as white spots (keep them behind people).

**Why:** the last three stories all turned spoken words into things, so this one had to leave that family ([[no-repeated-pattern]]). **How to apply:** thumbnail + SEO on the user's word; the queue must never be explained aloud, the silent pan over the torn sandals does it.
