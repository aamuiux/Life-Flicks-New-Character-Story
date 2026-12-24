# Timing, sound effects, music and mix for "মায়ের অদ্ভুত চোখের ভাষা".
# Run after assemble_vo.py, from the repo root:  python story/mayer_chokh/build.py
# Writes src/videos/chokh/timing.json and public/chokh/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/chokh", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # the title lands word by word on these
PAUSE = {"R1": 0.5, "B1": 1.0, "T6": 1.0, "R2": 0.0, "T9": 1.3, "R6": 0.0, "M4": 0.5, "T16": 0.5, "T12": 0.0}  # extra silence before these lines
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    pieces.append((int(shift * SR) + i, v[i:j]))
WHO = {"T": "mitu", "M": "ma", "B": "baba", "R": "ronirMa"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, second in its take)
M = {k: round(clip[l]["at"] + s - clip[l]["src"], 2) for k, (l, s) in {
    "chokhe": ("T1", 2.0), "bel": ("T2", 5.55), "jar": ("T2", 8.2), "haat": ("T3", 11.15), "babaO": ("T5", 16.63), "mane": ("T6", 19.95), "ne": ("T7", 22.67),
    "bank": ("T8", 27.4), "tahole": ("R2", 4.64), "ghabre": ("T9", 32.12), "tomar": ("R3", 9.36), "amar": ("T13", 42.36), "shesh": ("T14", 47.0),
    "mao": ("T15", 52.19), "ei": ("T16", 56.88), "etate": ("T16", 59.23), "maneKi": ("B3", 3.84), "dour": ("T17", 61.67),
}.items()}
M["bell"] = round(E("T1") + 0.35, 2)
M["lukai"] = round(M["jar"] + 0.95, 2)       # the paper goes under the cushion
M["dorja"] = round(E("T2") + 0.35, 2)        # the guest walks in
M["growl"] = round(E("T4") + 0.12, 2)
M["isara"] = round(E("T4") + 1.45, 2)        # Ma signals Baba with her eyes, three times
M["khoch"] = round(E("T5") + 0.6, 2)
M["taka"] = round(L("M2") - 0.95, 2)
M["jome"] = round(E("R2") + 0.1, 2)          # her smile freezes
M["hari"] = round(M["jome"] + 1.35, 2)       # the pot
M["chup"] = round(E("T10") + 0.12, 2)        # silence
M["shishi"] = round(M["chup"] + 1.3, 2)      # the bottle falls
M["ghora"] = round(E("T12") + 0.1, 2)        # two heads turn
M["khoch2"] = round(M["ghora"] + 0.65, 2)
M["biday"] = round(E("T13") + 0.2, 2)        # the guest leaves
M["biskut"] = round(E("T15") + 0.75, 2)
M["loop"] = round(E("T17") + 1.15, 2)
END = E("T17") + 5.2
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N)
for i, x in pieces: voice[i:i + len(x)] += x * 1.2

# (text, start, end, soft, size). *x* is yellow. The ones with a size are the user's own words, kept for the whole shot.
BIG = [
    ("*গুড়ুড়ুড়!*", M["growl"], M["growl"] + 1.2, False, 0),
    ("*খচ!*", M["khoch"], M["khoch"] + 0.75, False, 0),
    ("হাঁড়িতে\n*ভাত নাই!*", L("T10") + 0.95, E("T10") + 0.1, False, 0),
    ("*শেষ!*", M["shesh"] + 0.65, E("T14") + 0.55, False, 0),
]
NOTES = [
    ("হাত দিয়েই *দেখ?*", L("T3") + 0.1, L("T4") - 0.27, True, 158),
    ("আমার পেট *ভরা*", L("T4") + 0.1, M["growl"] - 0.03, True, 155),
    ("*১২* বছর", L("T5") - 0.05, M["babaO"] - 0.1, True, 230),
    ("নিয়ে *নেএএ!*", M["ne"], L("T8") - 0.27, True, 200),
    ("*১১ হাজার* টাকা", L("T8") + 0.4, M["bank"] - 0.1, True, 165),
    ("ব্যাংক *কোথায়?*", M["bank"] + 0.05, L("B2") - 0.64, True, 165),
    ("*চোখের* ড্রপ", L("B2") + 0.45, L("M3") - 0.47, True, 190),
    ("কাম *সারছে!*", M["jome"] + 0.15, M["hari"] - 0.02, False, 200),
    ("পাতিল *খালি*", M["hari"] + 0.25, L("T9") - 0.12, True, 190),
    ("আপনিও *পারেননন?!*", L("T11"), L("R4") - 0.14, False, 145),
    ("আমিও তো *মা!*", L("R4") + 0.05, L("R5") - 0.27, False, 168),
]
BIG = sorted(BIG + NOTES, key=lambda x: x[1])
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/chokh/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

