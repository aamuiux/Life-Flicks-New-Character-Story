# Timing, sound effects, music and mix for "জব্বার মামার অদ্ভুত ভাঙা মুড়ি".
# Each character was recorded in one ElevenLabs take (muri/vo/*.mp3); the lines are cut out of those takes and laid
# on one timeline with gaps for the picture-only beats. Writes src/videos/muri/timing.json and public/muri/mix.wav.
import json, os, subprocess, wave
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
rng = np.random.default_rng(11)
os.makedirs("public/muri", exist_ok=True)

# (key, who, take, cut from, cut to, text, silence before)
SEQ = [
    ("title", "narrator", "narrator", 0.0, 2.92, "জব্বার মামার অদ্ভুত ভাঙা মুড়ি...", 0.1),
    ("roar", "mama", "mama", 0.0, 1.95, "আগে টাকা, পরে মুড়ি!", 0.2),
    ("sound", "narrator", "narrator", 3.40, 8.24, "কিছু শব্দ আছে, যেগুলো শুনলে বয়স এক মুহূর্তে বিশ বছর কমে যায়।", 1.5),
    ("smell", "narrator", "narrator", 8.72, 16.30, "বাটিতে চামচের সেই ঝনঝন শব্দ, আর সরিষার তেলের ঝাঁঝালো গন্ধ... আহা! জিভে জল আসত।", 4.2),
    ("bro", "bro", "bigbro", 0.1, 2.96, "মামা, আমারটা আগে দেন। টাকা রেডি।", 1.4),
    ("line", "mama", "mama", 2.10, 9.06, "সবাই লাইনে খাড়াইয়া আছে গরম মুড়ি খাইব বইলা... তুমি কোনখান থেকে আসলা ভাইয়া? যাও, লাইনের পিছে। ভাগে পাইলে বাসি মুড়ি খাইও।", 0.9),
    ("shash1", "mama", "mama", 9.08, 11.30, "শাশুড়ি আম্মা, ঝাল কম তো?", 1.8),
    ("girl", "girl", "girl", 1.05, 3.92, "মামা, আমি আপনার শাশুড়ি না!", 0.3),
    ("shash2", "mama", "mama", 11.32, 14.02, "শাশুড়ি আম্মা, আপনার তো লবণ একটু বেশি?", 0.5),
    ("kids", "kids", "kids", 0.06, 2.64, "মামা, লবণ! মামা, টক!", 1.8),
    ("nula", "mama", "mama", 14.04, 18.26, "তোমার হাত কি নুলা হইছে? দেখতেছ না ব্যস্ত? লবণ সামনে, নিজে নিয়া নাও!", 0.15),
    ("never", "narrator", "narrator", 16.72, 19.50, "তবু মামার কাছ থেকে কেউ গোমড়া মুখে ফিরত না।", 2.2),
    ("kha", "mama", "mama", 18.28, 21.87, "খা। বাসায় গেলে আম্মা ভাববো... ঝালে চোখ লাল।", 0.5),
    ("sir", "sir", "headsir", 0.14, 4.80, "জব্বার, এক ঠোঙা দাও... আস্তে বলো, ছাত্ররা শুনবে।", 1.8),
    ("shout", "mama", "mama", 21.89, 24.05, "স্যার! ঝাল বেশি না কম?!", 0.6),
    ("beshi", "sir", "headsir", 5.15, 6.08, "...বেশি।", 1.9),
    ("but", "narrator", "narrator", 19.90, 24.10, "কিন্তু এত হইচইয়ের মধ্যে একজন ছিল, যে কখনো লাইনে দাঁড়াত না।", 1.2),
    ("sajib", "narrator", "narrator", 24.58, 31.22, "সজীব। বাবা নেই, মা মানুষের বাসায় কাজ করেন। পকেটে কোনোদিন একটা পাঁচ টাকার কয়েনও থাকত না।", 0.5),
    ("ay", "mama", "mama", 24.10, 28.35, "এই, এদিকে আয়। ভাঙা মুড়ি জমছে। বেচা যায় না, ফালাই দিমু। তুই নিয়া যা।", 2.2),
    ("daily", "narrator", "narrator", 31.60, 35.67, "সেদিন থেকে প্রতিদিন টিফিনে সজীবের জন্য \"ভাঙা মুড়ি\" জমত।", 1.8),
    ("notbroken", "sajib", "sajib", 0.12, 2.72, "মামা... মুড়ি তো ভাঙা না...", 3.0),
    ("chup", "mama", "mama", 28.37, 31.36, "চুপ। কাউরে কইস না। ভাঙা না হইলে তো তুই নিবি না।", 1.5),
    ("nibe", "seller", "seller", 0.2, 1.40, "ভাই, নিবেন?", 2.4),
    ("baki", "man", "man", 0.6, 3.92, "না ভাই... আমার একটা পুরান বাকি আছে।", 0.5),
    ("twenty", "narrator", "narrator", 36.15, 49.92, "বিশ বছর পর সেই গেটে এসে সজীব আর খুঁজে পেল না জব্বার মামাকে। খুঁজে পেল না সেই মুড়ি ভেঙে দেওয়া মানুষটাকে। গেটজুড়ে এখন চিপস, কোল্ড ড্রিংকস আর বার্গারের দোকান। নেই শুধু সেই ঝালমুড়িওয়ালা।", 3.4),
    ("debt", "narrator", "narrator", 50.30, 57.92, "শোধ করা হলো না ঋণ। হলো না শেষবারের মতো জড়িয়ে ধরা। হলো না বলা... মামা, তুমিই ছিলে এই ঝালমুড়ির জাদুকর।", 1.8),
    ("echo", "mama", "mama", 0.0, 1.95, "আগে টাকা, পরে মুড়ি!", 2.0),
    ("cta", "narrator", "narrator", 58.30, 73.04, "তোমার স্কুলের ঝালমুড়িওয়ালার নাম মনে আছে? বড় হওয়ার সাথে সাথে অনেক দামি খাবার খেয়েছি ঠিকই, কিন্তু স্কুল গেটের সেই মসলা মাখানো ঝালমুড়ির স্বাদ আজও সেরা! তোমার স্কুলের কোন প্রিয় বন্ধুদের সাথে আবারও ঝালমুড়ি ভাগ করে খেতে চাও? তাদের মেনশন করো তো!", 2.0),
]

