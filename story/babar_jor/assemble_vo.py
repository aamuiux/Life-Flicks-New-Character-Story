# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/babar_jor/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.91  # v2: everybody speaks a little slower, same pitch
HERE = Path(__file__).parent
# starts of the lines in each take. T = বিল্টু, B = বাবা, M = মা, R = রনির আম্মু
STARTS = {
    "T": ("biltu", [0.14, 5.40, 9.33, 12.22, 14.38, 16.77, 19.65, 22.54, 24.85, 31.13, 33.73, 35.28]),
    "B": ("baba", [0.14, 3.14, 6.38, 9.26, 11.82, 14.30, 18.45, 20.62, 23.27, 26.54, 29.83, 32.07, 35.11, 36.43, 38.48]),
    "M": ("ma", [0.2, 3.02, 5.33, 8.14, 11.51, 13.28]),
    "R": ("ronir_ma", [0.14, 3.1, 5.84]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
FX = {
    "biltu": ("biltu", f"rubberband=pitch={2 ** (1 / 12):.4f}:pitchq=quality"),  # Rimjhim raised 1 semitone: lower than মিতু, so he sounds like a boy
}
# numbers are pauses in seconds: every event finishes, then a breath, then the next one
ORDER = ["B1", 1.2, "T1", 2.6,  # hook
         "B2", 2.0, "B3", 1.4, "M1", 1.4, "T2", 2.7,  # morning, the sneeze
         "B4", 2.0, "B5", 1.4, "T3", 1.5, "B6", 3.0,  # the will
         "R1", 0.9, "B7", 1.1, "R2", 2.9,  # noon, the visitor
         "B8", 1.2, "T4", 3.2,  # three plates
         "M2", 1.5, "T5", 1.2, "B9", 3.3,  # the jug
         "T6", 1.2, "B10", 2.1, "B11", 1.4, "T7", 4.9,  # dusk, the bolster; then the silent flashback
         "T8", 1.2, "M3", 2.7, "T9", 3.6,  # the kitchen, the night
         "M4", 1.5, "T10", 0.9, "B12", 2.7, "B13", 0.8, "M5", 1.6, "B14", 1.0, "T11", 1.4]  # next day
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"B1": [(0.80, 0.25), (1.78, 0.35)], "T1": [(2.24, 0.4)], "B2": [(5.0, 0.5)], "B3": [(7.8, 0.35)], "M1": [(1.32, 0.3)], "T2": [(6.84, 0.25), (8.46, 0.35)],
         "B4": [(10.2, 0.4)], "B5": [(13.22, 0.5)], "B6": [(17.06, 0.5)], "B7": [(19.32, 0.3)], "R2": [(4.58, 0.3)], "M2": [(3.94, 0.4)], "T5": [(15.18, 0.4)],
         "B9": [(24.52, 0.45)], "T6": [(17.42, 0.35)], "B10": [(27.5, 0.4)], "B11": [(30.86, 0.45)], "T7": [(21.58, 0.5)], "T8": [(23.14, 0.3)], "M3": [(6.18, 0.4)],
         "T9": [(26.06, 0.3), (27.9, 0.6)], "M4": [(9.21, 0.15), (10.27, 0.35)], "T10": [(31.9, 0.3)], "B12": [(33.08, 0.4)]}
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