# ---------- sound effects (synthesized) ----------
def tt(d): return np.arange(int(d * SR)) / SR
def sweep(f0, f1, d): return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (tt(d) / d)) / SR)
def noise(lo, hi, d): return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), rng.standard_normal(int(d * SR)))
def decay(x, k, atk=0.003): t = np.arange(len(x)) / SR; return x * np.exp(-t * k) * np.clip(t / atk, 0, 1)
def edges(x, a=0.3, b=0.3): t = np.arange(len(x)) / SR; return x * np.clip(t / a, 0, 1) * np.clip((len(x) / SR - t) / b, 0, 1)
def pop(): return decay(sweep(380, 920, 0.09), 28)
def whoosh(d=0.32): return noise(500, 4500, d) * np.sin(np.pi * tt(d) / d) ** 3 * 0.55
def hit(): return decay(sweep(190, 55, 0.35), 11) + 0.45 * decay(noise(1500, 7000, 0.35), 45)
def stamp(): return decay(sweep(130, 45, 0.45), 8) + 0.7 * decay(noise(200, 2500, 0.45), 30)
def soft(): return decay(np.sin(2 * np.pi * 659 * tt(1.6)) + 0.4 * np.sin(2 * np.pi * 988 * tt(1.6)), 2.5, 0.02) * 0.45
def lock(): return decay(noise(1200, 6000, 0.12), 45) + 0.6 * decay(np.sin(2 * np.pi * 1450 * tt(0.12)), 35)
def water(d): t = tt(d); return edges(noise(700, 4500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t + 3 * np.sin(2 * np.pi * 3 * t))), 0.08, 0.2) * 0.5
def step(): return decay(noise(80, 700, 0.16), 26)
def tick(): return decay(noise(2500, 6000, 0.04), 110)
def rub(): return noise(800, 3500, 0.28) * np.sin(np.pi * tt(0.28) / 0.28) ** 2 * 0.6
def crunch(): return sum(np.pad(decay(noise(1500, 6500, 0.07), 60), (int(i * 0.06 * SR), int((3 - i) * 0.06 * SR))) for i in range(4)) * 0.7
def crickets(d): t = tt(d); return edges(np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * ((t % 0.9) < 0.35)) * 0.12
def birds(d):
    x = np.zeros(int(d * SR))
    for at in np.arange(0.1, d - 0.5, 0.75):
        c = edges(sweep(rng.uniform(2400, 3000), rng.uniform(3300, 4200), 0.09), 0.01, 0.03) * 0.25
        for j in range(3):
            i = int((at + j * 0.12) * SR); n = min(len(c), len(x) - i)
            if n > 0: x[i:i + n] += c[:n]
    return x
def heart(): return np.concatenate([decay(sweep(80, 45, 0.18), 16), decay(sweep(70, 40, 0.25), 14)])

def thug():  # big drum; driven so the hit is also heard on a phone speaker
    d = 0.6
    return np.tanh(2.6 * decay(sweep(210, 58, d), 8, 0.001)) * 0.8 + 0.5 * decay(noise(250, 1800, d), 38, 0.001)
def dung():  # the last hit: drum + low metal ring that hangs in the air
    d = 3.0
    ring = sum(a * np.sin(2 * np.pi * f * tt(d)) * np.exp(-tt(d) * k) for f, a, k in ((73, 0.8, 1.3), (110, 0.7, 1.4), (174, 0.6, 1.7), (233, 0.5, 2.0), (349, 0.34, 2.6), (523, 0.2, 3.4), (831, 0.12, 4.5)))
    x = np.tanh(1.5 * ring * np.clip(tt(d) / 0.004, 0, 1)) * 0.75
    b = thug() * 1.1; x[:len(b)] += b
    return edges(x, 0.001, 0.6)
def suck(d=0.36): return noise(600, 5000, d) * (tt(d) / d) ** 3 * 0.5

def flap(): return noise(120, 1300, 0.11) * np.sin(np.pi * tt(0.11) / 0.11) ** 2
def flaps(d, rate=9.0):
    x = np.zeros(int(d * SR))
    for at in np.arange(0, d - 0.12, 1 / rate):
        y = flap() * rng.uniform(0.6, 1); i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
    return edges(x, 0.1, 0.2)
