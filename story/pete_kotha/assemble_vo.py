# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/pete_kotha/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.89  # everybody speaks a little slower, same pitch
SLOW = {"kochchop": 0.78, "daktar": 0.86}  # the tortoise takes his time, the doctor is grave
HERE = Path(__file__).parent
# starts of the lines in each take. O = owl, P = his belly, D = doctor, B = frog, M = hen, K = tortoise, T = parrot
STARTS = {
    "O": ("pecha", [0.08, 2.35, 4.95, 9.50, 11.43, 13.90, 15.34, 16.06, 18.23, 19.59, 21.74]),
    "P": ("pet", [21.74, 24.36, 26.4]),
    "D": ("daktar", [0.08, 1.45, 4.60, 6.31, 10.87, 12.71, 13.67, 19.03, 20.8]),
    "B": ("bang", [0.14, 3.06, 5.09, 7.25, 9.90, 11.98, 15.08, 16.22, 18.4]),
    "M": ("murgi", [0.08, 2.1]),
    "K": ("kochchop", [0.15, 2.5]),
    "T": ("tota", [0.15, 2.2]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
# the belly is the owl's own voice, heard through the wall of his stomach
FX = {"pet": ("pecha", "lowpass=f=900,lowpass=f=1400,rubberband=pitch=0.92:pitchq=quality"), "pecha": ("pecha", "rubberband=pitch=1.05:pitchq=quality"), "bang": ("bang", "rubberband=pitch=1.05:pitchq=quality"),
      "tota": ("tota", "rubberband=pitch=1.16:pitchq=quality"), "kochchop": ("kochchop", "rubberband=pitch=0.84:pitchq=quality")}
# numbers are pauses in seconds: every event finishes, then a breath, then the next one. The long ones hold knocks, burps and silent jokes
ORDER = ["B1", 1.5, "P1", 2.3,  # hook
         "D1", 0.8, "O1", 1.2, "D2", 1.5, "B2", 1.0, "D3", 2.3,  # khichuri
         "B3", 1.7, "P2", 1.2, "B4", 2.4, "T1", 3.0,  # the lost parrot, the bucket
         "O2", 1.4, "M1", 2.3,  # a slap, a burp, the first word
         "O3", 1.7, "B5", 1.3, "D4", 3.0,  # where swallowed words go
         "O4", 1.7, "K1", 2.0, "O5", 2.8,  # the whole village
         "B6", 1.4, "O6", 2.9, "B7", 1.1, "O7", 2.0,  # one is stuck, he floats up
         "D5", 2.4, "O8", 1.8, "D6", 3.4,  # the biggest word
         "D7", 2.4, "O9", 3.0,  # the leaf cone
         "O10", 2.2, "B8", 2.0, "D8", 0.8]  # the salary
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"B1": [(0.88, 0.25)], "B2": [(3.68, 0.15)], "B4": [(8.0, 0.5)], "B5": [(10.56, 0.15)], "B6": [(12.56, 0.2), (13.84, 0.4)], "B8": [(16.88, 0.5)],
         "D2": [(2.48, 0.6), (3.52, 0.35)], "D4": [(8.16, 0.55), (9.80, 0.6)], "D5": [(11.84, 0.4)], "D7": [(14.88, 0.6), (16.64, 0.6)], "D8": [(19.84, 0.7)],
         "O1": [(1.36, 0.2)], "O2": [(3.20, 0.15)], "O3": [(6.28, 0.4), (8.36, 0.4)], "O4": [(10.32, 0.2)], "O5": [(12.48, 1.1)], "O6": [(14.373, 0.25)], "O8": [(16.853, 0.35)], "O10": [(20.32, 0.2)]}
assert sorted([y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)] + list(DROPPED)) == sorted(LINES)

def load(n):
    src, fx = FX.get(n, (n, "anull"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{src}.mp3"), "-af", fx + f",rubberband=tempo={SLOW.get(n, TEMPO)}:pitchq=quality", "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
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
    take, s, e = LINES[k]; T = SLOW.get(take, TEMPO)
    a = audio[take]; s, e = quiet(a, s / T), quiet(a, e / T)
    x = a[int(s * SR):int(e * SR)].copy()
    env = np.flatnonzero(np.abs(x) > 0.01)
    i, j = max(env[0] - int(0.04 * SR), 0), min(env[-1] + int(0.10 * SR), len(x))
    edge = [np.sqrt((x[p:p + 441] ** 2).mean()) for p in (i, max(j - 441, 0))]  # should be near zero: no clipped word
    x = x[i:j] * np.clip(0.12 / level(x[i:j]), 0.6, 6.5); s += i / SR; f = int(0.012 * SR)
    at = [0] + [int((quiet(a, b / T) - s) * SR) for b, d in BREAK.get(k, []) if d] + [len(x)]
    gaps = [0] + [d for _, d in BREAK.get(k, []) if d]
    y, m, n = [], [], 0
    for q, g in enumerate(gaps):
        z = x[at[q]:at[q + 1]].copy(); z[:f] *= np.linspace(0, 1, f); z[-f:] *= np.linspace(1, 0, f)
        if q: edge.append(np.sqrt((x[at[q] - 220:at[q] + 220] ** 2).mean()))
        y += [np.zeros(int(g * SR)), z]; n += int(g * SR); m.append([round((s + at[q] / SR) * T, 3), round(n / SR, 3)]); n += len(z)
    return np.concatenate(y), s * T, max(edge), m

out, where, t = [], {}, 0.0
for it in ORDER:
    if isinstance(it, (int, float)):
        out.append(np.zeros(int(it * SR))); t += it; continue
    pair = [it] if isinstance(it, str) else it
    cuts = [cut(k) for k in pair]
    z = np.zeros(max(len(c[0]) for c in cuts))
    for k, (x, src, edge, m) in zip(pair, cuts):
        where[k] = {"take": LINES[k][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3), "edge": round(edge, 3), "map": m, "tempo": SLOW.get(LINES[k][0], TEMPO)}
        z[:len(x)] += x * (0.75 if len(pair) > 1 else 1)
    out.append(z); t += len(z) / SR
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], "EDGE" if v["edge"] > 0.03 else "", v["edge"], end=" | ")
