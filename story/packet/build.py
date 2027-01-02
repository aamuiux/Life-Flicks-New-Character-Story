from scipy import ndimage
# Timing, sound effects, music and mix for "প্যাকেটটা খুলবেন না". The sound library is the one from story/kiser_line/build.py, plus a shehnai.
# Run after assemble_vo.py, from the repo root:  python story/packet/build.py
# Writes src/videos/packet/timing.json and public/packet/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(21)
os.makedirs("public/packet", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # wedding shehnai, the scissors, silence; then everybody shouts
PAUSE = {"M3": 0.9, "G2": 0.3, "B4": 0.5, "S4": 0.4, "M4": 1.5, "P7": 1.0, "P8": 0.3}   # extra room for silent pictures
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    pieces.append((k, int(shift * SR) + i, v[i:j]))
WHO = {"P": "packet", "H": "baba", "M": "ma", "S": "shila", "B": "bhabi", "G": "manager", "K": "khalu"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
part = lambda k, n: clip[k]["at"] + clip[k]["map"][n][1]   # where the nth phrase of a line starts
M = {}
def mark(k, t): M[k] = round(t, 2)
mark("cut", PRE - 0.36); mark("shout", PRE - 0.04); mark("keno", L("S1") - 0.3); mark("chup", E("S1") + 0.15); mark("pk", L("P1") - 0.2); mark("sobai", part("P1", 1) - 0.1)
mark("age", E("P1") + 0.35); mark("nilo", E("P1") + 0.85); mark("gorbo", L("H1") - 0.2); mark("taka", part("H1", 1) - 0.1); mark("khunti", E("H1") + 0.25); mark("pore", E("H1") + 0.7); mark("oitai", L("M1") - 0.15)
mark("dour", E("M1") + 0.65); mark("ghor", L("M2") - 0.45); mark("mithya", L("B2") - 0.2); mark("janala", part("B2", 1) - 0.1); mark("gate", L("P2") - 0.15); mark("tebil", L("B3") - 0.9); mark("w3", E("B3") + 0.3)
mark("khalu", L("K1") - 0.3); mark("dokan", L("P3") - 0.3); mark("w4", E("P3") + 0.45); mark("w5", E("P3") + 1.45); mark("raat", L("P4") - 0.4); mark("polao", part("P4", 1) - 0.1); mark("vetor", part("P4", 2) - 0.1)
mark("w6", E("P4") + 0.9); mark("tv", L("P5") - 1.0); mark("kholeni", part("P5", 2) - 0.1); mark("w7", E("P5") + 0.6); mark("w8", E("P5") + 1.6); mark("biye", L("M3") - 1.4); mark("phul", L("S2") - 0.35)
mark("ane", L("G2") - 1.6); mark("boro", L("S3") - 0.25); mark("ekhoni", part("S3", 1) - 0.1); mark("nana", L("G3") - 0.25); mark("abar", E("G3") + 0.35); mark("kyach", E("G3") + 0.95); mark("r7", E("G3") + 1.55)
mark("chi", L("B4") - 0.35); mark("r6", E("B4") + 0.3); mark("r5", E("B4") + 0.85); mark("r4", E("B4") + 1.4); mark("nil", L("P6") - 0.3); mark("jome", E("P6") + 0.25); mark("laf", L("B5") - 0.1); mark("r1", E("B5") + 0.45)
mark("mejhe", E("B5") + 1.75); mark("card", L("S4") - 0.25); mark("naam", part("S4", 1) - 0.1); mark("tomar", L("S5") - 0.35); mark("hasi", E("S5") + 0.3); mark("vir", E("S5") + 1.75); mark("plate", E("S5") + 3.15); mark("kouta", E("S5") + 4.75); mark("dhakna", E("S5") + 5.35)
mark("rekhe", L("M4") - 0.2); mark("bolo", L("H2") - 0.35); mark("khushi", L("M5") - 0.35); mark("pora", E("M5") + 0.5); mark("seven", L("P7") - 0.4); mark("gola", part("P7", 1) - 0.1)
mark("bhat", L("P8") - 1.9); mark("chamoch", part("P8", 1) - 0.1); mark("rakho", L("M6") - 0.45); mark("mehman", part("M6", 1) - 0.1); mark("tala", E("M6") + 0.35); mark("loop", E("M6") + 1.6)
END = M["loop"] + 4.7
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N); own = {}
for k, i, x in pieces: voice[i:i + len(x)] += x * 1.2; own[k] = x

# (text, start, end, soft, size). *x* is yellow.
BIG = [
    ("ভেতরে *কী?*", part("S1", 1), M["chup"], False, 180),
    ("সবাই *একবার করে!*", M["sobai"] + 0.3, M["age"] - 0.05, False, 122),
    ("এক টাকাও\n*খরচ নাই!*", M["taka"] + 0.1, M["khunti"] - 0.05, False, 165),
    ("নিজে *পছন্দ করে!*", L("B3") + 0.3, M["w3"] - 0.05, False, 126),
    ("*বিদেশ* থেকে!", L("K1") + 0.1, M["dokan"] - 0.05, False, 170),
    ("পোলাও *সাধল না!*", M["polao"] + 0.9, M["vetor"] - 0.05, False, 128),
    ("তবে *খোলেনি!*", M["kholeni"] + 0.1, M["w7"] - 0.05, False, 165),
    ("এত *বড়!*", L("S3") + 0.05, M["ekhoni"] - 0.05, False, 200),
    ("ছি ছি,\n*পুরোনো!*", L("B4") + 0.1, M["r6"] - 0.05, False, 170),
    ("*নীল* কাগজ!", L("P6") + 1.35, M["jome"] - 0.05, False, 170),
    ("এটা তো *তোমার!*", part("S5", 1), M["hasi"] - 0.05, False, 150),
    ("*মেহমান* আসলে!", M["mehman"] + 0.1, M["loop"] - 0.5, False, 150),
]
SIGN = [("চার বছর আগে", M["age"] + 0.1, M["gorbo"] + 0.1), ("শিলার বিয়ে", M["biye"] + 0.1, M["biye"] + 2.0)]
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

def shehnai(notes, p=1.0):  # reed: every harmonic through a nasal mouth, slides into each note, trembles on the long ones
    f = []; a = []
    for m, d in notes:
        n = int(d * SR); t = np.arange(n) / SR; g = 440 * 2 ** ((m - 69) / 12) * p
        f.append(g * (1 - 0.055 * np.exp(-t * 32)) * (1 + 0.011 * np.sin(2 * np.pi * 5.8 * t) * np.clip((t - 0.12) * 6, 0, 1))); a.append(0.55 + 0.45 * np.clip(t / 0.03, 0, 1) - 0.15 * np.clip((t - d + 0.05) / 0.05, 0, 1))
    f, a = np.concatenate(f), np.concatenate(a); x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) + 0.5 * signal.square(2 * np.pi * np.cumsum(f) / SR, 0.22)
    y = sum(signal.sosfilt(signal.butter(2, b, "bandpass", fs=SR, output="sos"), x) * g for b, g in (([600, 1150], 0.8), ([1500, 2400], 0.9), ([2900, 3900], 0.45)))
    return edges(np.tanh(1.3 * y * a), 0.02, 0.06) * 0.55
