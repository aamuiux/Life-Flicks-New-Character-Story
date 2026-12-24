from PIL import Image
for tag in "ab":
    S = Image.new("RGB", (270 * 6 + 40, 480 * 2 + 8), "white")
    for i in range(12):
        S.paste(Image.open(f"out/rafi/s{i + 1:02d}{tag}.jpg").resize((270, 480)), ((i % 6) * 278, (i // 6) * 488))
    S.save(f"out/rafi/sheet_{tag}.jpg", quality=90)
