---
name: moja-korlam-story
description: "\"আমি তো মজা করলাম\": second episode of the \"মানুষ চেনার গল্প\" fable series (porcupine whose every joke shoots a quill); script accepted, design accepted, voices 2027-01-01, awaiting verdict"
metadata:
  type: project
---

On 2027-01-01 the user asked whether to move into the fable niche. My advice: keep the মিতু comedies and test a series of 5, "মানুষ চেনার গল্প": each episode one kind of person, ending with a simple test to recognise them; the goat returns every time as the one who asks the straight question. The user said "হ্যাঁ, স্ক্রিপ্ট লেখো" to the first idea.

Script: `story/moja_korlam/SCRIPT.md`. Every "joke" costs the porcupine one quill, which sticks in the victim; the jokes target exactly the three things that guarded the yard (rabbit's ears, rooster's call, tortoise's gate), so the guard disappears, the fox walks in, and his own quills in the others' backs save him. Rabbit's answer: "এমনি। মজা করলাম!". The test: "মজাটা কোথায়, বুঝিয়ে বলেন তো।" The goat has no quill in him from the first frame (silent clue). New characters: porcupine, rooster, tortoise.

**Why:** a trial of a second niche beside the comedies, not a replacement. **How to apply:** the other three episodes are written too, see [[manush-chenar-series]]. After 5 episodes compare watch-through, shares and new followers with the মিতু videos. Same mould as [[apon-bheve-story]]. Video only on the user's word.

Design v1 (2027-01-01; the user picked this script of the four by name): `src/videos/moja/` (`chars.tsx`: Porcupine with `q` = share of quills left, 0 = bald pink; Rooster; Tortoise with `hide`, gate key on his neck; `Stuck` quill; `QuillShadow`; `set.tsx`: Gate, CottonSun, Mirror; `Sheet.tsx`), sheets in `out/moja/`. Rabbit got `ear` and `tied` in `src/videos/apon/chars.tsx`. Keep the porcupine's loose quills off the goat's body on screen, or the silent clue breaks.


**Voices (2027-01-01, "ভয়েস তৈরি করো" accepts the design; one eleven_v4 take each, about 1,475 credits, awaiting verdict):**

| Who | Voice | voice_id | Flow |
|---|---|---|---|
| কথক | Rahat | 2jEx4hVYePE2ZcBrZfqj | gPTlZq0qsgBG6D6sU6gQ |
| সজারু | Huzaifa (energetic), pitch 1.07 | weckp3he1bDk1N4Oy6I0 | 7CaCuze2DRtXEq6S3dvH |
| ছাগল | Habib | vK5SRcN4hEqPNzagajAj | vjQwPo9CzWk4S8Ha0q26 |
| শেয়াল | Hasan | RQuFtJZYjlW2jdXksGqs | IaCRuaxhGcZzhmZazxAY |
| কচ্ছপ | Tanvir, pitch 0.95, tempo 0.78 | AQwO9VJtoBgYu6lkncCV | 4ldvXkAvQ4VNWwM3k7uo |
| খরগোশ | Mehedi, pitch 1.13 | DILxRymqpFvk807E7A8C | YeyZjpJnGwY6Sdh8xw5Z |
| চাচা | Sabbir (lively) | TLwE1OYUyTSnmOedYDK5 | 2c3lQwiv7TjW5jSgOqsr |

`story/moja_korlam/assemble_vo.py` lays the 25 lines out in 2:42 (the end card adds about 7 s). Word times of every take: `vo/words.json`. The rooster has no line, only his call. The script's last narrator word "তুই মজাও বুঝিস না!" echoes the porcupine's own line on purpose.

**Video v1 (2027-01-01, 2:55), accepted by the go-ahead for the cover:** `story/moja_korlam/build.py` (sound, marks) + `src/videos/moja/Video.tsx` (`MojaVideo`), stills with `story/moja_korlam/stills.mjs`. While it was rendering the user asked: with "আমি তো মজা করলাম" he must also say "I am joking...". Done as the porcupine's catchphrase after all three jokes (lines J1-J3, one extra take `vo/joking.mp3`, 85 credits, same voice and flow); on screen only the first time. The rabbit's "এমনি। মজা করলাম!" and the uncle's line were left without it.

**Thumbnail + SEO (2027-01-01):** `src/videos/moja/Thumb.tsx` (MojaThumb): laughing porcupine and teary rabbit with quills in him, close up, faces only, night yard, text "I am joking!" (the user's own phrase); `out/moja/SEO.md`. Awaiting the verdict on the cover.
