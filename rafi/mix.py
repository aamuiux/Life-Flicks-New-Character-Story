# Timing, original soft score, ambience and voice mix. Writes src/videos/rafi/timing.json and public/rafi/mix.wav.
import json, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 30
LEAD, S12 = 0.3, 4.8
rng = np.random.default_rng(7)

def read(p):
    with wave.open(p) as w:
        return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768

# The user's narration is used whole (never cut or re-pitched). Scene changes sit in its pauses; times are in
# seconds of the narration file, matched to the story lines with a local speech-to-text pass.
narration = read("rafi/user/narration.wav")
BOUNDS = [4.15, 12.35, 19.43, 22.87, 27.08, 30.43, 33.88, 39.30, 42.65, 45.58, 49.75]
CUTS = {1: 8.53, 2: 14.50}  # second camera angle inside the two long scenes
f_of = lambda s: int(round((s + LEAD) * FPS))
starts = [0] + [f_of(b) for b in BOUNDS]
total = starts[-1] + int(S12 * FPS)
frames = [b - a for a, b in zip(starts, starts[1:] + [total])]
scenes = [{"from": a, "frames": n} for a, n in zip(starts, frames)]
for i, c in CUTS.items():
    scenes[i]["cut"] = f_of(c) - starts[i]
json.dump({"total": total, "scenes": scenes}, open("src/videos/rafi/timing.json", "w"), indent=1)
T = [a / FPS for a in starts] + [total / FPS]
N = int(total / FPS * SR)