def ding(): return decay(np.sin(2 * np.pi * 1760 * tt(1.2)) + 0.6 * np.sin(2 * np.pi * 2637 * tt(1.2)), 4) * 0.4
def thunk(): return decay(sweep(170, 70, 0.3), 14) * 1.1 + 0.5 * decay(noise(200, 1500, 0.3), 40)
def clap(d): return edges(sum(np.roll(noise(700, 3500, d) * (np.sin(2 * np.pi * (5 + i) * tt(d)) > 0.8), i * 500) for i in range(4)), 0.05, 0.3) * 0.35
def clang(p=1.0, d=1.1):  # spatula on a cooking pot
    t = tt(d); x = sum(a * np.sin(2 * np.pi * f * p * t) * np.exp(-t * k) for f, a, k in ((410, 0.7, 5), (873, 0.8, 6), (1460, 0.6, 7), (2230, 0.45, 9), (3370, 0.3, 12)))
    return np.tanh(1.4 * x) * np.clip(t / 0.001, 0, 1) * 0.6 + 0.5 * decay(noise(1500, 8000, d), 60, 0.001)
def slap(): return decay(noise(700, 6000, 0.35), 15, 0.001) * 1.6 + 0.8 * decay(sweep(420, 130, 0.35), 14, 0.001)
def clink(): return decay(np.sin(2 * np.pi * 2650 * tt(0.5)) + 0.6 * np.sin(2 * np.pi * 4310 * tt(0.5)), 12) * 0.4
def crash():
    x = decay(noise(1800, 9000, 0.9), 9, 0.001)
    for i in range(9): c = decay(np.sin(2 * np.pi * rng.uniform(2300, 6200) * tt(0.3)), 18) * 0.35; j = int(rng.uniform(0, 0.5) * SR); x[j:j + len(c)] += c
    return x * 0.7
def bell2(): return np.concatenate([decay(np.sin(2 * np.pi * 784 * tt(0.45)) + 0.4 * np.sin(2 * np.pi * 1568 * tt(0.45)), 4), decay(np.sin(2 * np.pi * 622 * tt(1.0)) + 0.4 * np.sin(2 * np.pi * 1244 * tt(1.0)), 3.5)]) * 0.55
def fire(d): return edges(noise(120, 1400, d) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 7 * tt(d)))), 0.1, 0.4) * 0.8
def pound(): return decay(sweep(240, 120, 0.2), 20) + 0.5 * decay(np.sin(2 * np.pi * 1250 * tt(0.2)), 28) + 0.4 * decay(noise(600, 3500, 0.2), 40)
def fanfare(): return np.concatenate([edges(sum(np.sin(2 * np.pi * f * h * tt(d)) / h for h in (1, 2, 3)), 0.01, 0.05) for f, d in ((523, 0.13), (523, 0.13), (523, 0.13), (784, 0.7))]) * 0.3
def sad(): return np.concatenate([edges(signal.sosfilt(signal.butter(2, 1400, fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f * (1 + 0.02 * np.sin(2 * np.pi * 6 * tt(d)))) / SR)), 0.02, 0.06) for f, d in ((311, 0.22), (294, 0.22), (277, 0.6))]) * 0.4
def boing(): t = tt(0.5); return decay(np.sin(2 * np.pi * np.cumsum(260 + 160 * np.sin(2 * np.pi * 11 * t) * np.exp(-t * 5)) / SR), 6) * 0.7

def breath():  # in through the nose, out through the mouth; loud and a bit snorty
    def part(d, lo, hi, f, up):
        t = tt(d); shape = np.sin(np.pi * np.clip(t / d, 0, 1) ** (1.3 if up else 0.6)) ** 1.2
        flutter = 0.72 + 0.28 * np.sin(2 * np.pi * f * t)
        return (noise(lo, hi, d) + 0.6 * noise(lo * 1.4, lo * 2.2, d)) * shape * flutter
    x = np.zeros(int(0.95 * SR)); a, b = part(0.42, 1100, 4800, 34, True), part(0.48, 380, 2300, 22, False)
    x[:len(a)] += a * 0.8; i = int(0.45 * SR); x[i:i + len(b)] += b * 1.2
    return np.tanh(x * 1.6)

