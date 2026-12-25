# Timing, sound effects, music and mix for "মায়ের অদ্ভুত হুমকি". The sound library is the one from story/mayer_chokh/build.py.
# Script v3 (Ma is away for one night); earlier versions are build_v1.py and build_v2.py.
# Run after assemble_vo.py, from the repo root:  python story/mayer_humki/build.py
# Writes src/videos/humki/timing.json and public/humki/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/humki", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # the title lands word by word on these
# extra silence before these lines, for something to happen on screen
PAUSE = {"T2": 1.4, "M1": 1.6, "B2": 0.7, "T16": 0.6, "B4": 1.2, "M18": 0.6, "M9": 0.3}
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
M = {k: round(clip[l]["at"] + s - clip[l]["src"], 2) for k, (l, s) in {
    "tinbar": ("T2", 4.64), "khobor": ("M1", 2.40), "chokh": ("M2", 4.72), "putul": ("M10", 1.30), "dosh": ("T4", 2.26),
    "ba1": ("B1", 0.33), "ba2": ("B1", 1.18), "ba3": ("B1", 1.86), "pocket": ("M11", 3.2), "sofa": ("M11", 4.28), "paye": ("M11", 5.66), "duita": ("M13", 8.78),
    "jama": ("T7", 10.3), "nun": ("T8", 13.74), "nuner": ("T8", 14.6), "morich": ("T8", 15.5), "sui": ("T9", 17.8), "todor": ("M16", 15.55), "tinta": ("T13", 27.6),
    "joto": ("T13", 28.46), "thanda": ("T13", 30.6), "matro": ("T16", 2.4), "phone": ("T17", 5.41), "diye": ("M19", 1.8), "shudhu": ("T19", 10.64), "aste": ("B5", 11.34), "mishti": ("T15", 35.2),
}.items()}
def mark(k, x): M[k] = round(x, 2)
mark("run", L("T1") + 0.05); mark("shoy", E("T1") + 0.25)   # the scissors run and lie down in the drawer
mark("phire", E("T1") + 1.1); mark("khoj", L("T2") - 0.8)    # ...and sneak out again; মিতু searches
mark("ranna", E("T2") + 0.12); mark("asche", E("M1") + 0.12); mark("eta", L("M2") - 0.55)
mark("suta", E("T3") + 0.3)          # red thread on the scissors
mark("khat", E("T4") + 0.4)          # Baba turns the room upside down
mark("fridge", L("T5") - 0.75)       # the fridge opens: the keys are in it
mark("dhora", E("T5") + 0.25)        # Ma comes, puts her second cup on the fridge
mark("chukti", E("M13") + 0.5)       # the secret deal
mark("jay", E("T7") + 0.4)           # Ma leaves the third cup at the window and goes out
mark("ring", E("T9") + 0.45); mark("ghure", E("M15") + 0.1)
mark("biday", E("B3") + 0.45); mark("bondho", M["matro"] + 0.2); mark("khushi", E("T16") + 0.15)   # Ma leaves for one night; the door shuts; high five
mark("khoja", E("T16") + 1.75); mark("torch", E("B6") + 0.35)   # Baba looks for his phone by its own torch
mark("dial", E("T17") + 0.25)        # মিতু takes that same phone and calls
mark("chup", E("M19") + 0.45); mark("bojhe", E("M19") + 1.75)   # silence; then their eyes find the phone
mark("shone", E("M16") + 0.25); mark("ghor", L("T19") - 0.6)
mark("khuje", E("T19") + 0.3)        # three forgotten cups, one after another
mark("fera", E("T13") + 1.35)        # morning: Ma is back
mark("cha", L("B4") - 0.75); mark("boyam", E("B4") + 0.15); mark("chumuk", E("B4") + 0.95); mark("shob", E("M18") + 0.25)
mark("sokal", L("B5") - 0.7); mark("jome", E("T15") + 0.1); mark("chhaya", L("M9") - 0.35); mark("dour", E("M9") + 0.05); mark("loop", E("M9") + 1.45)
END = M["loop"] + 4.4
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N); own = {}
for k, i, x in pieces: voice[i:i + len(x)] += x * 1.2; own[k] = x

