# Timing, sound effects, music and mix for "মায়ের ভয়ংকর একটা কথা আছে". The sound library is the one from story/mayer_humki/build.py.
# Run after assemble_vo.py, from the repo root:  python story/mayer_kotha_ache/build.py
# Writes src/videos/kotha/timing.json and public/kotha/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/kotha", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # the title lands word by word on these
PAUSE = {}                     # all pauses are in assemble_vo.py
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    pieces.append((k, int(shift * SR) + i, v[i:j]))
WHO = {"T": "mitu", "M": "ma", "B": "baba"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, second in its take)
def when(l, s):
    c = clip[l]; a, b = [m for m in c["map"] if m[0] <= s + 0.12][-1]
    return c["at"] + b + max(0, s - a) / c["tempo"]
M = {k: round(when(l, s), 2) for k, (l, s) in {
    "bas": ("T1", 2.0), "kak": ("T2", 7.48), "sokal": ("T2", 6.72), "kali": ("T3", 10.44), "khat": ("T3", 11.2), "atha": ("T4", 15.6), "ulta": ("T4", 17.12),
    "ran": ("T6", 20.72), "goru": ("T6", 22.32), "bag1": ("T7", 26.0), "bag2": ("T7", 27.4), "kapo": ("T8", 29.9), "proman": ("T8", 30.94),
    "mamla": ("T9", 33.92), "eikotha": ("B1", 0.88), "ja": ("B1", 2.0), "torta": ("M9", 19.17), "rate": ("M9", 20.16), "oisob": ("M10", 22.24),
    "tor": ("M11", 26.0), "dinta": ("M11", 28.52), "bol": ("M12", 31.52), "salami": ("M13", 33.72),
}.items()}
def mark(k, x): M[k] = round(x, 2)
mark("close", E("M1") + 0.55)          # title leaves, close on মিতু
mark("s1", L("T2") - 1.0); mark("s2", L("T3") - 0.9); mark("s3", L("T4") - 0.9)
mark("dupur", E("T4") + 1.7)
mark("hill", L("T6") - 0.9)
mark("bed", E("T6") + 1.4)
mark("heap", E("T7") + 0.1)
mark("bikal", E("T8") + 1.3); mark("phone", L("M3") - 0.35); mark("aral", L("T9") - 0.95)
mark("dorja", E("T9") + 1.5); mark("mop", L("M4") - 0.5)
mark("lomba", E("M4") + 1.3)
mark("sofa", E("T10") + 1.0)
mark("tip", E("M8") + 0.9)
mark("raat", E("M9") + 1.2); mark("reveal", L("T11") - 1.5)
mark("bose", L("M11") - 1.0); mark("golpo", E("M11") + 0.35); mark("ghor", L("M12") - 1.35); mark("kantha", L("T12") - 1.6)
mark("bhor", L("T13") - 2.9); mark("jome", E("T13") + 0.2); mark("klik", E("T13") + 0.65); mark("loop", E("T14") + 1.2)
END = M["loop"] + 4.4
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N); own = {}
for k, i, x in pieces: voice[i:i + len(x)] += x * 1.2; own[k] = x

