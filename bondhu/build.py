# Word timing, music, sound effects and final mix for "দুই বন্ধুর অদ্ভুত বিশ্বাস".
# Writes src/videos/bondhu/timing.json and public/bondhu/mix.wav.  Run: python bondhu/build.py
import json, os, subprocess, wave, difflib, re
import numpy as np
from scipy import signal

SR, FPS = 48000, 60
rng = np.random.default_rng(7)
os.makedirs("public/bondhu", exist_ok=True)

# the script, verbatim (as recorded), split into on-screen lines: (key, who, text). who: narrator, me (the narrator's own quoted words), uncle
SCRIPT = [
    ("q", "narrator", "বন্ধুকে দেওয়া এক অদ্ভুত স্বীকৃতি..."),
    ("ans", "narrator", "যেটা আমি আজও ভুলতে পারিনি।"),
    ("went", "narrator", "গত মাসে আমার ফ্ল্যাটের এক আংকেলকে দেখতে হাসপাতালে গিয়েছিলাম।"),
    ("saw", "narrator", "দেখি, বেডের পাশে আরেকজন বয়স্ক মানুষ চুপচাপ বসে আছেন।"),
    ("nights", "narrator", "শুনলাম... তিন রাত ধরে উনি একবারও বাড়ি যাননি।"),
    ("ask0", "narrator", "আমি জিজ্ঞেস করলাম,"),
    ("ask", "me", "আংকেল, উনি কি আপনার ভাই?"),
    ("smile", "narrator", "আংকেল একটু হাসলেন। বললেন,"),
    ("friend", "uncle", "ভাই না বাবা... বন্ধু।"),
    ("pants", "uncle", "সেই হাফপ্যান্ট পরার বয়স থেকে বন্ধু।"),
    ("partner", "uncle", "আমার বিজনেস পার্টনারও।"),
    ("surp0", "narrator", "আমি একটু অবাক হয়ে বললাম,"),
    ("surp", "me", "বন্ধু আবার বিজনেস পার্টনার?"),
    ("spoil", "me", "বন্ধুর সাথে ব্যবসা করতে গেলে তো বেশিরভাগ সময় সম্পর্কটাই নষ্ট হয়ে যায়।"),
    ("said", "narrator", "আংকেল বললেন,"),
    ("fights", "uncle", "ঠিকই বলেছ। লাভ-লোকসান অনেক দেখেছি, ঝগড়াও কম হয়নি।"),
    ("never", "uncle", "কিন্তু... একটা জিনিস কখনো নষ্ট হয়নি।"),
    ("soft", "narrator", "তারপর আস্তে করে বললেন,"),
    ("belief", "uncle", "আমার একটা বিশ্বাস আছে।"),
    ("hashr", "uncle", "হাশরের দিন আমি যদি পিছনে পড়ে যাই..."),
    ("plead", "uncle", "ও হয়তো আল্লাহর কাছে সুপারিশ করে বলবে,"),
    ("dua", "uncle", "ইয়া আল্লাহ, ওকে রেখে আমি কীভাবে যাই? ওকেও মাফ করে দিন।"),
    ("amazed", "narrator", "আমি শুনে অবাক হয়ে গেলাম।"),
    ("hall", "narrator", "হাসপাতালের করিডোরে দাঁড়িয়ে কথাটা অনেকক্ষণ মাথা থেকে সরাতে পারিনি।"),
    ("such", "narrator", "এক বন্ধু... আরেক বন্ধুকে নিয়ে এমন কমপ্লিমেন্ট দিতে পারে?"),
    ("thought", "narrator", "এতদিন ভাবতাম, বন্ধু মানে একসাথে ঘোরা, হাসাহাসি, দুষ্টামি আর গোপন কথা শেয়ার করা।"),
    ("real", "narrator", "কিন্তু আসল বন্ধু হয়তো সে-ই... যার ব্যাপারে মনে কোনো সংশয় থাকে না।"),
    ("eyes", "narrator", "চোখ বন্ধ করেও যার ওপর এই বিশ্বাসটুকু রাখা যায়।"),
    ("are", "narrator", "ভাবলাম, আরে!"),
    ("mine", "narrator", "আমারও তো এমন দু-একজন বন্ধু আছে। হয়তো আমাদের সবারই আছে।"),
    ("year", "narrator", "বছরে হয়তো দুই-তিনবার কথা হয়।"),
    ("busy", "narrator", "সবাই নিজের সংসার আর নিজের লড়াই নিয়ে ব্যস্ত।"),
    ("apart", "narrator", "জীবনের গল্পে আমরা খুব বেশি সময় একসাথে থাকি না।"),
    ("part", "narrator", "তবুও কোনো একভাবে একে অপরের জীবনের অংশ হয়ে আছি।"),
    ("last", "narrator", "আর জানি... শেষ দিনে আমরা একে অন্যকে খুঁজব।"),
    ("unsaid", "narrator", "এই কথাগুলো ওদের সামনে কখনো বলা হয়নি,"),
    ("here", "narrator", "আর বলা হবে বলে মনেও হয় না। তাই এখানেই বলে রাখলাম।"),
    ("truth", "narrator", "একটা সত্যি কথা বলি।"),
    ("hell", "narrator", "জাহান্নামের দিকে হাত ধরে টেনে নেওয়ার মানুষের অভাব কখনো হবে না।"),
    ("heaven", "narrator", "কিন্তু জান্নাতে টেনে নেওয়ার মতো... কতজন মানুষ আছে আমাদের মাঝে?"),
    ("door", "narrator", "জান্নাতের দরজায় দাঁড়িয়ে আপনার নাম ধরে ডাকবে..."),
    ("have", "narrator", "এমন বন্ধু কি আপনার আছে?"),
    ("mention", "narrator", "থাকলে কমেন্টে তাকে মেনশন করুন।"),
    ("talk", "narrator", "হয়তো হাজারো ব্যস্ততার মাঝে... আপনাদের একটু কথা হয়ে যাবে।"),
    ("miss", "narrator", "যদি আপনিও বন্ধুদের মিস করেন..."),
    ("follow", "narrator", "ফলো আর সাবস্ক্রাইব করে রাখুন। এমন অদ্ভুত গল্পগুলো আপনার জন্যই।"),
]
KEYS = [k for k, _, _ in SCRIPT]
# silent holds inserted into the voice after these lines (seconds): the hands moment and the unanswered question
GAPS = {"dua": 2.6, "heaven": 1.6}