# (text, start, end, soft, size). *x* is yellow.
BIG = [
    ("*নাই!*", M["tinbar"], E("T2") + 0.1, False, 270),
    ("*খবর* আছে!", M["khobor"], E("M1") + 0.1, False, 200),
    ("চোখ *বাজারে?*", M["chokh"], E("M2") + 0.3, True, 165),
    ("একটু আগেও\n*ছিল না!*", L("T3") + 0.6, E("T3") + 0.15, False, 150),
    ("সাথে *দোষও!*", M["dosh"], E("T4") + 0.25, False, 175),
    ("*তোমার পায়ে!*", M["paye"] + 0.3, E("M11") + 0.5, False, 175),
    ("ফ্রিজে\n*চাবি?!*", L("T5"), E("T5") + 0.2, False, 190),
    ("রাত *২টায়?*", M["duita"], E("M13") + 0.4, True, 180),
    ("*গোপন* চুক্তি!", L("T6") + 1.6, E("T6") + 0.3, True, 165),
    ("*প্যান্ট* নাই!", L("T7") + 0.4, M["jama"] - 0.1, False, 185),
    ("*জামাও* না!", M["jama"] + 0.3, E("T7") + 0.3, False, 185),
    ("চিনির বয়ামে\n*নুন!*", M["nun"], M["nuner"] - 0.05, False, 160),
    ("নুনের বয়ামে\n*মরিচ!*", M["morich"], E("T8") + 0.6, False, 160),
    ("*সুঁই-সুতা!*", M["sui"], E("T9") + 0.35, True, 190),
    ("দেখল\n*কীভাবে?!*", L("B3") + 0.1, E("B3") + 0.35, False, 180),
    ("একটা না,\n*তিনটা!*", M["tinta"], M["joto"] - 0.05, False, 180),
    ("মোবাইলটা\n*কই?*", L("B6") + 0.3, E("B6") + 0.25, False, 175),
    ("চুক্তি *শেষ!*", L("T17"), M["phone"] - 0.05, False, 190),
    ("*কী দিয়ে?!*", M["bojhe"] + 0.35, L("T11") - 0.45, False, 200),
    ("*খুব* মিষ্টি!", L("M18") + 0.1, E("M18") + 0.6, True, 185),
]
BIG = sorted(BIG, key=lambda x: x[1])
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/humki/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
for h, g in zip(HITS, (0.6, 0.7, 0.8)): add(thug(), h, g, sting)
add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.55, sting); add(snip(), HITS[1] + 0.05, 0.3, sting)
add(patter(1.5), M["run"], 0.9); add(boing(), M["run"] + 1.55, 0.7); add(clink(), M["shoy"], 0.9); add(lock(), M["shoy"] + 0.1, 0.8)
add(snip(), M["phire"], 0.8); add(patter(0.75, 8), M["phire"] + 0.25, 0.8)
for i in range(4): add(rub(), M["khoj"] + 0.1 + i * 0.35, 0.8)
add(thunk(), M["tinbar"], 0.8)
add(fire(M["asche"] - M["ranna"]), M["ranna"], 0.25, amb); add(hum(), M["ranna"] + 0.1, 0.9); add(water(0.8), M["ranna"] + 0.7, 0.4)
add(hit(), L("M1") - 0.03, 0.5); add(stamp(), M["khobor"], 0.8)
for i in range(4): add(step(), M["asche"] + i * 0.27, 1.2)
add(clink(), M["asche"] + 0.8, 1.1)
add(lock(), M["eta"] - 0.05, 0.8); add(rub(), M["eta"], 0.6); add(ding(), M["eta"] + 0.35, 0.8); add(boing(), E("M2"), 0.5)
add(snip(), M["suta"] + 0.05, 1.0); add(zing(0.7), M["suta"] + 0.3, 0.7); add(boing(), M["putul"] + 0.6, 0.5); add(sad(), E("M10") + 0.1, 0.45)
add(hit(), M["dosh"], 0.5); add(pop(), L("T4") - 0.1, 0.5)
for i in range(3): add(rub(), M["khat"] + 0.05 + i * 0.3, 0.8); add(patter(0.5, 9), M["khat"] + 0.1 + i * 0.2, 0.4)
for k in ("ba1", "ba2", "ba3"): add(pop(), M[k], 0.8)
for i in range(6): add(rub(), L("M11") - 0.1 + i * 0.35, 0.25)
for k in ("pocket", "sofa", "paye"): add(whoosh(), M[k] - 0.08, 0.7); add(ding(), M[k] + 0.1, 0.45)
add(boing(), E("M11") + 0.1, 0.8)
add(creak(), M["fridge"], 0.9); add(keys(), M["fridge"] + 0.45, 1.0); add(hit(), L("T5"), 0.4)
for i in range(3): add(step(), M["dhora"] + i * 0.25, 1.1)
add(clink(), M["dhora"] + 0.62, 1.1); add(stamp(), M["duita"], 0.5); add(sad(), E("M13") + 0.02, 0.4)
add(whoosh(), M["chukti"], 0.6); add(clap(0.3), L("T6") + 0.3, 0.8); add(thunk(), L("T6") + 1.6, 0.5)
add(whoosh(), L("T7") - 0.2, 0.6); add(fanfare(), L("T7") - 0.35, 0.25); add(boing(), M["jama"] + 0.3, 0.6)
add(clink(), M["jay"] + 0.45, 1.2)
for i in range(4): add(step(), M["jay"] + 0.6 + i * 0.22, 1.0)
add(thunk(), M["jay"] + 1.5, 0.7)
for i in range(3): add(clink(), E("B2") + 0.2 + i * 0.3, 0.7)
add(crunch(), L("T8") - 0.45, 0.6); add(boing(), M["nun"] + 0.35, 0.5); add(sizzle(), M["morich"] + 0.35, 0.9); add(sweep(500, 1900, 0.6) * np.linspace(0, 0.3, int(0.6 * SR)), M["morich"] + 0.4, 0.8)
add(clang(1.3), L("T9") - 0.15, 0.5); add(sad(), E("T9") - 0.1, 0.4)
for i in range(2): add(ring(), M["ring"] + i * 0.9, 1.0)
add(lock(), L("M14") - 0.15, 0.8); add(ding(), E("M14") + 0.02, 0.5)
add(suck(0.8), M["ghure"], 0.7); add(creak(0.6), M["ghure"] + 0.3, 0.6); add(hit(), M["ghure"] + 0.85, 0.7); add(thunk(), E("B3") + 0.1, 0.6)
def toot(): t = tt(0.8); return edges(np.sin(2 * np.pi * 425 * t) + 0.4 * np.sin(2 * np.pi * 850 * t), 0.02, 0.05) * 0.35
for i in range(4): add(step(), M["matro"] - 0.75 + i * 0.24, 1.0)
add(creak(), M["bondho"], 0.6); add(thunk(), M["bondho"] + 0.5, 1.0)
add(whoosh(), M["khushi"], 0.6); add(clap(0.3), M["khushi"] + 0.35, 1.0); add(fanfare(), M["khushi"] + 0.3, 0.3)
for i in range(4): add(rub(), M["khoja"] + 0.05 + i * 0.36, 0.8)
add(patter(0.5, 9), M["khoja"] + 0.2, 0.4); add(zing(0.7), M["torch"] + 0.45, 0.7); add(ding(), M["torch"] + 0.5, 0.4)
add(hit(), L("T17"), 0.4); add(whoosh(), M["phone"] - 0.1, 0.8); add(toot(), M["dial"], 1.0)
add(lock(), L("M19") - 0.15, 0.8); add(ding(), E("M19") + 0.02, 0.4)
add(crickets(L("T11") - M["chup"] - 0.4), M["chup"], 0.8, amb); add(suck(0.6), M["bojhe"] - 0.3, 0.6); add(hit(), M["bojhe"] + 0.33, 0.8); add(boing(), M["bojhe"] + 0.5, 0.6)
add(crickets(M["fera"] - L("T11")), L("T11") - 0.4, 0.3, amb)
for i in range(5): add(step(), M["ghor"] + 0.1 + i * 0.5, 0.7)
add(ding(), M["shudhu"] + 0.3, 0.5)
add(birds(2.4), M["fera"], 0.6, amb); add(creak(), M["fera"] + 0.05, 0.6)
for i in range(3): add(step(), M["fera"] + 0.35 + i * 0.25, 1.0)
add(soft(), L("M16") - 0.25, 0.5); add(heart(), E("M16") + 0.05, 0.5)
for i in range(3): add(whoosh(), M["khuje"] + i * 0.68 - 0.04, 0.45); add(clink(), M["khuje"] + i * 0.68 + 0.15, 1.1)
add(ding(), M["tinta"], 0.5); add(soft(), M["thanda"] - 0.1, 0.5); add(heart(), M["shone"] + 0.2, 0.4)
for i in range(3): add(step(), M["cha"] + i * 0.22, 0.9)
add(clink(), M["cha"] + 0.6, 0.8); add(thunk(), M["boyam"], 0.8); add(zing(0.8), M["boyam"] + 0.1, 0.6)
add(slurp(), M["chumuk"] + 0.05, 1.0); add(boing(), M["chumuk"] + 0.65, 0.7); add(gulp(), M["chumuk"] + 1.05, 1.0)
add(slurp(), M["shob"], 0.7); add(gulp(), M["shob"] + 0.6, 0.7); add(soft(), M["shob"] + 0.3, 0.6)
add(birds(2.4), M["sokal"], 0.6, amb); add(patter(0.5, 7), M["sokal"] + 0.05, 0.6)
add(suck(), M["jome"] - 0.05, 0.6); add(hit(), M["jome"] + 0.3, 0.8); add(boing(), M["jome"] + 0.4, 0.5)
add(thug(), M["chhaya"], 0.6); add(thug(), M["chhaya"] + 0.3, 0.7); add(snip(), M["dour"], 0.9); add(patter(1.2, 13), M["dour"] + 0.05, 1.0); add(clink(), M["dour"] + 1.15, 0.8)
add(whoosh(), M["loop"] - 0.1, 0.8); add(ding(), M["loop"] + 0.1, 0.5); add(thug(), END - 0.45, 0.6, sting)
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
section(PRE, M["shoy"], SNEAK, 1.0, "sneak", 1.1)
section(M["phire"], M["ranna"], SNEAK, 1.3, "sneak", 1.0)
section(M["ranna"] + 0.9, M["asche"], HAPPY, 1.8, "sneak", 0.8)
section(M["asche"], M["suta"], SNEAK, 1.6, "sneak", 1.0)
section(M["suta"] + 0.6, M["khat"], SNEAK, 1.4, "sneak", 1.0)
section(M["khat"], M["fridge"], HAPPY, 1.1, "sneak", 1.1)
section(L("T5"), M["chukti"], SNEAK, 1.5, "sneak", 1.0)
section(M["chukti"], M["jay"] + 1.6, HAPPY, 1.5, "sneak", 1.1)
section(L("B2"), M["ring"], HAPPY, 1.3, "sneak", 1.0)
section(L("M14"), M["ghure"] + 0.3, SNEAK, 1.6, "sneak", 0.9)
section(M["biday"], M["khoja"] - 0.1, HAPPY, 1.4, "sneak", 1.0)
section(M["khoja"], E("M19") + 0.3, SNEAK, 1.4, "sneak", 0.9)
section(L("T11") - 0.4, M["fera"], WARM, 2.8, "piano", 1.2)
section(M["fera"], M["boyam"], HAPPY, 1.6, "sneak", 1.0)
section(L("M18") - 0.2, M["sokal"], WARM, 2.6, "piano", 1.2)
section(M["sokal"], M["jome"], SNEAK, 1.2, "sneak", 0.75)
section(M["dour"], M["loop"], SNEAK, 0.9, "sneak", 1.1)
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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/humki/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("T1"), E("T1")), "| whole voice", q(full, L("T2"), E("M9")))
print("frames", total, "end", round(END, 2)); print(M)
over = [(l["k"], round(20 * np.log10(np.sqrt(np.mean(bed[int(l["a"] * SR):int(l["b"] * SR)] ** 2)) / np.sqrt(np.mean(voice[int(l["a"] * SR):int(l["b"] * SR)] ** 2))), 1)) for l in lines]
print("bed under each line (dB), loudest first:", [(k, float(d)) for k, d in sorted(over, key=lambda z: -z[1])[:8]])