# (text, start, end, soft, size). *x* is yellow.
BIG = [
    ("ভালো নাম মানেই\n*বিপদ!*", L("T1") + 0.35, M["bas"] - 0.1, False, 140),
    ("*রোজের* কাস্টমার!", M["kak"] + 0.75, M["s2"] - 0.1, False, 108),
    ("কেউ *দেখে নাই!*", M["khat"] + 0.9, E("T3") + 0.7, True, 150),
    ("হাতল *ভেতরে!*", M["ulta"] + 0.5, E("T4") + 1.1, False, 160),
    ("এইটা *একটু?!*", L("T6") - 0.55, M["goru"] - 0.15, False, 170),
    ("আমিও কি *গরু?!*", M["goru"] + 1.35, E("T6") + 0.8, False, 150),
    ("প্যাকেটের *জাদুঘর!*", M["heap"] + 0.2, L("T8") - 0.3, False, 125),
    ("প্রমাণ *জব্দ!*", M["proman"] + 0.35, E("T8") + 0.6, False, 180),
    ("*কপালে কপালে* কথা!", M["phone"] + 0.15, E("M3") + 0.4, False, 118),
    ("*যা খুশি* ভুনা?!", L("M6") + 0.5, E("M6") + 0.55, False, 165),
    ("সব উত্তর *ভুল!*", L("M8") + 0.9, E("M8") + 0.6, False, 170),
    ("এবার *মায়ের* পালা!", M["jome"] - 1.35, M["jome"] - 0.02, False, 138),
    ("জমা আছে *কই?!*", L("T14") + 0.7, M["loop"] - 0.1, False, 132),
    ("*রাতে...*", M["rate"], E("M9") + 0.75, True, 220),
]
# small signs that tell where we are: (text, start, end)
SIGN = [(n, M[k] + 0.05, M[k] + 2.1) for n, k in (("দুপুর", "dupur"), ("বিকাল", "bikal"), ("সন্ধ্যা", "dorja"), ("রাত", "raat"), ("পরদিন সকাল", "bhor"))]
BIG = sorted(BIG, key=lambda x: x[1])
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "sign": [{"text": a, "a": round(b, 2), "b": round(c, 2)} for a, b, c in SIGN], "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/kotha/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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

def zing(p=1.0): return decay(sweep(1100 * p, 2300 * p, 0.45) + 0.5 * sweep(1650 * p, 3450 * p, 0.45), 9, 0.004) * 0.45  # her eyes say something
def low(x, f): return signal.sosfilt(signal.butter(2, f, fs=SR, output="sos"), x)
def snip(): return np.concatenate([decay(noise(2500, 9000, 0.07), 60), decay(np.sin(2 * np.pi * 3100 * tt(0.12)), 40) * 0.7 + decay(noise(3000, 9000, 0.12), 50)]) * 0.8
def patter(d, rate=11):  # small quick feet
    x = np.zeros(int(d * SR))
    for n, at in enumerate(np.arange(0, d - 0.17, 1 / rate)):
        y = decay(sweep(620 if n % 2 else 520, 300, 0.07), 45) * 0.7 + 0.5 * decay(noise(900, 4000, 0.07), 70); i = int(at * SR); x[i:i + len(y)] += y
    return x
def march(d, k=26):  # dozens of lost sandals
    x = np.zeros(int(d * SR))
    for at in np.sort(rng.uniform(0, max(0.1, d - 0.2), int(d * k))):
        y = decay(noise(300, 2600, 0.09), 45) * rng.uniform(0.35, 1) + decay(sweep(260, 120, 0.09), 35) * 0.4; i = int(at * SR); x[i:i + len(y)] += y
    return np.tanh(edges(x, 0.12, 0.25) * 1.1) * 0.8
def hum():  # Ma hums: three notes, none of them right
    out = []
    for f, d in ((262, 0.42), (277, 0.36), (311, 0.55)):
        t = tt(d); p = 2 * np.pi * np.cumsum(f * (1 + 0.025 * np.sin(2 * np.pi * 5.5 * t))) / SR
        out.append(edges(low(signal.sawtooth(p), 700), 0.05, 0.08))
    return np.concatenate(out) * 0.45
def bleat(p=1.0):
    d = 0.75; t = tt(d); f = 430 * p * (1 + 0.03 * np.sin(2 * np.pi * 9 * t)) * (1 - 0.12 * t / d)
    x = signal.sosfilt(signal.butter(2, [500 * p, 2600 * p], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f) / SR))
    return edges(x * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 9 * t)) * 0.8), 0.03, 0.15) * 0.9
def caw():
    d = 0.4; t = tt(d); f = 620 - 260 * t / d
    return edges(np.tanh(2 * signal.sosfilt(signal.butter(2, [700, 2800], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f) / SR))), 0.02, 0.1) * 0.5
def fall(d=0.6): return edges(sweep(1500, 320, d), 0.03, 0.08) * 0.35
def drip(): return decay(sweep(700, 1500, 0.12), 30) * 0.7
def gust(d): return edges(noise(200, 1500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.7 * tt(d))), 0.15, 0.4) * 0.7
def feedback(): return edges(sweep(1800, 2300, 0.45), 0.05, 0.1) * 0.25