# drop what whisper made up in the silences (a stutter in the pause after the prayer, babble after the last word)
heard = [w for c in json.load(open(os.environ.get("CHUNKS", "bondhu/chunks3.json"), encoding="utf-8"))
         if not c[2].startswith("স্যানে") and c[0] < float(os.environ.get("CUT_AFTER", "999")) for w in c[3]]
norm = lambda w: re.sub(r"[^ঀ-৿]", "", w)
# stretches of the recording to drop (ElevenLabs said "আংকেল বললেন" twice): words inside go, later words move up
REMOVE = [(40.98, 42.01)]  # voiceover3 time (voiceover2 44.76..45.79, opening shortened by 3.78 s)
def cutmap(t):
    for a, b in REMOVE:
        if t >= b:
            t -= b - a
    return t
heard = [[round(cutmap(w[0]), 2), round(cutmap(w[1]), 2), w[2]] for w in heard if not any(a <= w[0] < b for a, b in REMOVE)]

# align script words to heard words; unmatched script words are spread between their matched neighbours
script_words = [(i, w) for i, (_, _, txt) in enumerate(SCRIPT) for w in txt.split()]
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

# where the holds go, in the original recording's time, and how to shift everything after them
# hand fixes where the aligner drifted: (line, word index) -> start in the recording
FIX = {("amazed", 0): 64.39, ("amazed", 1): 64.82}
for (key, wi), at in FIX.items():
    k = [j for j, (li, _) in enumerate(script_words) if SCRIPT[li][0] == key][wi]
    start[k] = at
    if k > 0 and end[k - 1] > at:
        end[k - 1] = at - 0.05
