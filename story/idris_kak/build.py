# Timing, sound effects, music and mix for "ইদ্রিস পিয়নের অদ্ভুত কাক".
# Run after assemble_vo.py, from the repo root:  python story/idris_kak/build.py
# Writes src/videos/idris/timing.json and public/idris/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/idris", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three suspense hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # thug, thug, DUNG (the title lands word by word on these)
PAUSE = {"R10": 0.8, "A1": 0.6, "K2": 0.4, "R16a": 0.9, "A3": 0.3}  # extra silence before these lines, for jokes told by the picture
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    pieces.append((int(shift * SR) + i, v[i:j]))
WHO = {"R": "ratan", "I": "idris", "K": "kadam", "C": "chairman", "P": "parul", "D": "dokandar", "A": "amma"}
TEXT = {"R6": "কাউয়া ঠিকানা চিনে?", "R10": "ছাতা পাইছেন?", "R12": "ওইগুলা তো আমার নিজের!", "PA1": "আরে! কই যাও?", "R13": "আমি জানি না!"}  # only the lines shown in a bubble
lines = []
for k, c in clip.items():
    a, b = c["at"] + 0.04, c["at"] + c["dur"] - 0.1
    lines.append({"k": k, "who": WHO[k[0]], "a": round(a, 2), "b": round(b, 2), "text": TEXT.get(k, "")})
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, seconds into the line), read off the pauses in the takes
MARK = {k: round(clip[l]["at"] + s, 2) for k, (l, s) in {
    "dosh": ("R1", 2.16), "piyon": ("R1", 3.2), "phone": ("R4", 1.76), "kon": ("R4", 3.88), "chhata": ("R5", 2.52), "sob": ("I2", 2.42), "chhagol": ("R7", 1.62), "chair": ("R7", 3.1),
    "bechara": ("R8", 2.86), "moi": ("R9a", 3.54), "khasi": ("R9a", 4.62), "halka": ("I3", 0.82), "bhari": ("I3", 2.2), "tumi": ("I4", 2.26), "bhablam": ("R14", 1.64),
    "matha": ("A1", 2.04), "apner": ("R15", 0.72), "eibari": ("A3", 1.44), "khali": ("I5", 2.8), "ailona": ("I5", 4.48),
}.items()}
M = MARK
END = E("I5") + 4.0
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N)
for i, x in pieces: voice[i:i + len(x)] += x * 1.2

# (text, start, end, sound, soft). *x* is yellow. A line with a big word shows no bubble.
BIG = [
    ("একটা ইটও\n*তোর না!*", L("K1"), E("K1") + 0.2, "hit", False),
    ("লুকানোর\n*কিছু নাই!*", L("C1") + 0.95, E("C1") + 0.15, "hit", False),
    ("*তুমি* কার?", M["tumi"], E("I4") + 0.85, "stamp", False),
    ("*আমার না!*", L("D1"), E("D1") + 0.2, "hit", False),
    ("আইজ কিন্তু\n*শুক্কুরবার*", L("A2"), E("A2") + 0.6, None, True),
    ("*ইট...* আপনের?", L("R15"), E("R15") + 0.1, None, True),
    ("একটাও *ইট নাই*", M["eibari"], E("A3") + 0.6, None, True),
]
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": MARK, "hits": HITS, "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[4]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/idris/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
def coin(): return decay(np.sin(2 * np.pi * 3150 * tt(0.9)) + 0.7 * np.sin(2 * np.pi * 4720 * tt(0.9)) + 0.4 * np.sin(2 * np.pi * 7100 * tt(0.9)), 6) * 0.4
def lock(): return decay(noise(1200, 6000, 0.12), 45) + 0.6 * decay(np.sin(2 * np.pi * 1450 * tt(0.12)), 35)
def creak(d=0.6): f = 240 + 90 * np.sin(2 * np.pi * 1.7 * tt(d)); return edges(signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 31 * tt(d))), 0.05, 0.1) * 0.3
def water(d): t = tt(d); return edges(noise(700, 4500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t + 3 * np.sin(2 * np.pi * 3 * t))), 0.08, 0.2) * 0.5
def sprinkle(): return edges(noise(3000, 9000, 0.3), 0.05, 0.2) * 0.4
def step(): return decay(noise(80, 700, 0.16), 26)
def tick(): return decay(noise(2500, 6000, 0.04), 110)
def rub(): return noise(800, 3500, 0.28) * np.sin(np.pi * tt(0.28) / 0.28) ** 2 * 0.6
def crunch(): return sum(np.pad(decay(noise(1500, 6500, 0.07), 60), (int(i * 0.06 * SR), int((3 - i) * 0.06 * SR))) for i in range(4)) * 0.7
def rooster():  # koo-koo-roo-kooo
    out = []
    for f0, f1, d in ((560, 760, 0.16), (620, 820, 0.14), (700, 980, 0.22), (980, 560, 0.7)):
        ph = 2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (tt(d) / d)) / SR
        out += [edges(np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.3 * np.sin(3 * ph), 0.02, 0.05), np.zeros(int(0.04 * SR))]
    return np.concatenate(out) * 0.35
