from scipy import ndimage
# Timing, sound effects, music and mix for "পেটে কে কথা বলে". The sound library is the one from story/mayer_humki/build.py.
# Run after assemble_vo.py, from the repo root:  python story/pete_kotha/build.py
# Writes src/videos/pete/timing.json and public/pete/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/pete", exist_ok=True)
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
WHO = {"O": "owl", "P": "belly", "D": "doctor", "B": "frog", "M": "hen", "K": "tortoise", "T": "parrot"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, second in its take)
def when(l, s):
    c = clip[l]; a, b = [m for m in c["map"] if m[0] <= s + 0.12][-1]
    return c["at"] + b + max(0, s - a) / c["tempo"]
M = {k: round(when(l, s), 2) for k, (l, s) in {
    "listen": ("B1", 0.88), "sat": ("O1", 1.36), "khichuri": ("D2", 2.48), "sat2": ("D2", 3.52), "tota": ("B4", 8.0), "tag": ("O2", 3.20), "bhab": ("O3", 6.28), "gile": ("O3", 8.36),
    "batash": ("D4", 6.96), "pet": ("D4", 8.84), "soja": ("D4", 9.80), "ulto": ("O4", 10.32), "chini": ("O5", 12.48), "atke": ("B6", 12.56), "boro": ("B6", 13.84), "bola": ("O6", 14.373),
    "bole": ("D5", 11.84), "kane": ("O8", 16.853), "lojja": ("D7", 14.88), "ke": ("D7", 16.64), "beton": ("B8", 16.88), "shunte": ("D8", 19.84)}.items()}
def mark(k, t): M[k] = round(t, 2)
mark("belly1", L("P1") - 0.55); mark("exam", L("D1") - 0.75); mark("khaini", L("O1") - 0.4); mark("hum", L("D2") - 0.6); mark("khanni", L("B2") - 0.5); mark("taito", L("D3") - 0.45)
mark("poster", L("B3") - 0.7); mark("belly2", L("P2") - 0.55); mark("shunlen", L("B4") - 0.35); mark("balti", E("B4") + 0.55); mark("ase", L("T1") - 1.0); mark("khushi", E("T1") + 0.3)
mark("thabra0", L("O2") - 1.85); mark("thabra", L("O2") - 1.15); mark("dhekur1", L("O2") - 0.3); mark("murgi", L("M1") - 0.6)
mark("lajuk", L("O3") - 0.8); mark("gilen", L("B5") - 0.5); mark("board", L("D4") - 0.5); mark("laf0", E("D4") + 0.5); mark("laf", L("O4") - 1.25); mark("dhekur2", L("O4") - 0.25)
mark("para", E("O4") + 0.1); mark("moru", L("K1") - 0.9); mark("shak", L("O5") - 0.7); mark("phu", E("O5") + 0.25); mark("gola0", L("B6") - 0.8)
mark("na", L("O6") - 0.35); mark("ure", E("O6") + 0.25); mark("kar", L("B7") - 0.3); mark("onar", L("O7") - 0.35); mark("buk", E("O7") + 0.55); mark("dhekur3", L("O8") - 0.45); mark("bolle", L("O8") - 0.75)
mark("nol", E("O8") + 0.3); mark("ki", L("D6") - 0.5); mark("chup", E("D6") + 0.45); mark("botam", L("D7") - 0.55); mark("jani", L("D7") - 1.0)
mark("pata", E("D7") + 0.45); mark("chonga", L("O9") - 0.75); mark("hashi", E("O9") + 0.3); mark("phule", L("O10") - 0.85); mark("dhekur4", L("B8") - 0.3); mark("betaal", L("B8") - 1.0)
mark("namay", L("D8") - 0.6); mark("loop", E("D8") + 0.95)
END = M["loop"] + 4.6
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N); own = {}
for k, i, x in pieces: voice[i:i + len(x)] += x * 1.2; own[k] = x

