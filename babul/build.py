# Timing, sound effects, music and mix for "নুরু মামার অদ্ভুত ভুল".
# Lines are cut from the one-take-per-character ElevenLabs recordings in babul/vo (cut points from the word timings)
# and laid on one timeline with the scene pauses of the approved voiceover.
# Writes src/videos/nuru/timing.json and public/nuru/mix.wav.  Run from the repo root.
import json, os, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
rng = np.random.default_rng(7)
os.makedirs("public/nuru", exist_ok=True)
os.makedirs("src/videos/nuru", exist_ok=True)

# (key, who, take, cut from, cut to, text, silence before)
SEQ = [
    ("B1", "nuru", "nuru", 0.13, 1.92, "ভুলে দুই কাপ বানাই ফেলছি।", 0.3),
    ("V1", "narrator", "narrator2", 0.0, 7.28, "টানা সাতচল্লিশ দিন ধরে নুরু মামা একই ভুল করছেন। আর ছেলেটা জানেই না... এটা ভুল না।", 0.8),
    ("V2", "narrator", "narrator2", 7.7, 11.92, "নুরু মামার টংয়ে প্রতিদিন বিকেল পাঁচটায় একটা সংসদ বসে।", 1.0),
    ("R1", "rashid", "rashid", 0.0, 3.60, "আমেরিকা যদি এই কাজটা করত, সব সমস্যা সমাধান!", 0.35),
    ("N1", "roni", "roni", 0.0, 2.16, "চাচা, আমেরিকারে বলবে কে?", 0.35),
    ("R2", "rashid", "rashid", 3.68, 5.24, "আমার ভাতিজা ওইখানে থাকে।", 0.35),
    ("B2", "nuru", "nuru", 2.0, 6.8, "মাননীয় সদস্যরা, বিশ্ব সমস্যা পরে। আগে কালকের চায়ের বিলটা পাস করেন।", 0.35),
    ("B3", "nuru", "nuru", 6.84, 10.24, "চাচা, ভুলে দুই কাপ বানাই ফেলছি। একটা আপনি নেন।", 1.3),
    ("R3", "rashid", "rashid", 5.44, 7.60, "তোর ভুল মানেই বাড়তি বিল!", 0.35),
    ("R4", "rashid", "rashid", 7.92, 9.52, "আরেকটা বিস্কুট দাও।", 1.8),
    ("B4", "nuru", "nuru", 10.28, 15.44, "চাচা, তিরিশ বছরে আপনার কাপে যত বিস্কুট ডুবছে, তা দিয়া একটা ফ্যাক্টরি হইত!", 0.35),
    ("R5", "rashid", "rashid", 9.84, 11.84, "সজীব, আজকে ইন্টারভিউ নাই?", 1.0),
    ("S1", "sajib", "sajib", 0.0, 2.0, "না চাচা, আজকে নাই।", 0.35),
    ("V3", "narrator", "narrator", 11.52, 15.84, "সজীব। মাস্টার্স পাশ। চার বছর ধরে চাকরি খুঁজছে।", 0.35),
    ("B5", "nuru", "nuru", 15.52, 17.12, "সজীব, চা দিমু?", 0.35),
    ("S2", "sajib", "sajib2", 0.0, 2.2, "না মামা, শুধু একটু পানি।", 0.35),
    ("S3", "sajib", "sajib", 4.075, 10.0, "হ্যাঁ মা... হ্যাঁ, আজকেও ইন্টারভিউ দিছি, ভালো হইছে। দুপুরে ভাত খাইছি। তুমি চিন্তা কইরো না।", 1.4),
    ("B6", "nuru", "nuru", 17.2, 21.84, "ভুলে দুই কাপ বানাই ফেলছি, রুটিটাও ভুলে বেশি আনছি। না খাইলে নষ্ট হবে।", 2.0),
    ("R6", "rashid", "rashid", 11.92, 14.64, "আমার ভুলে বিল হয়, আর ওর ভুলে হয় না?", 0.5),
    ("V4", "narrator", "narrator2", 11.94, 15.68, "তারপর থেকে নুরু মামা প্রতিদিন ভুল করতে লাগলেন।", 1.6),
    ("V5", "narrator", "narrator", 19.32, 28.08, "আর প্রতি রাতে দোকান বন্ধের পর, কাস্টমারদের ফেলে যাওয়া পত্রিকা থেকে চাকরির বিজ্ঞাপন কেটে বাকির খাতার শেষ পাতায় সাঁটতে লাগলেন।", 0.6),
    ("S4", "sajib", "sajib2", 2.5, 11.2, "মামা, আর পারতেছি না। কালকে বাড়ি চলে যাব। আব্বা জমি বেইচা পড়াইছে... চার বছরে একটা টাকাও পাঠাইতে পারি নাই।", 2.2),
    ("B7", "nuru", "nuru", 21.92, 23.84, "জানোস, আমিও বি এ পাশ।", 0.9),
    ("S5", "sajib", "sajib", 17.921, 18.732, "আপনি?!", 0.35),
    ("B8", "nuru", "nuru", 23.92, 34.43, "নব্বই সালে ঢাকায় আসছিলাম, অফিসার হব বইলা। তিন বছর ঘুরছি। তারপর একদিন এই কেটলিটা কিনলাম। আমি হারি নাই, রাস্তা বদলাইছি। কিন্তু তুই এখনই রাস্তা বদলাইস না।", 0.45),
    ("B9", "nuru", "nuru", 34.45, 38.04, "এইটা তোর সাবজেক্টের। কালকে শেষ দিন। বাড়ি পরশু যাইস।", 0.9),
    ("S6", "sajib", "sajib", 18.801, 22.028, "আজকে সংসদের সবার চায়ের বিল আমার। প্রথম বেতন!", 2.2),
    ("R7", "rashid", "rashid", 14.72, 18.24, "এই প্রথম এই সংসদে কোনো বিল পাস হইল!", 0.35),
    ("S7", "sajib", "sajib2", 11.22, 14.08, "মামা, খাতাটা দেন। আমার বাকি কত?", 1.0),
    ("B10", "nuru", "nuru", 38.08, 40.92, "তোর নামে কিছু লেখা নাই। ভুলের তো বিল হয় না।", 1.4),
    ("S8", "sajib", "sajib", 24.321, 25.76, "আজকেও ভুলে দুই কাপ?", 0.6),
    ("B11", "nuru", "nuru", 40.96, 45.92, "না। আজকে ইচ্ছা কইরা। এতদিন তোরে চা খাওয়াইছি, একদিনও পাশে বইসা খাই নাই।", 0.35),
    ("V6", "narrator", "narrator", 28.10, 37.84, "ক্যাফেতে বসতে টাকা লাগে। টংয়ে বসতে লাগে শুধু একটু জায়গা। আর কখনো কখনো, সেই জায়গাতেই একজন মানুষ ভেঙে না পড়ে টিকে যায়।", 1.8),
    ("V7", "narrator", "narrator", 37.92, 43.84, "ভিডিওটা সেই বন্ধুকে পাঠান, যে এখনো চাকরি খুঁজছে। তাকে জানান, সে একা না।", 0.6),
]

