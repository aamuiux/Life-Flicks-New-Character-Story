# Word timing, lip-sync envelope, music, sound effects and final mix for "দর্জি মামার অদ্ভুত ডেলিভারি".
# Writes src/videos/dorji/timing.json and public/dorji/mix.wav
import json, os, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
OUT = 150.0  # Mama's outro to camera (dorji/outro.mp3, 7.76 s) starts here
END = OUT + 10.6  # outro, his laugh, and the fade to black
rng = np.random.default_rng(9)
os.makedirs("public/dorji", exist_ok=True)
os.makedirs("src/videos/dorji", exist_ok=True)

exec(open("dorji/lines_tail.py", encoding="utf-8").read())  # MID and END_LINES, timed from the second speech-to-text pass

# who, start, end, text  (times from a local speech-to-text pass over the voiceover)
LINES = [
    ("torun", 0.00, 1.92, "মামা! পকেটের তলা কই?!"),
    ("mama", 2.14, 4.66, "তলা নাই বইলাই তো পকেট এত গভীর!"),
    ("torun", 4.72, 6.06, "এখন মোবাইল রাখমু কই?"),
    ("mama", 6.36, 9.52, "তাইলে তো সমস্যাই! কাল আইসেন, তলা লাগায় দিমু।"),
    ("torun", 9.56, 10.68, "কাল তো ঈদ!"),
    ("mama", 11.00, 12.68, "তাইলে ঈদের পরের কাল আইসেন!"),
    ("cust1", 12.74, 17.06, "মামা! ঈদের আগের দিন দেওয়ার কথা, আজ চাঁদরাত! আমার কাপড় কই?"),
    ("mama", 17.20, 19.82, "প্রায় রেডি ভাই! শুধু শেষ সেলাইটা বাকি।"),
    ("cust1", 19.86, 25.70, "তিন দিন ধইরা শুনতেছি শেষ সেলাই বাকি! আর আপনার চোখ লাল কেন? রাতে ঘুমান না?"),
    ("mama", 26.62, 29.16, "ঘুমাইলে সেলাই করমু কখন? কাল আইসেন!"),
    ("cust1", 29.86, 32.30, "আবার কাল! কাল তো ঈদ!"),
    ("narrator", 32.40, 35.96, "কথা শেষ হতে না হতেই আরেকজন কাস্টমার বলে উঠল—"),
    ("cust2", 36.00, 39.04, "মামা, আমার পাঞ্জাবির গলা এত বড় কেন?"),
    ("mama", 39.14, 42.50, "ঈদের দিন বেশি খাইবেন, গলা বড় না রাখলে আরাম পাইবেন?"),
    ("cust2", 42.56, 44.30, "আর হাতা এত ছোট কেন?"),
    ("mama", 44.34, 47.70, "হাতা ছোট না ভাই, আপনার হাত বড় হইছে!"),
    ("cust3", 47.80, 50.65, "মামা, আমার জামা এত টাইট কেন?"),
    ("mama", 50.95, 53.81, "সমস্যা নাই। দুই দিন পরেন, কাপড় নিজেই ছাইড়া দিবে।"),
    ("cust4", 54.16, 56.20, "তাইলে আমারটা এত ঢিলা কেন?"),
    ("mama", 56.50, 58.62, "ইচ্ছা কইরা! ধুইলেই টাইট হইয়া যাইব।"),
    ("cust3", 59.00, 61.44, "তাইলে আমারটা ধুইলে তো আরও টাইট হইব!"),
    ("mama", 61.77, 65.32, "এইজন্যই কই, ধুইবেন না! পারফিউম মাইরা চালায় দেন!"),
    ("kid1", 65.71, 67.81, "মামা, আপনে এখনো কাজ করেন?"),
    ("mama", 68.10, 69.94, "আরে! তোরা এখনো বাড়ি যাস নাই?"),
    MID[0], MID[1], MID[2], MID[3], MID[4], MID[5], MID[6],
    ("narrator", 105.89, 111.03, "সবার ডেলিভারি দেরিতে হয়… কিন্তু এই ডেলিভারিটা কোনোদিন দেরি হয় না।"),
    ("cust1", 111.43, 119.32, "মামা, আমার পাঞ্জাবি তো দিলেন না। অন্তত আমার তোতার জন্য একটা লাল পাঞ্জাবি বানায় দেন। কাল ঈদে ওর সাথে ছবি তুলমু।"),
    ("mama", 119.60, 120.53, "তোতার পাঞ্জাবি?!"),
    ("cust1", 120.88, 122.64, "বুকে ছোট্ট পকেটও লাগবে।"),
    ("mama", 122.96, 123.94, "পকেটে রাখব কী?"),
    ("cust1", 124.23, 126.13, "ওর পছন্দের কাঁচা মরিচ!"),
    ("parrot", 126.42, 128.22, "কাল আইসেন! কাল আইসেন!"),
    ("mama", 128.50, 130.55, "আরে! এই কথা পাখি শিখল কই?!"),
    END_LINES[0], END_LINES[1], END_LINES[2], END_LINES[3],
    # the outro; the audio says "ঈদের পাঞ্জাবি", so the bubble does too
    ("mama", OUT, OUT + 7.6, "আর শোনেন! সাবস্ক্রাইব আর ফলো না করলে কিন্তু আপনার ঈদের পাঞ্জাবি বা জামার গলা বড় কইরা দিমু… আর হাতা ছোট!",
        [(OUT + a, OUT + b, x) for a, b, x in [(0.0, 0.78, "আর শোনেন!"), (1.17, 2.3, "সাবস্ক্রাইব আর ফলো"), (2.3, 3.12, "না করলে কিন্তু"),
                                               (3.12, 4.98, "আপনার ঈদের পাঞ্জাবি বা জামার"), (4.98, 5.87, "গলা বড় কইরা দিমু…"), (6.29, 6.48, "আর"), (6.48, 7.6, "হাতা ছোট!")]]),
]