def paper(d=0.45):  # crumpling: many small crackles, squashed so no single spike sticks out
    n = int(d * SR); x = np.zeros(n)
    for _ in range(int(d * 70)): c = decay(noise(1500, 9000, 0.03), 130, 0.0005) * rng.uniform(0.3, 1); k = int(rng.uniform(0, 0.93) ** 1.3 * n); x[k:k + len(c)] += c[:n - k]
    return edges(np.tanh(4 * x), 0.002, 0.12) * 0.6
def growl():  # an empty stomach, heard by everyone
    d = 1.15; t = tt(d); f = 105 + 38 * np.sin(2 * np.pi * 2.6 * t) + 22 * np.sin(2 * np.pi * 7.3 * t + 1)
    x = signal.sosfilt(signal.butter(2, [90, 900], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f) / SR))
    return np.tanh(3 * x * (0.45 + 0.55 * np.abs(np.sin(2 * np.pi * 8.5 * t)) ** 2) * np.sin(np.pi * t / d) ** 0.6)
def zing(p=1.0): return decay(sweep(1100 * p, 2300 * p, 0.45) + 0.5 * sweep(1650 * p, 3450 * p, 0.45), 9, 0.004) * 0.45  # her eyes say something
def snap(): return np.tanh(3 * decay(noise(900, 7000, 0.18), 45, 0.0005)) + 0.7 * decay(sweep(300, 120, 0.18), 25)

fx, amb, sting = np.zeros(N), np.zeros(N), np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = max(int(at * SR), 0)
    if i < N: x = x[:N - i]; buf[i:i + len(x)] += x * gain