TUNE = [(76, 0.3), (77, 0.15), (76, 0.15), (74, 0.3), (76, 0.5), (79, 0.3), (81, 0.15), (79, 0.15), (76, 0.7), (74, 0.3), (72, 0.3), (74, 0.15), (76, 0.15), (74, 0.3), (72, 0.8)]
def wedding(a, b, g=0.5, drum=True):  # shehnai and dhol in the background of a wedding
    x = np.concatenate([shehnai(TUNE)] * (int((b - a) / 4.7) + 1))[:int((b - a) * SR)]; add(edges(x, 0.15, 0.25), a, g, amb)
    if drum:
        for i in range(int((b - a) / 0.3) - 1): add(decay(sweep(260 if i % 2 else 170, 90, 0.2), 16, 0.001), a + i * 0.3, g * (0.7 if i % 4 else 1.0), amb)
def rip(d=0.5):  # paper torn across: a dense crackle that climbs
    t = tt(d); x = noise(900, 9000, d) * (0.45 + 0.55 * (rng.standard_normal(len(t)) > 0.3)) * (0.3 + 0.7 * t / d)
    return edges(np.tanh(2.2 * x), 0.004, 0.05) * 0.9 + np.pad(paper(0.3) * 0.5, (0, max(0, len(t) - int(0.3 * SR))))[:len(t)]
def rain(d): return edges(noise(1200, 8000, d), 0.2, 0.2) * 0.4