heard = []
for f in ("dorji/words48.json", "dorji/words_mid.json", "dorji/words_rest.json"):
    if os.path.exists(f):
        heard += [h for h in json.load(open(f, encoding="utf-8")) if not heard or h[0] > heard[-1][1] - 0.05]
heard = [h for h in heard if not (72.3 < h[0] < 105.4 or h[0] > 130.7)]  # unreliable stretches, placed by hand instead

lines = []
def spread(a, b, words):
    size = np.cumsum([0] + [len(w) + 1 for w in words]).astype(float)
    return list(a + size[:-1] / size[-1] * (b - a))

for entry in LINES:
    who, a, b, text = entry[:4]
    words = text.split()
    chunks = entry[4] if len(entry) > 4 else None
    if chunks:
        starts = sum((spread(ca, cb, ct.split()) for ca, cb, ct in chunks), [])
        assert len(starts) == len(words), text
        ends = [min(n, cb) for n, cb in zip(starts[1:] + [b], sum(([cb] * len(ct.split()) for ca, cb, ct in chunks), []))]
        lines.append({"who": who, "a": a, "b": b, "words": [[w, round(float(x), 2), round(float(e), 2)] for w, x, e in zip(words, starts, ends)]})
        continue
    got = [h for h in heard if a - 0.15 <= (h[0] + h[1]) / 2 <= b + 0.15]
    size = np.cumsum([0] + [len(w) + 1 for w in words]).astype(float)
    size /= size[-1]
    if len(got) == len(words):
        starts = [g[0] for g in got]
    elif len(got) > 1:  # map script progress onto the heard word boundaries
        gs = np.cumsum([0] + [len(g[2]) + 1 for g in got]).astype(float)
        gs /= gs[-1]
        starts = list(np.interp(size[:-1], gs, [g[0] for g in got] + [got[-1][1]]))
    else:
        starts = list(a + size[:-1] * (b - a))
    starts[0] = a
    starts = list(np.maximum.accumulate(starts))
    ends = starts[1:] + [b]
    lines.append({"who": who, "a": a, "b": b, "words": [[w, round(float(s), 2), round(float(e), 2)] for w, s, e in zip(words, starts, ends)]})

