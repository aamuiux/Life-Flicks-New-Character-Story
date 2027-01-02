from scipy import ndimage
# Timing, sound effects, music and mix for "কিসের লাইন". The sound library is the one from story/pete_kotha/build.py.
# Run after assemble_vo.py, from the repo root:  python story/kiser_line/build.py
# Writes src/videos/line/timing.json and public/line/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(14)
os.makedirs("public/line", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.9                      # the reel opens on three hits; the voice starts after them
HITS = [0.0, 0.5, 1.05]        # one man, a hundred, a line to the horizon
PAUSE = {"C3": 1.5}            # the silent walk over the feet
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    pieces.append((k, int(shift * SR) + i, v[i:j]))
WHO = {"R": "rubina", "W": "bag", "K": "khala", "S": "suit", "D": "broker", "G": "bor", "B": "kone", "E": "one", "F": "first", "C": "chacha"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
part = lambda k, n: clip[k]["at"] + clip[k]["map"][n][1]   # where the nth phrase of a line starts
M = {}
def mark(k, t): M[k] = round(t, 2)
mark("ki", part("R1", 1)); mark("keu", part("R1", 2)); mark("intro", L("R2") - 0.9); mark("tail", part("R2", 1) - 0.2); mark("jani", L("W1") - 0.15); mark("keno", L("R3") - 0.35)
mark("char", L("W2") - 0.3); mark("boka", part("W2", 1) - 0.1); mark("joto", E("W2") + 0.45); mark("khala", L("K1") - 0.55); mark("peyaj", part("K1", 0) + 0.15); mark("suit", L("S1") - 0.4); mark("bidesh", part("S1", 1))
mark("bosta", L("K2") - 0.9); mark("rakhe", E("K2") + 0.15); mark("dalal", L("D1") - 0.75); mark("lej", L("R4") - 0.35); mark("free", L("D2") - 0.3); mark("mathay", L("R5") - 0.4); mark("janle", L("D3") - 0.3); mark("nijei", part("D3", 1) - 0.05)
mark("dekha", L("G1") - 0.8); mark("biye", part("G1", 1) - 0.1); mark("kone", L("B1") - 0.4); mark("pan0", L("B1") + 1.0); mark("pan1", E("B1") + 0.75); mark("choto", L("R6") - 0.55); mark("fita", L("E1") - 0.25); mark("lomba", part("E1", 1) - 0.1)
mark("pa", E("E1") + 0.55); mark("pot", E("E1") + 1.15); mark("pin", E("E1") + 2.25); mark("khora", E("E1") + 3.0); mark("matha", L("R7") - 0.3); mark("dorja", part("R7", 1) - 0.15); mark("bhai", L("R8") - 0.6); mark("ghore", E("R8") + 0.65)
mark("age", part("F1", 1) - 0.1); mark("ek", E("F1") - 1.1); mark("gona", E("F1") + 0.35); mark("chollish", part("F2", 1) - 0.1); mark("gele", L("R9") - 0.5); mark("chechalo", L("F3") - 0.4); mark("angul", part("F3", 1) - 0.1); mark("fere", E("F3") + 0.75)
mark("mone", L("F4") - 0.7); mark("bhetor", part("F4", 1) - 0.1); mark("kyach", E("F4") + 0.6); mark("gola", E("F4") + 2.0); mark("ber", E("F4") + 3.0); mark("agun", part("C1", 1) - 0.1); mark("bhir", E("C1") + 0.2); mark("bhetore", L("R10") - 0.35)
mark("kichu", L("C2") - 0.3); mark("selai", part("C2", 1) - 0.25); mark("bochor", part("C2", 2) - 0.15); mark("aj", part("C2", 3) - 0.1); mark("chup", E("C2") + 0.4); mark("digonto", E("C2") + 4.0); mark("potla", L("C3") - 1.35); mark("ekjon", L("C3") - 0.15)
mark("shui", E("C3") + 0.55); mark("lain", E("C3") + 2.25); mark("bari", L("R11") - 0.55); mark("thame", E("R11") + 0.35); mark("haata", part("F5", 1) - 0.1); mark("loop", E("F5") + 0.9)
END = M["loop"] + 4.6
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N); own = {}
for k, i, x in pieces: voice[i:i + len(x)] += x * 1.2; own[k] = x

# (text, start, end, soft, size). *x* is yellow.
BIG = [
    ("কী *দিচ্ছে?*", M["ki"] + 0.05, M["keu"] - 0.1, False, 185),
    ("কেউ *জানে না!*", M["keu"] + 0.05, M["intro"] - 0.05, False, 165),
    ("সবাই কি *বোকা?*", M["boka"] + 0.15, M["joto"] - 0.05, False, 155),
    ("পেঁয়াজ নিয়েই\n*বিদেশ!*", M["rakhe"] + 0.1, M["dalal"] - 0.05, False, 150),
    ("*নিজেই* দাঁড়াতাম!", M["nijei"] + 0.1, M["dekha"] - 0.05, False, 140),
    ("*তিন দিনে!*", M["biye"] + 0.1, M["kone"] - 0.05, False, 180),
    ("*চল্লিশ* জন!", M["chollish"] + 0.5, M["gele"] - 0.05, False, 180),
    ("লাইন\n*ভাঙবেন না!*", M["angul"] + 0.5, M["fere"] + 0.5, False, 160),
    ("কোথায় *আগুন?*", M["agun"] + 0.15, M["bhir"] - 0.05, False, 160),
    ("আবার *লাইনে!*", L("F5") + 0.95, M["haata"] - 0.05, False, 165),
]
SIGN = [("তিন দিন আগে", M["age"] + 0.1, M["age"] + 2.1)]
BIG = sorted(BIG, key=lambda x: x[1])
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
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

def achoo():  # breath in, then the burst; laid under the voiced sneeze
    a = noise(500, 3000, 0.35) * (tt(0.35) / 0.35) ** 2 * 0.5; return np.concatenate([a, decay(noise(700, 6500, 0.45), 11, 0.002) * 1.2])
def boil(d): return edges(noise(1500, 7500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * tt(d))), 0.4, 0.3) * 0.5
def steps(at, n, gap=0.36, g=0.8):
    for i in range(n): add(step(), at + i * gap, g)


