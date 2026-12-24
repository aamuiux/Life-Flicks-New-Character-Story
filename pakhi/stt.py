# Word timestamps for the voiceover (faster-whisper large-v3, CPU). Writes pakhi/words.json as [start, end, word]
import json, sys
from faster_whisper import WhisperModel

import subprocess, numpy as np
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
src = np.frombuffer(raw, np.float32).copy()
m = WhisperModel("large-v3", device="cpu", compute_type="int8")
prompt = "একটা পাখিকে খাঁচায় বন্দি রাখার পর, মালিক একদিন বলল— পাখিটা উড়তে জানে না! ভালোবাসা মানে কাউকে নিজের নিয়ন্ত্রণে রাখা নয়।"
segs, _ = m.transcribe(src, language="bn", word_timestamps=True, beam_size=5, initial_prompt=prompt, vad_filter=False, condition_on_previous_text=False, clip_timestamps=[0,3.9,5.4,6.3,8.1,10.7,14.3,17.5,20.6,25.0,27.6,29.7,38.1,40.1,42.2,45.0,51.3,53.4,55.9,58.1,65.4,67.9,71.5,73.3,75.4,78.0,81.3,85.8,87.7,91.4,92.8])
words, lines = [], []
for s in segs:
    lines.append([round(s.start, 2), round(s.end, 2), s.text.strip()])
    for w in s.words:
        words.append([round(w.start, 2), round(w.end, 2), w.word.strip()])
json.dump(words, open("pakhi/words.json", "w", encoding="utf-8"), ensure_ascii=False)
json.dump(lines, open("pakhi/segments.json", "w", encoding="utf-8"), ensure_ascii=False, indent=0)
print("words", len(words))

