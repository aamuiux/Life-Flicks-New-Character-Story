# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/mayer_chokh/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
# starts of the lines in each take; T = মিতু, M = মা, B = বাবা, R = রনির আম্মু
STARTS = {
    "T": ("mitu", [0, 3.45, 10.1, 12.9, 15.0, 18.4, 21.6, 24.65, 29.5, 34.35, 37.55, 39.2, 40.78, 43.7, 48.35, 54.65, 60.9, 62.48]),
    "M": ("ma", [0, 1.88, 4.85, 7.32, 10]),
    "B": ("baba", [0, 2.25, 4.24]),
    "R": ("ronir_ma", [0, 2.5, 5.98, 11.78, 13.3, 16.05, 18]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
LINES["B3"] = ("baba_mitu", 0, 4.88)  # re-recorded with মিতু's name
PITCH = {}
# numbers are pauses in seconds: longer ones leave room for a picture, a look or a sound
ORDER = ["T1", 1.3, "T2", 1.2, "R1", 0.35, "M1", 0.9, "T3", 0.7, "T4", 2.4, "B1", 0.7, "T5", 1.8, "T6", 1.3,
         "M2", 0.6, "T7", 0.8, "T8", 0.6, "B2", 1.4, "M3", 0.6, "R2", 1.6, "T9", 0.4, "T10", 2.2,
         "R3", 0.6, "T11", 0.4, "R4", 1.0, "R5", 0.6, "T12", 1.2, "R6", 0.5, "T13", 1.4, "M4", 0.8, "T14", 1.6,
         "T15", 1.0, "T16", 2.0, "B3", 0.8, "T17", 1.2]
assert sorted(y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)) == sorted(LINES)

def load(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{n}.mp3"), *(["-af", f"rubberband=pitch={PITCH[n]}:pitchq=quality"] if n in PITCH else []), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def level(a):
    v = a[np.abs(a) > 0.1 * np.abs(a).max()]
    return np.sqrt((v ** 2).mean())

audio = {n: load(n) for n in {v[0] for v in LINES.values()}}
audio = {n: a * (0.12 / level(a)) for n, a in audio.items()}

def quiet(a, t):
    """quietest 20 ms around t, so a cut never lands inside a word"""
    if t < 0.2 or t > len(a) / SR - 0.2: return min(max(t, 0), len(a) / SR)
    n, c = int(0.02 * SR), np.arange(t - 0.2, t + 0.05, 0.005)
    return c[np.argmin([np.sum(a[int(x * SR):int(x * SR) + n] ** 2) for x in c])] + 0.01

def cut(k):
    take, s, e = LINES[k]
    a = audio[take]; s, e = quiet(a, s), quiet(a, e)
    x = a[int(s * SR):int(e * SR)].copy()
    env = np.flatnonzero(np.abs(x) > 0.01)
    i, j = max(env[0] - int(0.04 * SR), 0), min(env[-1] + int(0.10 * SR), len(x))
    edge = [np.sqrt((x[p:p + 441] ** 2).mean()) for p in (i, max(j - 441, 0))]  # should be near zero: no clipped word
    x = x[i:j]; f = int(0.012 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x * np.clip(0.12 / level(x), 0.6, 1.8), s + i / SR, max(edge)

out, where, t = [], {}, 0.0
for it in ORDER:
    if isinstance(it, (int, float)):
        out.append(np.zeros(int(it * SR))); t += it; continue
    parts = []
    for k in [it] if isinstance(it, str) else it:
        x, src, edge = cut(k)
        where[k] = {"take": LINES[k][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3), "edge": round(edge, 3)}
        parts.append(x)
    y = np.zeros(max(map(len, parts)))
    for x in parts: y[:len(x)] += x * (1 if len(parts) == 1 else 0.75)
    out.append(y); t += len(y) / SR
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], "EDGE" if v["edge"] > 0.03 else "", v["edge"], end=" | ")