def W(i, k):
    """start of word k of line i; k may be the beginning of the word's text"""
    if isinstance(k, str):
        k = next(j for j, w in enumerate(lines[i]["words"]) if w[0].startswith(k))
    return lines[i]["words"][k][1]
E = lambda i: lines[i]["b"]

# the big words: appear exactly when the voice says them  (text, line, word, until, colour, sound)
BIG = [
    ("পকেটের তলা\nকই?!", 0, 1, 2.1, "yellow", "hit"),
    ("এত গভীর!", 1, 5, 4.7, "white", "slide"),
    ("মোবাইল?", 2, 1, 6.2, "yellow", "hit"),
    ("কাল আইসেন!", 3, 3, 9.5, "red", "stamp"),
    ("কাল তো ঈদ!", 4, 0, 10.9, "yellow", "hit"),
    ("ঈদের পরের\nকাল!", 5, 1, 12.7, "red", "stamp"),
    ("চাঁদরাত!", 6, 7, 16.34, "yellow", "magic"),
    ("কাপড় কই?!", 6, 9, 17.15, "red", "hit"),
    ("শেষ সেলাই!", 7, 4, 19.8, "white", "ding"),
    ("তিন দিন!", 8, 0, 22.0, "yellow", "hit"),
    ("চোখ লাল!", 8, 9, 25.4, "red", "hit"),
    ("কাল আইসেন!", 9, 4, 29.7, "red", "stamp"),
    ("আবার কাল!", 10, 0, 32.3, "red", "scratch"),
    ("গলা এত বড়!", 12, 3, 39.0, "yellow", "boing"),
    ("বেশি খাইবেন!", 13, 2, 41.6, "white", "ding"),
    ("হাতা ছোট!", 14, 1, 44.3, "yellow", "slide"),
    ("হাত বড়\nহইছে!", 15, 5, 47.75, "red", "boing"),
    ("এত টাইট!", 16, "টাইট", E(16) + 0.2, "red", "pop3"),
    ("দুই দিন\nপরেন!", 17, "দুই", E(17), "yellow", "ding"),
    ("এত ঢিলা!", 18, "ঢিলা", E(18) + 0.2, "yellow", "boing"),
    ("ধুইলেই টাইট!", 19, "ধুইলেই", E(19), "white", "bubble"),
    ("আরও টাইট!", 20, "আরও", E(20) + 0.2, "red", "hit"),
    ("ধুইবেন না!", 21, "ধুইবেন", W(21, "পারফিউম"), "red", "stamp"),
    ("পারফিউম!", 21, "পারফিউম", E(21), "white", "spray"),
    ("নতুন জামা…", 24, "নতুন", W(24, "আমাদের"), "white", "soft"),
    ("আমাদের তো নাই", 24, "আমাদের", E(24) + 0.3, "white", "soft"),
    ("এই নে!", 25, 0, W(25, "চোখে"), "yellow", "magic"),
    ("এইটা আমার?!", 26, "এইটা", E(27), "yellow", "magic"),
    ("পকেটের তলাও\nসেলাই করা!", 28, "পকেটের", E(28) + 0.2, "yellow", "ding"),
    ("একটুও ভুল\nহয় না", 29, "একটুও", E(29) + 0.2, "white", "soft"),
    ("টুকরাগুলো", 30, "টুকরা", W(30, "আর"), "yellow", "soft"),
    ("পথশিশুদের\nঈদের জামা", 30, "পথশিশুদের", E(30) + 0.3, "yellow", "magic"),
    ("দেরি হয় না", 31, "কোনোদিন", E(31) + 0.3, "yellow", "magic"),
    ("লাল পাঞ্জাবি!", 32, "লাল", W(32, "কাল"), "red", "hit"),
    ("তোতার\nপাঞ্জাবি?!", 33, 0, E(33) + 0.2, "yellow", "scratch"),
    ("ছোট্ট পকেট!", 34, "ছোট্ট", E(34) + 0.2, "white", "boing"),
    ("কাঁচা মরিচ!", 36, "কাঁচা", E(36) + 0.2, "green", "boing"),
    ("কাল আইসেন!", 37, 0, E(37) + 0.15, "red", "stamp"),
    ("পাখি শিখল কই?!", 38, "পাখি", E(38) + 0.2, "yellow", "hit"),
    ("ঈদের পরের\nকাল আইসেন!", 40, 0, E(40) + 0.6, "red", "stamp"),
    ("মুখের হাসি", 41, "মুখের", E(41) + 0.3, "yellow", "magic"),
    ("আর হাতা ছোট!", 43, "হাতা", OUT + 8.6, "red", "snip"),
]
big = [{"text": t, "a": W(i, k), "b": u, "c": c} for t, i, k, u, c, _ in BIG]