# (text, start, end, soft, size). *x* is yellow.
BIG = [
    ("দামের *ট্যাগ...*", L("P1"), M["exam"] - 0.1, True, 150),
    ("*খিচুড়ি!*", M["khichuri"], M["khanni"] - 0.1, False, 190),
    ("*উল্টো* দিকে...", L("P2"), M["shunlen"] - 0.1, True, 150),
    ("*নানাবাড়ি!*", L("T1") + 0.6, M["khushi"] - 0.1, False, 170),
    ("*ঢেঁকুর!*", M["dhekur1"], L("O2") + 0.75, False, 190),
    ("*গত ঈদের* শাড়ি!", L("M1") + 0.7, M["lajuk"] - 0.1, False, 135),
    ("*দুই বছর* ধরে!", L("K1") + 0.45, M["shak"] - 0.1, False, 150),
    ("*দাঁতে* শাক!", L("O5") + 0.25, M["chini"] - 0.15, False, 160),
    ("চিনি না, *লবণ!*", M["chini"] + 0.45, M["gola0"] - 0.1, False, 140),
    ("*সবচেয়ে* বড়টা!", M["boro"], M["na"] - 0.1, False, 140),
    ("*ওনার!*", L("O7"), M["buk"] - 0.1, False, 200),
    ("কানে *শোনেন না!*", M["kane"] + 0.2, M["nol"] - 0.05, False, 130),
    ("*তিন মাসের* বেতন!", M["beton"], M["namay"] - 0.1, False, 128),
    ("শুনতে *পাচ্ছি না!*", M["shunte"], M["loop"] - 0.1, False, 130),
]
SIGN = [("সেদিন", M["bhab"] + 0.05, M["bhab"] + 1.9)]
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
for h, g, p in zip(HITS, (0.65, 0.75, 0.8), (1.0, 0.95, 0.9)): add(thug(), h, g, sting); add(knock(p), h, 0.35, sting)
add(suck(), HITS[2] - 0.37, 0.4, sting); add(dung(), HITS[2], 0.45, sting); add(crickets(M["exam"] - PRE), PRE, 0.5, amb)
KN = [round(x, 2) for x in (E("B1") + 0.15, E("B1") + 0.5, E("P1") + 0.25, E("P1") + 0.6, E("P1") + 0.95, E("O1") + 0.3, M["poster"] + 0.3, E("B3") + 0.3, E("B3") + 0.65, E("P2") + 0.2, E("P2") + 0.5, M["gola0"] + 0.15, M["gola0"] + 0.45, M["kar"] - 0.5, M["buk"] + 0.1, M["buk"] + 0.35)]
for i, at in enumerate(KN): add(knock(0.95 + 0.08 * (i % 3)), at, 0.95)
add(growl(1.1, 1.0), M["belly1"] + 0.1, 0.5); add(growl(0.9, 1.0), M["belly2"] + 0.1, 0.5)
add(pop(), M["exam"] + 0.25, 0.7); add(tictoc(M["khanni"] - M["exam"], 1.6), M["exam"], 0.5, amb); add(boing(), E("D3") + 0.25, 0.7); add(sad(), E("D3") + 0.8, 0.4)
add(paper(0.4), M["poster"] + 0.2, 0.7); add(dung(), M["belly2"] + 0.1, 0.25, sting); add(flaps(1.2, 11), M["shunlen"] + 0.1, 0.4, amb); add(whoosh(0.3), M["balti"] - 0.3, 0.9); add(clang(0.8), M["balti"], 1.1); add(clink(), M["balti"] + 0.35, 0.5)
add(flaps(0.9, 10), M["ase"], 0.9); add(creak(0.4), M["ase"] + 0.45, 0.7); add(ding(), L("T1") + 0.55, 0.5); add(fanfare(), M["khushi"] + 0.05, 0.4)
add(stretch(0.6), M["thabra0"] + 0.1, 0.5); add(whoosh(0.28), M["thabra"] - 0.28, 1.0); add(slap(), M["thabra"], 1.1); add(growl(1.3, 0.6), M["thabra"] + 0.25, 0.8); add(burp(0.75), M["dhekur1"] - 0.3, 1.1); add(flit(1.4), M["dhekur1"] + 0.3, 0.8)
add(zing(1.0), M["murgi"] + 0.15, 0.6); add(boing(), E("M1") + 0.1, 0.7); add(sad(), E("M1") + 0.6, 0.35)
add(soft(), M["lajuk"] + 0.1, 0.6); add(birds(M["gile"] - M["bhab"]), M["bhab"], 0.5, amb); add(gulp(), E("O3") + 0.05, 1.3); add(gulp(), M["gile"] - 0.1, 0.8)
for k in ("batash", "pet"): add(rub(), M[k] + 0.1, 0.9); add(tick(), M[k] + 0.4, 0.9)
add(ding(), E("D4") + 0.1, 0.4); add(patter(0.6, 12), M["laf0"] + 0.1, 0.9); add(whoosh(0.4), M["laf"] - 0.42, 1.0); add(boing(), M["laf"], 1.0); add(slam(), M["laf"], 0.6); add(burp(0.85, 0.9), M["dhekur2"] - 0.5, 1.1)
for i in range(5): add(pop(), L("O4") + 0.2 + 0.3 * i, 0.5)
add(flit(1.3), M["para"], 0.9)
for i in range(5): add(lock(), M["para"] + 0.05 + 0.17 * i, 0.9)
add(gust(M["shak"] - M["moru"]), M["moru"], 0.7, amb); steps(M["moru"] + 0.05, 2, 0.4, 0.8); add(feedback(), M["moru"] + 0.75, 0.3); add(sad(), E("K1") + 0.1, 0.5)
add(zing(1.2), M["shak"] + 0.15, 0.6); add(slurp(), M["chini"] - 0.65, 0.9); add(blow(0.5), M["phu"], 1.2); add(water(0.9), M["phu"] + 0.05, 1.0)
add(growl(0.7, 1.1), M["gola0"] + 0.1, 0.9); add(hit(), L("O6") - 0.06, 0.6); add(stretch(1.5), M["ure"], 0.9); add(thunk(), M["ure"] + 1.55, 1.0); add(whoosh(0.3), M["ure"] + 0.85, 0.6)
add(zing(0.7), M["buk"] + 0.05, 0.5); add(growl(1.2, 0.6), M["bolle"] - 0.5, 0.7); add(burp(0.95, 0.72), M["dhekur3"] - 0.55, 1.2); add(soft(), M["nol"], 0.9); add(ting(0.7), M["nol"] + 0.35, 0.35)
add(crickets(M["jani"] - M["nol"]), M["nol"], 0.9, amb); add(heart(), M["chup"] + 0.3, 0.7); add(heart(), M["chup"] + 1.1, 0.7); add(pop(), M["botam"], 1.0); add(clink(), M["botam"] + 0.05, 0.7); add(tick(), M["botam"] + 0.4, 0.7)
add(soft(), M["ke"] - 0.5, 0.5); add(rustle(0.6), M["pata"] + 0.2, 0.8); add(rub(), M["pata"] + 0.85, 0.6); add(soft(), M["hashi"], 0.9); add(ding(), M["hashi"] + 0.5, 0.4)
add(stretch(0.9), M["phule"] + 0.05, 0.7); add(stretch(0.9), E("O10") + 0.15, 0.9); add(burp(0.8, 1.35), M["dhekur4"] - 0.55, 1.1); add(blow(0.4), M["dhekur4"] + 0.05, 0.4); add(keys(), E("B8") + 0.1, 0.6)
add(tick(), M["namay"] + 0.35, 1.0); add(boing(), E("D8") + 0.1, 0.7)
add(ding(), M["loop"] + 0.1, 0.5); add(stretch(0.8), M["loop"] + 2.5, 0.7); add(knock(1.0), M["loop"] + 3.4, 1.1); add(knock(0.9), M["loop"] + 3.75, 1.1); add(thug(), END - 0.45, 0.6, sting)
M["kn"] = KN
for a, b in ((E("O2") - 0.3, M["murgi"] + 0.3), (E("B5") - 0.3, M["board"] + 0.5), (E("B8") - 0.3, M["namay"] + 0.5)): add(crickets(b - a), a, 1.0, amb)  # the night never goes dead silent
for i in range(3): add(drip(), M["phu"] + 0.95 + 0.27 * i, 0.5)
for x in BIG: add(pop(), x[1], 0.3)
for x in SIGN: add(pop(), x[1], 0.3)

