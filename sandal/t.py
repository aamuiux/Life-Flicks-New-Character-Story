import wave, numpy as np, json
from scipy import signal
from faster_whisper import WhisperModel
def load(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return signal.resample_poly(a, 16000, w.getframerate()).astype(np.float32)
a = load("src/videos/sandal/user/narration.wav"); D = len(a)/16000
st=[float(x) for x in open("sandal/starts.txt")]; en=[float(x) for x in open("sandal/ends.txt")]
cuts=[]; s=0.0
for x,y in zip(st,en):
    cuts.append((s,x)); s=y
cuts.append((s,D))
json.dump(cuts,open("sandal/cuts.json","w"))
m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="float32")
for i,(s,e) in enumerate(cuts):
    clip = np.pad(a[int(s*16000):int(e*16000)], 4000)
    segs,_ = m.transcribe(clip, language="bn", beam_size=5, temperature=0, condition_on_previous_text=False, without_timestamps=True, initial_prompt="স্যান্ডেল, শাশুড়ি, বউ, দেড়শ টাকা, সংসার, ছেঁড়া।")
    print(i, round(s,2), round(e,2), " ".join(x.text for x in segs), flush=True)