CUTS = [6.30, 12.72, 17.15, 19.84, 22.50, 25.70, 29.80, 32.34, 35.96, 39.10, 42.52, 44.30]
CUTS += [lines[i]["a"] for i in (16, 17, 18, 19, 20, 21, 24, 25, 26, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42)]
CUTS += [W(30, "রাত"), W(31, "কিন্তু"), OUT]
CUTS = sorted(round(c, 2) for c in CUTS)

voice_raw = "dorji/vo48k.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "dorji/voiceover.mp3", "-t", str(END), "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", voice_raw], check=True)
with wave.open(voice_raw) as w:
    nar = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768

N = int(END * SR)
total = int(END * FPS)
nar = np.pad(nar, (0, max(0, N - len(nar))))[:N]
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "dorji/outro.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", "dorji/outro48k.wav"], check=True)
with wave.open("dorji/outro48k.wav") as w:
    outro = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
nar_rms = np.sqrt((nar[np.abs(nar) > 0.02] ** 2).mean())
outro *= nar_rms / np.sqrt((outro[np.abs(outro) > 0.02] ** 2).mean())  # same loudness as the story
i0 = int(OUT * SR)
nar[i0:i0 + len(outro)] += outro[: N - i0]
hop = SR // FPS
rms = np.sqrt(np.convolve(nar ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.clip(rms[::hop][:total] / level, 0, 1)
env = np.convolve(env, [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "cuts": CUTS, "env": [round(float(x), 2) for x in env]},
          open("src/videos/dorji/timing.json", "w", encoding="utf-8"), ensure_ascii=False)


def tt(d): return np.arange(int(d * SR)) / SR
def sweep(f0, f1, d):
    t = tt(d)
    return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def noise(lo, hi, d):
    return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), rng.standard_normal(int(d * SR)))
def decay(x, k, atk=0.003):
    t = np.arange(len(x)) / SR
    return x * np.exp(-t * k) * np.clip(t / atk, 0, 1)

def pop(): return decay(sweep(380, 920, 0.09), 28)
def whoosh():
    d = 0.32
    return noise(500, 4500, d) * np.sin(np.pi * tt(d) / d) ** 3 * 0.55
def hit(): return decay(sweep(190, 55, 0.35), 11) + 0.45 * decay(noise(1500, 7000, 0.35), 45)
def stamp(): return decay(sweep(130, 45, 0.45), 8) + 0.7 * decay(noise(200, 2500, 0.45), 30)
def ding(): return decay(np.sin(2 * np.pi * 1318 * tt(0.9)) + 0.5 * np.sin(2 * np.pi * 2637 * tt(0.9)), 5) * 0.55
def boing():
    t = tt(0.6)
    return decay(np.sin(2 * np.pi * np.cumsum(210 + 120 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 4)) / SR), 5)