def slam(): x = np.tanh(2.2 * (decay(sweep(170, 42, 0.7), 6, 0.001) + 0.7 * decay(noise(150, 2200, 0.7), 16, 0.001))); return x
def poof(): return decay(noise(300, 2600, 0.5), 9, 0.01) * 0.8 + 0.4 * decay(sweep(500, 160, 0.5), 9)
def flyaway(): return edges(sweep(420, 2100, 1.3), 0.02, 0.5) * 0.3
def squeak(d): return edges(np.sin(2 * np.pi * np.cumsum(900 + 260 * np.sin(2 * np.pi * 2.6 * tt(d))) / SR) * (np.sin(2 * np.pi * 2.6 * tt(d)) > 0.3), 0.1, 0.2) * 0.14
def ting(p=1.0):  # a quill goes in
    t = tt(0.9); x = sum(a * np.sin(2 * np.pi * f * p * t) * np.exp(-t * k) for f, a, k in ((1480, 0.7, 6), (2210, 0.55, 8), (3730, 0.35, 11), (5150, 0.2, 15)))
    return x * np.clip(t / 0.001, 0, 1) * 0.55 + 0.6 * decay(noise(900, 5000, 0.9), 55, 0.001)
def crow(p=1.0):  # a rooster: four notes, the third one long and high
    f = np.concatenate([np.linspace(a, b, int(d * SR)) for a, b, d in ((520, 640, 0.16), (700, 780, 0.15), (860, 1000, 0.2), (1000, 940, 0.4), (900, 560, 0.34))]) * p; n = len(f); t = np.arange(n) / SR
    a = np.interp(t, [0, 0.03, 0.13, 0.17, 0.2, 0.28, 0.33, 0.4, 0.9, 1.2, n / SR], [0, 1, 0.8, 0.15, 1, 0.8, 0.2, 1, 1, 0.5, 0])
    x = signal.sawtooth(2 * np.pi * np.cumsum(f * (1 + 0.012 * np.sin(2 * np.pi * 27 * t))) / SR)
    return np.tanh(1.8 * signal.sosfilt(signal.butter(2, [800, 3800], "bandpass", fs=SR, output="sos"), x)) * a * 0.75
