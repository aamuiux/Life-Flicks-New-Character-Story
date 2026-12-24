# python hear.py <take>:<from>:<to> ... : prints what the speech recogniser hears, to check the words (model loaded once)
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
m = WhisperModel("medium", device="cpu", compute_type="int8", cpu_threads=3)
for part in sys.argv[1:]:
    n, a, b = part.split(":")
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-ss", a, "-to", b, "-i", f"vo/{n}.mp3", "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True).stdout, np.float32)
    s, _ = m.transcribe(x, language="bn", beam_size=1, condition_on_previous_text=False, max_new_tokens=120)
    print(part, " / ".join(y.text.strip() for y in s), flush=True)
