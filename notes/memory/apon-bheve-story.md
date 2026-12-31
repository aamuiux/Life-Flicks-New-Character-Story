---
name: apon-bheve-story
description: "\"আপন ভেবে বললাম\": animal fable about a fox who spreads whispers; script v1 accepted, design accepted, voices accepted, video v1 (2:44) accepted, thumbnail + SEO 2027-01-01; written in the mould of two reference videos the user sent (mould described here)"
metadata:
  type: project
---

On 2026-12-31 the user sent two animal-fable reels as references, had me say what I understood first, confirmed it, then said "গল্প লেখো". Script: `story/apon_bheve/SCRIPT.md` (23 lines, about 2:15). A fox tells each neighbour what another said ("আপন ভেবে বললাম। আমার নাম বলিস না।"); they wall themselves off with bricks he brings, vanish one by one, two chicks compare the same sentence, and the walls trap him.

**The mould the user confirmed:** the terrible result in the first 3-5 s, then how it happened; animals standing for a kind of person; one repeated phrase whose meaning turns; danger that grows visibly; the one who tells the truth is ignored; one small object or line makes the twist; the last 15-20 s return to human life with a test people can use; the end loops to the start. Short sentences, a new shot about every 1.5 s, green = calm, purple = danger, blue = night. Tense and angry rather than funny.

**Why:** a new direction beside the family comedies ([[story-writer-style]] still holds). **How to apply:** use the mould, never their plots (greedy snake and eggs, crying cat and mice). The references carry running captions and fast cuts; our own rules ([[low-text-load]], [[slow-steady-pace]]) stay unless the user says otherwise. Video only on the user's word.

**Design (2027-01-01):** the user said "koi kaj start kore daw", taken as the go-ahead for the design. New animal rig in `src/videos/apon/chars.tsx` (`Animal`, `FoxShadow`), yard, walls and lamps in `set.tsx`, sheets `AponSheet1-3` (`node story/apon_bheve/sheets.mjs`). Each animal has one mark: fox = maroon shawl, hen = blue dotted scarf, duck = green scarf (their chicks wear the same colours), goat = red gamchha, rabbit = purple waistcoat.

**Voices (2027-01-01, "ভয়েস তৈরি করো" accepts the design; one eleven_v4 take each, about 685 credits, accepted by "ভিডিও শুরু করো"):**

| Who | Voice | voice_id | Flow |
|---|---|---|---|
| কথক | Rahat | 2jEx4hVYePE2ZcBrZfqj | piEnaFSpqv8sKL6INI76 |
| শেয়াল | Hasan (warm, soft) | RQuFtJZYjlW2jdXksGqs | N5JucniUiJr2vtYsUlnz |
| ছাগল | Habib | vK5SRcN4hEqPNzagajAj | OsZicaJJTlQABFAE4i8a |
| মুরগি | Shapla (teasing) | 17xaa7Tct3jRPmp2KQ4S | ZQvcqfhfgxyli6S4zBTS |
| কোয়েল | Israt | bAflOx3qWJ0dSskWpOUH | lpt2hM2fXVQfRVAcs92g |
| মুরগির ছানা | Swati S, raised (pitch 1.28) | q4yUdydpWxqfmkQH7gK7 | v6my3Ksi5uDdm3fCSZ6e |
| হাঁসের ছানা | Rimjhim, raised (pitch 1.10) | 8e81Dm4CldjBZSlArGoT | c58raq91h8b28LLcXg4H |

`story/apon_bheve/assemble_vo.py` lays the lines out in 2:38 (tempo 0.91, scene gaps); the two chicks' shared line is C3+D2 and C4+D3 played together. No spoken line for the duck.

**Video v1 (2027-01-01, 2:44, 42 shots, accepted by the go-ahead for the cover):** `src/videos/apon/Video.tsx` (`AponVideo`), sound and timing `story/apon_bheve/build.py`, test frames `stills.mjs`. Lamps go out one per vanished animal; the fox-shaped shadow sits behind the human whisperer; the end card loops into frame 0. In the trap scene the big texts sit higher so they do not cover the goat over the wall. 

**Thumbnail + SEO (2027-01-01):** `src/videos/apon/Thumb.tsx` (AponThumb), fox and shocked hen close up in the night yard, faces only, text "আমার নাম বলিস না!"; `out/apon/SEO.md` (moral-story hashtags, "not made for kids"). Awaiting the verdict on the cover.
