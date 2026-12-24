# new opening: the title line (ElevenLabs take3, Rahat - Narrator, the voice of the whole recording) replaces the old question + answer lines
import json, subprocess
c2 = json.load(open("bondhu/chunks2.json", encoding="utf-8"))
went = c2[2][3][0][0]                     # first word of "গত মাসে…" in voiceover2
HOOK_END = 5.25                           # Rahat take: speech ends ~5.20
GAP = 0.3
cut = 9.33                                # speech of "গত" actually starts at 9.45 (silencedetect)
OFF = HOOK_END + GAP - cut                # voiceover2 time + OFF = new time
subprocess.run(["ffmpeg", "-v", "error", "-y",
    "-i", "bondhu/hook/rahat.mp3", "-i", "bondhu/voiceover2.mp3", "-filter_complex",
    f"[0]atrim=0:{HOOK_END},volume=3.0dB,aresample=44100,apad=pad_dur={GAP}[h];"
    f"[1]atrim=start={cut},asetpts=PTS-STARTPTS,aresample=44100[v];[h][v]concat=n=2:v=0:a=1",
    "-ac", "1", "-b:a", "192k", "bondhu/voiceover3.mp3"], check=True)
hook = [[0.32, 0.8, "বন্ধুকে"], [0.84, 1.2, "দেওয়া"], [1.28, 1.6, "এক"], [1.72, 2.16, "অদ্ভুত"],
        [2.19, 3.08, "স্বীকৃতি"], [3.44, 3.68, "যেটা"], [3.72, 4.0, "আমি"], [4.16, 4.4, "আজও"],
        [4.44, 4.72, "ভুলতে"], [4.76, 5.2, "পারিনি"]]
out = [[0.0, 5.2, " ".join(w[2] for w in hook), hook]]
for c in c2[2:]:
    out.append([round(c[0] + OFF, 2), round(c[1] + OFF, 2), c[2], [[round(w[0] + OFF, 2), round(w[1] + OFF, 2), w[2]] for w in c[3]]])
json.dump(out, open("bondhu/chunks3.json", "w", encoding="utf-8"), ensure_ascii=False)
print("went", went, "OFF", round(OFF, 3))