def owl(): return np.concatenate([edges(np.sin(2 * np.pi * 390 * tt(0.22)), 0.05, 0.1), np.zeros(int(0.12 * SR)), edges(sweep(400, 350, 0.55), 0.08, 0.3)]) * 0.5
def crickets(d): t = tt(d); return edges(np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * ((t % 0.9) < 0.35)) * 0.12
def wind(d): t = tt(d); return edges(noise(150, 700, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.23 * t)), 0.8, 0.8) * 0.5
def birds(d):
    x = np.zeros(int(d * SR))
    for at in np.arange(0.1, d - 0.5, 0.75):
        c = edges(sweep(rng.uniform(2400, 3000), rng.uniform(3300, 4200), 0.09), 0.01, 0.03) * 0.25
        for j in range(3):
            i = int((at + j * 0.12) * SR); n = min(len(c), len(x) - i)
            if n > 0: x[i:i + n] += c[:n]
    return x
def engine(d): t = tt(d); return edges(noise(50, 300, d) + 0.5 * signal.sawtooth(2 * np.pi * 62 * t), 0.4, 0.6) * 0.4
def horn(): return edges(np.sin(2 * np.pi * 392 * tt(0.45)) + 0.8 * np.sin(2 * np.pi * 494 * tt(0.45)), 0.02, 0.08) * 0.3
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

def caw(p=1.0, d=0.3):  # a harsh crow call: a buzzing falling tone with noise in it
    t = tt(d); f = p * 560 * (1.12 - 0.35 * t / d)
    x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 74 * t))) + 0.7 * rng.standard_normal(len(t))
    return edges(signal.sosfilt(signal.butter(2, [800, 3400], "bandpass", fs=SR, output="sos"), x), 0.03, 0.09) * 0.8
def flap(): return noise(120, 1300, 0.11) * np.sin(np.pi * tt(0.11) / 0.11) ** 2
def flaps(d, rate=9.0):
    x = np.zeros(int(d * SR))
    for at in np.arange(0, d - 0.12, 1 / rate):
        y = flap() * rng.uniform(0.6, 1); i = int(at * SR); x[i:i + len(y)] += y[:len(x) - i]
    return edges(x, 0.1, 0.2)
def ding(): return decay(np.sin(2 * np.pi * 1760 * tt(1.2)) + 0.6 * np.sin(2 * np.pi * 2637 * tt(1.2)), 4) * 0.4
def pluck(): return decay(sweep(240, 900, 0.16), 14) * 0.8  # the hair coming off
def brick(): return decay(noise(300, 2600, 0.14), 34) + 0.5 * decay(sweep(260, 150, 0.14), 30)
def thunk(): return decay(sweep(170, 70, 0.3), 14) * 1.1 + 0.5 * decay(noise(200, 1500, 0.3), 40)
def bell(): return np.concatenate([decay(np.sin(2 * np.pi * 2350 * tt(0.12)) + 0.5 * np.sin(2 * np.pi * 4100 * tt(0.12)), 14)] * 3) * 0.4
def baa():
    d = 0.7; t = tt(d); f = 330 * (1 + 0.03 * np.sin(2 * np.pi * 9 * t)) * (1.05 - 0.15 * t / d)
    return edges(signal.sosfilt(signal.butter(2, [400, 2600], "bandpass", fs=SR, output="sos"), signal.sawtooth(2 * np.pi * np.cumsum(f) / SR)) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)), 0.05, 0.2) * 0.7