# the opening: shehnai and dhol, snip, dead silence
o = shehnai([(76, 0.2), (79, 0.2), (81, 0.16), (84, 0.5), (83, 0.14), (81, 0.19)])[:int((M["cut"] + 0.02) * SR)]; o[-400:] *= np.linspace(1, 0, 400); add(o, 0.0, 0.5, sting)
for i in range(5): add(decay(sweep(260 if i % 2 else 170, 90, 0.2), 16, 0.001), i * 0.27, 0.42, sting)
add(snip(), M["cut"], 0.95, sting); add(whoosh(0.25), M["shout"] - 0.1, 0.5)
add(boing(), M["chup"] + 0.25, 0.4); add(gulp(), M["chup"] + 0.75, 0.7); add(rustle(0.4), M["pk"], 0.7); add(pop(), M["pk"] + 0.1, 0.5)
for i in range(3): add(pop(), M["sobai"] + 0.15 + 0.55 * i, 0.7)
add(whoosh(0.5), M["age"] - 0.2, 0.8); add(creak(0.4), M["nilo"] - 0.1, 0.5); add(whoosh(0.5), M["nilo"] + 0.2, 0.6); add(thunk(), M["nilo"] + 0.85, 0.6)
for i in range(3): add(tap(), M["gorbo"] + 0.02 + 0.16 * i, 0.5)
add(ding(), M["taka"], 0.35); add(edges(sweep(900, 420, 0.4), 0.02, 0.1) * 0.2, M["pore"], 0.6); add(clang(1.0), M["pore"] + 0.38, 1.1); add(clang(1.25, 0.6), M["pore"] + 0.62, 0.55); add(clang(1.1, 0.5), M["pore"] + 0.8, 0.3)
steps(M["dour"], 10, 0.15, 0.9); add(keys(), M["dour"] + 0.1, 0.5); add(keys(), M["dour"] + 0.75, 0.5); add(knock(1.4), M["ghor"] - 0.1, 0.5)
add(birds(M["gate"] - M["ghor"]), M["ghor"], 0.3, amb); add(ding(), E("B2") - 0.1, 0.35); add(boing(), E("B2") + 0.6, 0.5); steps(M["janala"] + 0.2, 10, 0.4, 0.3)
wedding(M["gate"], M["dokan"], 0.42); add(pop(), M["tebil"] + 0.3, 0.5); add(thunk(), M["tebil"] + 0.55, 0.6)
for k in ("w3", "w4", "w5", "w6", "w7", "w8"): add(rustle(0.5), M[k] + 0.05, 1.1); add(whoosh(0.3), M[k] + 0.15, 0.6); add(pop(), M[k] + 0.55, 0.8)
add(thunk(), M["khalu"] + 0.15, 0.5); add(ding(), M["dokan"] + 0.1, 0.4); add(crowd(M["w4"] - M["dokan"]), M["dokan"], 0.35, amb)
wedding(M["raat"], M["w6"], 0.34); add(crickets(M["w6"] - M["raat"]), M["raat"], 0.4, amb); steps(M["raat"] + 0.2, 9, 0.35, 0.6); steps(M["polao"] + 0.1, 7, 0.33, 0.5); add(growl(1.3, 0.8), M["vetor"] - 0.75, 0.6); add(zing(0.8), M["vetor"] + 0.15, 0.4); add(clink(), M["vetor"] + 0.5, 0.6); add(clink(), M["vetor"] + 0.65, 0.5)
add(tick(), M["tv"] + 0.1, 0.9); add(crowd(L("P5") - M["tv"] + 1.2), M["tv"], 0.45, amb); add(rain(1.4), M["tv"] + 2.1, 0.6, amb); add(gust(1.5), M["tv"] + 3.6, 0.6, amb); add(sad(), E("P5") + 0.05, 0.4)
wedding(M["biye"], M["phul"] - 0.2, 0.2, False); add(soft(), L("M3") - 0.5, 0.5); add(soft(), E("S2") + 0.2, 0.4); wedding(M["ane"], M["boro"], 0.38); steps(M["ane"] + 0.05, 5, 0.3, 1.0); add(thunk(), M["ane"] + 1.45, 0.5)
add(hit(), M["boro"] + 0.1, 0.35); add(zing(1.1), M["ekhoni"], 0.4); add(boing(), E("G3") - 0.05, 0.5); add(whoosh(0.3), M["abar"], 0.9); add(snip(), M["kyach"], 1.3)
for k, d in (("r7", 0.6), ("r6", 0.45), ("r5", 0.45), ("r4", 0.45), ("r1", 0.6)): add(rip(d), M[k] + 0.05, 1.15); add(pop(), M[k] + d * 0.8, 0.5)
laughs(E("B4") - 0.15, 0.3, 4); add(zing(0.7), M["jome"] + 0.05, 0.6); add(gasp(), M["jome"] + 0.2, 0.8); add(whoosh(0.3), M["laf"] - 0.1, 0.8); add(rustle(0.6), M["mejhe"], 0.9); add(pop(), M["card"], 0.5); add(hit(), M["naam"] + 0.15, 0.3)
laughs(M["hasi"] - 0.1, 0.55, 8); laughs(M["hasi"] + 1.1, 0.3, 7); steps(M["vir"] + 0.05, 5, 0.27, 0.8); add(keys(), M["vir"] + 0.3, 0.6)
add(clink(), M["plate"] + 0.45, 1.0); add(clink(), M["plate"] + 1.15, 1.0); add(soft(), M["kouta"], 0.7); add(lock(), M["dhakna"], 0.8); add(ding(), M["dhakna"] + 0.15, 0.55)
add(keys(), M["pora"] + 0.9, 0.3); add(soft(), M["pora"] + 1.3, 0.8); add(ding(), M["gola"] + 0.9, 0.3)
add(whoosh(0.4), M["bhat"] - 0.1, 0.5); add(clink(), M["bhat"] + 0.3, 0.9); add(clink(), M["bhat"] + 0.7, 0.8); add(clink(), M["chamoch"] + 0.4, 0.5); add(whoosh(0.3), M["rakho"], 1.0); add(clink(), M["rakho"] + 0.25, 1.0)
add(creak(0.4), M["mehman"] - 0.1, 0.4); add(lock(), M["tala"], 1.6); add(thunk(), M["tala"] + 0.03, 0.6); add(keys(), M["tala"] + 0.25, 0.6); add(sad(), M["tala"] + 0.45, 0.4)
add(edges(shehnai(TUNE)[:int(4.2 * SR)], 0.05, 0.1), M["loop"] + 0.05, 0.5, amb); add(ding(), M["loop"] + 0.1, 0.5); add(pop(), M["loop"] + 0.3, 0.5)
for x in BIG: add(pop(), x[1], 0.3)
for x in SIGN: add(pop(), x[1], 0.3)

