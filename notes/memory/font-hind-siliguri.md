---
name: font-hind-siliguri
description: "All Bengali text in this project must use the Hind Siliguri font (user's standing rule, 2026-12-09)"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 64463cdd-79de-453c-a312-1420a4b73603
  modified: 2026-12-08T21:34:34.312Z
---

Use Hind Siliguri for every Bengali text in every video, thumbnail and still in this project.

**Why:** The user prefers it; Windows' Nirmala UI breaks conjuncts like দ্ভ (shows অদ্‌ভুত with a hasant).

**How to apply:** The font files are in `public/fonts/HindSiliguri-{Bold,SemiBold}.ttf`. `src/videos/dorji/font.ts` loads them with delayRender and exports `HIND` as the font-family; import it instead of naming Nirmala UI. Bold is 700, SemiBold 600; there is no 800/900 weight. Related: [[dorji-mama-video]]
