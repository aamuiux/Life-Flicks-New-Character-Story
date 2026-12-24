# Cuts the seven ElevenLabs takes into lines and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json (where each line sits). Run: python story/idris_kak/assemble_vo.py
# Ratan's take came without word times: his cuts are the pauses found with ffmpeg silencedetect.
import json, subprocess
from pathlib import Path
import numpy as np

SR, GAP = 44100, 0.32
HERE = Path(__file__).parent
# line id -> (take, start, start of whatever follows)
LINES = {
    "R1": ("ratan", 0, 4.43), "R2": ("ratan", 4.43, 6.28), "R3": ("ratan", 6.28, 8.66), "R4": ("ratan", 8.66, 14.51),
    "R5": ("ratan", 14.51, 20.07), "R6": ("ratan", 20.07, 21.62), "R7": ("ratan", 21.62, 26.55), "R8": ("ratan", 26.55, 32.06),
    "R9a": ("ratan", 32.06, 37.93), "R9b": ("ratan", 37.93, 39.22), "R9c": ("ratan", 39.22, 40.43),
    "R10": ("ratan", 40.43, 41.59), "R11a": ("ratan", 41.59, 44.68), "R11b": ("ratan", 44.68, 46.07), "R11c": ("ratan", 46.07, 47.18),
    "R11d": ("ratan", 47.18, 48.42), "R11e": ("ratan", 48.42, 49.75), "R12": ("ratan", 49.75, 51.17), "R13": ("ratan", 51.17, 53.10),
    "R14": ("ratan", 53.10, 56.58), "R15": ("ratan", 56.58, 58.23), "R16a": ("ratan", 58.23, 60.01), "R16b": ("ratan", 60.01, 61.76),
    "I1": ("idris", 0, 4.52), "I2": ("idris", 4.52, 8.05), "I3": ("idris", 8.05, 11.89), "I4": ("idris", 11.89, 15.80), "I5": ("idris", 15.80, 21.12),
    "K1": ("kadam", 0, 2.1), "K2": ("kadam", 2.1, 5.04),
    "A1": ("amma", 0, 4.75), "A2": ("amma", 4.75, 6.70), "A3": ("amma", 6.70, 10.0),
    "PA1": ("parul", 0, 1.76), "C1": ("chairman", 0, 2.64), "D1": ("dokandar", 0, 2.0),
}
# numbers are pauses in seconds: longer ones leave room for a picture or a laugh
ORDER = ["R1", 0.9, "R2", 0.45, "K1", 0.4, "R3", 0.8, "R4", 1.0, "R5", 0.5, "I1", 0.5, "R6", 0.4, "I2", 1.1,
         "R7", 0.5, "C1", 1.8, "R8", 1.2, "R9a", 0.6, "R9b", 0.5, "R9c", 1.1, "R10", 0.5, "I3", 1.0,
         "R11a", 0.7, "R11b", 0.55, "R11c", 0.55, "R11d", 0.6, "R11e", 1.2, "R12", 0.5, "I4", 1.5,
         "PA1", 0.25, "R13", 0.7, "R14", 0.35, "D1", 1.8, "A1", 1.5, "A2", 1.8, "K2", 0.7, "R15", 1.6,
         "R16a", 0.7, "R16b", 1.4, "A3", 1.6, "I5", 1.6]
assert sorted(x for x in ORDER if isinstance(x, str)) == sorted(LINES)

def load(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{n}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def level(a):
    v = a[np.abs(a) > 0.1 * np.abs(a).max()]
    return np.sqrt((v ** 2).mean())

audio = {n: load(n) for n in {v[0] for v in LINES.values()}}
audio = {n: a * (0.12 / level(a)) for n, a in audio.items()}

def quiet(a, t):
    """quietest 20 ms just before t, so a cut never lands inside a word"""
    if t < 0.2 or t > len(a) / SR - 0.1: return min(max(t, 0), len(a) / SR)
    n, c = int(0.02 * SR), np.arange(t - 0.2, t + 0.03, 0.005)
    return c[np.argmin([np.sum(a[int(x * SR):int(x * SR) + n] ** 2) for x in c])] + 0.01

def cut(take, s, e):
    a = audio[take]; s, e = quiet(a, s), quiet(a, e)
    x = a[int(s * SR):int(e * SR)].copy()
    env = np.flatnonzero(np.abs(x) > 0.01)
    i, j = max(env[0] - int(0.04 * SR), 0), min(env[-1] + int(0.10 * SR), len(x))
    x = x[i:j]; f = int(0.012 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x * np.clip(0.12 / level(x), 0.6, 1.8), s + i / SR

out, where, t = [], {}, 0.0
for it in ORDER:
    if not isinstance(it, str):
        out.append(np.zeros(int(it * SR))); t += it; continue
    x, src = cut(*LINES[it])
    where[it] = {"take": LINES[it][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3)}
    out.append(x); t += len(x) / SR
mix = np.concatenate(out)
print("peak", np.abs(mix).max().round(2))
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], end=" | ")