raw_end = {SCRIPT[i][0]: max(end[k] for k, (li, _) in enumerate(script_words) if li == i) for i in range(len(SCRIPT))}
raw_start = {SCRIPT[i][0]: min(start[k] for k, (li, _) in enumerate(script_words) if li == i) for i in range(len(SCRIPT))}
nxt = {KEYS[i]: KEYS[i + 1] for i in range(len(KEYS) - 1)}
# the hold after the prayer goes right after the last word, before the narrator's exhale
cuts = sorted(((raw_end[k] + 0.15) if k == "dua" else (raw_end[k] + raw_start[nxt[k]]) / 2, g) for k, g in GAPS.items())
shift = lambda t, is_end=False: t + sum(g for c, g in cuts if (t > c if is_end else t >= c))

lines = []
for i, (key, who, txt) in enumerate(SCRIPT):
    ks = [k for k, (li, _) in enumerate(script_words) if li == i]
    ws = [[script_words[k][1], round(shift(start[k]), 2), round(shift(end[k], True), 2)] for k in ks]
    lines.append({"k": key, "who": who, "a": ws[0][1], "b": ws[-1][2], "words": ws})
LK = {l["k"]: l for l in lines}

VO_END = shift(heard[-1][1])
END = VO_END + 3.4

def W(key, pre):
    l = LK[key]
    for w in l["words"]:
        if norm(w[0]).startswith(norm(pre)):
            return w[1]
    raise KeyError(f"{pre} not in {key}")
L = lambda k: LK[k]["a"]
E = lambda k: LK[k]["b"]
HOLD = lambda k: E(k) + GAPS.get(k, 0)