def load(name):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"muri/vo/{name}.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", f"muri/vo/{name}.wav"], check=True)
    with wave.open(f"muri/vo/{name}.wav") as w:
        x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
    hp = signal.sosfilt(signal.butter(2, 70, "highpass", fs=SR, output="sos"), x)
    return hp * 0.12 / np.sqrt((hp[np.abs(hp) > 0.02] ** 2).mean())  # every voice at the same speaking level
TAKES = {n: load(n) for n in sorted({s[2] for s in SEQ})}

clips, lines, t = [], [], 0.0
for key, who, take, a, b, text, gap in SEQ:
    t += gap
    x = TAKES[take][int(a * SR):int(b * SR)].copy()
    n = int(0.02 * SR)
    x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    if key == "echo":  # from far away, like a memory: thin and with a long tail
        x = signal.sosfilt(signal.butter(2, [400, 3000], "bandpass", fs=SR, output="sos"), x) * 0.7
        tail = np.zeros(len(x) + int(2.2 * SR)); tail[:len(x)] += x
        for j, g in enumerate((0.45, 0.3, 0.2, 0.12)):
            d = int((0.28 + 0.27 * j) * SR); tail[d:d + len(x)] += x * g
        x = tail
    # speech inside the cut: from the first to the last sample above the noise floor
    env = np.convolve(np.abs(x), np.ones(480) / 480, "same")
    on = np.where(env > 0.012)[0]
    s0, s1 = (on[0] / SR, on[-1] / SR) if len(on) else (0, len(x) / SR)
    s1 = min(s1, (b - a)) if key != "echo" else (b - a)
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
END = t + 3.2
total = int(END * FPS)
N = int(END * SR)
voice = np.zeros(N)
for at, x in clips:
    i = int(at * SR); x = x[:N - i]; voice[i:i + len(x)] += x

