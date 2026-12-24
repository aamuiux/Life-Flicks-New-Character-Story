# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/babar_pach_minute/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.91  # v2: everybody speaks a little slower, same pitch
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
# numbers are pauses in seconds: every event finishes, then a breath, then the next one
ORDER = ["T1", 1.4, "B1", 1.8, "T2", 0.5, "B2", 5.0, "T3", 1.4, "T4", 1.9, "T5", 1.3, "M1", 3.6,
         "T6", 0.8, "M2", 3.8, "B3", 0.7, "M3", 2.2, "T7", 3.8, "M5", 0.9, "B5", 4.8,
         "M6", 2.1, "M8", 2.0, "T9", 0.9, "B6", 1.1, "T10", 3.1,
         "M9", 2.7, "D1", 0.7, "B7", 0.7, "D2", 2.8, "T11", 2.3, "B8", 2.3, "M10", 3.4, "K1", 4.8,
         "T12", 1.4, "B9", 3.0, "T13", 4.3, "G1", 2.3, "T14", 1.6]
DROPPED = {"M4", "B4", "T8", "M7"}  # saree hill, pajama string, the lock: side jokes, cut in v2 so the rest can breathe
# extra silence inside a line, before the word at this second of the take
BREAK = {"T1": [(1.76, 0.3)], "T3": [(8.44, 0.4)], "T5": [(16.48, 0.3), (18.16, 0.45), (19.52, 0.45)], "M3": [(7.0, 0.0)], "T7": [(26.93, 0.45)],
         "M8": [(17.12, 0.25)], "D2": [(4.16, 0.45)], "K1": [(3.44, 0.4)], "T13": [(46.32, 0.6)]}
assert sorted([x for x in ORDER if isinstance(x, str)] + list(DROPPED)) == sorted(LINES)

def load(n):
    src, fx = FX.get(n, (n, "anull"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{src}.mp3"), "-af", fx + f",rubberband=tempo={TEMPO}:pitchq=quality", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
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
    """the line, slowed, with its inner breaths; also [second in the take, second in the line] pairs for the picture"""
    take, s, e = LINES[k]
    a = audio[take]; s, e = quiet(a, s / TEMPO), quiet(a, e / TEMPO)
    x = a[int(s * SR):int(e * SR)].copy()
    env = np.flatnonzero(np.abs(x) > 0.01)
    i, j = max(env[0] - int(0.04 * SR), 0), min(env[-1] + int(0.10 * SR), len(x))
    edge = [np.sqrt((x[p:p + 441] ** 2).mean()) for p in (i, max(j - 441, 0))]  # should be near zero: no clipped word
    x = x[i:j] * np.clip(0.12 / level(x[i:j]), 0.6, 1.8); s += i / SR; f = int(0.012 * SR)
    at = [0] + [int((quiet(a, b / TEMPO) - s) * SR) for b, d in BREAK.get(k, []) if d] + [len(x)]
    gaps = [0] + [d for _, d in BREAK.get(k, []) if d]
    y, m, n = [], [], 0
    for q, g in enumerate(gaps):
        z = x[at[q]:at[q + 1]].copy(); z[:f] *= np.linspace(0, 1, f); z[-f:] *= np.linspace(1, 0, f)
        if q: edge.append(np.sqrt((x[at[q] - 220:at[q] + 220] ** 2).mean()))
        y += [np.zeros(int(g * SR)), z]; n += int(g * SR); m.append([round((s + at[q] / SR) * TEMPO, 3), round(n / SR, 3)]); n += len(z)
    return np.concatenate(y), s * TEMPO, max(edge), m

out, where, t = [], {}, 0.0
for it in ORDER:
    if isinstance(it, (int, float)):
        out.append(np.zeros(int(it * SR))); t += it; continue
    x, src, edge, m = cut(it)
    where[it] = {"take": LINES[it][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3), "edge": round(edge, 3), "map": m, "tempo": TEMPO}
    out.append(x); t += len(x) / SR
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], "EDGE" if v["edge"] > 0.03 else "", v["edge"], end=" | ")
