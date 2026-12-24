---
name: seo-title-metadata
description: SEO content, video file name and embedded metadata must all carry the video's exact title
metadata:
  type: feedback
---

The user, 2026-12-12: when preparing SEO content, the video's name must stay consistent with it, because that helps the metadata.

**Why:** the user wants every discoverability signal to say the same title.

**How to apply:** use the exact video title in the SEO title, description and tags, name the final mp4 and thumbnail after it, and write it into the mp4's title tag (`ffmpeg -c copy -metadata title=...`). For the tea-stall reel the title is exactly "নুরু মামার অদ্ভুত ভুল", with no sub-line (user's decision).
