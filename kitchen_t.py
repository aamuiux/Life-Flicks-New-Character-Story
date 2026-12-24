import wave, numpy as np, re
from scipy import signal
from faster_whisper import WhisperModel
def load(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return signal.resample_poly(a, 16000, w.getframerate()).astype(np.float32)
a = load("src/videos/kitchen/user/narration.wav")
sil = [6.75,7.48,12.46,12.91,15.39,15.89,18.76,19.25,20.60,21.05,27.14,27.64,29.25,29.62,38.79,39.37,41.56,41.93,43.56,43.93,51.71,52.06,54.33,54.78,57.18,57.55,58.55,58.98,64.97,65.40,66.67,67.05,74.62,75.08,80.96,81.31,86.59,87.10,88.21,88.57]
pts=[0]+sil+[len(a)/16000]
cuts=[(pts[i],pts[i+1]) for i in range(0,len(pts)-1,2)]
m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="float32")
for i,(s,e) in enumerate(cuts):
    clip = np.pad(a[int(s*16000):int(e*16000)], 4000)
    segs,_ = m.transcribe(clip, language="bn", beam_size=5, temperature=0, condition_on_previous_text=False, without_timestamps=True,
        initial_prompt="স্বামী অফিস, বউ রান্নাঘর, শাশুড়ি গোসল, চুলা, ভাত, মা।")
    print(i, round(s,2), round(e,2), " ".join(x.text for x in segs), flush=True)
