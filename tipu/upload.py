# Upload copies for YouTube and Facebook: file name, embedded MP4 metadata and the SEO sheet all carry the same title.
import subprocess, shutil, json
SRC, DIR = "out/tipu/tipu_v2_loud.mp4", "out/tipu/upload"
YT = dict(
    title="টিপুর অদ্ভুত রিচার্জ - নম্বর বলার আগেই রিচার্জ শেষ",
    description="""মোড়ের দোকানের টিপু। নম্বর বলার আগেই রিচার্জ শেষ!
খালার টাকায় গান শোনে কে? প্রেমিকার নাম্বার টিপু জানল কেমনে?
কিন্তু একজন বৃদ্ধ আসলেন টাকার জন্য না... অন্য কিছু চাইতে।
শেষটা দেখুন। তারপর বাবা-মাকে একটা ভিডিও কল দিন।

#টিপুররিচার্জ #বাংলাকার্টুন #shorts""",
    keywords="টিপুর অদ্ভুত রিচার্জ, বাংলা কার্টুন, বাংলা কমেডি, ফ্লেক্সিলোড, মোড়ের দোকান, রিচার্জ দোকান, প্রবাসীর গল্প, বাবা ছেলের গল্প, আবেগের গল্প, bangla cartoon, bangla funny cartoon, flexiload, probashi, father son story",
)
FB = dict(
    title=YT["title"],
    description="""নম্বর বলার আগেই টিপুর রিচার্জ শেষ!
রাতের প্রেমিক অবাক: "আমার প্রেমিকার নাম্বার আপনি জানলেন কেমনে?!"
আর এক চাচা এসে বললেন, "বাবা, আজকে টাকা লাগবো না..."

আপনার মহল্লার টিপু কে? মেনশন করুন।

#টিপুররিচার্জ #বাংলাকার্টুন #প্রবাসী #reels""",
    keywords="টিপুর অদ্ভুত রিচার্জ, বাংলা কার্টুন, বাংলা রিলস, ফ্লেক্সিলোড, প্রবাসী, বাবা, bangla reels, bangla cartoon, funny video bangla",
)
PIN = {
    "YouTube": "টিপু প্রেমিকার নাম্বার জানল কেমনে? আপনার ধারণা কমেন্টে লিখুন 😄\nআর আজকে বাবা-মাকে একটা ভিডিও কল দিতে ভুলবেন না ❤️",
    "Facebook": "শেষবার বাবা-মাকে ভিডিও কল কবে দিয়েছিলেন? 📞\nকমেন্টে লিখুন, আর প্রবাসী বন্ধুটাকে মেনশন করুন ❤️",
}
sheet = []
for name, m in (("YouTube", YT),):  # one video file, uploaded to both platforms
    out = f"{DIR}/{m['title']}.mp4"
    args = ["ffmpeg", "-v", "error", "-y", "-i", SRC, "-map", "0", "-c", "copy", "-map_metadata", "-1", "-movflags", "+faststart", "-metadata:s:a:0", "language=ben"]
    for k, v in (("title", m["title"]), ("description", m["description"]), ("comment", m["description"]), ("keywords", m["keywords"])):
        args += ["-metadata", f"{k}={v}"]
    subprocess.run(args + [out], check=True)
    tags = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format_tags", "-of", "json", out], capture_output=True, check=True).stdout.decode("utf-8"))["format"]["tags"]
    ok = all(tags.get(k) == m[k] for k in ("title", "description", "keywords"))
    print(name, "metadata matches" if ok else f"MISMATCH {tags}", "|", out)
for name, m in (("YouTube", YT), ("Facebook", FB)):
    sheet.append(f"========== {name} ==========\n\nফাইল: {m['title']}.mp4\n\nটাইটেল:\n{m['title']}\n\nডেসক্রিপশন / ক্যাপশন:\n{m['description']}{'' if name == 'Facebook' else chr(10)*2 + 'ট্যাগ:' + chr(10) + m['keywords']}\n\nপিন কমেন্ট:\n{PIN[name]}\n")
shutil.copyfile("out/tipu/TipuThumb.png", f"{DIR}/{YT['title']} - থাম্বনেইল.png")
open(f"{DIR}/টিপুর অদ্ভুত রিচার্জ - SEO.txt", "w", encoding="utf-8-sig").write("\n\n".join(sheet))
