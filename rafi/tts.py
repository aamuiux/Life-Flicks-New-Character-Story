# Bangla voice-over for "যে কষ্ট কেউ বোঝে না": one clip per scene, lines verbatim from the story brief.
import asyncio, json, os, subprocess
import edge_tts

VOICE, RATE, PITCH = "bn-BD-PradeepNeural", "-10%", "-3Hz"
LINES = [
    "কুকুর কিন্তু জানে না, কুকুর কামড়ালে মানুষের রেবিস হয়ে যেতে পারে।",
    "আমরা কুকুরকে বুঝাইতেও পারি না...",
    "ঠিক তেমনভাবে বিচ্ছুও জানে না...",
    "বিচ্ছুকে আমরা বলতেও পারব না, বুঝাতেও পারব না।",
    "ঠিক তেমনভাবে কিছু মানুষ আমাদের হৃদয়ে আঘাত করে।",
    "তারা নিজেরাও হয়তো জানে না...",
    "তাদের এই আঘাতে হৃদয় ক্ষতবিক্ষত, চূর্ণ-বিচূর্ণ হয়ে যায়।",
    "আমরা তাদেরও বুঝাইতে পারি না...",
    "তোমাদের এই আঘাতে আমাদের হৃদয় ক্ষত হয়...",
    "আমাদের হৃদয়ে ব্যথা হয়, যন্ত্রণা হয়...",
    "অনেক কষ্ট হয় আমাদের। তারা এই জিনিসটা বোঝে না।",
]
os.makedirs("rafi/voice", exist_ok=True)

async def main():
    for i, t in enumerate(LINES, 1):
        await edge_tts.Communicate(t, VOICE, rate=RATE, pitch=PITCH).save(f"rafi/voice/s{i:02d}.mp3")

asyncio.run(main())
durs = []
for i in range(1, len(LINES) + 1):
    # trim the leading/trailing silence the service adds, so timing follows the speech itself
    trim = "silenceremove=start_periods=1:start_threshold=-48dB,areverse,silenceremove=start_periods=1:start_threshold=-48dB,areverse"
    wav = f"rafi/voice/s{i:02d}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"rafi/voice/s{i:02d}.mp3", "-af", trim, "-ar", "48000", "-ac", "1", wav], check=True)
    d = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", wav], capture_output=True, text=True).stdout)
    durs.append(round(d, 3))
print(durs, sum(durs))
