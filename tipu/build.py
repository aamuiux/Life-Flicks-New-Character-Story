# Timing, sound effects, music and mix for "টিপুর রিচার্জ".
# Each character was recorded in one ElevenLabs take (tipu/vo/*.mp3); the lines are cut out of those takes (cut points from
# the ElevenLabs word timings) and laid on one timeline with gaps for the picture-only beats.
# Writes src/videos/tipu/timing.json and public/tipu/mix.wav.
import json, os, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
rng = np.random.default_rng(5)
os.makedirs("public/tipu", exist_ok=True)

# (key, who, take, cut from, cut to, text, silence before)
SEQ = [
    ("title", "narrator", "narrator", 0.10, 4.68, "নম্বর বলার আগেই যার রিচার্জ শেষ! টিপুর রিচার্জ।", 0.1),
    ("h1", "helal", "helal", 0.05, 2.90, "টিপু, পঞ্চাশ টাকা দাও। জিরো ওয়ান সেভেন...", 0.9),
    ("done", "tipu", "tipu", 0.0, 1.00, "হয়ে গেছে ভাই।", 0.05),
    ("h2", "helal", "helal", 2.98, 4.95, "আরে, নম্বর তো শেষই করি নাই!", 0.3),
    ("mukh", "tipu", "tipu", 1.00, 2.73, "আপনার নম্বর তো আমার মুখস্থ।", 0.25),
    ("h3", "helal", "helal", 5.20, 8.16, "আজকে আমারটায় না, তোমার ভাবীরটায় দিতে আসছিলাম।", 0.5),
    ("bhabi", "tipu", "tipu", 2.73, 7.75, "তাইলে ভাবীরটাতেও পঞ্চাশ দিয়া দেই। দুইজনেরটা একসাথে দিলে সংসারে শান্তি থাকে।", 0.35),
    ("k1", "khala", "khala", 0.0, 5.6, "এই টিপু! পরশু পঞ্চাশ টাকা ভরলাম, আজকে দেখি তিন টাকা! তুই নিশ্চয়ই কম দিছস!", 2.4),
    ("t1", "tipu", "tipu2", 0.0, 3.92, "খালা, আপনার নম্বরে গান সেট করা। মাসে তিরিশ টাকা কাটে।", 0.35),
    ("k2", "khala", "khala", 5.66, 8.08, "গান? আমি তো জীবনে শুনি নাই!", 0.25),
    ("t2", "tipu", "tipu2", 3.98, 7.02, "শুনবেন কেমনে? যে ফোন দেয়, সে শোনে।", 0.25),
    ("k3", "khala", "khala", 8.22, 10.72, "তার মানে আমার টাকায় তোর খালু গান শোনে?!", 0.45),
    ("r1", "roni", "roni", 0.06, 4.85, "টিপু ভাই, দশ টাকা দেন। ইমার্জেন্সি। পরীক্ষার সাজেশন নিতে হবে।", 2.6),
    ("raat", "tipu", "tipu", 8.10, 11.46, "রাত বারোটায় সাজেশন? এমবি দিমু, না মিনিট?", 0.4),
    ("r2", "roni", "roni", 5.25, 7.36, "...মিনিট। অনেক কথা বাকি।", 0.5),
    ("p1", "premik", "premik", 0.0, 3.42, "ভাই, আমার প্রেমিকার নাম্বারে পঞ্চাশ টাকা...", 3.4),
    ("ldone", "tipu", "tipu", 0.0, 1.0, "হয়ে গেছে ভাই।", 0.1),
    ("p2", "premik", "premik", 3.54, 5.64, "আরে! নাম্বার তো কই-ই নাই!", 0.5),
    ("p2b", "premik", "premik", 5.64, 7.92, "আমার প্রেমিকার নাম্বার আপনি জানলেন কেমনে?!", 0.05),
    ("haha", "tipu", "tipu2", 7.05, 9.84, "হা হা হা... হা হা হা হা!", 0.9),
    ("one", "narrator", "narrator", 4.76, 10.12, "সবাই টিপুর কাছে আসত টাকা ভরতে। শুধু একজন আসতেন... অন্য কিছু চাইতে।", 1.7),
    ("c1", "chacha", "chacha", 0.30, 6.12, "বাবা, আমার ছেলেটা বিদেশে থাকে। আজকে টাকা লাগবো না...", 1.0),
    ("c1b", "chacha", "chacha", 6.12, 8.28, "ছেলেটারে একটু দেখা যায়?", 0.0),
    ("c1c", "chacha", "chacha", 8.28, 13.07, "তিন বছর দেখি নাই। আমার ফোনে খালি গলা শোনা যায়।", 0.0),
    ("s1", "son", "son", 0.20, 1.00, "আব্বা?", 3.0),
    ("c2", "chacha", "chacha", 13.10, 15.07, "তুই শুকাইয়া গেছস।", 2.2),
    ("s2", "son", "son", 1.90, 4.05, "না আব্বা... ক্যামেরা খারাপ।", 0.6),
    ("twenty", "narrator", "narrator", 10.20, 17.08, "বিশ মিনিট। যে টিপু কারো নম্বর শেষ হওয়া পর্যন্ত অপেক্ষা করত না... সে সেদিন একবারও ঘড়ি দেখেনি।", 2.0),
    ("c6", "chacha", "chacha", 25.25, 26.56, "কত দিমু বাবা?", 1.6),
    ("bal", "tipu", "tipu", 20.30, 26.16, "চাচা, সারাদিন মানুষের ফোনে টাকা ভরি। এই একটা কলে... আমার নিজের ব্যালেন্স বাড়ে।", 0.9),
    ("cta", "narrator", "narrator", 24.85, 26.96, "আজকে বাবা-মাকে একটা ভিডিও কল দিন।", 3.0),
]

