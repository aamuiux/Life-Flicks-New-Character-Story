---
name: mayer-humki-story
description: "\"মায়ের অদ্ভুত হুমকি\": third মিতু story; মিতু voice = Snigdha; video v1 rejected as not funny enough, video v2 (script v2) sent 2026-12-24"
metadata:
  type: project
---

Script at `story/mayer_humki/SCRIPT.md`. The user asked for "মিতুকে নিয়ে আরেকটা নতুন গল্প". Lost things fear Ma's threat "আমি এসে যদি পাই!" and run home; মিতু records it and plays it on a wedding loudspeaker.

**Why:** real family life like [[baba-ma-video]] and [[mayer-chokh-video]], with an absurd rule as in [[story-writer-style]].

**How to apply:** when revising keep two hidden clues, বাবা guarding the almirah and the cat leaving when Ma hums. Planned cast: মিতু (Niharika) plus the parents of the চোখের ভাষা video. Design, voices and video only on the user's word.

**Design (2026-12-24, approved by "ভয়েস তৈরি করো"):** the user said "ডিজাইন শুরু করো" on script v1, so the script counts as accepted. Code `src/videos/humki/{chars,Sheet}.tsx`, render `node story/mayer_humki/sheets.mjs`, output `out/humki/`. Kits: HalimKit, ChorKit, RafiqKit; the scissors' handles are its eyes and the blades its legs.

**Voices (2026-12-24, eleven_v4, one take each, 784 credits, awaiting verdict):** মিতু Niharika vWju0yMKPn1ekbYm8GIc, মা Farzana 4udwfiaoVe3bALBpYCxX, বাবা Sabbir TLwE1OYUyTSnmOedYDK5 (as in [[mayer-chokh-video]]); হালিম চাচা Habib vK5SRcN4hEqPNzagajAj, চোর Shishir GmBwl1Pxt8ynrROEPhBB, রফিক ভাই Nayeem EkVSmDPJZfKHtNIhLIkI. Files `story/mayer_humki/{vo/, assemble_vo.py, lines.json, vo_full.mp3}`, 2:07 with gaps. Phone and loudspeaker lines are the first threat, filtered. Ma's singing came out in tune, so `spoil()` detunes it.

**For the video:** the thief must wear muddy shoes (the sheet shows bare feet, but মা says "আগে জুতা খোলো!"); this was told to the user.

**মিতু voice change (2026-12-24):** after "ভিডিও শুরু করো" the user stopped the video: Niharika's মিতু is not liked here; they want a small, cute child, "ektu voi" (taken as: a little scared), who is also a good narrator. The old take must not be used. ElevenLabs refuses to design a child voice (safety block), so do not try again. Three samples sent (`out/humki/মিতু নমুনা ১-৩.mp3`, 322 credits): 1 Swati S q4yUdydpWxqfmkQH7gK7 (+3.73 semitones), 2 Shikha J6W4kQDpWqNzPagrzPCV (+4.0), 3 Snigdha qnyWNS4pVQMSNsNO73mH (+3.73); **the user picked 3, Snigdha** ("Snigdha-র গলা নাও"); all 16 lines re-recorded once (403 credits), `vo/mitu_snigdha.mp3`. The other voices were not criticised.

**Video (2026-12-24, sent, awaiting feedback):** `src/videos/humki/{Video,set,chars}.tsx`, sound and timing `story/mayer_humki/build.py`, stills `stills.mjs` + `sheet.py`, composition HumkiVideo, 2:23, output `out/humki/`. Thumbnail and SEO only when asked.

