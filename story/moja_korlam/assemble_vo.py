# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/moja_korlam/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
TEMPO = 0.91  # everybody speaks a little slower, same pitch
SLOW = {"kochchop": 0.78}  # the tortoise takes his time
HERE = Path(__file__).parent
# starts of the lines in each take. N = narrator, S = porcupine, G = goat, F = fox, K = tortoise, R = rabbit, U = uncle
STARTS = {
    "N": ("kothok", [0.2, 7.5, 13.66, 15.95, 20.04, 26.35, 30.65, 34.75, 43.56, 49.32, 52.45, 64.0]),
    "S": ("sojaru", [0.07, 7.34, 12.61, 17.59, 19.10, 21.17, 22.95, 25.3]),
    "J": ("joking", [0.12, 1.58, 3.48, 6.48]),  # his "I am joking!" after each joke
    "G": ("chagol", [0.21, 2.9]),
    "F": ("sheyal", [0.66, 2.60, 4.12, 6.9]),
    "K": ("kochchop", [0.22, 3.2]),
    "R": ("khorgosh", [0.14, 2.8]),
    "U": ("chacha", [0.14, 5.2]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
# small changes of pitch so that no two men sound alike
FX = {"joking": ("joking", "rubberband=pitch=1.07:pitchq=quality"), "sojaru": ("sojaru", "rubberband=pitch=1.07:pitchq=quality"), "khorgosh": ("khorgosh", "rubberband=pitch=1.13:pitchq=quality"), "kochchop": ("kochchop", "rubberband=pitch=0.95:pitchq=quality")}
# numbers are pauses in seconds: every event finishes, then a breath, then the next one. A tuple = two voices at once
ORDER = ["N1", 2.4,  # hook
         "N2", 1.8,  # when nothing could get in
         "N3", 1.0, "S1", 0.15, "J1", 1.8, "S2", 0.15, "J2", 1.8, "S3", 0.15, "J3", 1.9,  # three jokes, three quills
         "G1", 1.1, "S4", 0.9, "N4", 2.2,  # the one who asks
         "N5", 2.2, "N6", 2.6,  # the night, the quills run out
         "N7", 1.6, "F1", 0.9, "F2", 1.2, "F3", 0.9, "S5", 1.3,  # the fox
         "N8", 1.9, "K1", 2.0,  # the ring of quills, the gate
         "S6", 1.1, "R1", 1.8,  # why?
         "N9", 1.3, "S7", 1.5, "N10", 1.8,  # he laughs at himself
         "U1", 1.3, "N11", 0.8]  # our own lives
DROPPED = set()
# extra silence inside a line, before the word at this second of the take
BREAK = {"N1": [(2.0, 0.35), (3.52, 0.35), (5.0, 0.5)], "N2": [(9.76, 0.4), (10.96, 0.2), (12.16, 0.2)], "N4": [(18.53, 0.3)], "N5": [(22.80, 0.7), (24.48, 0.7)],
         "N6": [(29.0, 0.5)], "N7": [(32.56, 0.4)], "N8": [(36.64, 0.5), (39.04, 0.8), (41.04, 0.6), (42.32, 0.3)], "N9": [(46.40, 0.8)], "N10": [(50.80, 0.4)],
         "N11": [(54.80, 0.5), (55.76, 0.3), (57.76, 0.6), (60.40, 0.6), (62.0, 0.3)],
         "S1": [(2.88, 0.35)], "S5": [(20.20, 0.5)], "G1": [(1.6, 0.2)], "F3": [(5.20, 0.4)], "R1": [(1.15, 0.45)], "U1": [(2.48, 0.25)]}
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