# big words: (text, start, until, colour, sound, soft)
BIG = [
    # the title itself (with the red "অদ্ভুত" sticker) is drawn by HookTitle in Video.tsx from frame 0
    ("যেটা আজও\n*ভুলতে পারিনি…*", L("ans") + 0.05, L("went") - 0.05, "white", "soft", True),
    ("৩ রাত!", W("nights", "তিন"), E("nights") + 0.3, "yellow", "hit", False),
    ("বন্ধু!", W("friend", "বন্ধু"), E("friend") + 0.15, "yellow", "ding", False),
    ("হাফপ্যান্টের বয়স\nথেকে *বন্ধু!*", W("pants", "হাফপ্যান্ট"), E("pants") + 0.1, "white", "magic", False),
    ("বিজনেস পার্টনার", W("partner", "বিজনেস"), E("partner") + 0.2, "yellow", "pop", False),
    ("সম্পর্ক *নষ্ট?*", W("spoil", "সম্পর্কটাই"), E("spoil") + 0.3, "white", "stamp", False),
    ("লাভ-লোকসান", W("fights", "লাভ"), W("fights", "ঝগড়াও") - 0.05, "white", "pop", False),
    ("ঝগড়া!", W("fights", "ঝগড়াও"), E("fights") + 0.2, "red", "hit", False),
    ("একটা জিনিস\nকখনো নষ্ট হয়নি", W("never", "একটা"), E("never") + 0.5, "white", "soft", True),
    ("বিশ্বাস", W("belief", "বিশ্বাস"), E("belief") + 0.3, "white", None, True),
    ("হাশরের দিন", W("hashr", "হাশরের"), E("hashr") + 0.1, "gold", None, True),
    ("সুপারিশ", W("plead", "সুপারিশ"), E("plead") + 0.1, "gold", None, True),
    ("ওকেও মাফ\nকরে দিন", W("dua", "ওকেও"), E("dua") + 0.15, "gold", None, True),
    ("এমন কমপ্লিমেন্ট?", W("such", "এমন"), E("such") + 0.3, "yellow", "pop", False),
    ("বন্ধু *মানে*…", L("thought"), E("thought") + 0.2, "white", "pop", False),
    ("চোখ বন্ধ করেও\n*বিশ্বাস*", W("eyes", "চোখ"), E("eyes") + 0.3, "white", "soft", True),
    ("আরে!", W("are", "আরে"), E("are") + 0.2, "yellow", "pop", False),
    ("বছরে ২-৩ বার", W("year", "বছরে"), E("year") + 0.2, "yellow", "hit", False),
    ("জীবনে *দূরে* থাকি…", W("apart", "জীবনের"), E("apart") + 0.2, "white", "pop", False),
    ("তবুও *জীবনের অংশ*", W("part", "তবুও"), E("part") + 0.3, "white", "pop", False),
    ("শেষ দিনে\n*খুঁজব*", W("last", "শেষ"), E("last") + 0.6, "gold", "magic", True),
    ("জাহান্নামের দিকে\nটানার মানুষ", W("hell", "জাহান্নামের"), E("hell") + 0.2, "red", "stamp", False),
    ("জান্নাতে টানার\nমানুষ *কতজন?*", W("heaven", "জান্নাতে"), HOLD("heaven") - 0.1, "gold", "soft", True),
    ("নাম ধরে ডাকবে…", W("door", "নাম"), E("door") + 0.2, "gold", "soft", True),
    ("এমন বন্ধু কি\n*আপনার* আছে?", W("have", "এমন"), E("have") + 0.4, "white", "soft", True),
    ("কমেন্টে *মেনশন* করুন", W("mention", "কমেন্টে"), E("mention") + 0.3, "white", "pop", False),
    ("একটু *কথা*\nহয়ে যাক…", W("talk", "আপনাদের"), E("talk") + 0.15, "white", "soft", True),
    ("বন্ধুদের\n*মিস* করেন?", W("miss", "বন্ধুদের"), L("follow") - 0.05, "white", "soft", True),
    ("এমন _অদ্ভুত_ গল্পগুলো\n*আপনার জন্যই*", W("follow", "এমন"), END, "white", "magic", False),
]
# a character's line with a big word shows no bubble at all, so its first big word starts with the line
BIG = [list(x) for x in BIG]
for l in lines:
    if l["who"] == "narrator":
        continue
    inl = [x for x in BIG if l["a"] - 0.05 <= x[1] <= l["b"]]
    if inl:
        inl[0][1] = min(inl[0][1], l["a"])
BIG_Y = {"বন্ধু *মানে*…": 330, "জীবনে *দূরে* থাকি…": 330, "তবুও *জীবনের অংশ*": 330, "সুপারিশ": 255}  # above the polaroids; above the friend's face in the close-up
big = [{"text": t, "a": round(a, 2), "b": round(u, 2), "c": c, "soft": s, **({"y": BIG_Y[t]} if t in BIG_Y else {})} for t, a, u, c, _, s in BIG]

total = int(END * FPS)

# ---------- voice, with the holds ----------
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "bondhu/voiceover3.mp3", "-ac", "1", "-ar", str(SR), "-c:a", "pcm_s16le", "bondhu/vo48k.wav"], check=True)
with wave.open("bondhu/vo48k.wav") as w:
    raw = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float64) / 32768
for a, b in sorted(REMOVE, reverse=True):
    i, j = int(a * SR), int(b * SR)
    raw = np.concatenate([raw[:i], raw[j:]])
parts, prev = [], 0
for c, g in cuts:
    i = int(c * SR)
    parts += [raw[prev:i], np.zeros(int(g * SR))]
    prev = i
parts.append(raw[prev:])
nar = np.concatenate(parts)
N = int(END * SR)
nar = np.pad(nar, (0, max(0, N - len(nar))))[:N]
hop = SR // FPS
rms = np.sqrt(np.convolve(nar ** 2, np.ones(hop * 2) / (hop * 2), "same"))
level = np.percentile(rms[rms > 0.01], 90)
env = np.convolve(np.clip(rms[::hop][:total] / level, 0, 1), [0.25, 0.5, 0.25], "same")
json.dump({"total": total, "lines": lines, "big": big, "gaps": GAPS, "env": [round(float(x), 2) for x in env]},
          open("src/videos/bondhu/timing.json", "w", encoding="utf-8"), ensure_ascii=False)

