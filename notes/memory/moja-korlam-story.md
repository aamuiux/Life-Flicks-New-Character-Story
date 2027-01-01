---
name: moja-korlam-story
description: "\"আমি তো মজা করলাম\": second episode of the \"মানুষ চেনার গল্প\" fable series (porcupine whose every joke shoots a quill); script accepted, design v1 2027-01-01, awaiting verdict"
metadata:
  type: project
---

On 2027-01-01 the user asked whether to move into the fable niche. My advice: keep the মিতু comedies and test a series of 5, "মানুষ চেনার গল্প": each episode one kind of person, ending with a simple test to recognise them; the goat returns every time as the one who asks the straight question. The user said "হ্যাঁ, স্ক্রিপ্ট লেখো" to the first idea.

Script: `story/moja_korlam/SCRIPT.md`. Every "joke" costs the porcupine one quill, which sticks in the victim; the jokes target exactly the three things that guarded the yard (rabbit's ears, rooster's call, tortoise's gate), so the guard disappears, the fox walks in, and his own quills in the others' backs save him. Rabbit's answer: "এমনি। মজা করলাম!". The test: "মজাটা কোথায়, বুঝিয়ে বলেন তো।" The goat has no quill in him from the first frame (silent clue). New characters: porcupine, rooster, tortoise.

**Why:** a trial of a second niche beside the comedies, not a replacement. **How to apply:** the other three episodes are written too, see [[manush-chenar-series]]. After 5 episodes compare watch-through, shares and new followers with the মিতু videos. Same mould as [[apon-bheve-story]]. Voices only on the user's word.

Design v1 (2027-01-01; the user picked this script of the four by name): `src/videos/moja/` (`chars.tsx`: Porcupine with `q` = share of quills left, 0 = bald pink; Rooster; Tortoise with `hide`, gate key on his neck; `Stuck` quill; `QuillShadow`; `set.tsx`: Gate, CottonSun, Mirror; `Sheet.tsx`), sheets in `out/moja/`. Rabbit got `ear` and `tied` in `src/videos/apon/chars.tsx`. Keep the porcupine's loose quills off the goat's body on screen, or the silent clue breaks.
