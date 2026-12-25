# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/mayer_humki/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
# starts of the lines in each take. T = মিতু, M = মা, B = বাবা. "old" takes were recorded for script v1; the new lines are in the "2" takes.
# v3 (2026-12-25): the night scene is replaced, Ma is away at her mother's; its six new lines are in the "3" takes.
# Earlier versions of this file: assemble_vo_v1.py, assemble_vo_v2.py.
OLD = {"T1": ("mitu", 0, 3.1), "T2": ("mitu", 3.1, 5.9), "T3": ("mitu", 5.9, 8.3), "M1": ("ma", 0, 3.6), "M2": ("ma", 3.6, 6.55), "M9": ("ma", 19.36, 21.1)}
STARTS = {
    "T": (3, "mitu2", [0, 3.4, 4.95, 8.92, 12.76, 16.44, 18.96, 22.36, 25.17, 26.69, 32.23, 34.51, 36.08]),
    "M": (9, "ma2", [0, 2.75, 6.92, 8.44, 10.6, 12.2, 13.96, 16.68, 20.12, 21.28]),
    "B": (0, "baba2", [0, 2.84, 5.88, 7.3, 9.64, 13.36]),
}
LINES = dict(OLD)
for k, (n0, n, ts) in STARTS.items():
    for i in range(len(ts) - 1): LINES[f"{k}{n0 + i + 1}"] = (n, ts[i], ts[i + 1])
LINES |= {"T16": ("mitu3", 0, 4.3), "T17": ("mitu3", 4.3, 6.52), "T18": ("mitu3", 6.52, 8.56), "T19": ("mitu3", 8.56, 12.24), "B6": ("baba3", 0, 1.68), "M19": ("ma3_phone", 0, 2.56)}
for k in ("T10", "T12", "T14", "M17"): del LINES[k]  # the old night scene
for k in ("M14", "M15", "M16"): LINES[k] = ("ma2_phone", *LINES[k][1:])  # she is on the phone
SNIGDHA = f"rubberband=pitch={2 ** (3.73 / 12):.4f}:pitchq=quality"  # raised 3.73 semitones: the small, cute মিতু the user picked
FX = {
    "mitu": ("mitu_snigdha", SNIGDHA), "mitu2": ("mitu2", SNIGDHA), "mitu3": ("mitu3", SNIGDHA),
    **{f"{n}_phone": (n, "highpass=f=380,lowpass=f=3600,acompressor=threshold=-24dB:ratio=3") for n in ("ma2", "ma3", "ma_suji")},
}
# numbers are pauses in seconds: longer ones leave room for a picture, a look or a sound
ORDER = ["T1", 1.6, "T2", 0.5, "M1", 1.6, "M2", 0.5, "T3", 1.2, "M10", 1.3, "T4", 1.4,
         "B1", 0.4, "M11", 1.5, "M12", 1.2, "T5", 0.9, "M13", 1.6,
         "T6", 1.2, "T7", 1.8,
         "B2", 1.3, "T8", 0.9, "T9", 2.4, "M14", 0.5, "M15", 1.3, "B3", 1.7,
         "T16", 2.4, "B6", 1.8, "T17", 1.4, "T18", 0.9, "M19", 3.0, "T11", 0.8, "M16", 1.8, "T19", 2.4, "T13", 2.8,
         "B4", 1.7, "M18", 1.8, "B5", 0.4, "T15", 1.2, "M9", 1.2]
assert sorted(y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)) == sorted(LINES)

def load(n):
    src, fx = FX.get(n, (n, "anull"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{src}.mp3"), "-af", fx, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def level(a):
    v = a[np.abs(a) > 0.1 * np.abs(a).max()]
    return np.sqrt((v ** 2).mean())

audio = {n: load(n) for n in {v[0] for v in LINES.values()} | {"ma_suji_phone"}}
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
    return x * np.clip(0.12 / level(x), 0.6, 2.8 if k == "T19" else 1.8), s + i / SR, max(edge)

# M14: "হরলিক্স" became "সুজি" (2026-12-25). The new line is longer, so the pause before it shrinks by exactly that much and nothing after it moves.
OLD_LEN = len(cut("M14")[0]); LINES["M14"] = ("ma_suji_phone", 0, 9)
g = ORDER.index("M14") - 1; ORDER[g] = (int(ORDER[g] * SR) - len(cut("M14")[0]) + OLD_LEN + 0.01) / SR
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