# big words: (text, start, end, colour, sound, soft, y). *x* yellow, _x_ red. A dialogue line with a big word shows no bubble.
BIG = [
    ("আগে টাকা,\n*পরে মুড়ি!*", L("roar"), E("roar") + 0.25, "white", "hit", False, None),
    ("বয়স *২০ বছর*\nকমে যায়…", W("sound", "বিশ") - 0.1, E("sound") + 0.3, "white", "magic", True, None),
    ("আহা! জিভে *জল!*", W("smell", "আহা"), E("smell") + 0.3, "white", "pop", False, None),
    ("যাও, *লাইনের পিছে!*", W("line", "যাও"), E("line") + 0.2, "white", "stamp", False, None),
    ("*শাশুড়ি* আম্মা?!", L("shash1"), E("shash1") + 0.2, "white", "pop", False, None),
    ("হাত কি *নুলা* হইছে?!", L("nula"), E("nula") + 0.1, "white", "hit", False, None),
    ("কেউ *গোমড়া মুখে*\nফিরত না", W("never", "কেউ"), E("never") + 0.3, "white", "soft", True, None),
    ("স্যার! ঝাল *বেশি*\nনা *কম?!*", L("shout"), E("shout") + 0.3, "white", "stamp", False, None),
    ("কখনো *লাইনে*\nদাঁড়াত না", W("but", "যে"), E("but") + 0.3, "white", "soft", True, None),
    ("পকেটে *৫ টাকাও*\nথাকত না", W("sajib", "পকেটে"), E("sajib") + 0.3, "white", "soft", True, None),
    ("প্রতিদিন\n*ভাঙা মুড়ি*", W("daily", "প্রতিদিন"), E("daily") + 0.3, "white", "magic", False, None),
    ("মুড়ি তো\n*ভাঙা না…*", L("notbroken"), E("notbroken") + 0.4, "white", "soft", True, None),
    ("ভাঙা না হইলে তো\n*তুই নিবি না*", W("chup", "ভাঙা"), E("chup") + 0.5, "white", "soft", True, None),
    ("একটা *পুরান বাকি*", W("baki", "আমার"), E("baki") + 0.4, "white", "soft", True, None),
    ("*২০ বছর* পর…", L("twenty"), W("twenty", "খুঁজে") + 1.2, "white", "soft", True, None),
    ("নেই শুধু\n*ঝালমুড়িওয়ালা*", W("twenty", "নেই"), E("twenty") + 0.4, "white", "soft", True, None),
    ("শোধ হলো না *ঋণ*", L("debt"), W("debt", "হলো") + 0.1, "white", "soft", True, None),
    ("তুমিই ছিলে\n*জাদুকর*", W("debt", "মামা"), E("debt") + 0.6, "gold", "magic", True, None),
    ("ঝালমুড়িওয়ালার\n*নাম* মনে আছে?", L("cta"), W("cta", "বড়") - 0.1, "white", "pop", False, None),
    ("অনেক *দামি খাবার*…", W("cta", "অনেক"), W("cta", "গেটের") - 0.1, "white", "pop", False, None),
    ("স্বাদ আজও *সেরা!*", W("cta", "গেটের"), W("cta", "প্রিয়") - 0.9, "white", "pop", False, None),
    ("প্রিয় *বন্ধুদের* সাথে\nআবার ভাগ করে?", W("cta", "প্রিয়") - 0.8, W("cta", "তাদের") - 0.25, "white", "pop", False, None),
    ("বন্ধুদের *মেনশন* করো!", W("cta", "তাদের") - 0.2, END, "white", "pop", False, None),
]
# a dialogue line with a big word: the big word starts with the line
BIG = [list(x) for x in BIG]
for l in lines:
    if l["who"] == "narrator":
        continue
    inl = [x for x in BIG if l["a"] - 0.05 <= x[1] <= l["b"]]
    if inl:
        inl[0][1] = min(inl[0][1], l["a"])
big = [{"text": x[0], "a": round(x[1], 2), "b": round(x[2], 2), "c": x[3], "soft": x[5], **({"y": x[6]} if x[6] else {})} for x in BIG]

