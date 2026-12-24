import json, sys, wave
import numpy as np
from scipy import signal
from faster_whisper import WhisperModel
m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="int8")
with wave.open(sys.argv[1]) as w:  # decode here: the installed PyAV is newer than faster-whisper expects
    a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    a = signal.resample_poly(a, 16000, w.getframerate()).astype(np.float32)
segs, info = m.transcribe(a, language="bn", word_timestamps=True, beam_size=5, condition_on_previous_text=False)
words = []
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}", flush=True)
    words += [{"w": w.word.strip(), "a": round(w.start, 2), "b": round(w.end, 2)} for w in s.words]
json.dump(words, open("rafi/user/words.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("WORDS", " ".join(f"{w['w']}@{w['a']}-{w['b']}" for w in words))