def load(name):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"babul/vo/{name}.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", f"babul/vo/{name}_48.wav"], check=True)
    with wave.open(f"babul/vo/{name}_48.wav") as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    hp = signal.sosfilt(signal.butter(2, 70, "highpass", fs=SR, output="sos"), x)
    return hp * 0.12 / np.sqrt((hp[np.abs(hp) > 0.02] ** 2).mean())  # every voice at the same speaking level
TAKES = {n: load(n) for n in sorted({s[2] for s in SEQ})}

clips, lines, t = [], [], 0.0
for key, who, take, a, b, text, gap in SEQ:
    t += gap
    x = TAKES[take][int(a * SR):int(b * SR)].copy()
    n = int(0.012 * SR)
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    env = np.convolve(np.abs(x), np.ones(480) / 480, "same")
    on = np.where(env > 0.012)[0]
    s0, s1 = (on[0] / SR, on[-1] / SR) if len(on) else (0, len(x) / SR)
    clips.append((t, x))
    words = text.split()
    size = np.cumsum([0] + [len(w) + 1 for w in words]).astype(float); size /= size[-1]
    ws = [[w, round(t + s0 + size[i] * (s1 - s0), 2), round(t + s0 + size[i + 1] * (s1 - s0), 2)] for i, w in enumerate(words)]
    lines.append({"k": key, "who": who, "a": round(t + s0, 2), "b": round(t + s1, 2), "words": ws})
    t += (b - a)
LK = {l["k"]: l for l in lines}
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
def W(k, pre):
    for w in LK[k]["words"]:
        if w[0].startswith(pre):
            return w[1]
    raise KeyError(pre)
END = t + 3.6
total = int(END * FPS)
N = int(END * SR)
voice = np.zeros(N)
for at, x in clips:
    i = int(at * SR); x = x[:N - i]; voice[i:i + len(x)] += x