fx, amb, sting = np.zeros(N), np.zeros(N), np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = max(int(at * SR), 0)
    if i < N: x = x[:N - i]; buf[i:i + len(x)] += x * gain
def ring():  # an old phone: two short trills
    d = 0.42; t = tt(d); x = edges((np.sin(2 * np.pi * 1320 * t) + 0.7 * np.sin(2 * np.pi * 1660 * t)) * (0.55 + 0.45 * np.sign(np.sin(2 * np.pi * 22 * t))), 0.01, 0.04) * 0.3
    return np.concatenate([x, np.zeros(int(0.12 * SR)), x])
def sizzle(d=0.9): return edges(noise(2500, 9000, d), 0.05, 0.4) * 0.5
def slurp(): d = 0.5; return edges(noise(900, 3800, d) * (0.5 + 0.5 * np.sin(2 * np.pi * (18 + 14 * tt(d) / d) * tt(d))), 0.05, 0.05) * 0.8
def gulp(): return decay(sweep(210, 95, 0.2), 14, 0.01) + np.pad(decay(sweep(150, 260, 0.1), 25, 0.01) * 0.6, (int(0.1 * SR), 0))
def keys(): x = np.zeros(int(0.7 * SR)); [x.__setitem__(slice(k, k + int(0.5 * SR)), x[k:k + int(0.5 * SR)] + clink() * g) for k, g in ((0, 1), (int(0.07 * SR), 0.7), (int(0.16 * SR), 0.5))]; return x
def creak(d=0.5): t = tt(d); return edges(low(signal.sawtooth(2 * np.pi * np.cumsum(120 + 90 * t / d + 14 * np.sin(2 * np.pi * 9 * t)) / SR), 1500), 0.05, 0.1) * 0.35
def tictoc(d, rate=2.0):  # a wall clock
    x = np.zeros(int(d * SR))
    for n, at in enumerate(np.arange(0, d - 0.1, 1 / rate)):
        y = decay(np.sin(2 * np.pi * (1900 if n % 2 else 1500) * tt(0.06)), 70) * 0.5 + decay(noise(1500, 5000, 0.06), 90) * 0.5; i = int(at * SR); x[i:i + len(y)] += y
    return x
def stretch(d=1.4): t = tt(d); return edges(np.sin(2 * np.pi * np.cumsum(180 + 330 * (t / d) ** 1.5 + 14 * np.sin(2 * np.pi * 7 * t)) / SR) * 0.5 + 0.25 * noise(300, 900, d), 0.05, 0.05) * 0.5
def bubbles(d):
    x = np.zeros(int(d * SR))
    for at in np.sort(rng.uniform(0, max(0.1, d - 0.15), int(d * 7))): f = rng.uniform(500, 1100); y = decay(sweep(f, f * 1.9, 0.08), 35) * 0.5; i = int(at * SR); x[i:i + len(y)] += y
    return x
def snore(): t = tt(1.1); return edges(noise(90, 700, 1.1) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 26 * t))), 0.3, 0.4) * 0.8
def blah(d, p=1.0):  # two women who are just leaving
    x = np.zeros(int(d * SR)); at = 0.0
    while at < d - 0.2:
        q = rng.uniform(0.09, 0.17); t = tt(q); f = p * rng.uniform(260, 420) * (1 + 0.15 * np.sin(np.pi * t / q))
        y = edges(signal.sosfilt(signal.butter(2, [450, 2200], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)), 0.02, 0.04) * 0.5; i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]; at += q + rng.uniform(0.01, 0.07)
    return x
def scrub(d, rate=5):
    x = np.zeros(int(d * SR))
    for at in np.arange(0, d - 0.2, 1 / rate): y = edges(noise(1200, 5000, 0.15), 0.04, 0.06) * 0.6; i = int(at * SR); x[i:i + len(y)] += y
    return x
