---
name: git-push-rule
description: "After every finished piece of work, update HANDOFF.md and push everything to the user's GitHub repo without being asked"
metadata:
  type: feedback
---

On 2026-12-24 the user asked to put all work in https://github.com/aamuiux/Life-Flicks-New-Character-Story and to push right after every finished piece of work, with the rules, the starting point, the current state and the pending work in the repo.

**Why:** if their PC dies, they want to continue on a new PC from git alone.

**How to apply:** when a step is done, update `HANDOFF.md` and the video's memory note, then run `python scripts/save.py "<what was done>"` in the project root (copies this memory folder into notes/memory, checks for secrets, commits, pushes to main). The repo was public on 2026-12-24: no emails, keys, other people's videos or book text. Videos and wav files go through Git LFS.