# ---------- sound effects ----------
def tt(d): return np.arange(int(d * SR)) / SR
def sweep(f0, f1, d):
    t = tt(d)
    return np.sin(2 * np.pi * np.cumsum(f0 * (f1 / f0) ** (t / d)) / SR)
def noise(lo, hi, d):
    return signal.sosfilt(signal.butter(2, [lo, hi], "bandpass", fs=SR, output="sos"), rng.standard_normal(int(d * SR)))
def decay(x, k, atk=0.003):
    t = np.arange(len(x)) / SR
    return x * np.exp(-t * k) * np.clip(t / atk, 0, 1)
def tone(f, d, k=3, atk=0.01): return decay(np.sin(2 * np.pi * f * tt(d)) + 0.3 * np.sin(4 * np.pi * f * tt(d)), k, atk)
def pop(): return decay(sweep(380, 920, 0.09), 28)
def whoosh(d=0.32):
    return noise(500, 4500, d) * np.sin(np.pi * tt(d) / d) ** 3 * 0.55
def hit(): return decay(sweep(190, 55, 0.35), 11) + 0.45 * decay(noise(1500, 7000, 0.35), 45)
def stamp(): return decay(sweep(130, 45, 0.45), 8) + 0.7 * decay(noise(200, 2500, 0.45), 30)
def ding(): return decay(np.sin(2 * np.pi * 1318 * tt(0.9)) + 0.5 * np.sin(2 * np.pi * 2637 * tt(0.9)), 5) * 0.55
def scratch():
    t = tt(0.3)
    return noise(900, 6000, 0.3) * np.abs(np.sin(2 * np.pi * (9 * t + 10 * t * t))) * np.exp(-t * 5)
def magic():
    out = np.zeros(int(1.2 * SR))
    for j, f in enumerate([1047, 1319, 1568, 2093, 2637]):
        x = decay(np.sin(2 * np.pi * f * tt(0.7)), 7)
        out[int(j * 0.07 * SR):int(j * 0.07 * SR) + len(x)] += x * 0.4
    return out
def soft(): return decay(np.sin(2 * np.pi * 659 * tt(1.6)) + 0.4 * np.sin(2 * np.pi * 988 * tt(1.6)), 2.5, 0.02) * 0.45
def beep(): return decay(np.sin(2 * np.pi * 1000 * tt(0.14)), 12, 0.004) * (tt(0.14) < 0.12)
def tick(): return decay(noise(2500, 7000, 0.03), 150) + 0.4 * decay(np.sin(2 * np.pi * 3200 * tt(0.03)), 120)
def bead(): return decay(noise(1500, 5000, 0.04), 110) * 0.8 + 0.3 * decay(np.sin(2 * np.pi * 2100 * tt(0.04)), 90)
def step(): return decay(noise(80, 900, 0.12), 40) * 0.9
def rustle(d=0.6): return noise(800, 6000, d) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 7 * tt(d)))) * np.sin(np.pi * tt(d) / d) * 0.5
def bell():
    out = np.zeros(int(1.7 * SR))
    for j in range(2):
        x = decay(sum(np.sin(2 * np.pi * 880 * r * tt(1.2)) / (i + 1) for i, r in enumerate((1, 2.4, 3.9))), 3.5)
        out[int(j * 0.42 * SR):int(j * 0.42 * SR) + len(x)] += x * 0.5
    return out
