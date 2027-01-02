---
name: packet-story
description: "\"প্যাকেটটা খুলবেন না\": an unopened dinner set is re-gifted through eight weddings and tells the story itself; idea picked by the user; script v2 (stronger first 30 s) 2027-01-02, design v1 made, awaiting verdict"
metadata:
  type: project
---

The user picked this (number 3) from three short ideas on 2027-01-02, after rejecting [[ordhek-coat-story]]. Script v2: `story/packet/SCRIPT.md`, 29 lines, about 2:35. The packet narrates.

Engine: nobody opens it, each giver only adds a layer of paper and a card, so it grows. Twist: the first mother had hidden her daughter's wedding necklace inside; the father gave it away unknowing; nobody opening it is what saved it. Count: eight givings = eight papers and cards; শিলা's wedding is the eighth, seven homes did not open it. Last jab: the dinner set is locked in the showcase for guests.

Voices needed: packet, বাবা, মা, শিলা, নাসিমা ভাবি, ম্যানেজার, খালু (one line).

**Why:** the user wants relatable, everyday situations. **How to apply:** design only on the user's word; do not let the narrator hint at the necklace before the end.

**Opening sound (user, 2027-01-02):** "ধুম, ধুম, ধুম! bepar ta bad daw na": no boom hits in this story. It opens on wedding shehnai, the scissors snip, the music stops dead, then everyone shouts. Said about this script; whether it also holds for later stories is not stated, see [[first-3s-hook]].

**First 30 s (v2, accepted by the user 2027-01-02):** they asked whether the first 30 s was a strong hook; 0:11-0:31 was slack backstory. Now: shout at 0:00, "কেন? ভেতরে কী?" by 0:07, the premise by 0:13, the first big laugh (ভাবি's lie) inside 30 s.

**Design v1 (2027-01-02, awaiting verdict):** `src/videos/packet/{chars,set,Sheet}.tsx`, sheets `out/packet/PacketSheet1-3.png`, rendered by `node story/packet/sheets.mjs`. The packet has no face: its bow shows the mood (`mood` 1 perky, 0 drooping). `Packet n=1..8` = number of papers (size grows; `PAPERS` order red father, blue ভাবি, green খালু ... gold manager). শিলা's `neck`: bare / flower / gold. মা wears the key bunch. Once the necklace is on, the tin must be drawn `empty`.
