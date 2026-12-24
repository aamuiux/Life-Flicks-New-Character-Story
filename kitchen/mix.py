# Timing, lip-sync envelope, original soft score, kitchen ambience and voice mix for "গোসলের আগে রান্না".
# Writes src/videos/kitchen/timing.json, env.json and public/kitchen/mix.wav
import json, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
LEAD, TAIL = 0.3, 1.4
rng = np.random.default_rng(11)

def read(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
        return a, w.getframerate()
narration, nsr = read("src/videos/kitchen/user/narration.wav")
narration = signal.resample_poly(narration, SR // 1000 * 1, nsr // 1000)  # 24k -> 48k
dur = len(narration) / SR

# scene starts in narration seconds (pauses between phrases), matched to the story by a local speech-to-text pass
BOUNDS = [7.2, 12.7, 15.6, 19.0, 27.5, 39.2, 41.8, 52.0, 57.4, 65.2, 75.0, 81.2, 87.0]
CUTS = {5: 33.5, 7: 47.5, 8: 54.7, 10: 67.0}  # scene index -> second camera angle (narration seconds)
f_of = lambda s: int(round((s + LEAD) * FPS))
starts = [0] + [f_of(b) for b in BOUNDS]
total = f_of(dur) + int(TAIL * FPS)
frames = [b - a for a, b in zip(starts, starts[1:] + [total])]
scenes = [{"from": a, "frames": n} for a, n in zip(starts, frames)]
for i, c in CUTS.items():
    scenes[i]["cut"] = f_of(c) - starts[i]
json.dump({"total": total, "scenes": scenes}, open("src/videos/kitchen/timing.json", "w"), indent=1)
T = [a / FPS for a in starts] + [total / FPS]
N = int(total / FPS * SR)

# mouth envelope per video frame
hop = SR // FPS
rms = np.sqrt(np.convolve(narration ** 2, np.ones(hop * 2) / (hop * 2), "same"))
ref = np.percentile(rms[rms > 0.01], 92)
env_f = []
for f in range(total):
    i = int((f / FPS - LEAD) * SR)
    env_f.append(float(np.clip(rms[i] / ref, 0, 1)) if 0 <= i < len(rms) else 0.0)
env_f = np.convolve(env_f, [0.25, 0.5, 0.25], "same")
json.dump([round(float(x), 2) for x in env_f], open("src/videos/kitchen/env.json", "w"))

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

# one chord per scene, gentle and a little sad, opening up at the end
AM, F, DM, E, C, G = [45, 57, 60, 64], [41, 57, 60, 65], [38, 57, 62, 65], [40, 56, 59, 64], [36, 55, 60, 64], [43, 55, 59, 62]
CHORDS = [AM, F, C, AM, DM, F, E, AM, DM, F, E, DM, AM, F]
music = np.zeros((N, 2))
for i, c in enumerate(CHORDS):
    d = T[i + 1] - T[i]
    for j, m in enumerate(c):
        add(music, pad(m, d + 1.3), max(0, T[i] - 0.4), 0.05 if j else 0.075, (j - 1.5) * 0.25)
    order = [1, 2, 3, 2, 3, 1, 2, 3]
    step = 0.7
    for s in range(int((d - 0.1) / step)):
        if i in (11, 12) and s % 2: continue  # the quiet part: thinner
        add(music, key(c[order[s % 8]] + 12), T[i] + 0.1 + s * step + rng.uniform(-0.008, 0.008), 0.075 * (1.0 if s == 0 else 0.7), rng.uniform(-0.35, 0.35))
for j, m in enumerate([72, 76, 79, 84]):
    add(music, key(m, 3.5), T[13] + 0.8 + j * 0.18, 0.07, j * 0.2 - 0.3)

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
# a pot just simmering: soft bubbling plus a faint hiss of steam
bub = band(180, 900) * 0.03 * (0.6 + 0.4 * np.sin(2 * np.pi * 3.1 * tl) * np.sin(2 * np.pi * 0.37 * tl))[:, None]
hiss = band(3000, 8000) * 0.006
amb += (bub + hiss) * env([(0, 0.4), (T[1], 1), (T[12], 1), (T[12] + 1, 0.4), (T[-1], 0.2)])[:, None]
amb += band(100, 500) * 0.01 * env([(0, 1), (T[-1], 1)])[:, None]  # room tone
def chirp(f0):
    t = np.arange(int(0.09 * SR)) / SR
    return np.sin(2 * np.pi * (f0 * t + 9000 * t * t)) * np.sin(np.pi * t / 0.09) ** 2
for base in (T[1] + 0.6, T[1] + 2.9, T[13] + 0.4, T[13] + 2.6, T[13] + 5.0, T[13] + 8.0):
    f0, p = rng.uniform(2600, 3600), rng.uniform(-0.7, 0.7)
    for j in range(int(rng.integers(2, 5))):
        add(amb, chirp(f0 + j * 90), base + j * 0.13, 0.022, p)
def click():
    t = np.arange(int(0.12 * SR)) / SR
    return (np.sin(2 * np.pi * 1400 * t) * np.exp(-t * 90) + 0.5 * np.sin(2 * np.pi * 620 * t) * np.exp(-t * 60))
add(amb, click(), T[11] + 1.5, 0.12, 0.1)       # turning the flame down
def thud():
    t = np.arange(int(0.3 * SR)) / SR
    return np.sin(2 * np.pi * 70 * t) * np.exp(-t * 16)
add(amb, thud(), T[2] + 0.4, 0.07, 0.4); add(amb, thud(), T[2] + 0.95, 0.07, 0.4)  # steps at the door

voice = np.zeros((N, 2))
hp = signal.butter(2, 70, "highpass", fs=SR, output="sos")
v = signal.sosfilt(hp, narration)
v = v * (0.11 / np.sqrt((v[np.abs(v) > 0.02] ** 2).mean()))
add(voice, v, LEAD, np.sqrt(2))
level = signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice[:, 0]))
speak = (level > 0.015).astype(float)
duck = signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak)
bed = (music * 0.62 + amb) * (1 - 0.42 * np.clip(duck, 0, 1))[:, None]
bed *= env([(0, 0), (0.8, 1), (T[-1] - 1.2, 1), (T[-1], 0)])[:, None]
mix = voice + bed
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("kitchen/premix.wav", "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "kitchen/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-c:a", "pcm_s16le", "public/kitchen/mix.wav"], check=True)
print("frames", frames, "total", total, f"{total / FPS:.1f}s")