def clink(f=2600): return decay(sum(np.sin(2 * np.pi * f * r * tt(0.5)) / (j + 1) for j, r in enumerate((1, 2.76, 5.4))), 12) * 0.5
def thump(): return decay(sweep(110, 50, 0.3), 14)
def page(): return noise(1500, 9000, 0.35) * (np.abs(np.sin(2 * np.pi * 9 * tt(0.35))) ** 2) * np.sin(np.pi * tt(0.35) / 0.35) * 0.7
def rain(d):
    x = noise(1200, 9000, d) * 0.35 + noise(200, 1200, d) * 0.2
    return x * np.clip(tt(d) / 0.6, 0, 1) * np.clip((d - tt(d)) / 0.6, 0, 1)
def rumble(d):
    t = tt(d)
    return noise(60, 500, d) * (0.6 + 0.4 * np.sin(2 * np.pi * 13 * t)) * np.sin(np.pi * t / d) * 0.8
def shutter(): return np.pad(decay(noise(2000, 8000, 0.05), 80), (0, int(0.08 * SR))) + np.pad(decay(noise(1500, 6000, 0.06), 70), (int(0.07 * SR), 0))
def ring(): return decay(np.sin(2 * np.pi * 2300 * tt(0.5)) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * tt(0.5)))), 5) * 0.5
def chirp(n=3):
    out = np.zeros(int(0.8 * SR))
    for j in range(n):
        x = decay(sweep(2800, 4400, 0.08) * np.sin(np.pi * tt(0.08) / 0.08), 10)
        out[int(j * 0.13 * SR):int(j * 0.13 * SR) + len(x)] += x
    return out
def drone(d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in (55, 55.4, 82.4)) / 3
    return x * np.clip(t / 1.5, 0, 1) * np.clip((d - t) / 1.5, 0, 1) + noise(150, 900, d) * 0.15 * np.sin(np.pi * t / d)
def piano(m, d=3.0):
    f = 440 * 2 ** ((m - 69) / 12)
    t = tt(d)
    x = sum(a * np.sin(2 * np.pi * f * h * t) * np.exp(-t * (1.3 + 0.9 * h)) for h, a in ((1, 1), (2, 0.4), (3, 0.15)))
    return x * np.clip(t / 0.006, 0, 1) * np.clip((d - t) / 0.4, 0, 1)

fx = np.zeros(N)
amb = np.zeros(N)
def add(x, at, gain=1.0, buf=None):
    buf = fx if buf is None else buf
    i = int(at * SR)
    if 0 <= i < N:
        x = x[: N - i]
        buf[i:i + len(x)] += x * gain

SOUND = dict(hit=hit, stamp=stamp, ding=ding, magic=magic, soft=soft, pop=pop)
for t, a, u, c, s, _ in BIG:
    if s:
        add(SOUND[s](), max(a, 0), 0.18)

add(hit(), 0.0, 0.5)
add(whoosh(0.3), 0.0, 0.3)
t = 0.5
while t < L("went") - 0.3:
    add(thump(), t, 0.16)
    add(thump(), t + 0.22, 0.09)
    t += 1.05
# hook: the title is on screen from frame 0; "অদ্ভুত" stamps, "স্বীকৃতি" slams, then the title flies off
add(stamp(), W("q", "অদ্ভুত") - 0.06, 0.2)
add(hit(), W("q", "স্বীকৃতি") - 0.06, 0.22)
add(whoosh(0.4), L("ans") - 0.15, 0.3)

# hospital scenes: a soft monitor beep every second, quieter in the corridor
hospital = [(0, L("pants")), (L("surp0"), L("fights")), (L("soft"), L("thought")), (L("door"), END - 0.5)]
for a, b in hospital:
    t = a + 0.3
    while t < b:
        far = L("amazed") <= t < L("thought")
        add(beep(), t, 0.05 if far else 0.09, amb)
        t += 1.0
# beads clicking while they turn (they stop at "সুপারিশ" and stay still until dawn)
for a, b in [(L("went"), L("pants")), (L("surp0"), L("fights")), (L("soft"), W("plead", "সুপারিশ"))]:
    t = a + 0.2
    while t < b:
        add(bead(), t, 0.06, amb)
        t += 0.62
