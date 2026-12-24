# Word timing, music, sound effects and final mix for "ভালোবাসা আর যত্নের অদ্ভুত এক পরাধীনতা".
# Writes src/videos/pakhi/timing.json and public/pakhi/mix.wav.  Run: python pakhi/build.py [demo_seconds]
import json, os, subprocess, sys, wave, difflib, re
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
rng = np.random.default_rng(5)
os.makedirs("public/pakhi", exist_ok=True)

# the script, verbatim, split into on-screen lines.  who: narrator, or the character whose words are quoted
SCRIPT = [
    ("narrator", "একটা পাখিকে খাঁচায় বন্দি রাখার পর, মালিক একদিন বলল—"),
    ("owner", "পাখিটা উড়তে জানে না!"),
    ("narrator", "অথচ সত্যিটা ছিল, সে কখনো পাখিটাকে উড়তেই দেয়নি।"),
    ("narrator", "প্রতিদিন খাবার দিত, পানি দিত, যত্ন করত।"),
    ("narrator", "কিন্তু খাঁচার দরজাটা কখনো খুলে দিত না।"),
    ("narrator", "আমাদের জীবনেও এমন অনেক সম্পর্ক আছে।"),
    ("narrator", "একজন বাবা ভালোবাসার নামে ছেলের প্রতিটি সিদ্ধান্ত নিয়ন্ত্রণ করেন।"),
    ("narrator", "ছেলে নিজের স্বপ্ন পূরণ করতে চাইলে বলেন,"),
    ("father", "তোমার ভালোটা আমি বেশি বুঝি।"),
    ("narrator", "একজন প্রেমিক তার প্রেমিকাকে এতটাই নিয়ন্ত্রণ করেন যে,"),
    ("narrator", "একসময় মেয়েটি নিজের বন্ধু, পছন্দ আর স্বাধীনতাটুকুও হারিয়ে ফেলে।"),
    ("narrator", "আবার কোনো স্বামী বা স্ত্রী সঙ্গীকে প্রতিনিয়ত বুঝিয়ে দেন,"),
    ("narrator", "তাকে ছাড়া অন্যজন কিছুই করতে পারে না।"),
    ("narrator", "শুরুতে সবকিছুই ভালোবাসা মনে হয়,"),
    ("narrator", "কারণ প্রতিটি নিয়ন্ত্রণের পেছনে একটা সুন্দর অজুহাত থাকে।"),
    ("father", "আমি তোমার ভালোর জন্যই বলছি।"),
    ("boyf", "তোমাকে হারানোর ভয়েই শাসন করি।"),
    ("wife", "তুমি আমার কথা শুনলেই ভালো থাকবে।"),
    ("narrator", "কিন্তু ধীরে ধীরে একজন মানুষ নিজের সিদ্ধান্ত নেওয়ার ক্ষমতা,"),
    ("narrator", "আত্মবিশ্বাস, এমনকি নিজের পরিচয়টাও হারিয়ে ফেলে।"),
    ("narrator", "আর যে মানুষটা তাকে আটকে রেখেছিল, সে গর্ব করে বলে,"),
    ("ctrl", "আমাকে ছাড়া ও চলতেই পারে না!"),
    ("narrator", "কিন্তু একটা কথা মনে রেখো—"),
    ("narrator", "এখানে কেউই দুর্বল ছিল না।"),
    ("narrator", "তাদেরকে দুর্বল থাকতে শেখানো হয়েছিল।"),
    ("narrator", "ভালোবাসা মানে কাউকে নিজের নিয়ন্ত্রণে রাখা নয়।"),
    ("narrator", "ভালোবাসা মানে এমনভাবে পাশে থাকা,"),
    ("narrator", "যেন সে একা চলতে পারলেও স্বেচ্ছায় তোমার পাশে থাকতে চায়।"),
    ("narrator", "কারণ সত্যিকারের ভালোবাসা কখনো ডানা কেটে দেয় না,"),
    ("narrator", "বরং উড়তে শেখায়।"),
]

heard = [w for c in json.load(open("pakhi/chunks.json", encoding="utf-8")) if not c[2].startswith("সুন্দে") for w in c[3] if not w[2].startswith("ক্যান্তে")]
norm = lambda w: re.sub(r"[^ঀ-৿]", "", w)