hop = SR // FPS
rms = np.sqrt(np.convolve(voice ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.convolve(np.clip(rms[::hop][:total] / level, 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "env": [round(float(x), 2) for x in env]},
          open("src/videos/muri/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
def clink(f=2600): return decay(sum(np.sin(2 * np.pi * f * r * tt(0.4)) / (j + 1) for j, r in enumerate((1, 2.76, 5.4))), 14) * 0.5
def tok(): return decay(sum(np.sin(2 * np.pi * f * tt(0.12)) for f in (1250, 2900)), 40) * 0.6 + np.pad(decay(noise(2000, 8000, 0.05), 90) * 0.3, (0, int(0.07 * SR)))
def thoktok(at, n=4, g=0.5):
    for j in range(n):
        add(tok(), at + j * 0.24 + (0.05 if j % 2 else 0), g * (1 if j % 2 == 0 else 0.75))
def shake(d=0.8): return noise(2500, 9000, d) * (0.4 + 0.6 * np.abs(np.sin(2 * np.pi * 6 * tt(d)))) * np.sin(np.pi * tt(d) / d) * 0.5
def crunch(d=0.5): return noise(1500, 7000, d) * (rng.random(int(d * SR)) > 0.86) * np.sin(np.pi * tt(d) / d) * 1.4
def bell():
    out = np.zeros(int(2.4 * SR))
    for j in range(2):
        x = decay(sum(np.sin(2 * np.pi * 620 * r * tt(1.6)) / (i + 1) for i, r in enumerate((1, 2.4, 3.9, 5.2))), 2.6)
        out[int(j * 0.75 * SR):int(j * 0.75 * SR) + len(x)] += x * 0.55
    return out
def step(): return decay(noise(80, 900, 0.12), 40) * 0.9
def laugh(d=1.2, f=520):
    t = tt(d); x = np.zeros(len(t))
    for k in range(5):
        ff = f * (1 + 0.15 * rng.standard_normal())
        x += np.sin(2 * np.pi * ff * t + 3 * np.sin(2 * np.pi * 5 * t)) * (np.sin(2 * np.pi * (6.5 + k * 0.4) * t + k) > 0.3)
    return signal.sosfilt(signal.butter(2, [300, 2500], "bandpass", fs=SR, output="sos"), x) * np.sin(np.pi * t / d) * 0.2
def crowd(d):
    t = tt(d); return noise(250, 3000, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.3 * t)) * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1) * 0.35
def traffic(d):
    t = tt(d); x = noise(60, 700, d) * 0.5
    for j in range(int(d / 3)):
        at = rng.uniform(0, d - 1)
        h = decay(np.sin(2 * np.pi * 420 * tt(0.4)) + 0.6 * np.sin(2 * np.pi * 530 * tt(0.4)), 3) * 0.35
        i = int(at * SR); x[i:i + len(h)] += h[: len(x) - i]
    return x * np.clip(t / 0.5, 0, 1) * np.clip((d - t) / 0.5, 0, 1)
def birds(d):
    out = np.zeros(int(d * SR))
    for j in range(int(d / 1.5)):
        x = decay(sweep(2800, 4400, 0.08) * np.sin(np.pi * tt(0.08) / 0.08), 10)
        i = int((j * 1.5 + rng.uniform(0, 0.6)) * SR); out[i:i + len(x)] += x[: len(out) - i]
    return out
def leaves(d): return noise(1500, 7000, d) * (0.5 + 0.5 * np.sin(2 * np.pi * 0.7 * tt(d))) * np.clip(tt(d) / 0.6, 0, 1) * np.clip((d - tt(d)) / 0.6, 0, 1) * 0.4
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
# hook: title hits; the roar; the spoon on the bowl; the city
add(hit(), 0.0, 0.45); add(whoosh(0.3), 0.0, 0.25)
add(stamp(), W("title", "অদ্ভুত") - 0.05, 0.2)
add(hit(), W("title", "ভাঙা") - 0.05, 0.2)
add(whoosh(0.4), L("roar") - 0.15, 0.3)
thoktok(E("roar") + 0.25, 4, 0.55)
add(shake(1.0), E("roar") + 0.3, 0.4)
add(traffic(E("sound") - E("roar") + 0.5), E("roar"), 0.18, amb)
add(whoosh(0.9), E("sound") + 0.05, 0.3)
# school: the bell, kids rushing, crowd at the gate, the spoon, the pour of oil
add(bell(), E("sound") + 0.35, 0.35)
for j in range(10):
    add(step(), E("sound") + 1.4 + j * 0.13, 0.25)
add(crowd(L("but") - E("sound") - 1.2), E("sound") + 1.3, 0.13, amb)
thoktok(L("smell") - 2.4, 4, 0.5)
thoktok(W("smell", "আর") - 0.6, 3, 0.15)
add(shake(1.2), W("smell", "সরিষার") - 0.3, 0.12)
add(laugh(1.4), E("line") + 0.15, 0.45)
add(laugh(1.0, 700), E("girl") + 0.05, 0.25)
add(laugh(1.2, 700), E("shash2") + 0.05, 0.4)
add(crowd(E("nula") - L("kids") + 0.6), L("kids") - 0.6, 0.2)
add(shake(0.8), E("nula") + 0.3, 0.3)
add(step(), L("sir") - 2.0, 0.25); add(step(), L("sir") - 1.5, 0.25)
add(pop(), E("shout") + 0.3, 0.3); add(pop(), E("shout") + 0.5, 0.3); add(pop(), E("shout") + 0.7, 0.3)
add(laugh(1.0, 650), E("beshi") + 0.1, 0.35)
# sajib: everything quietens; the cone passes through the grille; the days; the crushing
add(whoosh(0.5), E("ay") + 0.6, 0.2)
for j in range(5):
    add(pop(), L("daily") + 0.3 + j * 0.7, 0.18)
for j in range(4):
    add(crunch(0.45), L("notbroken") - 2.6 + j * 0.55, 0.5)
add(crunch(0.45), E("notbroken") + 0.25, 0.35)
add(crunch(0.45), W("chup", "ভাঙা") - 0.6, 0.3)
# back to the city; the next day at the gate
thoktok(E("chup") + 0.6, 4, 0.45)
add(traffic(E("baki") - E("chup") + 1.6), E("chup") + 0.3, 0.15, amb)
add(birds(L("cta") - L("twenty") + 3), L("twenty") - 3.0, 0.1, amb)
add(leaves(L("echo") - E("debt") + 3), E("debt") + 0.1, 0.4, amb)
thoktok(L("echo") - 1.3, 4, 0.22)
# scene changes
for k in ("bro", "shash1", "kids", "sir", "but", "daily", "nibe", "cta"):
    add(whoosh(), L(k) - 0.6, 0.15)

# ---------- music: playful in the school days, soft piano for sajib and the ending ----------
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
section(E("sound") + 1.2, L("but") - 0.3, MAJOR, 0.8, bar=2.0, bounce=True)
section(L("but") - 0.3, L("notbroken") - 3.0, MINOR, 0.7)
section(E("chup") + 0.5, L("cta") - 0.5, MINOR, 0.65)
section(L("cta") - 0.4, END, MAJOR, 0.9)
add(piano(64, 4.0) * 0.5 + piano(71, 4.0) * 0.3, L("notbroken") - 0.1, 0.18, music)

speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
tline = np.arange(N) / SR
fade = np.clip(tline / 0.05, 0, 1) * np.clip((END - tline) / 1.0, 0, 1)
mix = voice + (music * 0.38 * (1 - 0.6 * duck) + amb * 0.8 * (1 - 0.65 * duck)) * fade + fx * 0.6 * (1 - 0.55 * duck)
bed = mix - voice
win = SR // 2
vr = np.sqrt(np.mean(voice[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
br = np.sqrt(np.mean(bed[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
loud = [(round(i * 0.5, 1), round(20 * np.log10(br[i] / vr[i]), 1)) for i in range(len(vr)) if vr[i] > 0.04 and br[i] / vr[i] > 0.32]
print("bed within 10 dB of the voice at:", loud)
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("muri/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "muri/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/muri/mix.wav"], check=True)
print("frames", total, "end", round(END, 2))
for l in lines:
    print(l["k"], l["a"], l["b"])
