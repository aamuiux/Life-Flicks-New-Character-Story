# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/mayer_kotha_ache/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.91  # v2: everybody speaks a little slower, same pitch
HERE = Path(__file__).parent
# starts of the lines in each take. T = মিতু, M = মা, B = বাবা
STARTS = {
    "T": ("mitu", [0, 5.74, 8.62, 13.08, 18.78, 20.46, 24.58, 28.87, 32.87, 35.5, 38.08, 40.32, 42.87, 45.11, 46.64]),
    "M": ("ma", [0, 3.34, 6.08, 8.71, 10.86, 12.47, 14.51, 15.76, 18.07, 21.27, 24.0, 30.31, 33.1, 35.52]),
    "B": ("baba", [0, 3.0, 4.39, 5.76]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
FX = {
    "mitu": ("mitu", f"rubberband=pitch={2 ** (3.73 / 12):.4f}:pitchq=quality"),  # Snigdha raised 3.73 semitones, the মিতু the user picked
}
# numbers are pauses in seconds: every event finishes, then a breath, then the next one
ORDER = ["M1", 1.3, "T1", 2.6, "T2", 1.9, "T3", 1.9, "T4", 4.2,  # hook, three slides
         "T5", 0.8, "M2", 2.4, "T6", 3.8, "T7", 2.6, "T8", 4.0,  # noon, the missing evidence
         "M3", 1.8, "T9", 4.4,  # Khala on the phone
         "M4", 2.6, "T10", 2.6, "M5", 0.9, "B1", 0.8, "M6", 1.2, "B2", 0.5, "M7", 1.0, "B3", 0.6, "M8", 2.6, "M9", 4.5,  # evening, Baba
         "T11", 1.2, "M10", 2.4, "M11", 3.5, "M12", 3.0, "T12", 4.2,  # night
         "T13", 1.4, "M13", 1.3, "T14", 1.8]  # next morning
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"M1": [(1.66, 0.35)], "T1": [(1.98, 0.35)], "T2": [(6.7, 0.25)], "T3": [(9.58, 0.3), (11.18, 0.4)], "T4": [(14.06, 0.3), (15.59, 0.4), (17.11, 0.45)],
         "M2": [(4.78, 0.4)], "T6": [(22.31, 0.4)], "T7": [(25.99, 0.35), (27.39, 0.15)], "T8": [(29.88, 0.35), (30.92, 0.4)], "T9": [(33.9, 0.35)],
         "B1": [(0.86, 0.25), (1.95, 0.3)], "M8": [(16.42, 0.25)], "M9": [(19.16, 0.3), (20.14, 0.35)], "M10": [(22.22, 0.35)], "M11": [(25.98, 0.45), (28.5, 0.5)], "M12": [(31.5, 0.4)]}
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