for h, p, g in zip(HITS, (1.0, 1.2, 1.45), (0.55, 0.65, 0.75)): add(zing(p), h, 0.35, sting); add(thug(), h, g, sting)
add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.55, sting)
add(pop(), L("T1") + 0.3, 0.5); add(soft(), L("T1") + 0.3, 0.5); add(zing(), M["chokhe"], 1.2)
add(bell2(), M["bell"], 0.95)
for i in range(5): add(step(), M["bel"] + i * 0.2, 0.7)
add(lock(), L("T2") + 0.95, 0.9); add(zing(), L("T2") + 1.0, 1.4)
add(rub(), M["bel"] + 0.2, 1.0); add(rub(), M["bel"] + 0.6, 1.0); add(thunk(), M["bel"] + 1.05, 0.8)
add(whoosh(), M["bel"] + 1.35, 0.8); add(noise(2000, 7000, 0.25) * np.linspace(0.3, 1, int(0.25 * SR)) * 0.5, M["bel"] + 1.9, 1.0)
for i in range(int((M["dorja"] - M["bel"]) / 0.45)): add(tick(), M["bel"] + i * 0.45, 0.8)
add(paper(0.4), M["lukai"], 0.9); add(thunk(), M["lukai"] + 0.35, 0.4)
add(lock(), M["dorja"], 0.7); add(ding(), M["dorja"] + 0.15, 0.6)
add(zing(), L("M1") + 0.15, 1.6); add(zing(1.1), E("M1") + 0.05, 0.9)
add(hit(), M["haat"] - 0.1, 0.4); add(snap(), E("T3") + 0.1, 1.0)
add(growl(), M["growl"], 0.6)
for i in range(3): add(zing(1 + 0.12 * i), M["isara"] + 0.35 + i * 0.55, 0.9); add(whoosh(0.2), M["isara"] + 0.3 + i * 0.55, 0.4)
add(pop(), L("B1") - 0.1, 0.4); add(sad(), E("B1") + 0.0, 0.3); add(lock(), M["babaO"], 0.4)
add(rub(), M["khoch"] - 0.35, 0.5); add(paper(), M["khoch"], 1.7); add(zing(0.9), M["khoch"] + 0.85, 0.8); add(zing(1.2), M["khoch"] + 1.5, 0.9)
add(clink(), M["mane"] + 0.35, 0.6); add(ding(), E("T6") + 0.05, 0.5)
add(paper(0.25), M["taka"] + 0.25, 0.7); add(zing(), L("M2") + 0.3, 1.0)
add(zing(1.1), L("T7"), 0.8); add(whoosh(), M["ne"], 0.7); add(pop(), M["ne"] + 0.35, 0.6)
add(ding(), L("T8") + 0.8, 0.5); add(whoosh(), M["bank"] - 0.1, 0.5); add(crickets(1.0), E("T8") - 0.2, 0.9)
for i in range(4): add(step(), L("B2") - 0.6 + i * 0.15, 0.7)
add(ding(), L("B2") + 0.55, 0.35); add(crickets(0.9), E("B2") + 0.1, 1.6)
add(thunk(), E("R2") - 0.15, 0.9)
add(snap(), M["jome"] + 0.12, 0.45); add(sad(), M["hari"] - 0.05, 0.5); add(ding(), M["hari"] + 0.5, 0.7)
for i in range(6): add(zing(0.9 + 0.1 * (i % 4)), L("T9") + i * 0.4, 0.8)
add(heart(), M["ghabre"], 0.8); add(heart(), M["ghabre"] + 0.6, 0.8); add(suck(0.35), L("T10") - 0.36, 0.6)
add(thug(), E("T10") + 0.05, 0.6)
for i in range(4): add(tick(), M["chup"] + 0.15 + i * 0.5, 1.5)
add(clink(), M["shishi"] + 0.35, 1.0); add(clink(), M["shishi"] + 0.5, 0.5)
add(zing(), M["tomar"] + 0.1, 1.0); add(hit(), L("R4") - 0.05, 0.4); add(zing(1.2), L("R4"), 0.8)
for i in range(4): add(pop(), L("R5") + 0.2 + i * 0.5, 0.35)
add(suck(0.6), M["ghora"], 0.7); add(paper(), M["khoch2"], 1.7); add(stamp(), L("R6") - 0.05, 0.7); add(dung(), E("R6"), 0.25)
add(whoosh(), M["amar"] - 0.1, 0.5); add(stamp(), L("T13") + 0.95, 0.6)
add(thunk(), M["biday"] + 0.95, 1.2); add(lock(), M["biday"] + 1.0, 0.7)
for i in range(5): add(ding(), L("M4") - 0.3 + i * 0.12, 0.25)
add(heart(), L("T14") + 0.2, 0.6); add(heart(), M["shesh"] - 0.4, 0.7); add(dung(), M["shesh"] + 0.65, 0.45)
add(crickets(L("B3") - L("T15") - 0.4), L("T15") - 0.8, 0.5, amb)
for i in range(3): add(rub(), M["mao"] + 0.5 + i * 0.45, 0.35)
add(clink(), M["biskut"] + 0.35, 0.6); add(soft(), M["ei"] - 0.3, 0.6); add(lock(), E("T16") + 1.25, 0.6)
add(birds(2.5), L("B3") - 0.7, 0.6, amb); add(crunch(), L("B3") - 0.55, 0.6)
add(zing(0.9), M["maneKi"] - 0.1, 0.8); add(zing(1.3), E("B3") + 0.15, 1.2)
add(thug(), L("T17") + 0.0, 0.4)
for i in range(7): add(step(), E("T17") + 0.05 + i * 0.13, 1.0)
add(whoosh(), E("T17") + 0.1, 0.9); add(ding(), M["loop"] + 0.1, 0.5); add(zing(), END - 0.45, 0.6); add(thug(), END - 0.45, 0.5)

for x in NOTES: add(pop(), x[1], 0.3)

# ---------- music ----------
def note(m, d, k, h2=0.4):
    f = 440 * 2 ** ((m - 69) / 12); t = tt(d)
    return edges(sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * k * h ** 0.5) for h, a in ((1, 1), (2, h2), (3, 0.18))), 0.005, 0.1)
def pad(m, d): f = 440 * 2 ** ((m - 69) / 12); return edges(sum(np.sin(2 * np.pi * f * r * tt(d) + rng.uniform(0, 6)) for r in (0.996, 1, 1.004)) / 3, 1.0, 1.2)
music = np.zeros(N)
def section(a, b, chords, bar, style, gain):
    seg = np.zeros(int((b - a + 6) * SR)); n = 0
    def put(x, at): i = int(at * SR); x = x[:len(seg) - i]; seg[i:i + len(x)] += x
    while n * bar < b - a:
        c = chords[n % len(chords)]
        if style == "sneak":  # tiptoe plucks: bass on the beat, short notes off it
            for q, k in enumerate([0, None, 2, 1, 0, 3, None, 2]):
                if k is not None: put(note(c[k] + (0 if k == 0 else 12), 0.5, 9) * (0.15 if k == 0 else 0.085), n * bar + q * bar / 8)
        else:
            for j, m in enumerate(c): put(pad(m, bar + 1.2) * (0.1 if j == 0 else 0.06), n * bar)
            if style == "piano":
                for q, k in enumerate([1, 2, 3, 2]): put(note(c[k] + 12, 2.6, 1.8) * 0.065, n * bar + q * bar / 4)
        n += 1
    t = np.arange(len(seg)) / SR; seg *= np.clip(t / 0.3, 0, 1) * np.clip((b - a - t) / 0.8, 0, 1)
    i = int(a * SR); seg = seg[:N - i]; music[i:i + len(seg)] += seg * gain