def add(bus, x, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    x = x[: N - i]
    bus[i:i + len(x), 0] += x * gain * np.sqrt((1 - pan) / 2)
    bus[i:i + len(x), 1] += x * gain * np.sqrt((1 + pan) / 2)

hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def pad(m, d):
    t = np.arange(int(d * SR)) / SR
    x = sum(np.sin(2 * np.pi * hz(m) * r * t + rng.uniform(0, 6)) for r in (0.997, 1.0, 1.003)) / 3
    x += 0.18 * np.sin(2 * np.pi * hz(m) * 2.001 * t)
    return x * np.clip(t / 1.4, 0, 1) * np.clip((d - t) / 1.6, 0, 1)
def key(m, d=3.2):
    t = np.arange(int(d * SR)) / SR
    x = sum(a * np.sin(2 * np.pi * hz(m) * h * t * (1 + 0.0004 * h * h)) * np.exp(-t * (1.3 + 0.9 * h)) for h, a in ((1, 1), (2, 0.42), (3, 0.17), (4, 0.08), (5, 0.04)))
    return x * np.clip(t / 0.006, 0, 1) * np.clip((d - t) / 0.4, 0, 1)

# one chord per scene: Am F | Dm E | F Dm(heart) | Am F | Dm E | F(dawn) C
CHORDS = [[45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [40, 56, 59, 64], [41, 57, 60, 64], [45, 57, 60, 64],
          [38, 56, 62, 65], [45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [41, 57, 60, 65], [36, 55, 60, 64]]
music = np.zeros((N, 2))
for i, c in enumerate(CHORDS):
    d = T[i + 1] - T[i]
    for j, m in enumerate(c):
        add(music, pad(m, d + 1.3), max(0, T[i] - 0.4), 0.05 if j else 0.075, (j - 1.5) * 0.25)
    order = [1, 2, 3, 2, 3, 1, 2, 3]
    step = 0.62
    for s in range(int((d - 0.1) / step)):
        if i == 9 and s % 2: continue  # eye close-up: thinner
        add(music, key(c[order[s % 8]] + 12), T[i] + 0.1 + s * step + rng.uniform(-0.008, 0.008), 0.075 * (1.0 if s == 0 else 0.7), rng.uniform(-0.35, 0.35))
for j, m in enumerate([72, 76, 79, 84]):
    add(music, key(m, 3.5), T[11] + 1.6 + j * 0.16, 0.08, j * 0.2 - 0.3)

ir_t = np.arange(int(2.2 * SR)) / SR
ir = np.stack([rng.standard_normal(len(ir_t)) * np.exp(-ir_t * 3.0) for _ in range(2)], 1)
ir /= np.sqrt((ir ** 2).sum(0))
music = music + 0.55 * np.stack([signal.fftconvolve(music[:, c], ir[:, c])[:N] for c in range(2)], 1)

amb = np.zeros((N, 2))
tl = np.arange(N) / SR
def env(pts):
    a, b = zip(*pts)
    return np.interp(tl, a, b)
def band(lo, hi):
    return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), rng.standard_normal((N, 2)), axis=0)
rain = band(700, 7000) * 0.05 + band(150, 600) * 0.035
rain *= env([(0, 0), (T[7] - 0.3, 0), (T[7] + 0.4, 1), (T[8] - 0.2, 1), (T[8] + 0.3, 0), (T[9] - 0.2, 0), (T[9] + 0.3, 0.6), (T[10], 0.7), (T[10] + 0.62 * (T[11] - T[10]), 0), (T[-1], 0)])[:, None]
amb += rain
amb += band(100, 500) * 0.012 * env([(0, 1), (T[4], 1), (T[4] + 0.5, 0), (T[-1], 0)])[:, None]  # breeze
def chirp(f0):
    t = np.arange(int(0.09 * SR)) / SR
    return np.sin(2 * np.pi * (f0 * t + 9000 * t * t)) * np.sin(np.pi * t / 0.09) ** 2
for base in (0.3, 1.9, 5.4, 9.1, 12.6, T[10] + 3.2, T[10] + 4.3, T[11] + 0.7, T[11] + 3.1):
    f0, p = rng.uniform(2600, 3600), rng.uniform(-0.7, 0.7)
    for j in range(int(rng.integers(2, 5))):
        add(amb, chirp(f0 + j * 90), base + j * 0.13, 0.022, p)
# tea-stall chatter is left to the picture; the heart gets a soft beat, then three glassy cracks
d7 = T[7] - T[6]
def thump():
    t = np.arange(int(0.25 * SR)) / SR
    return np.sin(2 * np.pi * 58 * t) * np.exp(-t * 18) * np.clip(t / 0.01, 0, 1)
for b in np.arange(0.3, d7 * 0.55, 1.01):
    add(amb, thump(), T[6] + b, 0.22); add(amb, thump(), T[6] + b + 0.22, 0.14)
def glass(n, spread):
    x = np.zeros(int(0.9 * SR))
    for _ in range(n):
        t = np.arange(int(0.35 * SR)) / SR
        g = np.sin(2 * np.pi * rng.uniform(2200, 7500) * t) * np.exp(-t * rng.uniform(16, 40))
        i = int(rng.uniform(0, spread) * SR)
        x[i:i + len(g)] += g
    return x / np.abs(x).max()
add(amb, glass(5, 0.04), T[6] + d7 * 0.2, 0.09); add(amb, glass(7, 0.07), T[6] + d7 * 0.38, 0.1, 0.2); add(amb, glass(26, 0.5), T[6] + d7 * 0.56, 0.13, -0.1)

voice = np.zeros((N, 2))
hp = signal.butter(2, 70, "highpass", fs=SR, output="sos")
v = signal.sosfilt(hp, narration)
v = v * (0.11 / np.sqrt((v[np.abs(v) > 0.02] ** 2).mean()))
add(voice, v, LEAD, np.sqrt(2))
level = signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice[:, 0]))
speak = (level > 0.015).astype(float)
duck = signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak)
bed = (music * 0.62 + amb) * (1 - 0.42 * np.clip(duck, 0, 1))[:, None]
bed *= env([(0, 0), (0.8, 1), (T[-1] - 1.0, 1), (T[-1], 0)])[:, None]
mix = voice + bed
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("rafi/premix.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "rafi/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "pcm_s16le", "public/rafi/mix.wav"], check=True)
print("frames", frames, "total", total, f"{total / FPS:.1f}s")