# align script words to heard words; unmatched script words are spread between their matched neighbours
script_words = [(i, w) for i, (_, txt) in enumerate(SCRIPT) for w in txt.split()]
A = [norm(w) for _, w in script_words]
B = [norm(h[2]) for h in heard]
start = [None] * len(A)
end = [None] * len(A)
sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
for tag, a0, a1, b0, b1 in sm.get_opcodes():
    if tag == "equal":
        for k in range(a1 - a0):
            start[a0 + k], end[a0 + k] = heard[b0 + k][0], heard[b0 + k][1]
    elif tag == "replace" and b1 > b0:  # same stretch, different spelling: spread by length
        ta, tb = heard[b0][0], heard[b1 - 1][1]
        size = np.cumsum([0] + [len(A[k]) + 1 for k in range(a0, a1)]).astype(float)
        size /= size[-1]
        for k in range(a1 - a0):
            start[a0 + k] = ta + size[k] * (tb - ta)
            end[a0 + k] = ta + size[k + 1] * (tb - ta)
# fill the rest by interpolation
known = [k for k in range(len(A)) if start[k] is not None]
for k in range(len(A)):
    if start[k] is None:
        prev = max([j for j in known if j < k], default=None)
        nxt = min([j for j in known if j > k], default=None)
        a = end[prev] if prev is not None else 0.0
        b = start[nxt] if nxt is not None else heard[-1][1]
        gap = [j for j in range(len(A)) if (prev is None or j > prev) and (nxt is None or j < nxt)]
        n = gap.index(k)
        start[k] = a + (b - a) * n / len(gap)
        end[k] = a + (b - a) * (n + 1) / len(gap)

lines = []
for i, (who, txt) in enumerate(SCRIPT):
    ks = [k for k, (li, _) in enumerate(script_words) if li == i]
    ws = [[script_words[k][1], round(start[k], 2), round(end[k], 2)] for k in ks]
    lines.append({"who": who, "a": ws[0][1], "b": ws[-1][2], "words": ws})

VO_END = heard[-1][1]
END = VO_END + 2.6  # visual hold on the last line
if len(sys.argv) > 1:
    END = float(sys.argv[1])

def W(i, k):
    if isinstance(k, str):
        k = next(j for j, w in enumerate(lines[i]["words"]) if w[0].startswith(k))
    return lines[i]["words"][k][1]
E = lambda i: lines[i]["b"]

# the big words: (text, line, word, until, colour, sound)
BIG = [
    ("উড়তে জানে না!", 1, "উড়তে", E(1) + 0.3, "yellow", "hit"),
    ("উড়তেই দেয়নি", 2, "উড়তেই", E(2) + 0.25, "red", "stamp"),
    ("খাবার", 3, "খাবার", W(3, "পানি"), "white", "pop"),
    ("পানি", 3, "পানি", W(3, "যত্ন"), "white", "pop"),
    ("যত্ন", 3, "যত্ন", E(3) + 0.1, "yellow", "ding"),
    ("দরজা বন্ধ!", 4, "খুলে", E(4) + 0.4, "red", "lock"),
    ("অনেক সম্পর্ক", 5, "অনেক", E(5) + 0.2, "yellow", "magic"),
    ("ভালোবাসার নামে", 6, "ভালোবাসার", W(6, "ছেলের"), "white", "soft"),
    ("নিয়ন্ত্রণ", 6, "নিয়ন্ত্রণ", E(6) + 0.2, "red", "stamp"),
    ("স্বপ্ন", 7, "স্বপ্ন", E(7), "yellow", "magic"),
    ("এতটাই নিয়ন্ত্রণ", 9, "এতটাই", E(9) + 0.1, "red", "hit"),
    ("বন্ধু", 10, "বন্ধু", W(10, "পছন্দ"), "white", "pop"),
    ("পছন্দ", 10, "পছন্দ", W(10, "স্বাধীনতাটুকুও"), "white", "pop"),
    ("স্বাধীনতা", 10, "স্বাধীনতাটুকুও", E(10) + 0.3, "yellow", "scratch"),
    ("স্বামী বা স্ত্রী", 11, "স্বামী", W(11, "সঙ্গীকে"), "white", "slide"),
    ("কিছুই করতে\nপারে না", 12, "কিছুই", E(12) + 0.3, "red", "stamp"),
    ("ভালোবাসা ❤", 13, "ভালোবাসা", E(13) + 0.2, "yellow", "soft"),
    ("সুন্দর অজুহাত", 14, "সুন্দর", E(14) + 0.3, "yellow", "magic"),
    ("সিদ্ধান্ত", 18, "সিদ্ধান্ত", E(18), "white", "pop"),
    ("আত্মবিশ্বাস", 19, "আত্মবিশ্বাস", W(19, "এমনকি"), "white", "pop"),
    ("পরিচয়", 19, "পরিচয়টাও", E(19) + 0.4, "red", "scratch"),
    ("গর্ব করে", 20, "গর্ব", E(20), "white", "slide"),
    ("কেউই দুর্বল\nছিল না", 23, "কেউই", E(23) + 0.2, "yellow", "hit"),
    ("দুর্বল থাকতে\nশেখানো হয়েছিল", 24, "দুর্বল", E(24) + 0.6, "red", "stamp"),
    ("নিয়ন্ত্রণ নয়", 25, "নিয়ন্ত্রণে", E(25) + 0.2, "white", "hit"),
    ("পাশে থাকা", 26, "পাশে", E(26) + 0.1, "yellow", "soft"),
    ("স্বেচ্ছায়", 27, "স্বেচ্ছায়", E(27) + 0.2, "yellow", "magic"),
    ("ডানা কাটে না", 28, "ডানা", E(28) + 0.1, "white", "hit"),
    ("ভালোবাসা ডানা কাটে না,\nউড়তে শেখায়।", 29, "বরং", END, "yellow", "magic"),
]
big = [{"text": t, "a": round(W(i, k), 2), "b": round(u, 2), "c": c} for t, i, k, u, c, _ in BIG if W(i, k) < END]

