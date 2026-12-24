# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/babar_pach_minute/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
# starts of the lines in each take. T = মিতু, M = মা, B = বাবা, D = decorator, K = bride's father, G = groom (heard through a phone)
STARTS = {
    "T": ("mitu", [0, 3.2, 5.0, 10.73, 14.62, 21.38, 25.16, 30.09, 32.52, 35.72, 38.28, 41.13, 43.02, 49.58, 51.84]),
    "M": ("ma", [0, 3.76, 5.37, 8.98, 11.06, 13.21, 14.73, 16.01, 18.74, 21.08, 22.24]),
    "B": ("baba", [0, 2.45, 4.22, 5.56, 7.52, 9.42, 12.9, 14.6, 15.42, 16.4]),
    "D": ("deko", [0, 2.5, 5.6]),
    "K": ("konerbaba", [0, 4.8]),
    "G": ("bor", [0, 2.4]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
FX = {
    "mitu": ("mitu", f"rubberband=pitch={2 ** (3.73 / 12):.4f}:pitchq=quality"),  # Snigdha raised 3.73 semitones, the মিতু the user picked
    "bor": ("bor", "highpass=f=350,lowpass=f=3600,acompressor=threshold=-24dB:ratio=3"),
}
# numbers are pauses in seconds: longer ones leave room for a picture, a look or a sound
ORDER = ["T1", 0.6, "B1", 1.2, "T2", 0.3, "B2", 2.0, "T3", 0.8, "T4", 1.3, "T5", 0.9, "M1", 1.6,
         "T6", 0.5, "M2", 1.9, "B3", 0.4, "M3", 1.4, "T7", 1.7,
         "M4", 1.4, "B4", 0.3, "T8", 1.6, "M5", 0.5, "B5", 1.9,
         "M6", 1.3, "M7", 1.4, "M8", 1.3, "T9", 0.6, "B6", 0.5, "T10", 1.6,
         "M9", 0.8, "D1", 0.4, "B7", 0.5, "D2", 1.6, "T11", 0.7, "B8", 0.9, "M10", 1.6, "K1", 2.4,
         "T12", 1.1, "B9", 2.2, "T13", 2.2, "G1", 1.4, "T14", 1.6]
assert sorted(y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)) == sorted(LINES)

def load(n):
    src, fx = FX.get(n, (n, "anull"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{src}.mp3"), "-af", fx, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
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