def load(name):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"tipu/vo/{name}.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", f"tipu/vo/{name}.wav"], check=True)
    with wave.open(f"tipu/vo/{name}.wav") as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    hp = signal.sosfilt(signal.butter(2, 70, "highpass", fs=SR, output="sos"), x)
    return hp * 0.12 / np.sqrt((hp[np.abs(hp) > 0.02] ** 2).mean())  # every voice at the same speaking level
TAKES = {n: load(n) for n in sorted({s[2] for s in SEQ})}
# "অদ্ভুত" cut out of the title line (user, 2026-12-25). In the take: শেষ ends 2.38, টিপুর 2.75-3.11, অদ্ভুত 3.22-3.70, রিচার্জ 3.70-4.30.
# The two words move so that everything after the title keeps its old time.
def cut_odbhut(x):
    y, n = x.copy(), int(0.012 * SR)
    y[int(2.42 * SR):int(4.68 * SR)] = 0
    for a, b, to in ((2.70, 3.18, 2.87), (3.70, 4.40, 3.35)):
        seg = x[int(a * SR):int(b * SR)].copy()
        seg[:n] *= np.linspace(0, 1, n); seg[-n:] *= np.linspace(1, 0, n)
        i = int(to * SR); y[i:i + len(seg)] += seg
    return y
TAKES["narrator"] = cut_odbhut(TAKES["narrator"])

def phone_eq(x):  # the son through a phone speaker
    return signal.sosfilt(signal.butter(2, [320, 3600], "bandpass", fs=SR, output="sos"), x) * 1.15

clips, lines, t = [], [], 0.0
for key, who, take, a, b, text, gap in SEQ:
    t += gap
    x = TAKES[take][int(a * SR):int(b * SR)].copy()
    n = int(0.02 * SR)
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    if who == "son":
        x = phone_eq(x)
    env = np.convolve(np.abs(x), np.ones(480) / 480, "same")
    on = np.where(env > 0.012)[0]
    s0, s1 = (on[0] / SR, on[-1] / SR) if len(on) else (0, len(x) / SR)
    clips.append((t, x))
    words = text.split()
    size = np.cumsum([0] + [len(w) + 1 for w in words]).astype(float); size /= size[-1]
    ws = [[w, round(t + s0 + size[i] * (s1 - s0), 2), round(t + s0 + size[i + 1] * (s1 - s0), 2)] for i, w in enumerate(words)]
    lines.append({"k": key, "who": who, "a": round(t + s0, 2), "b": round(t + s1, 2), "words": ws})
    t += (b - a)
