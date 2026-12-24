import wave, numpy as np
from scipy import signal
from faster_whisper import WhisperModel
def load(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        return signal.resample_poly(a, 16000, w.getframerate()).astype(np.float32)
m = WhisperModel("Systran/faster-whisper-medium", device="cpu", compute_type="float32")
a = load("rafi/user/narration.wav")
print("rms", np.sqrt((a**2).mean()), len(a)/16000)
# each pause-separated phrase on its own
cuts = [(0,3.9),(4.4,8.4),(8.65,11.0),(11.15,12.1),(12.6,14.3),(14.7,19.25),(19.6,22.6),(23.1,24.2),(24.3,26.85),(27.3,30.35),(30.5,31.95),(32.2,33.6),(34.2,37.05),(37.45,39.05),(39.55,40.8),(41.0,42.5),(42.8,44.25),(44.45,45.45),(45.7,47.2),(47.7,49.2)]
for i,(s,e) in enumerate(cuts):
    clip = np.pad(a[int(s*16000):int(e*16000)], 4000)
    segs,_ = m.transcribe(clip, language="bn", beam_size=5, temperature=0, condition_on_previous_text=False, without_timestamps=True,
        initial_prompt="কুকুর কামড়ালে মানুষের রেবিস হতে পারে। বিচ্ছু। হৃদয়ে আঘাত, কষ্ট, ব্যথা, যন্ত্রণা।")
    print(chr(65+i), s, e, " ".join(x.text for x in segs), flush=True)