json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "sign": [{"text": a, "a": round(b, 2), "b": round(c, 2)} for a, b, c in SIGN], "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3], "size": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/pete/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
section(PRE, M["exam"] - 0.1, DARK, 3.0, "pad", 1.6)
section(M["exam"], M["poster"] - 0.1, SNEAK, 1.8, "sneak", 1.1)
section(M["poster"], M["balti"] - 0.1, DARK, 2.4, "pad", 1.8)
section(M["ase"], M["thabra0"] - 0.1, HAPPY, 1.2, "sneak", 1.1)
section(M["thabra0"], M["dhekur1"] - 0.3, SNEAK, 1.2, "sneak", 1.1)
section(M["murgi"], M["lajuk"], SNEAK, 1.5, "sneak", 1.0)
section(M["lajuk"], M["gilen"] - 0.2, WARM, 2.6, "piano", 1.1)
section(M["board"], M["laf"] - 0.1, SNEAK, 1.8, "sneak", 1.1)
section(M["dhekur2"], M["moru"] - 0.1, HAPPY, 1.0, "sneak", 1.2)
section(M["shak"], M["phu"], HAPPY, 1.2, "sneak", 1.1)
section(M["gola0"], M["onar"], DARK, 1.6, "sneak", 1.4)
section(M["onar"], M["bolle"] - 0.1, DARK, 2.0, "pad", 1.8)
section(M["jani"], M["phule"] - 0.3, WARM, 3.0, "piano", 1.5)
section(M["phule"], M["betaal"], SNEAK, 1.5, "sneak", 1.1)
section(M["namay"], M["loop"] - 0.1, HAPPY, 1.3, "sneak", 1.0)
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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/pete/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("B1"), E("B1")), "| whole voice", q(full, L("D1"), E("D8")))
print("frames", total, "end", round(END, 2)); print(M)
act = np.abs(signal.sosfiltfilt(signal.butter(1, 12, fs=SR, output="sos"), np.abs(voice))) > 0.03
def under(l): a = act.copy(); a[:int(l["a"] * SR)] = False; a[int(l["b"] * SR):] = False; return round(float(20 * np.log10(np.sqrt(np.mean(bed[a] ** 2)) / np.sqrt(np.mean(voice[a] ** 2)))), 1)
print("bed while the voice speaks (dB), loudest first:", sorted(((l["k"], under(l)) for l in lines), key=lambda z: -z[1])[:9])