lines[0]["b"] = 4.24  # the title stays up a moment after the last word
lines[0]["words"][5:] = [["শেষ!", 1.82, 2.38], ["টিপুর", 2.92, 3.29], ["রিচার্জ।", 3.35, 3.95]]
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
def W(k, pre):
    for w in LK[k]["words"]:
        if w[0].startswith(pre):
            return w[1]
    raise KeyError(pre)
END = t + 3.4
total = int(END * FPS)
N = int(END * SR)
voice = np.zeros(N)
for at, x in clips:
    i = int(at * SR); x = x[:N - i]; voice[i:i + len(x)] += x

# big words: (text, start, end, colour, sound, soft). *x* yellow. A dialogue line with a big word shows no bubble.
BIG = [
    ("নম্বর তো আমার\n*মুখস্থ!*", L("mukh"), E("mukh") + 0.3, "white", "stamp", False),
    ("দুইজনেরটা একসাথে =\nসংসারে *শান্তি!*", W("bhabi", "দুইজনেরটা"), E("bhabi") + 0.4, "white", "pop", False),
    ("আমার টাকায়\nখালু *গান শোনে?!*", L("k3"), E("k3") + 0.7, "white", "stamp", False),
    ("রাত বারোটায়\n*সাজেশন?*", L("raat"), E("raat") + 0.2, "white", "hit", False),
    ("নাম্বার জানলেন\n*কেমনে?!*", L("p2b"), E("p2b") + 0.35, "white", "hit", False),
    ("*হা হা হা!*", L("haha"), E("haha") + 0.5, "white", "pop", False),
    ("শুধু একজন আসতেন\n*অন্য কিছু* চাইতে", W("one", "শুধু"), E("one") + 0.4, "white", "soft", True),
    ("ছেলেটারে একটু\n*দেখা যায়?*", L("c1b"), E("c1b") + 0.3, "white", "soft", True),
    ("তুই *শুকাইয়া*\nগেছস", L("c2"), E("c2") + 0.5, "white", "soft", True),
    ("*২০ মিনিট*", L("twenty"), W("twenty", "যে") - 0.05, "white", "soft", True),
    ("একবারও *ঘড়ি*\nদেখেনি", W("twenty", "সে"), E("twenty") + 0.3, "white", "soft", True),
    ("আমার নিজের\n*ব্যালেন্স* বাড়ে", W("bal", "এই"), E("bal") + 0.4, "gold", "magic", True),
    ("বাবা-মাকে একটা\n*ভিডিও কল* দিন", L("cta"), END, "white", "pop", False),
]
BIG = [list(x) for x in BIG]
for l in lines:  # a dialogue line with a big word: the big word starts with the line
    if l["who"] == "narrator":
        continue
    inl = [x for x in BIG if l["a"] - 0.05 <= x[1] <= l["b"]]
    if inl:
        inl[0][1] = min(inl[0][1], l["a"])
big = [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "c": x[3], "soft": x[5]} for x in BIG]

hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.convolve(np.clip(rms[::hop][:total] / level, 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "env": [round(float(x), 2) for x in env]},
          open("src/videos/tipu/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

# ---------- sound effects ----------
def tt(d): return np.arange(int(d * SR)) / SR
def sweep(f0, f1, d):
    t = tt(d); return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def noise(lo, hi, d): return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), rng.standard_normal(int(d * SR)))
def decay(x, k, atk=0.003):
    t = np.arange(len(x)) / SR; return x * np.exp(-t * k) * np.clip(t / atk, 0, 1)
