# Transcribe every pause-separated piece of the voiceover on its own (whisper skips stretches otherwise).
# Writes bondhu/chunks2.json as [start, end, text, [[ws, we, word], ...]]
import json, sys, subprocess, re
import numpy as np
from faster_whisper import WhisperModel

raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.float32).copy()
log = subprocess.run(["ffmpeg", "-i", sys.argv[1], "-af", "silencedetect=noise=-38dB:d=0.22", "-f", "null", "-"], capture_output=True, text=True).stderr
st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", log)]
en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", log)]
dur = len(audio) / 16000
bounds = [0.0] + [(a + b) / 2 for a, b in zip(st, en)] + [dur]
m = WhisperModel("large-v3", device="cpu", compute_type="int8")
import os
done = json.load(open("bondhu/chunks2.json", encoding="utf-8")) if os.path.exists("bondhu/chunks2.json") else []
out = list(done)
for a, b in list(zip(bounds[:-1], bounds[1:]))[len(done):]:
    seg = audio[int(a * 16000):int(b * 16000)]
    segs, _ = m.transcribe(seg, language="bn", word_timestamps=True, beam_size=1, condition_on_previous_text=False, vad_filter=False)
    text, words = "", []
    for s in segs:
        text += s.text
        words += [[round(a + w.start, 2), round(a + w.end, 2), w.word.strip()] for w in s.words]
    out.append([round(a, 2), round(b, 2), text.strip(), words])
    print(round(a, 2), round(b, 2), text.strip(), flush=True)
    json.dump(out, open("bondhu/chunks2.json", "w", encoding="utf-8"), ensure_ascii=False)
json.dump(out, open("bondhu/chunks2.json", "w", encoding="utf-8"), ensure_ascii=False)
