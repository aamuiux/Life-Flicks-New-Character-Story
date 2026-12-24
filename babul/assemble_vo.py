# Cuts the ElevenLabs takes (Nuru Mama in Kupjoler Manush; sajib2/narrator2 re-say the lines that name him) (one per character) into lines, using the word times
# ElevenLabs returned, and lays them out in script order with scene pauses.
# Writes babul/vo_full.wav, babul/vo_full.mp3 and babul/lines.json (where each line sits).
import json, subprocess, wave
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
TAKES = ["nuru", "sajib", "sajib2", "rashid", "roni", "narrator", "narrator2"]

# line id -> (take, start, end) in seconds within that take
LINES = {
    "B1": ("nuru", 0.13, 1.92), "B2": ("nuru", 2.0, 6.8), "B3": ("nuru", 6.84, 10.24),
    "B4": ("nuru", 10.28, 15.44), "B5": ("nuru", 15.52, 17.12), "B6": ("nuru", 17.2, 21.84),
    "B7": ("nuru", 21.92, 23.84), "B8": ("nuru", 23.92, 34.43), "B9": ("nuru", 34.45, 38.04),
    "B10": ("nuru", 38.08, 40.92), "B11": ("nuru", 40.96, 45.92),
    "S1": ("sajib", 0.0, 2.0), "S2": ("sajib2", 0.0, 2.2), "S3": ("sajib", 4.075, 10.0),
    "S4": ("sajib2", 2.5, 11.2), "S5": ("sajib", 17.921, 18.732), "S6": ("sajib", 18.801, 22.028),
    "S7": ("sajib2", 11.22, 14.08), "S8": ("sajib", 24.321, 25.76),
    "R1": ("rashid", 0.0, 3.60), "R2": ("rashid", 3.68, 5.24), "R3": ("rashid", 5.44, 7.60),
    "R4": ("rashid", 7.92, 9.52), "R5": ("rashid", 9.84, 11.84), "R6": ("rashid", 11.92, 14.64),
    "R7": ("rashid", 14.72, 18.24),
    "N1": ("roni", 0.0, 2.16),
    "V1": ("narrator2", 0.0, 7.28), "V2": ("narrator2", 7.7, 11.92), "V3": ("narrator", 11.52, 15.84),
    "V4": ("narrator2", 11.94, 15.68), "V5": ("narrator", 19.32, 28.08), "V6": ("narrator", 28.10, 37.84),
    "V7": ("narrator", 37.92, 43.84),
}

# script order; a number is a pause in seconds (scene beats), otherwise lines get GAP between them
GAP = 0.35
ORDER = [
    0.3, "B1", 0.5, "V1", 1.0,                                   # hook
    "V2", "R1", "N1", "R2", "B2", 1.3, "B3", "R3", 1.6, "R4", "B4", 1.0,   # scene 1: the parliament, the biscuit
    "R5", "S1", "V3", "B5", "S2", 1.1, "S3", 1.6,               # scene 2: the boy in the corner, the call
    "B6", "R6", 1.0, "V4", "V5", 1.2,                           # scene 3: mistake no. 1, the montage
    "S4", 0.9, "B7", "S5", "B8", 0.6, "B9", 1.3,                # scene 4: the rainy night
    "S6", "R7", "S7", 0.9, "B10", "S8", "B11", 1.4, "V6", 0.6, "V7", 1.0,  # scene 5: a month later
]

def load(name):
    raw = HERE / "vo" / f"{name}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo" / f"{name}.mp3"), "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", str(raw)], check=True)
    with wave.open(str(raw)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768

audio = {n: load(n) for n in TAKES}
# even out loudness between the five voices (speech RMS to a common level)
for n, a in audio.items():
    rms = np.sqrt((a[np.abs(a) > 0.02] ** 2).mean())
    audio[n] = a * (0.1 / rms)

def cut(take, a, b):
    x = audio[take][int(a * SR):int(b * SR)].copy()
    f = int(0.012 * SR)  # tiny fades so cuts never click
    x[:f] *= np.linspace(0, 1, f)
    x[-f:] *= np.linspace(1, 0, f)
    return x

out, where, t, prev_line = [], {}, 0.0, False
for item in ORDER:
    if isinstance(item, (int, float)):
        out.append(np.zeros(int(item * SR))); t += item; prev_line = False
        continue
    if prev_line:
        out.append(np.zeros(int(GAP * SR))); t += GAP
    x = cut(*LINES[item])
    where[item] = {"take": LINES[item][0], "src": LINES[item][1:], "at": round(t, 3), "dur": round(len(x) / SR, 3)}
    out.append(x); t += len(x) / SR; prev_line = True

mix = np.concatenate(out)
mix /= max(1.0, np.abs(mix).max() / 0.95)
with wave.open(str(HERE / "vo_full.wav"), "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w", encoding="utf-8"), indent=1)
print(f"total {t:.1f}s, {len(where)} lines")
