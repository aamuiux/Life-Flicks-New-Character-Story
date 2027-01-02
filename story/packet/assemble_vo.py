# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/packet/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.89  # everybody speaks a little slower, same pitch
SLOW = {"packet": 0.87, "ma": 0.87}  # the packet is tired, the mother says little
HERE = Path(__file__).parent
# starts of the lines in each take. P = packet, H = father (Haidar), M = mother, S = Shila, B = bhabi, G = manager, K = khalu
STARTS = {
    "P": ("packet", [0.0, 5.04, 6.80, 8.80, 15.12, 20.16, 23.04, 27.28, 30.3]),
    "H": ("baba", [0.0, 4.64, 6.4]),
    "M": ("ma", [0.0, 1.68, 4.16, 6.24, 8.304, 11.189, 13.5]),
    "S": ("shila", [0.0, 2.08, 3.84, 6.80, 10.40, 12.6]),
    "B": ("bhabi", [0.0, 1.84, 5.76, 7.76, 10.062, 11.8]),
    "G": ("manager", [0.0, 1.52, 3.60, 5.68, 7.3]),
    "K": ("khalu", [0.0, 1.76, 3.5]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
FX = {"khalu": ("khalu", "rubberband=pitch=0.95:pitchq=quality")}  # a little older
# numbers are pauses in seconds: every event finishes, then a breath, then the next one. The long ones hold silent pictures
ORDER = [("B1", "G1", "K2"), 1.0, "S1", 1.3, "P1", 2.2,  # the shout; nobody answers her
         "H1", 1.7, "M1", 2.6, "M2", 0.9, "B2", 1.8, "P2", 2.8,  # the spatula falls, she runs next door, the window
         "B3", 1.4, "K1", 1.4, "P3", 2.8,  # from hand to hand
         "P4", 3.0, "P5", 3.4,  # two weddings in a night, the television
         "M3", 1.2, "S2", 2.8,  # the bare neck
         "G2", 1.0, "S3", 0.7, "G3", 3.0,  # the packet comes home; the first rip
         "B4", 2.4, "P6", 1.5, ("B5", "G4"), 3.4,  # blue paper, the shout again
         "S4", 1.6, "S5", 5.0,  # his own card; the mother lifts the plates, the tin
         "M4", 1.7, "H2", 1.3, "M5", 2.6, "P7", 3.8,  # the necklace
         "P8", 1.9, "M6"]  # the showcase
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"P1": [(1.76, 0.35)], "P4": [(11.20, 0.45), (13.04, 0.5)], "P5": [(17.92, 0.5), (19.013, 0.35)], "P7": [(24.88, 0.5)], "P8": [(28.08, 0.15)],
         "H1": [(2.72, 0.45)], "M2": [(2.48, 0.1)], "M6": [(11.80, 0.45)], "S1": [(0.88, 0.35)], "S3": [(5.28, 0.35)], "S4": [(8.88, 0.45)], "S5": [(11.12, 0.3)],
         "B2": [(3.68, 0.35)], "B4": [(8.64, 0.2)], "G3": [(4.64, 0.25)]}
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
        z[:len(x)] += x * (0.6 if len(pair) > 1 else 1)
    out.append(z); t += len(z) / SR
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"], "EDGE" if v["edge"] > 0.03 else "", v["edge"], end=" | ")