# big words: (text, start, end, colour, sound, soft). *x* yellow. A dialogue line with a big word shows no bubble.
BIG = [
    ("এটা *ভুল না!*", W("V1", "এটা"), E("V1") + 0.6, "white", "stamp", False),
    ("আগে চায়ের\n*বিলটা পাস* করেন", W("B2", "আগে"), E("B2") + 0.3, "white", "hit", False),
    ("বিস্কুট দিয়া একটা\n*ফ্যাক্টরি* হইত!", W("B4", "তা"), E("B4") + 0.5, "white", "pop", False),
    ("চার বছর ধরে\n*চাকরি খুঁজছে*", W("V3", "চার"), E("V3") + 0.4, "white", "soft", True),
    ("আমিও\n*বি এ পাশ*", L("B7"), E("B7") + 0.2, "white", "soft", True),
    ("হারি নাই,\n*রাস্তা বদলাইছি*", W("B8", "আমি"), W("B8", "কিন্তু") - 0.05, "white", "soft", True),
    ("*প্রথম বেতন!*", W("S6", "প্রথম"), E("S6") + 0.4, "white", "magic", False),
    ("ভুলের তো\n*বিল হয় না*", W("B10", "ভুলের"), E("B10") + 0.5, "gold", "soft", True),
    ("আজকে\n*ইচ্ছা কইরা*", W("B11", "আজকে"), W("B11", "এতদিন") - 0.05, "white", "soft", True),
    ("টংয়ে লাগে শুধু\nএকটু *জায়গা*", W("V6", "টংয়ে"), W("V6", "আর") - 0.1, "white", "soft", True),
    ("সে *একা না*", W("V7", "তাকে"), END, "white", "pop", False),
]
BIG = [list(x) for x in BIG]
big = [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "c": x[3], "soft": x[5]} for x in BIG]

# red rubber-stamp counter "ভুল নং …" (number, at)
STAMPS = [
    ("৪৭", E("B1") + 0.15),
    ("১", E("B6") + 0.2),
    ("৫", L("V4") - 0.1), ("১৮", L("V4") + 0.9), ("৩২", L("V4") + 1.9), ("৪৬", L("V4") + 2.9),
]
stamps = [{"n": n, "at": round(a, 2)} for n, a in STAMPS]

hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.convolve(np.clip(rms[::hop][:total] / level, 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "stamps": stamps, "env": [round(float(x), 2) for x in env]},
          open("src/videos/nuru/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
def pour(d=1.2):  # tea pouring: a bright gurgle
    t = tt(d); x = noise(900, 5000, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t + 3 * np.sin(2 * np.pi * 3 * t)))
    return x * np.clip(t / 0.08, 0, 1) * np.clip((d - t) / 0.15, 0, 1) * 0.5
def clink(): return decay(np.sin(2 * np.pi * 2600 * tt(0.4)) + 0.6 * np.sin(2 * np.pi * 3900 * tt(0.4)), 14) * 0.4
def plop(): return decay(sweep(900, 250, 0.25), 14) * 0.8 + 0.3 * decay(noise(300, 2000, 0.25), 20)
def snip(): return decay(noise(2500, 8000, 0.06), 70) + decay(noise(2000, 6000, 0.06), 80) * 0.6
def ring(d=1.0):
    t = tt(d); x = np.sin(2 * np.pi * 880 * t) * (np.sin(2 * np.pi * 12 * t) > 0) * ((t % 0.6) < 0.4) * 0.35
    return x * np.clip(t / 0.02, 0, 1)
def thunder(d=2.2): t = tt(d); return noise(30, 400, d) * np.exp(-t * 1.6) * np.clip(t / 0.05, 0, 1) * 1.4
def rain(d): t = tt(d); return noise(800, 9000, d) * 0.22 * np.clip(t / 1.0, 0, 1) * np.clip((d - t) / 1.0, 0, 1)
def crickets(d):
    t = tt(d); x = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 30 * t) > 0.2) * ((t % 0.9) < 0.35)
    return x * 0.12 * np.clip(t / 0.3, 0, 1) * np.clip((d - t) / 0.3, 0, 1)
def traffic(d):
    t = tt(d); x = noise(60, 700, d) * 0.5
    for j in range(int(d / 3)):
        at = rng.uniform(0, max(0.1, d - 1))
        h = decay(np.sin(2 * np.pi * 420 * tt(0.4)) + 0.6 * np.sin(2 * np.pi * 530 * tt(0.4)), 3) * 0.3
        i = int(at * SR); x[i:i + len(h)] += h[: len(x) - i]
    return x * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1)