def scream(): d = 0.9; t = tt(d); return edges(np.tanh(1.5 * signal.sosfilt(signal.butter(2, [900, 4200], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(780 + 420 * np.sin(np.pi * t / d) + 40 * np.sin(2 * np.pi * 8 * t)) / SR))), 0.03, 0.25) * 0.7
def tring(): return sum(np.pad(decay(np.sin(2 * np.pi * f * tt(0.6)) * (0.6 + 0.4 * np.sin(2 * np.pi * 24 * tt(0.6))), 6) * 0.35, (int(i * 0.16 * SR), int((1 - i) * 0.16 * SR))) for i, f in enumerate((2350, 2350)))
def growl(p=1.0, d=1.2):  # an empty stomach
    t = tt(d); f = p * (95 + 40 * np.sin(2 * np.pi * 1.6 * t) + 18 * np.sin(2 * np.pi * 5 * t))
    return edges(np.tanh(2.2 * low(signal.sawtooth(2 * np.pi * np.cumsum(f) / SR), 900) * (0.55 + 0.45 * np.sin(2 * np.pi * (13 + 6 * t) * t))), 0.12, 0.3) * 0.8
def dice(): return sum(np.pad(decay(noise(1200, 5500, 0.06), 70) * g, (int(a * SR), int(0.5 * SR) - int(a * SR))) for a, g in ((0, 0.8), (0.09, 1), (0.17, 0.7), (0.23, 0.6), (0.33, 0.9)))
def blow(d=0.6): return edges(noise(500, 3200, d), 0.08, 0.3) * 0.9
def crowd(d): return edges(low(noise(200, 900, d), 1200) * (0.7 + 0.3 * np.sin(2 * np.pi * 2.3 * tt(d))), 0.8, 0.5) * 0.5 + blah(d, 0.7) * 0.12 + blah(d, 1.1) * 0.1
def spin(d): t = tt(d); return edges(sweep(300, 1500, d) * 0.3 + noise(600, 3000, d) * 0.3, 0.05, 0.1)

def click():  # the slide machine: clunk, then the slide drops in
    a, b = lock() * 1.3, decay(noise(300, 2600, 0.2), 32) + 0.7 * decay(sweep(210, 90, 0.2), 20); x = np.zeros(int(0.36 * SR)); x[:len(a)] += a; i = int(0.12 * SR); x[i:i + len(b)] += b; return x
def whirr(d): return edges(noise(180, 1500, d) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 17 * tt(d)))), 0.15, 0.3) * 0.35
def moo(): d = 1.1; t = tt(d); return edges(low(np.tanh(1.6 * signal.sawtooth(2 * np.pi * np.cumsum(150 + 45 * np.sin(np.pi * t / d)) / SR)), 750), 0.15, 0.35) * 0.9
def cooker(d=0.9): return edges(sweep(1900, 2500, d) * 0.35 + noise(2500, 8000, d) * 0.35, 0.12, 0.25) * 0.6
def rustle(d=0.5): return paper(d) * 0.8 + edges(noise(2500, 9000, d), 0.05, 0.2) * 0.2