def pop(): return decay(sweep(380, 920, 0.09), 28)
def whoosh(d=0.32): return noise(500, 4500, d) * np.sin(np.pi * tt(d) / d) ** 3 * 0.55
def hit(): return decay(sweep(190, 55, 0.35), 11) + 0.45 * decay(noise(1500, 7000, 0.35), 45)
def stamp(): return decay(sweep(130, 45, 0.45), 8) + 0.7 * decay(noise(200, 2500, 0.45), 30)
def magic():
    out = np.zeros(int(1.2 * SR))
    for j, f in enumerate([1047, 1319, 1568, 2093, 2637]):
        x = decay(np.sin(2 * np.pi * f * tt(0.7)), 7); out[int(j * 0.07 * SR):int(j * 0.07 * SR) + len(x)] += x * 0.4
    return out
def soft(): return decay(np.sin(2 * np.pi * 659 * tt(1.6)) + 0.4 * np.sin(2 * np.pi * 988 * tt(1.6)), 2.5, 0.02) * 0.45
def beep(f): return decay(np.sin(2 * np.pi * f * tt(0.09)) + 0.5 * np.sin(2 * np.pi * f * 1.5 * tt(0.09)), 20) * 0.5
def keypad(at, n, gap=0.075, g=0.3):  # fast keypad taps
    for j in range(n):
        add(beep(rng.choice([697, 770, 852, 941]) * rng.choice([1.0, 1.3])), at + j * gap, g)
def ring(d=1.0):  # a call ringing out: two-tone pulses
    t = tt(d); x = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * 0.3
    return x * ((t % 0.5) < 0.32) * np.clip(t / 0.02, 0, 1)
def connect(): return decay(sweep(660, 1320, 0.18), 6) * 0.5
def sent():  # the "recharge successful" chime
    out = np.zeros(int(0.7 * SR))
    for j, f in enumerate([988, 1319]):
        x = decay(np.sin(2 * np.pi * f * tt(0.5)), 8); out[int(j * 0.1 * SR):int(j * 0.1 * SR) + len(x)] += x * 0.5
    return out
def shutter(d=0.9):  # rolling shutter rattle
    t = tt(d); return noise(300, 3000, d) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))) * np.sin(np.pi * t / d) * 0.8
def step(): return decay(noise(80, 900, 0.12), 40) * 0.9
def tick(): return decay(noise(2500, 7000, 0.03), 120) * 0.8
def crickets(d):
    t = tt(d); x = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * ((t % 0.9) < 0.35)
    return x * 0.12 * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1)
def traffic(d):
    t = tt(d); x = noise(60, 700, d) * 0.5
    for j in range(int(d / 3)):
        at = rng.uniform(0, max(0.1, d - 1))
        h = decay(np.sin(2 * np.pi * 420 * tt(0.4)) + 0.6 * np.sin(2 * np.pi * 530 * tt(0.4)), 3) * 0.3
        i = int(at * SR); x[i:i + len(h)] += h[: len(x) - i]
    return x * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1)
def murmur(d):
    t = tt(d); return noise(250, 2500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.1 * t)) * np.clip(t / 0.6, 0, 1) * np.clip((d - t) / 0.6, 0, 1) * 0.3
def site(d):  # construction noise behind the son: far hammering
    out = noise(80, 1200, d) * 0.15
    for j in range(int(d / 0.9)):
        x = decay(noise(800, 4000, 0.08), 50) * 0.5; i = int((j * 0.9 + rng.uniform(0, 0.3)) * SR); out[i:i + len(x)] += x[: len(out) - i]
    return out
def fan(d): t = tt(d); return noise(80, 400, d) * (0.7 + 0.3 * np.sin(2 * np.pi * 4 * t)) * 0.35 * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1)
def moo():
    t = tt(1.1); f = 140 + 40 * np.sin(np.pi * t / 1.1)
    x = signal.sawtooth(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / 1.1) ** 0.6
    return signal.sosfilt(signal.butter(2, [150, 900], "bandpass", fs=SR, output="sos"), x) * 0.6