def slide():
    return sweep(1500, 380, 0.55) * np.sin(np.pi * tt(0.55) / 0.55) * 0.5
def scratch():
    t = tt(0.4)
    return noise(600, 5000, 0.4) * np.abs(np.sin(2 * np.pi * (7 * t + 6 * t * t))) * np.exp(-t * 4)
def magic():
    out = np.zeros(int(1.2 * SR))
    for j, f in enumerate([1047, 1319, 1568, 2093, 2637]):
        x = decay(np.sin(2 * np.pi * f * tt(0.7)), 7)
        i = int(j * 0.07 * SR)
        out[i:i + len(x)] += x * 0.4
    return out
def clack():
    x = decay(noise(900, 6000, 0.25), 40) + decay(sweep(300, 90, 0.25), 22)
    return x
def sew(d):
    out = np.zeros(int(d * SR))
    for j in np.arange(0, d - 0.05, 0.075):
        x = decay(noise(700, 3000, 0.04), 110)
        i = int(j * SR)
        out[i:i + len(x)] += x
    return out
def yawn():
    t = tt(1.0)
    f = 260 + 140 * np.sin(np.pi * t / 1.0)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t) ** 2 * 0.5

fx = np.zeros(N)
def add(bus, x, at, gain=1.0):
    i = int(at * SR)
    if 0 <= i < len(bus):
        x = x[: len(bus) - i]
        bus[i:i + len(x)] += x * gain

def pop3():
    out = np.zeros(int(0.6 * SR))
    for j in range(3):
        x = decay(sweep(500 + j * 160, 1300 + j * 200, 0.07), 35)
        out[int(j * 0.12 * SR):int(j * 0.12 * SR) + len(x)] += x
    return out
def bubble():
    out = np.zeros(int(0.9 * SR))
    for j in range(7):
        f0 = rng.uniform(500, 1100)
        x = decay(sweep(f0, f0 * 2.2, 0.06), 30) * 0.6
        i = int(rng.uniform(0, 0.75) * SR)
        out[i:i + len(x)] += x
    return out
def spray():
    d = 0.7
    return noise(3000, 11000, d) * np.clip(tt(d) / 0.02, 0, 1) * np.exp(-tt(d) * 3) * 0.8
def soft():
    return decay(np.sin(2 * np.pi * 659 * tt(1.6)) + 0.4 * np.sin(2 * np.pi * 988 * tt(1.6)), 2.5, 0.02) * 0.45
def squawk(d=0.32):
    t = tt(d)
    f = 1500 + 700 * np.sin(2 * np.pi * 9 * t) - 600 * t / d
    x = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.4 + noise(1500, 5000, d) * 0.5
    return x * np.sin(np.pi * t / d) ** 0.6
def flap():
    out = np.zeros(int(0.6 * SR))
    for j in range(4):
        x = decay(noise(300, 2500, 0.08), 45)
        out[int(j * 0.13 * SR):int(j * 0.13 * SR) + len(x)] += x
    return out
def wahwah():
    out = np.zeros(int(2.4 * SR))
    for j, (m, d) in enumerate([(62, 0.45), (61, 0.45), (60, 0.45), (59, 1.0)]):
        t = tt(d)
        f = 440 * 2 ** ((m - 69) / 12) * (1 - 0.03 * t / d * (j == 3))
        ph = 2 * np.pi * np.cumsum(f * np.ones_like(t)) / SR
        x = sum(np.sin(ph * h) / h for h in range(1, 7)) * (0.6 + 0.4 * np.sin(2 * np.pi * 5 * t) * (j == 3))
        x *= np.clip(t / 0.03, 0, 1) * np.clip((d - t) / 0.08, 0, 1)
        i = int(sum(dd for _, dd in [(62, 0.45), (61, 0.45), (60, 0.45)][:j]) * SR)
        out[i:i + len(x)] += x
    return signal.sosfilt(signal.butter(2, [200, 1800], "bandpass", fs=SR, output="sos"), out)
