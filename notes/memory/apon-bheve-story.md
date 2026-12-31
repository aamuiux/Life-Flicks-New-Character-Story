---
name: apon-bheve-story
description: "\"আপন ভেবে বললাম\": animal fable about a fox who spreads whispers; script v1 accepted, design sheets 2027-01-01, awaiting verdict; written in the mould of two reference videos the user sent (mould described here)"
metadata:
  type: project
---

On 2026-12-31 the user sent two animal-fable reels as references, had me say what I understood first, confirmed it, then said "গল্প লেখো". Script: `story/apon_bheve/SCRIPT.md` (23 lines, about 2:15). A fox tells each neighbour what another said ("আপন ভেবে বললাম। আমার নাম বলিস না।"); they wall themselves off with bricks he brings, vanish one by one, two chicks compare the same sentence, and the walls trap him.

**The mould the user confirmed:** the terrible result in the first 3-5 s, then how it happened; animals standing for a kind of person; one repeated phrase whose meaning turns; danger that grows visibly; the one who tells the truth is ignored; one small object or line makes the twist; the last 15-20 s return to human life with a test people can use; the end loops to the start. Short sentences, a new shot about every 1.5 s, green = calm, purple = danger, blue = night. Tense and angry rather than funny.

**Why:** a new direction beside the family comedies ([[story-writer-style]] still holds). **How to apply:** use the mould, never their plots (greedy snake and eggs, crying cat and mice). The references carry running captions and fast cuts; our own rules ([[low-text-load]], [[slow-steady-pace]]) stay unless the user says otherwise. Voices and video only on the user's word.

**Design (2027-01-01):** the user said "koi kaj start kore daw", taken as the go-ahead for the design. New animal rig in `src/videos/apon/chars.tsx` (`Animal`, `FoxShadow`), yard, walls and lamps in `set.tsx`, sheets `AponSheet1-3` (`node story/apon_bheve/sheets.mjs`). Each animal has one mark: fox = maroon shawl, hen = blue dotted scarf, duck = green scarf (their chicks wear the same colours), goat = red gamchha, rabbit = purple waistcoat.
