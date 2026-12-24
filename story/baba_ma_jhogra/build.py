# Timing, sound effects, music and mix for "বাবা-মায়ের অদ্ভুত ঝগড়া".
# Run after assemble_vo.py, from the repo root:  python story/baba_ma_jhogra/build.py
# Writes src/videos/babama/timing.json and public/babama/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(12)
os.makedirs("public/babama", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three pot-and-spatula hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # the title lands word by word on these
PAUSE = {"M9": 1.15, "B6": 2.5, "M14": 0.4, "T13": 0.3}  # extra silence before these lines, for jokes told by the picture
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)
pieces, shift = [], PRE
for k, c in clip.items():
    i, j = int((c["at"] - 0.05) * SR) if c["at"] else 0, int((c["at"] + c["dur"] + 0.05) * SR)
    shift += PAUSE.get(k, 0)
    c["at"] += shift
    if k != "B10": pieces.append((int(shift * SR) + i, v[i:j]))  # B10 is spoken together with M16 and sits in the same piece
WHO = {"T": "mitu", "M": "ma", "B": "baba"}
lines = [{"k": k, "who": WHO[k[0]], "a": round(c["at"] + 0.04, 2), "b": round(c["at"] + c["dur"] - 0.1, 2)} for k, c in clip.items()]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, second in its take), from the takes' word times
M = {k: round(clip[l]["at"] + s - clip[l]["src"], 2) for k, (l, s) in {
    "jhogra": ("T1", 2.0), "case1": ("T2", 6.16), "khub": ("T3", 10.48), "obhab": ("B4", 11.92), "maBasay": ("T4", 13.12), "ami": ("T4", 14.24), "haat": ("T4", 15.2),
    "sobji": ("M5", 9.28), "nil": ("M5", 10.16), "tin": ("T9", 26.6), "ada": ("T9", 28.08), "pith": ("T9", 30.29), "biryani": ("M11", 24.53), "tobu": ("M12", 27.15),
    "jeno": ("T10", 34.64), "nao": ("M13", 30.85), "moteo": ("T11", 38.08), "sara": ("M14", 34.96), "bheja": ("M14", 37.76), "kal": ("B8", 23.68), "fan": ("B8", 26.0),
    "bill": ("B8", 27.04), "ghure": ("T12", 40.88), "asami": ("T12", 41.44), "amiE": ("T12", 42.8), "ja": ("M17", 44.45), "boli": ("T13", 47.28),
}.items()}
# the three slaps and thumps, in the silences after these lines
M["thas"], M["udum"], M["dhum"] = (round(E(k) + 0.42, 2) for k in ("M7", "M8", "M9"))
M["breath"] = round(E("T8") + 0.1, 2)  # two loud breaths behind the curtain
M["gift"] = round(L("B6") - 3.0, 2)  # its own screen: her favourite sandesh and hot porota, in his hands
M["bell"] = round(E("T9") + 0.3, 2)
END = E("M18") + 4.6
total, N = int(END * FPS), int(END * SR)
voice = np.zeros(N)
for i, x in pieces: voice[i:i + len(x)] += x * 1.2

# (text, start, end, soft). *x* is yellow.
BIG = [
    ("পারিবারিক\nশিক্ষার *অভাব*", M["obhab"], E("B4") + 0.45, True),
    ("কী বললে*???*", L("M4"), E("M4") + 0.55, False),
    ("*ঠাস!*", M["thas"], M["thas"] + 0.95, False), ("*উদুম!*", M["udum"], M["udum"] + 0.85, False), ("*ধুম!*", M["dhum"], M["dhum"] + 0.75, False),
    ("বিরিয়ানির\n*এলাচ!*", M["biryani"], E("M11") + 0.3, False),
    ("*বিজয়!*", L("T10") - 0.2, M["gift"], False),
    ("*নবাবজাদি!*", L("M14") + 0.3, M["sara"] + 0.05, False),
    ("এটাও কি\n*গুনে রেখেছো?!*", L("M18"), E("M18") + 0.6, False),
]
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": M, "hits": HITS, "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "soft": x[3]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/babama/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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

