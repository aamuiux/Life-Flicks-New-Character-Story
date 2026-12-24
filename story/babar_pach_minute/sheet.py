# python story/babar_pach_minute/sheet.py <folder of jpgs> <out.jpg> [columns]  → contact sheet with the times written on it
import sys, glob, os
from PIL import Image, ImageDraw, ImageFont
fs = sorted(glob.glob(sys.argv[1] + "/*.jpg"), key=lambda f: float(os.path.basename(f)[:-4])); n = int(sys.argv[3]) if len(sys.argv) > 3 else 6
W, H = 300, 533; im = Image.new("RGB", (W * n, H * -(-len(fs) // n))); d = ImageDraw.Draw(im); font = ImageFont.load_default(28)
for i, f in enumerate(fs):
    x, y = i % n * W, i // n * H; im.paste(Image.open(f).resize((W, H)), (x, y)); d.rectangle((x, y, x + 90, y + 32), fill="black"); d.text((x + 4, y), os.path.basename(f)[:-4], fill="yellow", font=font)
im.save(sys.argv[2], quality=88)