SNEAK = [[45, 57, 60, 64], [45, 57, 60, 65], [40, 56, 59, 64], [45, 57, 60, 64]]
HAPPY = [[48, 60, 64, 67], [45, 57, 60, 64], [41, 57, 60, 65], [43, 59, 62, 65]]
WARM = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 57, 60, 64], [41, 57, 60, 65]]
section(PRE, M["bell"], HAPPY, 1.7, "sneak", 1.0)
section(M["bell"] + 0.7, M["dorja"], SNEAK, 1.1, "sneak", 1.1)
section(M["dorja"] + 0.2, M["growl"], HAPPY, 1.9, "sneak", 1.0)
section(M["isara"], M["khoch"] - 0.1, SNEAK, 1.8, "sneak", 1.0)
section(L("T6") - 0.2, E("B2"), HAPPY, 1.7, "sneak", 1.0)
section(L("M3") - 0.5, M["jome"], HAPPY, 1.9, "sneak", 0.9)
section(M["hari"] + 0.6, E("T10"), SNEAK, 1.3, "sneak", 1.1)
section(L("R3"), M["ghora"], HAPPY, 1.7, "sneak", 1.0)
section(L("T13") - 0.1, M["biday"] + 0.9, SNEAK, 1.6, "sneak", 1.0)
section(L("M4") - 0.4, E("M4") + 0.2, HAPPY, 1.8, "sneak", 1.0)
section(L("T14"), M["shesh"] + 0.6, SNEAK, 1.4, "sneak", 1.0)
section(L("T15") - 0.8, L("B3") - 0.8, WARM, 2.8, "piano", 1.1)
section(L("B3") - 0.5, L("T17") - 0.2, SNEAK, 2.0, "sneak", 1.0)
section(E("T17"), END, HAPPY, 1.3, "sneak", 1.2)

speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
fade = np.clip((END - np.arange(N) / SR) / 0.25, 0, 1)
bed = (music * 0.36 * (1 - 0.72 * duck) + amb * 0.6 * (1 - 0.72 * duck)) * fade + fx * 0.45 * (1 - 0.88 * duck)
win = SR // 2
r = lambda x: np.sqrt(np.mean(x[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
vr, br = r(voice), r(bed)
print("bed within 10 dB of the voice at:", [(round(i * 0.5, 1), round(20 * np.log10(br[i] / vr[i]), 1)) for i in range(len(vr)) if vr[i] > 0.04 and br[i] / vr[i] > 0.32])
p0 = int(PRE * SR); mix = voice + bed; mix /= max(1.0, np.abs(mix).max() / 0.97)
# Level everything after the opening on its own, then lay the hits on top: loud hits inside loudnorm pull the first line down.
out = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-f", "f32le", "-"], input=mix[p0:].astype(np.float32).tobytes(), capture_output=True, check=True).stdout
full = np.zeros(N); full[:p0] = mix[:p0] * 1.5; o = np.frombuffer(out, np.float32)[:N - p0]; full[p0:p0 + len(o)] = o
full += sting * 0.95 * (1 - 0.88 * duck)
full = np.where(np.abs(full) > 0.7, np.sign(full) * (0.7 + 0.14 * np.tanh((np.abs(full) - 0.7) / 0.14)), full)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/chokh/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("T1"), E("T1")), "| whole voice", q(full, L("T2"), E("T17")))
print("frames", total, "end", round(END, 2)); print(M)
over = [(l["k"], round(20 * np.log10(np.sqrt(np.mean(bed[int(l["a"] * SR):int(l["b"] * SR)] ** 2)) / np.sqrt(np.mean(voice[int(l["a"] * SR):int(l["b"] * SR)] ** 2))), 1)) for l in lines]
print("bed under each line (dB), loudest first:", [(k, float(d)) for k, d in sorted(over, key=lambda z: -z[1])[:8]])

print("sounds", {k: q(full, M[k], M[k] + 0.5) for k in ("bell", "lukai", "growl", "khoch", "khoch2")}, "silence", q(full, M["chup"], M["shishi"]))