marks = {f"L{i}": l["a"] for i, l in enumerate(lines)}
total = int(END * FPS)

# ---------- audio ----------
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "pakhi/voiceover.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", "pakhi/vo48k.wav"], check=True)
with wave.open("pakhi/vo48k.wav") as w:
    nar = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
N = int(END * SR)
nar = np.pad(nar, (0, max(0, N - len(nar))))[:N]
hop = SR // FPS
rms = np.sqrt(np.convolve(nar ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.convolve(np.clip(rms[::hop][:total] / level, 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "env": [round(float(x), 2) for x in env]},
          open("src/videos/pakhi/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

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
def slide(): return sweep(1500, 380, 0.55) * np.sin(np.pi * tt(0.55) / 0.55) * 0.5
def scratch():
    t = tt(0.4)
    return noise(600, 5000, 0.4) * np.abs(np.sin(2 * np.pi * (7 * t + 6 * t * t))) * np.exp(-t * 4)
def magic():
    out = np.zeros(int(1.2 * SR))
    for j, f in enumerate([1047, 1319, 1568, 2093, 2637]):
        x = decay(np.sin(2 * np.pi * f * tt(0.7)), 7)
        out[int(j * 0.07 * SR):int(j * 0.07 * SR) + len(x)] += x * 0.4
    return out
def soft(): return decay(np.sin(2 * np.pi * 659 * tt(1.6)) + 0.4 * np.sin(2 * np.pi * 988 * tt(1.6)), 2.5, 0.02) * 0.45
def metal(f=2300):
    """cage bars: a small bright metallic clink"""
    t = tt(0.6)
    return decay(sum(np.sin(2 * np.pi * f * r * t) / (j + 1) for j, r in enumerate((1, 2.76, 5.4))) + 0.4 * noise(3000, 9000, 0.6), 9)
def lock():
    x = metal(1700) * 0.6
    x[: int(0.12 * SR)] += 0.8 * decay(noise(800, 5000, 0.12), 60)
    return x
def seeds():
    out = np.zeros(int(0.5 * SR))
    for j in range(9):
        x = decay(noise(2500, 8000, 0.03), 140) * rng.uniform(0.4, 1)
        i = int(rng.uniform(0, 0.42) * SR)
        out[i:i + len(x)] += x
    return out
def pour():
    d = 0.9
    t = tt(d)
    return noise(400, 2200, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 11 * t)) * np.sin(np.pi * t / d) * 0.6
def chirp(n=2):
    out = np.zeros(int(0.5 * SR))
    for j in range(n):
        x = decay(sweep(2600, 4200, 0.07) * np.sin(np.pi * tt(0.07) / 0.07), 10)
        out[int(j * 0.11 * SR):int(j * 0.11 * SR) + len(x)] += x
    return out
def paper():
    d = 0.35
    return noise(1500, 9000, d) * (np.abs(np.sin(2 * np.pi * 9 * tt(d))) ** 2) * np.sin(np.pi * tt(d) / d) * 0.7
def flap():
    out = np.zeros(int(0.6 * SR))
    for j in range(4):
        x = decay(noise(300, 2500, 0.08), 45)
        out[int(j * 0.13 * SR):int(j * 0.13 * SR) + len(x)] += x
    return out
def notif(): return decay(np.sin(2 * np.pi * 1760 * tt(0.15)), 18) + np.pad(decay(np.sin(2 * np.pi * 2349 * tt(0.3)), 10), (int(0.12 * SR), 0))[: int(0.3 * SR)]

fx = np.zeros(N)
def add(x, at, gain=1.0):
    i = int(at * SR)
    if 0 <= i < N:
        x = x[: N - i]
        fx[i:i + len(x)] += x * gain

SOUND = dict(hit=hit, stamp=stamp, ding=ding, slide=slide, scratch=scratch, magic=magic, soft=soft, pop=pop, lock=lock)
for t, i, k, u, c, s in BIG:
    if W(i, k) < END:
        add(SOUND[s](), W(i, k), 0.28)

# scene cues (seconds); shared with Video.tsx through timing.json
CUE = {
    "seeds": W(3, "খাবার") + 0.1, "pour": W(3, "পানি") + 0.05, "stroke": W(3, "যত্ন"),
    "reach": W(4, "দরজাটা"), "lock": W(4, "খুলে"),
    "paperIn": W(7, "স্বপ্ন") - 0.2, "paperSwap": W(8, 0) - 0.1,
}
add(chirp(2), 0.25, 0.25)
add(metal(), 0.9, 0.08)
add(seeds(), CUE["seeds"], 0.5)
add(pour(), CUE["pour"], 0.35)
add(chirp(3), CUE["stroke"] + 0.2, 0.22)
add(metal(2000), CUE["reach"] + 0.3, 0.12)
add(paper(), CUE["paperIn"], 0.35)
add(paper(), CUE["paperSwap"], 0.4)
add(flap(), W(2, "উড়তেই") - 0.2, 0.18)
cuts = [lines[i]["a"] for i in (2, 5, 6, 9, 11, 13, 15, 18, 20, 22, 25, 28) if lines[i]["a"] < END]
for c in cuts:
    add(whoosh(), c - 0.14, 0.2)
json_t = json.load(open("src/videos/pakhi/timing.json", encoding="utf-8"))
json_t["cue"] = {k: round(v, 2) for k, v in CUE.items()}
json_t["cuts"] = [round(c, 2) for c in cuts]
json.dump(json_t, open("src/videos/pakhi/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

# music: soft piano + pad; mysterious minor at the start, warmer major at the end
def pad(m, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * r * t + rng.uniform(0, 6)) for r in (0.996, 1.0, 1.004)) / 3
    return x * np.clip(t / 1.2, 0, 1) * np.clip((d - t) / 1.4, 0, 1)
def key(m, d=3.0):
    f = 440 * 2 ** ((m - 69) / 12)
    t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.3 + 0.9 * h)) for h, a in ((1, 1), (2, 0.4), (3, 0.15)))
    return x * np.clip(t / 0.006, 0, 1) * np.clip((d - t) / 0.4, 0, 1)
music = np.zeros(N)
MINOR = [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 55, 59, 64]]
MAJOR = [[36, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 57, 60, 65]]
turn = lines[25]["a"]
bar = 2.6
b = 0
while b * bar < END:
    t0 = b * bar
    c = (MAJOR if t0 >= turn - 0.5 else MINOR)[b % 4]
    lift = 1.25 if t0 >= turn - 0.5 else 1.0
    for j, m in enumerate(c):
        a = 0.07 if j else 0.1
        if music.size > int(t0 * SR):
            seg = pad(m, bar + 1.2) * a
            i = int(max(0, t0 - 0.3) * SR)
            music[i:i + len(seg)] += seg[: N - i]
    for k in range(4):
        n = c[[1, 2, 3, 2][k]] + 12
        seg = key(n) * (0.08 if k == 0 else 0.055) * lift
        i = int((t0 + k * bar / 4) * SR)
        if i < N:
            music[i:i + len(seg)] += seg[: N - i]
    b += 1

hp = signal.butter(2, 70, "highpass", fs=SR, output="sos")
voice = signal.sosfilt(hp, nar)
voice *= 0.12 / np.sqrt((voice[np.abs(voice) > 0.02] ** 2).mean())
speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
t = np.arange(N) / SR
fade = np.clip(t / 0.3, 0, 1) * np.clip((END - t) / 0.8, 0, 1)
swell = np.interp(t, [0, lines[23]["a"] - 1, lines[23]["a"], turn, END], [0.9, 0.9, 1.15, 1.25, 1.35])
mix = voice + music * 0.5 * swell * (1 - 0.45 * duck) * fade + fx * 0.8
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("pakhi/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "pakhi/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/pakhi/mix.wav"], check=True)
print("frames", total, "end", round(END, 2), "vo", VO_END)
for i, l in enumerate(lines):
    print(i, l["a"], l["b"], " ".join(w[0] for w in l["words"][:4]))