json.dump({"total": total, "lines": lines, "mark": M, "sign": [{"text": a, "a": round(b, 2), "b": round(c, 2)} for a, b, c in SIGN], "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/packet/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
section(M["chup"], M["age"] - 0.1, SNEAK, 1.4, "sneak", 1.1)
section(M["age"], M["pore"], HAPPY, 1.5, "sneak", 1.1)
section(M["oitai"], M["ghor"], DARK, 2.2, "pad", 1.5)
section(M["ghor"], M["gate"] - 0.1, SNEAK, 1.5, "sneak", 1.2)
section(M["dokan"], M["raat"] - 0.1, HAPPY, 1.1, "sneak", 1.2)
section(M["w6"], M["biye"] - 0.3, SNEAK, 1.5, "sneak", 1.1)
section(M["biye"], M["ane"] - 0.3, WARM, 2.8, "piano", 1.4)
section(M["boro"], M["abar"] - 0.05, SNEAK, 1.2, "sneak", 1.2)
section(M["r7"] + 0.5, M["jome"] - 0.05, HAPPY, 1.0, "sneak", 1.2)
section(M["mejhe"], M["tomar"], SNEAK, 1.6, "sneak", 1.1)
section(M["vir"], M["bhat"] - 0.3, WARM, 3.0, "piano", 1.7)
section(M["bhat"], M["loop"] - 0.3, HAPPY, 1.5, "sneak", 1.1)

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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/packet/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("opening", q(full, 0, M["cut"]), "| shout", q(full, L("B1"), E("B1")), "| whole voice", q(full, L("S1"), E("M6")))
print("frames", total, "end", round(END, 2)); print(M)
act = np.abs(signal.sosfiltfilt(signal.butter(1, 12, fs=SR, output="sos"), np.abs(voice))) > 0.03
def under(l): a = act.copy(); a[:int(l["a"] * SR)] = False; a[int(l["b"] * SR):] = False; return round(float(20 * np.log10(np.sqrt(np.mean(bed[a] ** 2)) / np.sqrt(np.mean(voice[a] ** 2)))), 1)
print("bed while the voice speaks (dB), loudest first:", sorted(((l["k"], under(l)) for l in lines), key=lambda z: -z[1])[:9])