fx, amb, sting = np.zeros(N), np.zeros(N), np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = max(int(at * SR), 0)
    if i < N: x = x[:N - i]; buf[i:i + len(x)] += x * gain
for h, p, g in zip(HITS, (1.0, 1.12, 0.8), (0.5, 0.6, 0.7)): add(clang(p), h, g * 0.8, sting); add(thug(), h, g, sting)
add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.5, sting)
add(birds(M["jhogra"] - PRE), PRE, 0.4, amb)
for i in range(7): add(clang(1 + 0.12 * (i % 3), 0.5), M["jhogra"] + i * 0.3, 0.24)
add(flaps(0.7, 14), M["jhogra"] + 0.1, 0.5); add(boing(), M["jhogra"] + 0.05, 0.4)
add(lock(), L("T2") - 0.1, 0.4); add(noise(1500, 6000, 0.12) * 0.4, L("T2") - 0.05, 0.5)
add(clap(1.4), L("T2") + 0.5, 0.25)
for k in ("case1",): add(stamp(), M[k] + 0.1, 0.35)
add(clink(), E("T2") + 0.05, 0.5); add(clink(), L("B1") - 0.1, 0.4)
add(stamp(), L("B2") - 0.45, 0.45); add(tick(), L("B2") - 0.25, 0.5); add(tick(), L("B2") - 0.12, 0.5)
add(stamp(), L("M3") - 0.45, 0.45)
add(fire(L("M4") - L("T3")), L("T3"), 0.35, amb); add(fire(1.6), M["obhab"], 0.8); add(whoosh(0.6), E("B4") + 0.05, 0.8); add(hit(), L("M4") - 0.02, 0.5)
for i in range(6): add(step(), L("T4") + i * 0.18, 0.35)
add(whoosh(), L("T4") + 0.8, 0.3); add(clang(1.1, 0.5), M["maBasay"] + 0.3, 0.2); add(heart(), M["ami"] + 0.55, 0.6); add(heart(), E("T4") + 0.05, 0.7)
add(water(1.3), L("M5") + 0.4, 0.3)
for k, d in (("sobji", 0.0), ("nil", 0.0)): add(pop(), M[k] + d, 0.4)
add(clink(), L("T5") - 0.2, 0.4); add(hit(), L("M6"), 0.3)
add(whoosh(0.22), M["thas"] - 0.2, 0.9); add(np.tanh(slap() * 4) * 1.3, M["thas"], 1.0); add(thug(), M["thas"], 0.8); add(ding(), M["thas"] + 0.12, 0.35); add(birds(0.9), M["thas"] + 0.35, 0.8)
add(whoosh(0.22), M["udum"] - 0.2, 0.9); add(thug(), M["udum"], 1.3); add(thug(), M["udum"] + 0.13, 0.9); add(boing(), M["udum"] + 0.1, 0.6)
add(whoosh(0.22), M["dhum"] - 0.2, 0.9); add(thug(), M["dhum"], 1.4); add(thunk(), M["dhum"] + 0.02, 0.9)
for i in range(4): add(noise(300, 1600, 0.35) * np.sin(np.pi * tt(0.35) / 0.35) ** 2 * 0.5, L("T8") - 0.3 + i * 0.62, 0.3, amb)
for i in range(2): add(breath(), M["breath"] + i * 0.95, 1.5)
for i in range(int((M["ada"] + 2.0 - L("M10")) / 0.52) + 1): add(pound(), L("M10") - 0.4 + i * 0.52, 0.34)
for i in range(3): add(tick(), M["tin"] - 0.2 + i * 0.5, 0.8)
add(bell2(), M["bell"], 0.9); add(lock(), M["bell"] + 0.85, 0.6); add(whoosh(), M["bell"] + 0.88, 0.4)
add(whoosh(), M["biryani"] - 0.15, 0.4); add(hit(), M["biryani"], 0.35); add(pop(), L("B5"), 0.4)
add(crickets(1.3), E("M12") + 0.1, 2.2); add(fanfare(), L("T10") - 0.35, 0.7); add(clap(2.4), L("T10") + 0.2, 0.7)
add(whoosh(), M["gift"] - 0.05, 0.4); add(pop(), M["gift"] + 0.4, 0.5); add(ding(), M["gift"] + 0.42, 0.5); add(pop(), M["gift"] + 1.0, 0.5); add(ding(), M["gift"] + 1.02, 0.6); add(ding(), M["nao"], 0.35); add(clink(), M["nao"] + 0.1, 0.4)
add(soft(), L("B7") - 0.4, 0.6); add(crunch(), L("T11") - 0.45, 0.4); add(soft(), L("T11") + 0.5, 0.5); add(crash(), M["moteo"], 0.9)
add(thunk(), E("T11") + 0.45, 1.0); add(clink(), E("T11") + 0.45, 0.6); add(suck(0.7), E("T11") + 0.6, 0.6); add(hit(), L("M14"), 0.35)
for i in range(4): add(decay(sweep(900, 1500, 0.05), 40), M["bheja"] + 0.2 + i * 0.35, 0.5)
add(sad(), E("M14") + 0.05, 0.4); add(lock(), M["kal"], 0.5)
for i in range(7): add(noise(200, 900, 0.16) * np.sin(np.pi * tt(0.16) / 0.16), M["fan"] - 0.1 + i * 0.16, 0.35)
add(whoosh(), M["bill"], 0.5)
for k in ("M15", "B9", "M16"): add(thunk(), L(k) - 0.06, 1.3); add(stamp(), L(k) - 0.06, 0.7)
add(lock(), M["ghure"], 0.5); add(lock(), M["ghure"] + 0.12, 0.4); add(hit(), M["amiE"], 0.35)
add(whoosh(), L("B11") - 0.3, 0.4); add(whoosh(), M["ja"], 0.5)
wa = L("T13") - 0.5
add(water(L("M18") - wa), wa, 0.35, amb)
add(suck(0.4), L("B12") - 0.4, 0.4); add(clink(), E("M18") + 0.25, 0.6); add(crash(), E("M18") + 0.6, 1.0)
add(ding(), E("M18") + 1.0, 0.5); add(clang(1.0), END - 0.45, 0.3); add(thug(), END - 0.45, 0.4)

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
section(PRE, L("T3") - 0.3, HAPPY, 1.7, "sneak", 1.0)
section(L("T3") - 0.3, E("B4") + 0.1, SNEAK, 2.4, "sneak", 1.0)
section(L("T4") - 0.2, M["thas"] - 0.25, SNEAK, 1.5, "sneak", 1.0)
section(L("T7") - 0.3, M["dhum"] - 0.2, SNEAK, 2.0, "sneak", 1.0)
section(L("M10") - 0.5, M["bell"], HAPPY, 2.0, "sneak", 1.0)
section(M["bell"] + 0.8, E("M12"), SNEAK, 1.7, "sneak", 1.0)
section(L("T10") - 0.2, M["gift"], HAPPY, 1.3, "sneak", 1.1)
section(M["gift"], M["moteo"], WARM, 2.6, "piano", 1.0)
section(L("M14") - 0.3, L("T12") - 0.2, SNEAK, 1.5, "sneak", 1.0)
section(L("T12") - 0.2, L("B11") - 0.3, SNEAK, 2.2, "sneak", 1.0)
section(L("B11") - 0.3, E("M17") + 0.5, HAPPY, 1.5, "sneak", 1.0)
section(E("M17") + 0.5, L("B12") - 0.3, WARM, 2.6, "piano", 0.9)
section(E("M18") + 0.9, END, HAPPY, 1.5, "sneak", 1.2)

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
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/babama/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("T1"), E("T1")), "| whole voice", q(full, L("T2"), E("M18")))
print("slaps", [q(full, M[k], M[k] + 0.25) for k in ("thas", "udum", "dhum")])
print("frames", total, "end", round(END, 2)); print(M)
over = [(l["k"], round(20 * np.log10(np.sqrt(np.mean(bed[int(l["a"] * SR):int(l["b"] * SR)] ** 2)) / np.sqrt(np.mean(voice[int(l["a"] * SR):int(l["b"] * SR)] ** 2))), 1)) for l in lines]
print("bed under each line (dB), loudest first:", [(k, float(d)) for k, d in sorted(over, key=lambda z: -z[1])[:8]])

print("breath", q(full, M["breath"], M["breath"] + 1.9))