for h, g in zip(HITS, (0.6, 0.7, 0.8)): add(thug(), h, g, sting)
add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.55, sting)
add(clang(1.1), E("M1") + 0.05, 0.5); add(heart(), M["close"] + 0.25, 1.0)
add(click(), M["bas"] + 0.05, 1.3); add(whirr(M["s1"] - M["bas"]), M["bas"] + 0.2, 0.6, amb); add(ding(), M["bas"] + 0.3, 0.4)
for i in range(3): add(tick(), E("T1") + 0.1 + i * 0.5, 0.9)
for k in ("s1", "s2", "s3"): add(click(), M[k], 1.4)
add(whirr(M["dupur"] - M["s1"]), M["s1"], 0.35, amb)
add(flaps(0.5), M["s1"] + 0.4, 0.8); add(caw(), M["s1"] + 0.55, 0.7); add(gulp(), M["kak"] + 0.45, 1.2); add(caw(), M["kak"] + 1.15, 0.7)
add(slap(), M["kali"], 0.6); add(drip(), M["kali"] + 0.35, 0.8); add(rub(), M["khat"] + 0.5, 0.9); add(rub(), M["khat"] + 1.0, 0.9); add(hum(), E("T3") + 0.05, 0.6)
add(crash(), M["s3"] + 0.4, 0.9); add(clink(), M["atha"] + 0.7, 0.8); add(boing(), M["ulta"] + 0.55, 0.6)
add(click(), M["dupur"] - 0.05, 0.8); add(clink(), M["dupur"] + 0.4, 0.6)
for i in range(4): add(low(thunk(), 1400), M["dupur"] + 0.9 + i * 1.25, 0.7)
add(stamp(), M["ran"], 0.7); add(boing(), M["ran"] + 0.35, 0.4)
add(moo(), M["goru"] + 0.1, 0.8); add(crunch(), M["goru"] + 0.9, 0.7); add(crunch(), E("T6") + 0.35, 0.8); add(moo(), E("T6") + 0.65, 0.6)
add(patter(0.9, 8), M["bed"], 0.7); add(rustle(), M["bed"] + 1.0, 0.9)
for k in ("bag1", "bag2"): add(rustle(), M[k], 1.0); add(pop(), M[k] + 0.25, 0.7)
add(rustle(0.9), M["heap"], 1.0); add(paper(), M["heap"] + 0.9, 0.9); add(whoosh(), M["heap"] + 1.35, 0.9)
add(hit(), L("T8") - 0.03, 0.4); add(suck(), M["kapo"] - 0.3, 0.4); add(boing(), M["kapo"] + 0.6, 0.35); add(stamp(), M["proman"] + 0.4, 0.8)
add(birds(2.0), M["bikal"], 0.6, amb); add(flap(), M["bikal"] + 0.4, 0.9); add(flap(), M["bikal"] + 1.0, 0.8); add(blah(1.0, 1.2), M["bikal"] + 0.4, 0.35, amb); add(blah(E("M3") - L("M3") + 0.4, 1.3), L("M3") + 0.1, 0.12, amb)
add(rub(), L("T9") - 0.5, 0.9); add(thunk(), L("T9") + 0.75, 0.6)
add(pound(), M["mamla"] + 0.05, 1.0); add(pound(), M["mamla"] + 0.35, 1.0); add(pound(), E("T9") + 0.15, 1.4); add(crowd(1.5), M["mamla"], 0.4, amb)
add(creak(), M["dorja"], 0.9); add(keys(), M["dorja"] + 0.5, 0.7); add(hum(), M["dorja"] + 0.8, 0.6)
add(scrub(E("M4") - M["mop"], 2), M["mop"], 0.6); add(suck(), E("M4") - 0.1, 0.5); add(thunk(), E("M4") + 0.5, 1.2); add(lock(), E("M4") + 0.65, 0.6)
for i in range(9): add(click(), M["lomba"] + 0.05 + i * 0.29, 0.9 if i < 3 else 0.6)
add(whirr(M["sofa"] - M["lomba"]), M["lomba"], 0.9, amb); add(flaps(E("T10") - M["lomba"] + 0.5, 14), M["lomba"] + 0.5, 0.4)
add(tictoc(0.9, 2), M["sofa"] + 0.05, 0.8); add(soft(), E("M5") + 0.1, 0.4); add(blow(), L("B1") - 0.55, 0.35)
add(hit(), L("M6") - 0.05, 0.5); add(stretch(0.6), E("M6") + 0.35, 0.6); add(boing(), E("M7") + 0.2, 0.4); add(stretch(0.6), E("M7") + 0.35, 0.5); add(fall(0.6), E("M8") + 0.02, 0.6); add(low(thunk(), 700), E("M8") + 0.35, 0.8)
for i in range(3): add(step(), M["tip"] + 0.15 + i * 0.45, 0.8)
add(suck(), L("M9") - 0.32, 0.4); add(hit(), L("M9") + 0.02, 0.5); add(dung(), M["rate"] + 0.1, 0.35, sting); add(heart(), E("M9") + 0.2, 1.0)
add(crickets(M["bhor"] - M["raat"]), M["raat"], 0.8, amb); add(creak(0.8), M["raat"] + 0.75, 0.9)
for i in range(3): add(step(), M["raat"] + 1.3 + i * 0.45, 0.8)
add(soft(), M["reveal"] + 0.1, 0.9); add(clink(), M["reveal"] + 0.4, 0.5); add(low(thunk(), 600), M["bose"] + 0.2, 0.6); add(soft(), M["dinta"], 0.4)
add(patter(1.6, 7), M["golpo"] + 0.1, 0.7); add(blah(1.7, 1.7), M["golpo"] + 0.05, 0.6, amb)
add(snore() * 1.3, M["ghor"], 1.6); add(snore(), E("M12") + 0.35, 1.2); add(snore(), E("T12") + 0.5, 0.8); add(gust(0.7), M["kantha"] + 0.35, 0.5); add(blah(1.6, 1.7), E("T12") + 0.4, 0.2, amb)
add(birds(2.8), M["bhor"], 0.6, amb); add(caw(), M["bhor"] + 0.35, 0.6); add(hum(), M["bhor"] + 0.9, 0.7); add(scrub(1.6, 4), M["bhor"] + 0.7, 0.5)
add(suck(), M["jome"] - 0.3, 0.4); add(clang(1.3), M["jome"], 0.5); add(click(), M["klik"], 1.5); add(whirr(E("M13") - M["klik"]), M["klik"] + 0.1, 0.5, amb); add(ding(), M["klik"] + 0.75, 0.4)
add(boing(), E("M13") + 0.3, 0.4); add(cooker(), E("T14") + 0.15, 0.9)
add(click(), M["loop"] - 0.05, 1.0); add(ding(), M["loop"] + 0.15, 0.5); add(thug(), END - 0.45, 0.6, sting)
for x in BIG: add(pop(), x[1], 0.3)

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
section(PRE, E("M1"), SNEAK, 1.2, "sneak", 1.0)
section(M["bas"], M["s1"], SNEAK, 0.9, "sneak", 1.1)
section(M["s1"], M["dupur"] - 0.1, SNEAK, 1.6, "sneak", 1.1)
section(M["dupur"], M["goru"] - 0.1, HAPPY, 1.6, "sneak", 1.0)
section(M["goru"], M["bed"] - 0.1, HAPPY, 1.3, "sneak", 1.1)
section(M["bed"], L("T8") - 0.1, SNEAK, 1.3, "sneak", 1.1)
section(M["kapo"], M["bikal"] - 0.1, SNEAK, 1.0, "sneak", 1.1)
section(M["bikal"], M["aral"], HAPPY, 1.6, "sneak", 0.9)
section(M["aral"], M["dorja"] - 0.1, SNEAK, 1.0, "sneak", 1.1)
section(M["dorja"], L("M4") - 0.1, HAPPY, 1.3, "sneak", 1.0)
section(M["lomba"], M["sofa"] - 0.1, SNEAK, 0.8, "sneak", 1.1)
section(L("B1") - 0.1, E("M8"), HAPPY, 1.5, "sneak", 0.9)
section(M["tip"], L("M9") - 0.1, SNEAK, 1.1, "sneak", 1.1)
section(M["raat"], M["reveal"], SNEAK, 1.8, "sneak", 0.8)
section(M["reveal"], M["golpo"], WARM, 3.0, "pad", 1.1)
section(M["golpo"] - 0.3, M["ghor"] + 0.2, WARM, 1.8, "piano", 1.2)
section(L("M12") - 0.2, M["bhor"] - 0.1, WARM, 2.6, "piano", 1.2)
section(M["bhor"], M["jome"], HAPPY, 1.4, "sneak", 1.0)
section(M["klik"], M["loop"] - 0.1, SNEAK, 1.0, "sneak", 1.0)
section(M["loop"], END, HAPPY, 1.3, "sneak", 1.2)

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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/kotha/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("T1"), E("T1")), "| whole voice", q(full, L("T2"), E("T14")))
print("frames", total, "end", round(END, 2)); print(M)
over = [(l["k"], round(20 * np.log10(np.sqrt(np.mean(bed[int(l["a"] * SR):int(l["b"] * SR)] ** 2)) / np.sqrt(np.mean(voice[int(l["a"] * SR):int(l["b"] * SR)] ** 2))), 1)) for l in lines]
print("bed under each line (dB), loudest first:", [(k, float(d)) for k, d in sorted(over, key=lambda z: -z[1])[:8]])

