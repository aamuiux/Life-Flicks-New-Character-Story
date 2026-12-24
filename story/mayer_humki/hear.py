# python hear.py <take> [from] [to] : prints what the speech recogniser hears, to check the words
import sys, subprocess, numpy as np
from faster_whisper import WhisperModel
n=sys.argv[1]; cut=["-ss",sys.argv[2],"-to",sys.argv[3]] if len(sys.argv)>3 else []
a=np.frombuffer(subprocess.run(["ffmpeg","-v","error",*cut,"-i",f"vo/{n}.mp3","-ar","16000","-ac","1","-f","f32le","-"],capture_output=True).stdout,np.float32)
m=WhisperModel("medium",device="cpu",compute_type="int8",cpu_threads=2)
s,_=m.transcribe(a,language="bn",beam_size=1,condition_on_previous_text=False,without_timestamps=False,max_new_tokens=200)
for x in s: print(n,round(x.start,1),x.text.strip(),flush=True)