def clap(d): return edges(sum(np.roll(noise(700, 3500, d) * (np.sin(2 * np.pi * (5 + i) * tt(d)) > 0.8), i * 500) for i in range(4)), 0.05, 0.3) * 0.35
def rain(d): return edges(noise(900, 7000, d), 0.5, 0.5) * 0.4

fx, amb = np.zeros(N), np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = max(int(at * SR), 0)
    if i < N: x = x[:N - i]; buf[i:i + len(x)] += x * gain
SND = dict(hit=hit, stamp=stamp)
for x in BIG:
    if x[3]: add(SND[x[3]](), x[1], 0.16)
sting = np.zeros(N)
add(thug(), HITS[0], 0.5, sting); add(thug(), HITS[1], 0.62, sting); add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.62, sting)
add(caw(1.0), 0.06, 0.75, sting); add(caw(1.1), 0.5, 0.75, sting); add(caw(0.85, 0.45), 1.02, 0.5, sting); add(flaps(0.8, 11), 1.1, 0.7, sting)
def haul(a, b):  # wings, running feet and a caw now and then
    add(flaps(b - a, 11), a, 0.26, amb)
    for i, at in enumerate(np.arange(a, b, 0.22)): add(step(), at, 0.2)
    for i, at in enumerate(np.arange(a + 0.3, b - 0.3, 1.1)): add(caw(1 + 0.1 * (i % 3)), at, 0.13)
