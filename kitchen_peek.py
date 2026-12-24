import wave, numpy as np, sys
from scipy import signal
from faster_whisper import WhisperModel
with wave.open("src/videos/sandal/user/narration.wav") as w:
    a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32)/32768
a = signal.resample_poly(a,2,3).astype(np.float32)
m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="float32")
for s,e in [(0,14),(14,28)]:
    segs,_ = m.transcribe(a[int(s*16000):int(e*16000)], language="bn", beam_size=5, temperature=0, condition_on_previous_text=False, without_timestamps=True)
    print(s, " ".join(x.text for x in segs), flush=True)