def laugh(d=1.2, f=520):
    t = tt(d); x = np.zeros(len(t))
    for k in range(5):
        ff = f * (1 + 0.15 * rng.standard_normal())
        x += np.sin(2 * np.pi * ff * t + 3 * np.sin(2 * np.pi * 5 * t)) * (np.sin(2 * np.pi * (6.5 + k * 0.4) * t + k) > 0.3)
    return signal.sosfilt(signal.butter(2, [300, 2500], "bandpass", fs=SR, output="sos"), x) * np.sin(np.pi * t / d) * 0.2
def shutter(d=0.9):
    t = tt(d); return noise(300, 3000, d) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 28 * t))) * np.sin(np.pi * t / d) * 0.8
def page(): return noise(1500, 7000, 0.25) * np.sin(np.pi * tt(0.25) / 0.25) ** 2 * 0.5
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
for s in STAMPS:
    add(stamp(), s[1], 0.32)
# hook: title hit, tea poured into two cups, a cup slid across
add(hit(), 0.0, 0.4); add(whoosh(0.3), 0.0, 0.25)
add(pour(1.3), 0.05, 0.35); add(clink(), 1.45, 0.3)
# scene 1: the parliament, street and kettle
day1_end = L("R5") - 0.4
add(traffic(L("S3") - L("V2") + 1.5), L("V2") - 1.0, 0.12, amb)
add(whoosh(0.4), L("V2") - 0.7, 0.2)
add(clink(), E("B2") + 0.05, 0.2)
add(crickets(1.1), E("B2") + 0.15, 0.6)          # everyone goes quiet
add(pour(1.0), L("B3") + 0.2, 0.25); add(clink(), W("B3", "একটা"), 0.25)
add(plop(), E("R3") + 0.75, 0.5)                  # the biscuit sinks, slow motion
add(laugh(1.2, 600), E("B4") + 0.2, 0.25)
# scene 2: the boy in the corner, the call from mother
add(ring(1.0), E("S2") + 0.15, 0.3)
add(pour(1.3), E("S3") + 0.1, 0.3)                # the cup overflows while he listens
# scene 3: next day, mistake no. 1, montage
add(whoosh(0.4), E("S3") + 1.3, 0.2)
add(clink(), W("B6", "রুটিটাও"), 0.25)
add(laugh(0.9, 560), E("R6") + 0.2, 0.15)
for i in range(4):
    add(whoosh(0.25), L("V4") - 0.2 + i * 1.0, 0.15)
# night: shutter, scissors and paste
add(shutter(1.0), L("V5") - 0.3, 0.3)
add(crickets(E("V5") - L("V5") + 0.5), L("V5"), 0.5, amb)
for j in range(6):
    add(snip(), L("V5") + 1.0 + j * 0.28, 0.35)
add(page(), W("V5", "বাকির") - 0.2, 0.3)
# rainy night
rain_a = E("V5") + 0.5
add(rain(E("B9") + 0.8 - rain_a), rain_a, 0.2, amb)
add(thunder(), rain_a + 0.2, 0.35)
add(page(), E("B8") + 0.1, 0.35)
# a month later
add(whoosh(0.5), E("B9") + 0.9, 0.2)
add(traffic(END - E("B9") - 1.0), E("B9") + 1.0, 0.1, amb)
add(laugh(1.6, 600), E("R7") - 0.3, 0.35); add(laugh(1.4, 470), E("R7") - 0.2, 0.25)
add(page(), E("S7") + 0.3, 0.35)
add(pour(1.2), L("S8") - 0.1, 0.25)
add(plop(), E("B11") + 0.9, 0.45)                 # chacha's biscuit, once more
add(whoosh(0.5), L("V7") - 0.5, 0.2)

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
section(0.2, L("R5") - 0.3, MAJOR, 0.8, bar=2.0, bounce=True)
section(L("R5") - 0.3, L("B6") - 0.6, MINOR, 0.6)
section(L("B6") - 0.6, E("V5") + 0.4, MAJOR, 0.6)
section(E("V5") + 0.4, E("B9") + 0.8, MINOR, 0.65)
section(E("B9") + 0.8, END, MAJOR, 0.8)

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
with wave.open("babul/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "babul/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/nuru/mix.wav"], check=True)
print("frames", total, "end", round(END, 2))
for l in lines:
    print(l["k"], l["a"], l["b"])