def laugh(d=1.2, f=520):
    t = tt(d); x = np.zeros(len(t))
    for k in range(5):
        ff = f * (1 + 0.15 * rng.standard_normal())
        x += np.sin(2 * np.pi * ff * t + 3 * np.sin(2 * np.pi * 5 * t)) * (np.sin(2 * np.pi * (6.5 + k * 0.4) * t + k) > 0.3)
    return signal.sosfilt(signal.butter(2, [300, 2500], "bandpass", fs=SR, output="sos"), x) * np.sin(np.pi * t / d) * 0.2
def birds(d):
    out = np.zeros(int(d * SR))
    for j in range(int(d / 1.6)):
        x = decay(sweep(2800, 4400, 0.08) * np.sin(np.pi * tt(0.08) / 0.08), 10)
        i = int((j * 1.6 + rng.uniform(0, 0.6)) * SR); out[i:i + len(x)] += x[: len(out) - i]
    return out
def piano(m, d=3.0):
    f = 440 * 2 ** ((m - 69) / 12); t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.3 + 0.9 * h)) for h, a in ((1, 1), (2, 0.4), (3, 0.15)))
    return x * np.clip(t / 0.006, 0, 1) * np.clip((d - t) / 0.4, 0, 1)

fx = np.zeros(N); amb = np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = int(at * SR)
    if 0 <= i < N:
        x = x[: N - i]; buf[i:i + len(x)] += x * gain

SOUND = dict(hit=hit, stamp=stamp, magic=magic, soft=soft, pop=pop)
for x in BIG:
    if x[4]:
        add(SOUND[x[4]](), max(x[1], 0), 0.14)
# hook: title hits, fingers flying over a keypad, the sent chime on "শেষ"
add(hit(), 0.0, 0.4); add(whoosh(0.3), 0.0, 0.25)
keypad(0.2, 18, 0.07, 0.22)
add(sent(), W("title", "শেষ"), 0.35)
keep = rng.bit_generator.state  # one more whoosh without changing the random sounds after it
add(stamp(), LK["title"]["words"][-1][1] - 0.05, 0.2); add(whoosh(0.4), 2.5, 0.3)
rng.bit_generator.state = keep
# day shop: street, keypad, chime before "হয়ে গেছে"
night = E("k3") + 0.9
add(traffic(night - E("title")), E("title"), 0.14, amb)
add(whoosh(0.4), E("title") + 0.1, 0.25)
keypad(L("h1") + 0.7, 9, 0.07, 0.25)
add(sent(), L("done") - 0.15, 0.3)
keypad(L("bhabi") + 0.5, 9, 0.07, 0.2); add(sent(), W("bhabi", "দুইজনেরটা") - 0.2, 0.25)
add(laugh(1.2, 600), E("bhabi") + 0.3, 0.3)
# khala: stomping in, a balance beep, the caller tune
add(whoosh(0.4), E("bhabi") + 1.1, 0.2)
for j in range(6):
    add(step(), L("k1") - 1.2 + j * 0.19, 0.28)
add(beep(440), L("t1") - 0.2, 0.25)
for j, m in enumerate([76, 79, 81, 79, 84]):
    add(piano(m, 0.5), W("t1", "গান") + j * 0.16, 0.16)
for j, m in enumerate([79, 81, 84, 81]):
    add(piano(m, 0.5), E("k3") + 0.05 + j * 0.15, 0.16)
# night: shutter, crickets, two pairs of feet; the book; then someone tiptoes in
add(whoosh(0.5), night, 0.2)
add(shutter(1.0), night + 0.2, 0.35)
add(crickets(L("one") - 1.0 - night), night, 0.5, amb)
for j in range(6):
    add(step(), L("r1") - 1.4 + j * 0.2, 0.25)
add(pop(), E("r2") + 0.3, 0.3); add(whoosh(0.3), E("r2") + 0.25, 0.15)
add(whoosh(0.3), E("r2") + 2.3, 0.15)
for j in range(4):
    add(step(), L("p1") - 0.9 + j * 0.23, 0.16)