haul(PRE - 0.1, E("R1") + 0.25)
add(whoosh(), E("R1") + 0.2, 0.3)
add(birds(L("R7") - 0.5 - E("R1")), E("R1") + 0.3, 0.35, amb)
add(crunch(), L("R2") + 0.7, 0.3); add(tick(), E("R3") - 0.6, 0.3)
add(bell(), L("R4") + 0.5, 0.3); add(pop(), M["phone"] - 0.1, 0.3)
for i in range(4): add(tick(), M["kon"] + i * 0.35, 0.6)
add(bell(), L("R5") - 0.35, 0.6); add(whoosh(), M["chhata"] - 0.15, 0.3)
add(caw(), L("I1") - 0.3, 0.45); add(caw(1.15), E("I1") + 0.1, 0.4)
add(whoosh(0.4), L("I2") + 0.95, 0.3); add(caw(0.9), E("I2") + 0.12, 0.45)
add(baa(), E("I2") + 0.75, 0.55); add(clap(1.2), M["chair"] - 0.1, 0.3); add(clap(0.5), E("C1") + 0.05, 0.3)
add(flaps(1.6), E("C1") + 0.05, 0.7); add(pluck(), E("C1") + 0.75, 0.8); add(ding(), E("C1") + 1.15, 0.7)
add(flaps(1.6), L("R8") - 0.3, 0.5, amb); add(pop(), L("R8") + 1.15, 0.6); add(clap(2.0), M["bechara"] + 1.0, 0.3)
na, nb = L("R9a") - 0.45, L("R10") - 0.2
add(crickets(nb - na), na, 0.6, amb); add(owl(), na + 0.1, 0.5)
for i in range(14): add(step(), na + 0.3 + i * 0.36, 0.2)
add(baa(), M["khasi"] + 0.5, 0.18); add(pop(), L("R9c"), 0.2)
add(heart(), E("R9c") + 0.3, 0.7); add(heart(), E("R9c") + 1.05, 0.7)
for i in range(3): add(rub(), L("I3") + 1.0 + i * 0.4, 0.25)
add(stamp(), M["bhari"] + 0.55, 0.3); add(caw(0.8), E("I3") + 0.15, 0.45)
add(ding(), L("R11a") - 0.15, 0.3)
for k in ("R11b", "R11c", "R11d"): add(flaps(0.8), L(k) - 0.05, 0.6); add(whoosh(), L(k) + 0.35, 0.3)
add(thunk(), L("R11e") - 0.3, 1.0)
add(whoosh(0.5), M["tumi"] - 0.3, 0.3); add(caw(0.8, 0.4), E("I4") + 0.35, 0.5)
haul(E("I4") + 0.95, E("D1") + 0.3)
ya = E("D1") + 0.3
add(flaps(1.3, 7), ya, 0.5); add(birds(L("K2") - 0.8 - ya), ya, 0.35, amb); add(caw(1.1), ya + 0.9, 0.25)
add(thunk(), L("K2") - 0.85, 0.35); add(flaps(1.6, 12), E("R15") + 1.0, 0.7); add(caw(), E("R15") + 1.2, 0.35)
for i in range(8): add(brick(), E("R15") + 1.15 + i * 0.27, 0.25)
add(brick(), E("R16a") + 0.0, 0.8); add(baa(), E("R16b") + 0.02, 0.5)
za = E("R16b") + 0.75
add(crickets(E("A3") + 0.65 - za), za, 0.6, amb); add(owl(), za + 0.05, 0.4)
ra = E("A3") + 0.7
add(rain(END - ra), ra, 0.2, amb); add(decay(noise(40, 260, 1.6), 3, 0.05), ra + 0.05, 0.7)
add(pop(), M["khali"] + 0.1, 0.2); add(caw(0.85), M["ailona"] - 0.2, 0.15)
add(hit(), E("I5") + 0.75, 0.6); add(caw(), E("I5") + 1.5, 0.35); add(thug(), END - 0.45, 0.5)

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
section(PRE, E("R1") + 0.3, SNEAK, 1.3, "sneak", 1.0)
section(E("R1") + 0.3, L("R5") - 0.4, HAPPY, 2.0, "sneak", 1.0)
section(L("R5") - 0.4, E("I2") + 0.4, SNEAK, 2.0, "sneak", 1.0)
section(E("I2") + 0.4, na, HAPPY, 1.8, "sneak", 1.0)
section(na, L("R11a") - 0.3, SNEAK, 2.2, "sneak", 1.0)
section(L("R11a") - 0.3, L("R12") - 0.3, HAPPY, 1.7, "sneak", 1.0)
section(L("R12") - 0.3, E("I4") + 0.9, SNEAK, 2.4, "sneak", 1.0)
section(E("I4") + 0.9, ya, SNEAK, 1.3, "sneak", 1.0)
section(ya, L("K2") - 0.9, WARM, 2.8, "piano", 1.0)
section(L("K2") - 0.9, E("R15") + 1.0, SNEAK, 2.0, "sneak", 1.0)
section(E("R15") + 1.0, za, HAPPY, 1.6, "sneak", 1.1)
section(za, ra, WARM, 2.8, "piano", 0.8)
section(ra, E("I5") + 0.7, [[45, 57, 60, 64], [41, 57, 60, 65]], 2.8, "piano", 0.9)
section(E("I5") + 0.7, END, SNEAK, 1.6, "sneak", 1.1)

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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/idris/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("R1"), E("R1")), "| hit tail under it", q(sting * 0.95 * (1 - 0.88 * duck), L("R1"), L("R1") + 0.5), q(full, L("R1"), L("R1") + 0.5), "| whole voice", q(full, L("R2"), E("A3")))
print("frames", total, "end", round(END, 2)); print(MARK)
over = [(l["k"], round(20 * np.log10(np.sqrt(np.mean(bed[int(l["a"] * SR):int(l["b"] * SR)] ** 2)) / np.sqrt(np.mean(voice[int(l["a"] * SR):int(l["b"] * SR)] ** 2))), 1)) for l in lines]
print("bed under each line (dB), loudest first:", [(k, float(d)) for k, d in sorted(over, key=lambda z: -z[1])[:8]])