def haha(p=1.0, n=6, r=6.2):  # open-mouthed laugh, no words
    x = np.zeros(int((n / r + 0.3) * SR))
    for i in range(n):
        d = 0.12; t = tt(d); f = 300 * p * (1.12 - 0.05 * i) * (1 - 0.12 * t / d); y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)
        y = signal.sosfilt(signal.butter(2, [600, 1300], "bandpass", fs=SR, output="sos"), y) * 1.2 + signal.sosfilt(signal.butter(2, [2000, 2900], "bandpass", fs=SR, output="sos"), y) * 0.5 + noise(900, 3500, d) * 0.12
        y = edges(y, 0.02, 0.05); k = int(i / r * SR); x[k:k + len(y)] += y * (1 - 0.06 * i)
    return x * 0.7
def laughs(at, g=0.5, n=6):
    for i, p in enumerate((1.0, 1.35, 0.72)): add(haha(p, n + i % 2, 6.2 - 0.5 * i), at + 0.11 * i, g)
def quill(at, p=1.0, g=0.9): add(whoosh(0.28), at - 0.28, 0.8 * g); add(ting(p), at, g)

def burp(d=0.7, p=1.0):  # wet, wobbling, drops at the end
    t = tt(d); f = p * (118 - 46 * t / d) * (1 + 0.1 * np.sin(2 * np.pi * 17 * t) + 0.05 * np.sin(2 * np.pi * 31 * t)); y = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)
    y = sum(signal.sosfilt(signal.butter(2, b, "bandpass", fs=SR, output="sos"), y) * g for b, g in (([260, 620], 1.3), ([750, 1300], 0.9), ([2000, 2900], 0.25)))
    return edges(np.tanh(3 * y * (0.62 + 0.38 * np.sin(2 * np.pi * 23 * t + 2 * np.sin(2 * np.pi * 5 * t)))), 0.03, 0.18) * 0.75
def knock(p=1.0): x = np.tanh(2.4 * decay(sweep(190 * p, 62 * p, 0.4), 11, 0.001)) * 0.8; return x + 0.35 * decay(noise(250, 1400, 0.4), 40)
def flit(d=0.9): return flaps(d, 15) * 1.3
def snap(): return decay(noise(900, 8000, 0.16), 55, 0.0005) * 1.3 + 0.8 * decay(sweep(900, 240, 0.16), 32, 0.001)
def longcreak(d=1.5): t = tt(d); return edges(low(signal.sawtooth(2 * np.pi * np.cumsum(95 + 130 * (t / d) ** 1.4 + 22 * np.sin(2 * np.pi * 6 * t) + 9 * np.sin(2 * np.pi * 23 * t)) / SR), 2100), 0.05, 0.15) * 0.55
def gasp(): return edges(noise(700, 4200, 0.55) * (tt(0.55) / 0.55) ** 1.6, 0.02, 0.04) * 1.1  # four kilometres of people breathe in
def tap(): return decay(noise(900, 5000, 0.12), 50, 0.001) + 0.8 * decay(sweep(520, 230, 0.12), 35, 0.001)
def dhol(at, n, gap=0.3, g=0.5):
    for i in range(n): add(decay(sweep(260 if i % 2 else 170, 90, 0.2), 16, 0.001), at + i * gap, g)

