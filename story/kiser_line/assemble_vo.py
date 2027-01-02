# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/kiser_line/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.89  # everybody speaks a little slower, same pitch
SLOW = {"chacha": 0.85, "prothom": 0.87}  # the old man is tired, the first man is unsure
HERE = Path(__file__).parent
# starts of the lines in each take. R = Rubina, F = first man, D = broker, W = bag man, K = khala, S = suitcase man, G = groom, B = bride, E = man in the small queue, C = old shoe-mender
STARTS = {
    "R": ("rubina", [0.08, 4.16, 8.24, 9.84, 11.68, 13.60, 15.28, 19.20, 21.84, 22.96, 24.88, 26.4]),
    "F": ("prothom", [0.50, 4.88, 7.28, 10.16, 13.68, 18.3]),
    "D": ("dalal", [0.16, 3.11, 4.32, 7.0]),
    "W": ("bag", [0.19, 1.44, 4.8]),
    "K": ("khala", [0.08, 2.47, 4.8]),
    "S": ("suit", [0.16, 2.4]),
    "G": ("bor", [0.19, 5.1]),
    "B": ("kone", [0.19, 2.6]),
    "E": ("ekjon", [0.0, 3.2]),
    "C": ("chacha", [0.16, 3.20, 10.187, 12.2]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
FX = {"chacha": ("chacha", "rubberband=pitch=0.94:pitchq=quality")}  # a little older
# numbers are pauses in seconds: every event finishes, then a breath, then the next one. The long ones hold knocks, burps and silent jokes
ORDER = ["R1", 2.4,  # hook
         "R2", 0.8, "W1", 1.3, "R3", 0.9, "W2", 2.6,  # the tail
         "K1", 1.0, "S1", 1.9, "K2", 2.8,  # onions or abroad, the sack goes on the suitcase
         "D1", 1.0, "R4", 0.9, "D2", 1.7, "R5", 1.0, "D3", 2.8,  # the broker
         "G1", 1.4, "B1", 2.8,  # the wedding
         "R6", 1.0, "E1", 4.4,  # the small queue, then her strap snaps and she pins it
         "R7", 1.8, "R8", 2.0,  # the head, he turns round
         "F1", 1.7, "F2", 1.6, "R9", 1.0, "F3", 2.7, "F4", 3.8,  # how it began, then the door creaks
         "C1", 1.3, "R10", 1.0, "C2", 5.0, "C3", 4.2,  # the sign, the silent look at the feet, the bundle goes down
         "R11", 1.4, "F5"]  # back to the tail
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"R1": [(2.16, 0.5), (3.04, 0.35)], "R2": [(6.48, 0.6)], "R7": [(17.52, 0.5)], "R8": [(20.96, 0.35)], "R10": [(23.60, 0.1)],
         "F1": [(1.88, 0.5)], "F2": [(5.72, 0.35)], "F3": [(8.20, 0.3)], "F4": [(11.76, 0.3)], "F5": [(15.56, 0.7)],
         "D1": [(1.44, 0.4)], "D3": [(5.76, 0.35)], "W2": [(3.52, 0.5)], "K1": [(1.36, 0.15)], "S1": [(1.28, 0.2)], "G1": [(3.36, 0.6)], "E1": [(1.92, 0.25)],
         "C1": [(1.68, 0.4)], "C2": [(4.56, 0.5), (6.32, 0.5), (8.24, 0.4)]}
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
