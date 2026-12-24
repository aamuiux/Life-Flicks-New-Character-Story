# Cuts the three ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/baba_ma_jhogra/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
# starts of the lines in each take; T = মিতু, M = মা, B = বাবা
STARTS = {
    "T": ("mitu3", [0, 4.14, 8.06, 12.00, 16.76, 18.75, 22.36, 23.96, 25.89, 33.08, 36.40, 39.17, 43.52, 49.5]),
    "M": ("ma", [0, 2.12, 4.68, 6.36, 7.42, 11.81, 13.75, 15.99, 18.55, 20.47, 22.85, 26.22, 28.28, 33.75, 39.75, 41.75, 43.11, 46.14, 48]),
    "B": ("baba", [0, 2.06, 4.86, 9.59, 13.67, 14.62, 20.22, 22.62, 29.27, 30.94, 32.39, 37.02, 39.5]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
# the last two lines were re-worded by the user and have takes of their own
LINES["B12"] = ("baba_end", 0, 9)
LINES["M18"] = ("ma_end", 0, 9)
# numbers are pauses in seconds: longer ones leave room for a picture, a slap or a laugh; a tuple is spoken together
ORDER = ["T1", 0.7, "T2", 0.35, "B1", 0.25, "M1", 0.7, "B2", 0.25, "M2", 0.7, "M3", 0.3, "B3", 0.9,
         "T3", 0.5, "B4", 0.6, "M4", 1.0, "T4", 0.9, "M5", 0.4, "T5", 0.3, "M6", 0.4, "T6", 0.35, "M7", 1.5,
         "T7", 0.7, "M8", 1.3, "T8", 0.9, "M9", 1.2, "M10", 0.6, "T9", 1.6, "M11", 0.5, "B5", 0.4, "M12", 1.2, "T10", 1.0,
         "B6", 0.6, "M13", 1.0, "B7", 0.7, "T11", 1.3, "M14", 1.0, "B8", 0.7, "M15", 0.35, "B9", 0.35, ("M16", "B10"), 0.9,
         "T12", 0.7, "B11", 0.35, "M17", 1.0, "T13", 0.8, "B12", 0.3, "M18", 1.0]
assert sorted(y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)) == sorted(LINES)

def load(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{n}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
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
