# Life Flicks: Bengali story reels

Vertical Bengali 2D cartoon story reels (1080×1920, 60 fps) for Facebook and YouTube Shorts. Remotion 4 + React SVG for the picture, Python (numpy/scipy) + ffmpeg for the sound, ElevenLabs for the voices.

## Start of every session
1. Read `HANDOFF.md`: where the project started, where it stands, what is pending.
2. Read the user's rules and per-video notes, indexed here: @notes/memory/MEMORY.md (files in `notes/memory/`).
3. New PC (Claude's own memory folder is empty): follow "নতুন পিসিতে শুরু" in `HANDOFF.md`, which ends with `python scripts/save.py --restore`.

## Save after every finished piece of work (standing order, 2026-12-24)
The user wants everything on GitHub so a dead PC loses nothing. Whenever a step is done (script, design, voices, video, thumbnail/SEO, a fix, a rule the user gives), without being asked:
1. Update `HANDOFF.md` ("এখন কোথায়" and "বাকি কাজ") and the video's memory note.
2. Run `python scripts/save.py "<what was done>"`. It copies the memory into `notes/memory/`, refuses secrets, emails and oversized files, commits and pushes to `main`.
3. Say in one line that it was pushed. If the push fails, say so.

The repo is **public**: no passwords, keys, email addresses, private files, other people's videos, or text from the user's reference book. Never force-push.

## Working with the user
- Reply in Bengali. They write Bengali or Banglish. Use they/them.
- One step at a time, each only on the user's word: script → "ডিজাইন শুরু করো" → "ভয়েস তৈরি করো" → "ভিডিও শুরু করো" → thumbnail + SEO.
- Lower their effort: audit everything yourself before sending.

## Rules that are never skipped
- **Story:** before and after every script run the smoke test, the dryness test and the 4-part blueprint; pass the quality bar in `story/WRITER_GUIDE.md`. Original stories only. মিতু stories stay in ordinary home life, rich in real-life jokes but with few enough events to play slowly under 3:00 (28–33 spoken lines), every joke tied to the plot.
- **No repeated pattern:** every new story gets a new plot, template and structure, not only new characters (user, 2027-01-01). Run the 8-point check in section 9 of `story/WRITER_GUIDE.md` before plotting.
- **Title:** short and plain, without the word "অদ্ভুত" (the user dropped it 2026-12-25; older videos keep their names). The mp4 name, its embedded `title` tag, the thumbnail name and the SEO title are the exact title.
- **Opening:** title on screen from frame 0; suspense hits first, then the voice.
- **Voices:** ElevenLabs `eleven_v4`, one take per character, never repeat a generation to retry, light voice tags, plain spelling. মিতু = Snigdha raised 3.73 semitones.
- **Text:** Hind Siliguri; no running captions; no word shown twice; labels once; short big joke texts on solo shots; strong contrast.
- **Picture:** no empty screens; sunbursts only on punchy beats, emotional moments plain; women in saree with head covered, no nose ring; no goat ears or horns on মিতু; avatar outro + "কমেন্টে লিখুন"; under 3:00.
- **Pace:** slow and steady. Each event finishes and rests before the next starts; if it does not fit under 3:00, drop side jokes instead of rushing.
- **Sound:** music and effects at least 10 dB under the voice; a sound that a line mentions must be heard.
- **Before sending a render:** contact-sheet the whole video, fix every weak screen, and check the length, the sound and the title tag.

## Where things are
| Path | What |
|---|---|
| `story/<name>/` | per story: `SCRIPT.md`, `vo/` (raw takes), `assemble_vo.py` → `vo_full`, `lines.json`; `build.py` → `timing.json`, `mix.wav`; `stills.mjs`, `sheets.mjs` |
| `src/videos/<name>/` | `chars.tsx`, `set.tsx`, `Video.tsx`, `Thumb.tsx`, `Sheet.tsx`; compositions registered in `src/Root.tsx` |
| `src/videos/dorji/chars.tsx` | shared character rig used by the later videos |
| `public/<name>/mix.wav` | final sound of each video |
| `out/<name>/` | finished video, thumbnail, `SEO.md` (test frames and old versions are not in git) |
| `babul/`, `muri/`, `tipu/`, `bondhu/`, `pakhi/`, `dorji/`, `sandal/`, `kitchen/`, `rafi/` | sound and timing of the older videos |

## Commands (from the repo root)
- `npx tsc --noEmit`: type check
- `python story/<name>/assemble_vo.py`, then `python story/<name>/build.py`
- `node story/<name>/stills.mjs <seconds…>`: test frames
- `npx remotion render src/index.ts <CompositionId> out/<name>/<file>.mp4 --concurrency=3 --crf=18 --log=error`: full render, slow, run in the background
- On Windows set `PYTHONIOENCODING=utf-8` when Python prints Bengali