**Feedback on video v1 (2026-12-24):** the story was not funny enough; the start is good. The user asked for more everyday context (Baba's wallet, keys, socks; the spice, sugar and salt jars; clothes) around "how does Ma always find everything", and to drop the exaggerated part (loudspeaker, everything returning at once).
**Why:** family stories must stay in recognisable real life. **How to apply:** in মিতু stories build jokes from ordinary household things; no fantasy crowds or escalation beyond the home.

**Script v2 (approved by "ভয়েস তৈরি করো"):** `story/mayer_humki/SCRIPT.md` (v1 kept as SCRIPT_v1.md). Only মিতু, মা, বাবা. Ma finds the hidden guilt together with the thing; hidden clue = her three abandoned teacups. Lines marked * reuse existing recordings.

**Voices v2 (2026-12-24, one take each, 650 credits, awaiting verdict):** `vo/{mitu2,ma2,baba2}.mp3` (Snigdha +3.73, Farzana, Sabbir) plus six v1 lines, joined by `assemble_vo.py` (1:59 with gaps); v1 files kept as `*_v1.*`. Accepted by "ভিডিও শুরু করো".

**Video v2 (2026-12-24, 2:10, sent, awaiting feedback):** `out/humki/মায়ের অদ্ভুত হুমকি.mp4` (= humki_v3.mp4; the rejected one is humki_v2.mp4). Code `src/videos/humki/{Video,props}.tsx`, sound `story/mayer_humki/build.py`; v1 copies are `Video_v1.tsx.bak` and `build_v1.py`. Accepted 2026-12-24 when the user said yes to thumbnail + SEO.

**Thumbnail + SEO (2026-12-24, delivered):** `src/videos/humki/Thumb.tsx` (HumkiThumb; Ma with one finger up, sweating scissors, label "আমি এসে যদি পাই...!"), `out/humki/SEO.md`.

Renamed 2026-12-25 to "মায়ের হুমকি" (user: drop "অদ্ভুত" from the cover and the opening; files, title tag and SEO matched to it). Clean cover (Ma centre, মিতু and the scared scissors as round portraits); video v3 (humki_v4.mp4) opens on that same picture (`Cast` in src/videos/humki/Thumb.tsx), then the scissors gag as before.

Thumbnail redone 2026-12-25 from the user's own concept: Ma's huge shadow on the wall, the frightened scissors under it, the text at the bottom "আমি এসে যদি পাই...!"; no title or round pictures. Then, on the user's yes, video v4 (humki_v5.mp4) opens and loops on that picture, the shadow swelling on the three hits (`ShadowWall`, `ThreatText` in Thumb.tsx; `Cast` is gone); the drawer gag has the same lamp light. Voice, sound and the rest unchanged.

2026-12-25: the brand name "হরলিক্স" became "সুজি" (user's final word), on the jar and in Ma's line M14 "চিনি সুজির বয়ামে।" (`vo/ma_suji.mp3`, Farzana, one take, 12 credits; the pause before it is shorter, nothing after it moved). Video v5 = humki_v6.mp4. Avoid brand names in new stories.

2026-12-25: the user wants the night scene (78-106 s) replaced; their idea: Ma is at her father's house and nobody finds anything. Draft `story/mayer_humki/SCRIPT_v3.md` (Baba looks for his phone by its own torch, মিতু calls Ma with it), approved by "ভয়েস তৈরি করো"; voices done 2026-12-25 (112 credits, takes mitu3/baba3/ma3, lines T16-T19, B6, M19; T10, T12, T14, M17 dropped; M16 now through the phone). Video only on their word; build.py still expects the old lines. The user renamed the files to "মা এলেই সব পাওয়া যায় কেন"; title tag and SEO still say "মায়ের হুমকি", match them with v3.

Video with the new scene made 2026-12-25: humki_v7.mp4 = "মা এলেই সব পাওয়া যায় কেন.mp4" (2:25), awaiting verdict. The user renamed the files to this title themselves; title tag and SEO now match. The picture before 77.7 s is unchanged; the salt-tea scene is now in the morning, after Ma returns. build.py and Video.tsx are v3.

v8 (2026-12-25): the user saw that Ma at her mother's house and মিতু at home had the same red quilt, so it looked like one room; Ma's quilt is now green with flowers. **How to apply:** when a scene cuts between two houses, give each its own bedding, walls and curtains.