for h, g in zip(HITS, (0.65, 0.75, 0.8)): add(thug(), h, g, sting)
add(suck(), HITS[2] - 0.37, 0.4, sting); add(dung(), HITS[2], 0.42, sting)
add(crowd(M["matha"] - PRE), PRE, 0.4, amb); add(birds(M["choto"] - M["tail"]), M["tail"], 0.28, amb)
add(whoosh(), 1.55, 0.6); add(whoosh(), M["ki"] - 0.2, 0.5); add(boing(), M["intro"] - 0.75, 0.4); steps(M["intro"] + 0.1, 8, 0.42, 0.6); add(zing(1.0), M["intro"] + 0.15, 0.3)
add(flaps(0.5, 14), M["tail"] + 0.3, 0.6); add(boing(), E("W1") + 0.1, 0.5); add(whoosh(0.5), M["char"] + 0.3, 0.6)
for i in range(3): steps(M["joto"] + 0.1 + 0.5 * i, 2, 0.17, 0.7); add(pop(), M["joto"] + 0.4 + 0.5 * i, 0.9)
add(pop(), M["peyaj"], 0.8); add(pop(), M["bidesh"], 0.8); add(edges(noise(150, 1300, 1.0), 0.4, 0.4), M["bidesh"] + 0.25, 0.5)
add(rustle(0.4), L("K2") - 0.5, 0.6); add(whoosh(0.35), M["rakhe"] - 0.35, 0.8); add(thunk(), M["rakhe"], 1.1); add(sad(), M["rakhe"] + 0.45, 0.4)
add(paper(0.3), M["dalal"] + 0.2, 0.6); add(ding(), E("D1") + 0.05, 0.4); add(slurp(), E("D2") + 0.35, 1.0); add(tick(), E("D2") + 1.0, 0.6); add(boing(), E("D3") + 0.2, 0.6)
add(soft(), M["dekha"] + 0.6, 0.6); add(pop(), M["dekha"] + 1.6, 0.5); add(fanfare(), M["biye"], 0.45); dhol(M["biye"] + 0.1, 9, 0.24, 0.5)
add(whoosh(1.0), M["pan0"] + 0.2, 0.5); add(ding(), M["pan1"], 0.6); add(haha(0.8, 4), M["pan1"] + 0.3, 0.45)
steps(M["choto"] + 0.05, 2, 0.25, 0.7); add(stretch(0.7), M["fita"] + 0.05, 0.25); add(boing(), E("E1") + 0.08, 0.5)
add(snap(), M["pot"], 1.5); add(lock(), M["pin"] + 0.05, 1.3)
for i in range(4): add(step(), M["khora"] + 0.1 + i * 0.5, 1.0); add(rub(), M["khora"] + 0.3 + i * 0.5, 0.5)
add(dung(), M["matha"] - 0.35, 0.28, sting); add(crickets(M["age"] - M["matha"]), M["matha"], 0.9, amb); add(gust(2.4), M["dorja"], 0.5, amb); steps(M["bhai"] + 0.05, 2, 0.3, 0.6); add(whoosh(0.3), M["ghore"] - 0.1, 0.8); add(boing(), M["ghore"] + 0.25, 0.4)
add(whoosh(0.5), M["age"] - 0.25, 0.9); add(birds(M["gona"] - M["age"]), M["age"], 0.5, amb); add(snap(), M["age"] + 0.55, 0.7); steps(M["ek"], 3, 0.25, 0.8); add(pop(), M["ek"] + 0.75, 0.9)
for i in range(10): add(pop(), M["gona"] + 0.1 + 0.11 * i, 0.55)
add(march(M["gele"] - M["gona"], 18), M["gona"] + 0.3, 0.4); add(hit(), M["chollish"] + 0.5, 0.7); add(crickets(M["chechalo"] - M["gele"]), M["gele"], 0.7, amb)
add(step(), M["chechalo"] + 0.5, 0.8); add(whoosh(0.3), M["angul"] - 0.15, 0.9); add(hit(), M["angul"], 0.7); add(blah(1.7, 1.3), M["angul"] + 0.1, 0.5); add(blah(1.7, 0.8), M["angul"] + 0.15, 0.5); add(blah(1.0, 1.0), E("F3") + 0.1, 0.4); add(step(), M["fere"] + 0.35, 1.1)
add(crickets(M["kyach"] - M["mone"]), M["mone"], 0.9, amb); add(zing(0.6), M["bhetor"] + 0.1, 0.4)
add(longcreak(1.5), M["kyach"] + 0.05, 1.25); add(gasp(), M["gola"] + 0.05, 1.1); add(stretch(0.7), M["gola"] + 0.15, 0.4); steps(M["ber"] + 0.05, 2, 0.35, 0.8); add(hit(), M["ber"] + 0.1, 0.4)
add(boing(), M["agun"] - 0.1, 0.4); add(crowd(1.6), M["bhir"] - 0.2, 0.5)
add(rustle(0.5), M["selai"] + 0.15, 0.9); add(soft(), M["selai"] + 0.6, 0.9); add(crickets(M["shui"] - M["kichu"]), M["kichu"], 0.5, amb)
add(thunk(), M["potla"] + 0.75, 0.9); add(soft(), E("C3") + 0.2, 0.5)
for i in range(6): add(tap(), M["shui"] + 0.25 + 0.25 * i, 0.9)
for i in range(6): add(tap(), M["lain"] + 0.2 + 0.25 * i, 0.5)
add(ding(), M["lain"] - 0.05, 0.6); steps(M["bari"], 9, 0.22, 0.6); add(tick(), M["thame"] + 0.2, 0.8); add(zing(0.8), M["thame"] + 0.45, 0.5); steps(M["haata"], 12, 0.2, 0.8); add(step(), E("F5") + 0.45, 1.0); add(boing(), E("F5") + 0.55, 0.6)
add(ding(), M["loop"] + 0.1, 0.5); add(pop(), M["loop"] + 0.3, 0.5); add(thug(), END - 0.45, 0.6, sting)
for x in BIG: add(pop(), x[1], 0.3)
for x in SIGN: add(pop(), x[1], 0.3)