add(bead(), W("plead", "সুপারিশ"), 0.35)

# arrival: footsteps, the friend straightening the blanket, the clock racing through three nights
for j in range(6):
    add(step(), L("went") + 0.1 + j * 0.4, 0.3)
add(rustle(), W("saw", "চুপচাপ"), 0.3)
for j in range(24):
    add(tick(), W("nights", "তিন") + j * 0.066, 0.25)
# childhood: school bell; the shop: hammer
add(bell(), L("pants") + 0.05, 0.3)
for j in range(4):
    add(clink(1900), L("partner") + 0.14 + j * 0.571, 0.3)
add(page(), L("fights") + 0.1, 0.4)
add(thump(), W("fights", "ঝগড়াও") + 0.05, 0.4)
for j in range(4):
    add(step(), W("fights", "ঝগড়াও") + 0.75 + j * 0.33, 0.35)
add(rain(E("never") - L("never") + 0.6), L("never") - 0.1, 0.12, amb)
add(clink(3000), W("never", "একটা") + 0.3, 0.35)
# the hands: one piano note
add(piano(64, 4.0) * 0.5 + piano(71, 4.0) * 0.25, E("dua") + 1.75, 0.16)
# corridor: trolley
add(rumble(E("hall") - L("hall")), L("hall"), 0.35)
# polaroids
for pre in ("ঘোরা", "দুষ্টামি", "গোপন"):
    add(shutter(), W("thought", pre) - 0.1, 0.45)
# rickshaw: bell, street hum; phone; typing then deleting
add(ring(), L("are") - 0.2, 0.3)
add(rumble(E("year") - L("are") + 0.5) * 0.4, L("are") - 0.2, 0.3, amb)
add(rumble(E("here") - L("unsaid") + 0.5) * 0.4, L("unsaid") - 0.2, 0.3, amb)
for j in range(7):
    add(tick(), L("mine") + 0.1 + j * 0.18, 0.12)
for j in range(9):
    add(tick(), L("unsaid") + 0.4 + j * (E("unsaid") - L("unsaid") - 0.4) / 9, 0.18)
for j in range(14):
    add(tick(), L("here") + j * 0.07, 0.15)
# the dark lane: a low drone and wind; the shadows dissolve
add(drone(HOLD("heaven") - L("truth") + 0.8), L("truth") - 0.2, 0.05, amb)
add(whoosh(0.8), L("heaven"), 0.35)
# dawn: birds, the light; end card
for j in range(6):
    add(chirp(2 + j % 2), L("door") + 0.3 + j * 1.7, 0.1, amb)
add(magic(), L("door") + 0.1, 0.18)
add(pop(), W("talk", "আপনাদের"), 0.3)
add(pop(), W("follow", "ফলো"), 0.4)
add(pop(), W("follow", "সাবস্ক্রাইব"), 0.4)
add(ding(), W("follow", "সাবস্ক্রাইব") + 0.35, 0.25)
# scene changes
for k in ("went", "pants", "partner", "surp0", "fights", "never", "amazed", "thought", "real", "are", "busy", "unsaid", "truth", "door"):
    add(whoosh(), L(k) - 0.14, 0.18)
add(whoosh(), E("dua") + 0.15, 0.12)

# ---------- music: soft piano + pad, only where the story wants it ----------
MINOR = [[45, 57, 60, 64], [41, 57, 60, 65], [43, 55, 59, 62], [40, 55, 59, 64]]
MAJOR = [[36, 55, 60, 64], [43, 55, 59, 62], [45, 57, 60, 64], [41, 57, 60, 65]]
def pad(m, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * 440 * 2 ** ((m - 69) / 12) * r * t + rng.uniform(0, 6)) for r in (0.996, 1.0, 1.004)) / 3
    return x * np.clip(t / 1.2, 0, 1) * np.clip((d - t) / 1.4, 0, 1)