def shutter():
    return decay(noise(2000, 9000, 0.12), 60) + 0.6 * decay(noise(800, 4000, 0.12), 50)
def crickets(d):
    t = tt(d)
    x = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 32 * t) > 0.3) * (np.sin(2 * np.pi * 0.9 * t) > 0)
    return x * 0.25
def snip():
    """scissors: two metal blades closing"""
    x = decay(noise(2500, 9000, 0.16), 34) + 0.5 * decay(np.sin(2 * np.pi * 3100 * tt(0.16)) * np.sin(2 * np.pi * 4700 * tt(0.16)), 30)
    out = np.zeros(int(0.5 * SR))
    for j in range(2):
        out[int(j * 0.2 * SR):int(j * 0.2 * SR) + len(x)] += x * (1 if j else 0.8)
    return out
SOUND = dict(snip=snip, hit=hit, stamp=stamp, ding=ding, boing=boing, slide=slide, scratch=scratch, magic=magic, pop3=pop3, bubble=bubble, spray=spray, soft=soft)
for t, i, k, u, c, s in BIG:
    add(fx, SOUND[s](), W(i, k), 0.30)
for c in CUTS:
    add(fx, whoosh(), c - 0.14, 0.22)
for l in lines:
    if l["who"] != "narrator":
        add(fx, pop(), l["a"], 0.12)
add(fx, slide(), 0.30, 0.22)          # phone slipping out
add(fx, clack(), 0.86, 0.55)          # phone hits the floor
add(fx, clack(), 1.06, 0.20)
add(fx, magic(), 2.14, 0.16)          # title
add(fx, ding(), 6.40, 0.18)           # eid countdown
add(fx, sew(1.6), 17.3, 0.10)
add(fx, sew(1.1), 28.0, 0.06)
add(fx, yawn(), 25.75, 0.22)
for j in range(3):
    add(fx, pop(), 20.35 + j * 0.45, 0.22)   # three calendar days crossed
add(fx, boing(), 36.05, 0.15)
# part two
night = [(lines[22]["a"] - 0.4, W(31, "কিন্তু")), (lines[32]["a"], lines[41]["a"])]
for a, b in night:
    add(fx, crickets(b - a), a, 0.035)
add(fx, sew(2.0), lines[22]["a"] - 0.4, 0.10)
add(fx, sew(3.0), W(30, "রাত"), 0.08)
for j in range(4):
    add(fx, pop(), W(25, 0) + 0.25 + j * 0.22, 0.18)
add(fx, magic(), W(31, "কিন্তু"), 0.2)
add(fx, shutter(), W(32, "ছবি"), 0.35)
for i in (37, 40):
    add(fx, flap(), lines[i]["a"] - 0.1, 0.25)
    add(fx, squawk(), lines[i]["a"] - 0.32, 0.18)
add(fx, wahwah(), E(40) + 0.1, 0.16)
add(fx, pop(), W(42, "কমেন্টে"), 0.25)
# outro
add(fx, boing(), OUT + 0.15, 0.12)            # the raised eyebrow
add(fx, pop(), W(43, "সাবস্ক্রাইব"), 0.3)
add(fx, ding(), W(43, "সাবস্ক্রাইব") + 0.15, 0.2)  # bell
add(fx, pop(), W(43, "ফলো"), 0.3)
add(fx, slide()[::-1], W(43, "গলা") - 0.1, 0.25)  # tape pulled taut
add(fx, snip(), W(43, "হাতা") + 0.55, 0.25)
add(fx, clack(), W(43, "হাতা") + 1.25, 0.2)      # the sleeve hits the floor
add(fx, magic(), OUT + 7.9, 0.15)

