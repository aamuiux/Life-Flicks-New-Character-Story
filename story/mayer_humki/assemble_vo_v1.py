# Cuts the ElevenLabs takes into lines (cut points = the take's own word times) and lays them out in script order, each line levelled.
# Writes vo_full.wav, vo_full.mp3 and lines.json. Run: python story/mayer_humki/assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR = 44100
HERE = Path(__file__).parent
# starts of the lines in each take; T = মিতু, M = মা, G = her singing, B = বাবা, H = হালিম চাচা, C = চোর, R = রফিক ভাই
STARTS = {
    "T": ("mitu", [0, 3.1, 5.9, 8.3, 12.45, 16.14, 18.3, 21.8, 27.08, 30.22, 33.26, 38.2, 40.3, 43.35, 45.5, 47.17, 50]),
    "M": ("ma", [0, 3.6, 6.55, 8.88, 12.16, 16.56, 19.36, 21.1]),
    "B": ("baba", [0, 3.28, 5.44, 8.08, 11.8]),
    "G": ("gaan", [0, 4.2]), "H": ("halim", [0, 3.9]), "C": ("chor", [0, 3.2]), "R": ("rafiq", [0, 3.6]),
}
LINES = {f"{k}{i + 1}": (n, ts[i], ts[i + 1]) for k, (n, ts) in STARTS.items() for i in range(len(ts) - 1)}
# the threat again, as the phone and the wedding loudspeaker play it (same recording, filtered)
LINES["P1"] = ("ma_phone", 0, 1.74)
LINES["K1"] = ("ma_mike", 0, 3.6)
FX = {
    # Snigdha, raised 3.73 semitones: the small, cute মিতু the user picked (sample 3). vo/mitu.mp3 is the rejected older voice.
    "mitu": ("mitu_snigdha", f"rubberband=pitch={2 ** (3.73 / 12):.4f}:pitchq=quality"),
    "ma_phone": ("ma", "highpass=f=450,highpass=f=450,lowpass=f=3200,acompressor=threshold=-24dB:ratio=4"),
    "ma_mike": ("ma", "highpass=f=320,lowpass=f=3800,acompressor=threshold=-24dB:ratio=4,aecho=0.9:0.7:190|380:0.32|0.16"),
}
# numbers are pauses in seconds: longer ones leave room for a picture, a look or a sound
ORDER = ["T1", 1.6, "T2", 0.5, "M1", 1.6, "M2", 0.5, "T3", 1.0, "T4", 0.8, "T5", 1.0,
         "T6", 0.5, "P1", 1.3, "T7", 1.0, "H1", 1.8, "T8", 1.0,
         "T9", 0.5, "K1", 1.4, "T10", 1.8, "T11", 1.0, "C1", 0.5, "M3", 1.2, "R1", 0.8, "M4", 1.6,
         "T12", 0.9, "M5", 0.8, "T13", 1.4, "B1", 0.9, "M6", 0.8, "B2", 1.4,
         "G1", 1.4, "T14", 1.2, "B3", 0.5, "T15", 0.6, "B4", 1.5, "T16", 0.5, "M7", 1.2]
assert sorted(y for x in ORDER if not isinstance(x, (int, float)) for y in ([x] if isinstance(x, str) else x)) == sorted(LINES)

def load(n):
    src, fx = FX.get(n, (n, "anull"))
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{src}.mp3"), "-af", fx, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def spoil(a):
    """the take came out in tune; the story needs a terrible singer: each note gets its own wrong pitch, the last one wobbles wildly"""
    out = []
    for s, e, semi in [(0, 0.94, 0), (0.94, 1.56, -3.4), (1.56, 2.2, 1.7), (2.2, 2.78, -4.3), (2.78, len(a) / SR, 0.8)]:
        x = a[int(s * SR):int(e * SR)].astype(np.float32); n = len(x)
        fx = f"rubberband=pitch={2 ** (semi / 12):.4f}:pitchq=quality" + (",vibrato=f=4.5:d=0.9" if s > 2.7 else "")
        r = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", fx, "-f", "f32le", "-"], input=x.tobytes(), capture_output=True, check=True).stdout
        y = np.zeros(n); r = np.frombuffer(r, np.float32)[:n]; y[:len(r)] = r
        f = int(0.015 * SR); y[:f] *= np.linspace(0, 1, f); y[-f:] *= np.linspace(1, 0, f)
        out.append(y)
    return np.concatenate(out)

def level(a):
    v = a[np.abs(a) > 0.1 * np.abs(a).max()]
    return np.sqrt((v ** 2).mean())

audio = {n: load(n) for n in {v[0] for v in LINES.values()}}
audio["gaan"] = spoil(audio["gaan"])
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