music = np.zeros(N)
def section(a, b, chords, gain=1.0, keys=True):
    seg = np.zeros(int((b - a + 7) * SR))
    bar, n = 2.6, 0
    while n * bar < b - a:
        c = chords[n % 4]
        for j, m in enumerate(c):
            x = pad(m, bar + 1.2) * (0.1 if j == 0 else 0.07)
            i = int(n * bar * SR)
            seg[i:i + len(x)] += x
        if keys:
            for q in range(4):
                x = piano(c[[1, 2, 3, 2][q]] + 12) * (0.08 if q == 0 else 0.055)
                i = int((n * bar + q * bar / 4) * SR)
                seg[i:i + len(x)] += x
        n += 1
    t = np.arange(len(seg)) / SR
    seg *= np.clip(t / 1.0, 0, 1) * np.clip((b - a - t) / 1.2, 0, 1)
    i = int(a * SR)
    seg = seg[: N - i]
    music[i:i + len(seg)] += seg * gain
section(L("went") - 0.2, L("pants"), MINOR, 0.8)
section(L("pants"), L("surp0"), MAJOR, 0.9)
section(L("surp0"), W("never", "একটা") - 0.3, MINOR, 0.8)
section(W("never", "একটা"), L("soft") + 0.6, MAJOR, 0.55, keys=False)
section(L("amazed") + 0.6, L("thought"), MINOR, 0.5, keys=False)
section(L("thought"), L("are"), MINOR, 0.8)
section(L("are"), L("unsaid"), MAJOR, 1.0)
section(L("unsaid"), L("truth") + 0.4, MINOR, 0.6)
section(L("door") - 0.3, END, MAJOR, 1.1)

hp = signal.butter(2, 70, "highpass", fs=SR, output="sos")
voice = signal.sosfilt(hp, nar)
voice *= 0.12 / np.sqrt((voice[np.abs(voice) > 0.02] ** 2).mean())
speak = (signal.sosfiltfilt(signal.butter(1, 8, fs=SR, output="sos"), np.abs(voice)) > 0.015).astype(float)
duck = np.clip(signal.sosfiltfilt(signal.butter(1, 2.5, fs=SR, output="sos"), speak), 0, 1)
t = np.arange(N) / SR
fade = np.clip(t / 0.05, 0, 1) * np.clip((END - t) / 1.0, 0, 1)
mix = voice + (music * 0.38 * (1 - 0.6 * duck) + amb * 0.8 * (1 - 0.65 * duck)) * fade + fx * 0.6 * (1 - 0.55 * duck)
# report every half second where the bed (music + ambience + effects) gets within 10 dB of the voice while someone speaks
bed = mix - voice
win = SR // 2
vr = np.sqrt(np.mean(voice[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
br = np.sqrt(np.mean(bed[:N // win * win].reshape(-1, win) ** 2, axis=1)) + 1e-9
talk = vr > 0.04
loud = [(round(i * 0.5, 1), round(20 * np.log10(br[i] / vr[i]), 1)) for i in range(len(vr)) if talk[i] and br[i] / vr[i] > 0.32]
print("bed louder than voice -10 dB at:", loud)
parts = {"music": music * 0.38 * (1 - 0.6 * duck) * fade, "amb": amb * 0.8 * (1 - 0.65 * duck) * fade, "fx": fx * 0.6 * (1 - 0.55 * duck)}
for at, _ in loud:
    i = int(at * SR)
    print(at, {k: round(20 * np.log10(np.sqrt(np.mean(v[i:i + win] ** 2)) / vr[int(at * 2)] + 1e-9), 1) for k, v in parts.items()})
mix /= max(1.0, np.abs(mix).max() / 0.97)
with wave.open("bondhu/premix.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype(np.int16).tobytes())
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "bondhu/premix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", "public/bondhu/mix.wav"], check=True)
print("frames", total, "end", round(END, 2), "vo", round(VO_END, 2))
for l in lines:
    print(l["k"], l["a"], l["b"], " ".join(w[0] for w in l["words"][:4]))