# playful plucked bed, ducked under the voice
def pluck(m, d=0.5):
    f = 440 * 2 ** ((m - 69) / 12)
    t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (6 + 4 * h)) for h, a in ((1, 1), (2, 0.5), (3, 0.22)))
    return x * np.clip(t / 0.004, 0, 1)
music = np.zeros(N)
soft_bed = np.zeros(N)
beat = 60 / 112
chords = [[48, 64, 67, 72], [45, 64, 69, 72], [41, 65, 69, 72], [43, 62, 67, 71]]
n = 0
while n * beat < END:
    c = chords[(n // 4) % 4]
    add(music, pluck(c[0], 0.7), n * beat, 0.5 if n % 2 == 0 else 0.3)
    add(music, pluck(c[1 + n % 3]), n * beat + beat / 2, 0.3)
    add(music, pluck(c[1 + (n + 1) % 3] + (12 if n % 4 == 3 else 0)), n * beat + beat * 0.75, 0.18)
    n += 1

# soft piano and pad for the night with the children and the ending
def pad(m, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * r * t + rng.uniform(0, 6)) for r in (0.997, 1.0, 1.003)) / 3
    return x * np.clip(t / 1.2, 0, 1) * np.clip((d - t) / 1.4, 0, 1)
def key(m, d=3.0):
    f = 440 * 2 ** ((m - 69) / 12)
    t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.3 + 0.9 * h)) for h, a in ((1, 1), (2, 0.4), (3, 0.15)))
    return x * np.clip(t / 0.006, 0, 1) * np.clip((d - t) / 0.4, 0, 1)
SOFT = [[45, 57, 60, 64], [41, 57, 60, 65], [36, 55, 60, 64], [43, 55, 59, 62]]
bar = 2.8
for b in range(int(END / bar) + 1):
    c = SOFT[b % 4]
    for j, m in enumerate(c):
        add(soft_bed, pad(m, bar + 1.2), b * bar - 0.3, 0.06 if j else 0.09)
    for k in range(4):
        add(soft_bed, key(c[[1, 2, 3, 2][k]] + 12), b * bar + k * bar / 4, 0.08 if k == 0 else 0.055)

hp = signal.butter(2, 70, "highpass", fs=SR, output="sos")
voice = signal.sosfilt(hp, nar)
voice *= 0.12 / np.sqrt((voice[np.abs(voice) > 0.02] ** 2).mean())
speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
t = np.arange(N) / SR
fade = np.clip(t / 0.3, 0, 1) * np.clip((END - t) / 0.5, 0, 1)
black = np.clip((END - t) / 1.6, 0, 1)  # matches the picture fading to black
# which bed plays when: playful, soft at night with the children, playful again for the parrot, soft for the ending
def env_at(pts):
    a, b = zip(*pts)
    return np.interp(t, a, b)
s1, s2 = lines[22]["a"] - 1.0, W(31, "কিন্তু")
s3, s4 = lines[32]["a"], lines[41]["a"] - 0.5
fun = env_at([(0, 1), (s1, 1), (s1 + 1.5, 0), (s2 - 0.2, 0), (s2, 1.15), (s3 - 0.5, 1.15), (s3, 0.9), (s4, 0.9), (s4 + 1.5, 0), (OUT - 0.5, 0), (OUT, 1), (END, 1)])
calm = env_at([(0, 0), (s1, 0), (s1 + 1.5, 1), (s2 - 0.2, 1), (s2, 0), (s4, 0), (s4 + 1.5, 1), (OUT - 0.5, 1), (OUT, 0), (END, 0)])
bed = music * 0.085 * fun + soft_bed * 0.11 * calm
mix = (voice + bed * (1 - 0.45 * duck) * fade + fx * 0.8) * black
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("dorji/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "dorji/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/dorji/mix.wav"], check=True)
print("frames", total, "words heard", len(heard))
