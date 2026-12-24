# Timing, sound effects, music and mix for "গফুর মিয়ার অদ্ভুত এক টাকা".
# Run after assemble_vo.py, from the repo root:  python story/gofur_ek_taka/build.py
# Writes src/videos/gofur/timing.json and public/gofur/mix.wav.
import json, os, subprocess
from pathlib import Path
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
HERE = Path(__file__).parent
rng = np.random.default_rng(7)
os.makedirs("public/gofur", exist_ok=True)
clip = json.load(open(HERE / "lines.json"))
PRE = 1.75                     # the reel opens on three suspense hits; the voice starts after them
HITS = [0.0, 0.45, 0.95]       # thug, thug, DUNG (the title lands word by word on these)
for c in clip.values(): c["at"] += PRE
WHO = {"P": "palash", "G": "gofur", "H": "haru"}
TEXT = {"G3": "তোর বেতন থেইকা কাটলাম।", "G4": "উঠানে কাদা।"}  # only the lines shown in a bubble
lines = []
for k, c in clip.items():
    a, b = c["at"] + 0.04, c["at"] + c["dur"] - 0.1
    words = TEXT.get(k, "").split()
    size = np.cumsum([0] + [len(w) + 1 for w in words]).astype(float); size /= size[-1] or 1
    lines.append({"k": k, "who": WHO[k[0]], "a": round(a, 2), "b": round(b, 2),
                  "words": [[w, round(a + size[i] * (b - a), 2), round(a + size[i + 1] * (b - a), 2)] for i, w in enumerate(words)]})
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
# story beats: (line, start of the word in the ElevenLabs take)
MARK = {k: round(clip[l]["at"] + s - clip[l]["src"], 2) for k, (l, s) in {
    "kipta": ("P2", 6.0), "sesh": ("P3", 11.2), "tala": ("G2", 2.88), "tobu": ("G2", 3.92), "chor500": ("P4", 14.72), "aslen": ("P5", 1.6), "digri": ("P5", 3.2), "hashi": ("P5", 5.04),
    "maap": ("H1", 1.84), "bhore": ("P6", 20.64), "jera": ("P7", 24.32), "othocho": ("P8", 27.48), "sada": ("P9", 30.4),
    "master": ("P9", 32.773), "koiya": ("P9", 34.293), "mathar": ("P10", 37.253), "thik": ("P10", 39.44), "rakh": ("P10", 40.52),
    "gofur": ("P10", 41.6), "sedin": ("G5", 12.48), "tarpor": ("P11", 45.573), "amar3": ("P11", 47.76), "ferot": ("P11", 49.2),
    "porodin": ("P12", 52.933), "kom": ("P12", 54.56), "aij": ("P13", 56.72),
}.items()}
M = MARK
END = E("P13") + 3.4
total, N = int(END * FPS), int(END * SR)

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(HERE / "vo_full.wav"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
v = np.frombuffer(raw, np.float32).astype(np.float64)[:N]
p0 = int(PRE * SR); v = v[:N - p0]; voice = np.zeros(N); voice[p0:p0 + len(v)] = v * 1.2
for k, db in {"G5": 5.0, "P13": 3.5}.items():  # two lines were spoken much lower than the rest
    i, j = int(clip[k]["at"] * SR), int((clip[k]["at"] + clip[k]["dur"]) * SR)
    voice[i:j] *= 10 ** (db / 20)

# (text, start, end, colour, sound, soft). *x* is yellow. A line with a big word shows no bubble.
BIG = [
    ("*খুচরা নাই!*", L("G1"), E("G1") + 0.35, "white", "hit", False),
    ("*এক টাকা* কম!", M["tobu"], E("G2") + 0.3, "white", "stamp", False),
    ("*ডিগ্রি ছাড়া*\nবিজ্ঞানী!", M["digri"], E("P5") + 0.25, "white", "hit", False),
    ("পায়ের *মাপ* আছে!", M["maap"], E("H1") + 0.3, "white", "hit", False),
    ("সেদিন আছিল,\n*দেই নাই*", M["sedin"], E("G5") + 0.7, "gold", None, True),
]
hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
env = np.convolve(np.clip(rms[::hop][:total] / np.percentile(rms[rms > 0.01], 90), 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "mark": MARK, "hits": HITS, "big": [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "c": x[3], "soft": x[5]} for x in BIG],
           "env": [round(float(x), 2) for x in env]}, open("src/videos/gofur/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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

fx, amb = np.zeros(N), np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = max(int(at * SR), 0)
    if i < N: x = x[:N - i]; buf[i:i + len(x)] += x * gain
SND = dict(hit=hit, stamp=stamp)
for x in BIG:
    if x[4]: add(SND[x[4]](), x[1], 0.16)
# hook: lock, lid, one coin
sting = np.zeros(N)
add(thug(), HITS[0], 0.5, sting); add(thug(), HITS[1], 0.62, sting); add(suck(), HITS[2] - 0.37, 0.5, sting); add(dung(), HITS[2], 0.62, sting)
for i in HITS: add(lock(), i + 0.04, 0.3)
add(creak(), PRE - 0.05, 0.4); add(coin(), PRE + 1.95, 0.5); add(whoosh(), E("P1") + 0.3, 0.3)
add(birds(E("P3") + 0.3 - E("P1")), E("P1") + 0.3, 0.35, amb)
add(crunch(), E("P1") + 0.35, 0.4); add(coin(), M["kipta"] + 0.3, 0.2)
add(whoosh(), L("P3") - 0.35, 0.2); add(soft(), M["sesh"] + 0.9, 0.25)
# dawn
add(rooster(), L("G2") - 0.95, 0.6); add(coin(), E("P4") + 0.0, 0.2); add(pop(), L("G3") - 0.1, 0.3); add(coin(), L("G2") + 0.5, 0.2); add(lock(), M["tala"] + 0.15, 0.5)
for i in range(3): add(coin(), L("P5") - 0.1 + i * 0.42, 0.3)
for i in range(3): add(step(), M["aslen"] - 0.2 + i * 0.28, 0.4)
add(whoosh(0.4), L("H1") - 0.1, 0.25)
add(crickets(M["bhore"] - L("P6") + 0.3), L("P6") - 0.4, 0.6, amb)
for i in range(4): add(sprinkle(), L("P6") - 0.1 + i * 0.33, 0.4)
for i in range(7): add(step(), M["bhore"] + 0.15 + i * 0.16, 0.35)
add(coin(), E("P6") + 0.15, 0.35)
add(whoosh(0.4), L("P7") - 0.15, 0.25)
for i in range(9): add(tick(), M["jera"] + i * 0.17, 0.5)
add(water(E("G4") - M["othocho"] + 0.3), M["othocho"] - 0.1, 0.22)
# the night walk
na = E("G4") + 0.35; nb = E("G5") + 1.1
add(crickets(nb - na), na, 0.6, amb); add(wind(nb - na), na, 0.35, amb); add(owl(), na + 0.15, 0.5)
for i in range(6): add(step(), M["sada"] + 0.1 + i * 0.4, 0.35)
add(pop(), M["koiya"] + 0.2, 0.35)
for i in range(3): add(coin(), M["mathar"] + 0.35 + i * 0.3, 0.13)
add(heart(), E("P9") + 0.25, 0.4); add(heart(), E("P9") + 0.9, 0.3); add(coin(), M["rakh"] + 0.6, 0.4)
add(stamp(), M["gofur"], 0.3)
# morning after
add(birds(M["porodin"] - nb), nb, 0.3, amb)
for i in range(4): add(rub(), M["tarpor"] + 0.35 + i * 0.32, 0.4)
add(pop(), M["amar3"], 0.3)
add(engine(M["porodin"] - L("P12") + 0.5), L("P12") - 0.4, 0.3, amb); add(horn(), L("P12") - 0.45, 0.5)
add(rooster(), M["porodin"] - 0.1, 0.12)
for i in range(4): add(coin(), M["porodin"] + 0.4 + i * 0.24, 0.16)
add(stamp(), E("P12") + 0.05, 0.5); add(crunch(), E("P12") + 0.3, 0.3)
za = L("P13") - 0.4
add(crickets(END - za), za, 0.6, amb); add(wind(END - za), za, 0.4, amb); add(coin(), M["aij"] - 0.35, 0.35)
add(hit(), E("P13") + 0.15, 0.5); add(owl(), E("P13") + 0.9, 0.5); add(lock(), END - 0.45, 0.5)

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
MINOR = [[45, 57, 60, 64], [41, 57, 60, 65], [36, 55, 60, 64], [43, 55, 59, 62]]
section(PRE, L("P3") - 0.4, SNEAK, 2.0, "sneak", 1.0)
section(L("P3") - 0.4, L("G2") - 0.9, MINOR, 2.4, "piano", 0.8)
section(L("G2") - 0.9, na, SNEAK, 2.0, "sneak", 1.0)
section(na, M["gofur"], [[33, 45, 52, 57], [32, 44, 51, 56]], 3.0, "pad", 1.0)
section(M["gofur"] + 0.7, M["amar3"] - 0.1, MINOR, 2.8, "piano", 1.0)
section(M["amar3"] - 0.1, E("P12"), SNEAK, 2.0, "sneak", 1.0)
section(za, END, SNEAK, 2.4, "sneak", 1.0)

speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
fade = np.clip((END - np.arange(N) / SR) / 0.25, 0, 1)
bed = (music * 0.36 * (1 - 0.68 * duck) + amb * 0.6 * (1 - 0.72 * duck)) * fade + fx * 0.45 * (1 - 0.8 * duck)
win = SR // 2
r = lambda x: np.sqrt(np.mean(x[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
vr, br = r(voice), r(bed)
print("bed within 10 dB of the voice at:", [(round(i * 0.5, 1), round(20 * np.log10(br[i] / vr[i]), 1)) for i in range(len(vr)) if vr[i] > 0.04 and br[i] / vr[i] > 0.32])
mix = voice + bed; mix /= max(1.0, np.abs(mix).max() / 0.97)
# Level everything after the opening on its own, then lay the hits on top: loud hits inside loudnorm pull the first line down.
out = subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-f", "f32le", "-"], input=mix[p0:].astype(np.float32).tobytes(), capture_output=True, check=True).stdout
full = np.zeros(N); full[:p0] = mix[:p0] * 1.5; o = np.frombuffer(out, np.float32)[:N - p0]; full[p0:p0 + len(o)] = o
full += sting * 0.95 * (1 - 0.88 * duck)
full = np.where(np.abs(full) > 0.7, np.sign(full) * (0.7 + 0.14 * np.tanh((np.abs(full) - 0.7) / 0.14)), full)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ac", "2", "-c:a", "pcm_s16le", "public/gofur/mix.wav"], input=full.astype(np.float32).tobytes(), check=True)
q = lambda x, a, b: round(20 * np.log10(np.sqrt(np.mean(x[int(a * SR):int(b * SR)] ** 2)) + 1e-9), 1)
print("hits", [q(full, h, h + 0.4) for h in HITS], "| first line", q(full, L("P1"), E("P1")), "| hit tail under it", q(sting * 0.95 * (1 - 0.88 * duck), L("P1"), L("P1") + 0.5), q(full, L("P1"), L("P1") + 0.5), "| whole voice", q(full, L("P2"), E("P12")))
print("frames", total, "end", round(END, 2)); print(MARK)
