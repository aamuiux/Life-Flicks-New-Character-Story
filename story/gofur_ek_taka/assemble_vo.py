# Cuts the three ElevenLabs takes into lines (word times from ElevenLabs) and lays them out in script order.
# palash = Rahat (flow TSX7jszvWdEf7SCpZipc), gofur = Nayeem (kSloz9kEH10aHE8Dven1), haru = Tanvir (X8DxJLcIkCqTqi8eD3yt).
# palash_digri = P5 re-recorded with "ডিগ্রি ছাড়া বিজ্ঞানী" + laugh (same voice and flow).
# Writes vo_full.wav, vo_full.mp3 and lines.json (where each line sits). Run: python assemble_vo.py
import json, subprocess
from pathlib import Path
import numpy as np

SR, GAP = 44100, 0.3
HERE = Path(__file__).parent
# line id -> (take, start of first word, start of the next line's first word)
LINES = {
    "P1": ("palash", 0.16, 3.42), "P2": ("palash", 3.42, 9.28), "P3": ("palash", 9.28, 12.92),
    "P4": ("palash", 12.92, 16.12), "P5": ("palash_digri", 0, 6.6), "P6": ("palash", 19.16, 22.87),
    "P7": ("palash", 22.87, 25.76), "P8": ("palash", 25.76, 29.10), "P9": ("palash", 29.10, 35.76),
    "P10": ("palash", 35.76, 42.79), "P11": ("palash", 42.79, 50.32), "P12": ("palash", 50.32, 55.83),
    "P13": ("palash", 55.83, 58.4),
    "G1": ("gofur", 0.08, 1.44), "G2": ("gofur", 1.44, 5.58), "G3": ("gofur", 5.58, 7.2),
    "G4": ("gofur", 7.2, 8.71), "G5": ("gofur", 8.71, 14.88),
    "H1": ("haru", 0.16, 3.28),
}
# numbers are scene pauses in seconds
ORDER = ["P1", 0.8, "P2", "G1", 0.8, "P3", 1.0, "G2", "P4", "G3", 1.0, "P5", 0.45, "H1", 0.9, "P6", 0.9, "P7", 0.5,
         "P8", "G4", 1.2, "P9", 1.4, "P10", 0.8, "G5", 1.6, "P11", 1.2, "P12", 0.9, "P13", 1.0]

def load(n):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo" / f"{n}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.float32).astype(np.float64)
    return a * (0.1 / np.sqrt((a[np.abs(a) > 0.02] ** 2).mean()))

audio = {n: load(n) for n in ("palash", "palash_digri", "gofur", "haru")}

def longer_laugh(a):
    """the take ends on two faint "ha ha": lift them and let them run on, a touch lower each time"""
    i, j = int(5.03 * SR), int(5.45 * SR)
    seg = a[i:j].copy(); f = int(0.02 * SR); seg[:f] *= np.linspace(0, 1, f); seg[-f:] *= np.linspace(1, 0, f)
    slow = lambda k: np.interp(np.arange(0, len(seg) - 1, 1 / k), np.arange(len(seg)), seg)
    return np.concatenate([a[:i], seg * 2.3, slow(1.04) * 2.0, slow(1.09) * 1.4, np.zeros(int(0.12 * SR))])
audio["palash_digri"] = longer_laugh(audio["palash_digri"])

def quiet(a, t):
    """quietest 20 ms near t, so a cut never lands inside a word"""
    if t < 0.2 or t > len(a) / SR - 0.1: return min(max(t, 0), len(a) / SR)
    n, c = int(0.02 * SR), np.arange(t - 0.25, t + 0.06, 0.005)
    return c[np.argmin([np.sum(a[int(x * SR):int(x * SR) + n] ** 2) for x in c])] + 0.01

def cut(take, s, e):
    a = audio[take]; s, e = quiet(a, s) if s > 0.2 else 0, quiet(a, e)
    x = a[int(s * SR):int(e * SR)].copy()
    env = np.flatnonzero(np.abs(x) > 0.012)  # trim silence at both ends
    i, j = max(env[0] - int(0.04 * SR), 0), min(env[-1] + int(0.10 * SR), len(x))
    x = x[i:j]; f = int(0.012 * SR)
    x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
    return x, s + i / SR

out, where, t, prev = [], {}, 0.0, False
for it in ORDER:
    if not isinstance(it, str):
        out.append(np.zeros(int(it * SR))); t += it; prev = False; continue
    if prev: out.append(np.zeros(int(GAP * SR))); t += GAP
    x, src = cut(*LINES[it])
    where[it] = {"take": LINES[it][0], "src": round(src, 3), "at": round(t, 3), "dur": round(len(x) / SR, 3)}
    out.append(x); t += len(x) / SR; prev = True
mix = np.concatenate(out)
mix = (mix / max(1, np.abs(mix).max() / 0.95)).astype(np.float32)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", str(HERE / "vo_full.wav")], input=mix.tobytes(), check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(HERE / "vo_full.wav"), "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", str(SR), "-b:a", "192k", str(HERE / "vo_full.mp3")], check=True)
json.dump(where, open(HERE / "lines.json", "w"), indent=1)
print(f"total {t:.1f}s")
for k, v in where.items(): print(k, v["at"], v["dur"])
