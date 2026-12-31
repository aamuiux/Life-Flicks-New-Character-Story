# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/apon_bheve/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.91  # everybody speaks a little slower, same pitch
HERE = Path(__file__).parent
# starts of the lines in each take. N = narrator, F = fox, G = goat, M = hen, Q = quail, C = hen's chick, D = duckling
STARTS = {
    "N": ("kothok", [0.2, 7.79, 13.80, 16.20, 18.26, 22.77, 27.63, 30.07, 35.24, 41.11, 52.8]),
    "F": ("sheyal", [0.12, 6.70, 11.82, 15.19, 17.66, 19.84]),
    "G": ("chagol", [0.07, 2.32]),
    "M": ("murgi", [0.21, 3.44]),
    "Q": ("koyel", [0.21, 2.64]),
    "C": ("murgi_chana", [0.07, 3.01, 3.99, 5.32, 6.8]),
    "D": ("hash_chana", [0.07, 3.11, 4.44, 6.23, 11.84]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
# little ones: raised in pitch, each by a different amount so the two stay apart
FX = {"murgi_chana": ("murgi_chana", "rubberband=pitch=1.28:pitchq=quality"), "hash_chana": ("hash_chana", "rubberband=pitch=1.10:pitchq=quality")}
# numbers are pauses in seconds: every event finishes, then a breath, then the next one. A tuple = two voices at once
ORDER = ["N1", 2.6,  # hook
         "N2", 2.4,  # when they were one
         "N3", 1.4, "F1", 2.2, "N4", 1.2, "F2", 2.8,  # the whispers
         "N5", 1.2, "F3", 2.6,  # the walls
         "G1", 1.6, "N6", 3.0,  # the one who asks
         "Q1", 1.2, "N7", 2.4, "N8", 3.0,  # lamps go out
         "C1", 0.8, "D1", 1.2, "C2", 1.0, ("C3", "D2"), 0.25, ("C4", "D3"), 3.0,  # the hole
         "D4", 2.6, "N9", 2.6,  # the trap
         "F4", 0.9, "M1", 3.6,  # the answer, the kick
         "N10", 3.0, "F5", 1.4]  # our own lives, the loop
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"N1": [(3.62, 0.35), (5.55, 0.4)], "N2": [(9.48, 0.3), (12.04, 0.4)], "N5": [(21.16, 0.5)], "N6": [(24.10, 0.4), (26.12, 0.35)], "N7": [(28.68, 0.3)],
         "N8": [(33.0, 0.5), (34.2, 0.3)], "N9": [(36.38, 0.5), (37.64, 0.8), (39.32, 0.3)],
         "N10": [(43.58, 0.4), (44.74, 0.5), (45.32, 0.2), (47.58, 0.6), (49.90, 0.4), (51.66, 0.4)],
         "F1": [(3.70, 0.5), (5.30, 0.3)], "F2": [(10.26, 0.5)], "F3": [(13.42, 0.4)], "F5": [(18.86, 0.4)], "D4": [(6.98, 0.3), (8.90, 0.45), (10.42, 0.3)], "M1": [(1.54, 0.4)]}
assert sorted([y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)] + list(DROPPED)) == sorted(LINES)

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
    x = x[i:j] * np.clip(0.12 / level(x[i:j]), 0.6, 3.6); s += i / SR; f = int(0.012 * SR)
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
    pair = [it] if isinstance(it, str) else it
    cuts = [cut(k) for k in pair]
    z = np.zeros(max(len(c[0]) for c in cuts))
    for k, (x, src, edge, m) in zip(pair, cuts):
        where[k] = {"take": LINES[k][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3), "edge": round(edge, 3), "map": m, "tempo": TEMPO}
        z[:len(x)] += x * (0.75 if len(pair) > 1 else 1)
    out.append(z); t += len(z) / SR
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], "EDGE" if v["edge"] > 0.03 else "", v["edge"], end=" | ")