add(sent(), L("ldone") - 0.15, 0.3)
add(whoosh(0.3), L("haha") - 0.2, 0.2)
# day again: chacha comes, slow steps; the paper unfolds; the call rings out and connects
add(traffic(L("s1") - L("one") + 0.5), L("one") - 1.5, 0.13, amb)
for j in range(4):
    add(step(), L("c1") - 1.7 + j * 0.42, 0.2)
add(whoosh(0.25), L("c1") - 0.2, 0.15)
keypad(E("c1c") + 0.4, 10, 0.09, 0.2)
add(ring(1.4), E("c1c") + 1.4, 0.18)
add(connect(), L("s1") - 0.35, 0.3)
add(site(L("twenty") - L("s1") + 2), L("s1") - 0.3, 0.25, amb)
add(murmur(L("twenty") - E("s2") + 1.5), E("s2"), 0.5, amb)
for j in range(8):
    add(tick(), E("s2") + 0.3 + j * 0.45, 0.18)
# the end: how much do I pay?
add(whoosh(0.4), L("c6") - 0.6, 0.2)
add(traffic(END - L("c6") + 0.6), L("c6") - 0.6, 0.1, amb)
add(whoosh(0.5), L("cta") - 0.5, 0.2)
for k in ("h1", "r1", "one", "s1", "twenty"):
    add(whoosh(), L(k) - 0.6, 0.12)

# ---------- music ----------
def pad(m, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * r * t + rng.uniform(0, 6)) for r in (0.996, 1.0, 1.004)) / 3
    return x * np.clip(t / 1.2, 0, 1) * np.clip((d - t) / 1.4, 0, 1)
music = np.zeros(N)
def section(a, b, chords, gain=1.0, bar=2.6, bounce=False):
    seg = np.zeros(int((b - a + 7) * SR)); n = 0
    while n * bar < b - a:
        c = chords[n % len(chords)]
        for j, m in enumerate(c):
            x = pad(m, bar + 1.2) * (0.1 if j == 0 else 0.07); i = int(n * bar * SR); seg[i:i + len(x)] += x
        pat = [1, 3, 2, 3, 1, 3, 2, 3] if bounce else [1, 2, 3, 2]
        for q, k in enumerate(pat):
            x = piano(c[k] + 12, 1.2 if bounce else 3.0) * (0.07 if q % 4 == 0 else 0.05)
            i = int((n * bar + q * bar / len(pat)) * SR); seg[i:i + len(x)] += x
        n += 1
    t = np.arange(len(seg)) / SR
    seg *= np.clip(t / 0.8, 0, 1) * np.clip((b - a - t) / 1.2, 0, 1)
    i = int(a * SR); seg = seg[: N - i]; music[i:i + len(seg)] += seg * gain
MAJOR = [[36, 55, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [36, 55, 60, 64]]
MINOR = [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 55, 59, 64]]
section(E("title") + 0.2, L("one") - 1.0, MAJOR, 0.8, bar=2.0, bounce=True)
section(L("one") - 1.0, L("c6") - 0.5, MINOR, 0.7)
section(L("c6") - 0.5, END, MAJOR, 0.8)
add(piano(64, 4.0) * 0.5 + piano(71, 4.0) * 0.3, L("s1") - 0.4, 0.2, music)

speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
tline = np.arange(N) / SR
fade = np.clip(tline / 0.05, 0, 1) * np.clip((END - tline) / 1.0, 0, 1)
mix = voice + (music * 0.36 * (1 - 0.6 * duck) + amb * 0.75 * (1 - 0.65 * duck)) * fade + fx * 0.48 * (1 - 0.7 * duck)
bed = mix - voice
win = SR // 2
vr = np.sqrt(np.mean(voice[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
br = np.sqrt(np.mean(bed[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
loud = [(round(i * 0.5, 1), round(20 * np.log10(br[i] / vr[i]), 1)) for i in range(len(vr)) if vr[i] > 0.04 and br[i] / vr[i] > 0.32]
print("bed within 10 dB of the voice at:", loud)
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("tipu/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "tipu/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/tipu/mix.wav"], check=True)
print("frames", total, "end", round(END, 2))
for l in lines:
    print(l["k"], l["a"], l["b"])