json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "sign": [{"text": a, "a": round(b, 2), "b": round(c, 2)} for a, b, c in SIGN], "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/line/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
DARK = [[33, 45, 52, 57], [32, 44, 52, 56], [33, 45, 53, 57], [28, 44, 52, 59]]
WARM = [[48, 60, 64, 67], [43, 59, 62, 67], [45, 57, 60, 64], [41, 57, 60, 65]]
section(PRE, M["tail"] - 0.1, HAPPY, 1.4, "sneak", 1.2)
section(M["tail"], M["khala"] - 0.1, SNEAK, 1.8, "sneak", 1.1)
section(M["khala"], M["dalal"] - 0.1, HAPPY, 1.5, "sneak", 1.1)
section(M["dalal"], M["dekha"] - 0.1, SNEAK, 1.6, "sneak", 1.2)
section(M["dekha"], M["biye"], WARM, 2.6, "piano", 1.1)
section(M["biye"], M["choto"] - 0.1, HAPPY, 1.1, "sneak", 1.2)
section(M["choto"], M["pot"] - 0.1, SNEAK, 1.6, "sneak", 1.1)
section(M["matha"] + 0.2, M["ghore"] - 0.2, DARK, 3.0, "pad", 1.7)
section(M["age"], M["gele"] - 0.1, SNEAK, 1.3, "sneak", 1.1)
section(M["chechalo"], M["mone"] - 0.3, SNEAK, 1.1, "sneak", 1.2)
section(M["mone"], M["kyach"], DARK, 2.4, "pad", 1.8)
section(M["bochor"], M["bari"] - 0.4, WARM, 3.2, "piano", 1.7)
section(M["bari"], M["thame"], HAPPY, 1.3, "sneak", 1.1)
section(M["haata"] - 0.3, M["loop"] - 0.1, HAPPY, 1.0, "sneak", 1.2)
section(M["loop"], END, SNEAK, 1.5, "sneak", 1.2)

speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
tight = ndimage.maximum_filter1d((np.sqrt(np.maximum(ndimage.uniform_filter1d(voice ** 2, int(0.03 * SR)), 0)) > 0.012).astype(np.float32), int(0.16 * SR))  # effects give way exactly while a word sounds
fxduck = ndimage.uniform_filter1d(tight, int(0.07 * SR))
fade = np.clip((END - np.arange(N) / SR) / 0.25, 0, 1)
bed = (music * 0.36 * (1 - 0.72 * duck) + amb * 0.6 * (1 - 0.85 * duck)) * fade + fx * 0.45 * (1 - 0.9 * np.maximum(duck * 0.5, fxduck))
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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/line/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("R1"), E("R1")), "| whole voice", q(full, L("R2"), E("F5")))
print("frames", total, "end", round(END, 2)); print(M)
act = np.abs(signal.sosfiltfilt(signal.butter(1, 12, fs=SR, output="sos"), np.abs(voice))) > 0.03
def under(l): a = act.copy(); a[:int(l["a"] * SR)] = False; a[int(l["b"] * SR):] = False; return round(float(20 * np.log10(np.sqrt(np.mean(bed[a] ** 2)) / np.sqrt(np.mean(voice[a] ** 2)))), 1)
print("bed while the voice speaks (dB), loudest first:", sorted(((l["k"], under(l)) for l in lines), key=lambda z: -z[1])[:9])

